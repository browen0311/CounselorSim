#!/usr/bin/env python3
"""
CounselorSim Image Generator — 輔你同行圖片生成腳本
Uses Google Gemini 3 Pro Image (Nano Banana Pro) to generate project images.

讀取 manifest.json（圖片清單）+ styles.json（風格預設），
呼叫 Gemini 3 Pro Image API 批次生成，並記錄完整生成日誌。

Usage:
    python generate.py                          # 生成全部圖片
    python generate.py --id char-a1-xiaoen      # 生成指定圖片
    python generate.py --category characters    # 生成指定分類
    python generate.py --style flat_modern      # 覆蓋風格
    python generate.py --dry-run                # 只顯示 prompt 不生成
    python generate.py --list                   # 列出所有圖片 ID
    python generate.py --regen                  # 強制重新生成（覆蓋已存在）
"""

import argparse
import json
import os
import sys
import time
import base64
from pathlib import Path
from datetime import datetime, timezone

# ---------------------------------------------------------------------------
# Paths
# ---------------------------------------------------------------------------
SCRIPT_DIR = Path(__file__).parent
PROJECT_ROOT = SCRIPT_DIR.parent.parent
WEB_DIR = PROJECT_ROOT / "web"
ENV_FILE = WEB_DIR / ".env.local"
MANIFEST_FILE = SCRIPT_DIR / "manifest.json"
STYLES_FILE = SCRIPT_DIR / "styles.json"
LOG_FILE = SCRIPT_DIR / "generation-log.json"

# Gemini model for image generation
IMAGE_MODEL = "gemini-3-pro-image-preview"

# Rate limit: pause between API calls (seconds)
RATE_LIMIT_DELAY = 3.0


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------
def load_api_key() -> str:
    """Load API key from web/.env.local or environment."""
    # 1. Check environment variable first
    key = os.environ.get("GOOGLE_GENERATIVE_AI_API_KEY")
    if key:
        return key

    # 2. Read from .env.local
    if ENV_FILE.exists():
        for line in ENV_FILE.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if line.startswith("GOOGLE_GENERATIVE_AI_API_KEY="):
                return line.split("=", 1)[1].strip().strip('"').strip("'")

    print("❌ 找不到 API Key。請設定環境變數 GOOGLE_GENERATIVE_AI_API_KEY")
    print(f"   或確認 {ENV_FILE} 檔案存在。")
    sys.exit(1)


def load_manifest() -> dict:
    """Load image manifest."""
    with open(MANIFEST_FILE, "r", encoding="utf-8") as f:
        return json.load(f)


def load_styles() -> dict:
    """Load style presets."""
    with open(STYLES_FILE, "r", encoding="utf-8") as f:
        return json.load(f)


def load_generation_log() -> dict:
    """Load existing generation log (for tracking what was generated)."""
    if LOG_FILE.exists():
        with open(LOG_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    return {"generated": {}}


def save_generation_log(log: dict) -> None:
    """Save generation log."""
    with open(LOG_FILE, "w", encoding="utf-8") as f:
        json.dump(log, f, ensure_ascii=False, indent=2)


def get_all_items(manifest: dict) -> list[dict]:
    """Flatten all image items from manifest with their category."""
    items = []
    for category in ["characters", "scenes", "modules", "ui"]:
        for item in manifest.get(category, []):
            items.append({**item, "_category": category})
    return items


def compose_prompt(item: dict, style: dict) -> str:
    """Compose the full generation prompt from item + style."""
    parts = []

    # Style prefix
    if style.get("prefix"):
        parts.append(style["prefix"].rstrip(",").strip())

    # Item-specific prompt
    parts.append(item["prompt"].strip())

    # Aspect ratio hint in prompt
    ar = item.get("aspect_ratio", "1:1")
    parts.append(f"aspect ratio {ar}")

    # Style suffix
    if style.get("suffix"):
        parts.append(style["suffix"].strip())

    return ", ".join(parts)


def resolve_output_path(item: dict) -> Path:
    """Resolve the output file path relative to project root."""
    return PROJECT_ROOT / item["output"]


# ---------------------------------------------------------------------------
# Image Generation
# ---------------------------------------------------------------------------
def generate_single_image(
    client,
    prompt: str,
    output_path: Path,
    aspect_ratio: str = "1:1",
    negative: str = "",
) -> dict:
    """
    Generate a single image using Gemini 3 Pro Image.

    Returns metadata dict with generation details.
    """
    from google.genai import types

    # Build the generation request
    # Gemini 3 Pro Image uses generate_content with IMAGE modality
    full_prompt = f"Generate an illustration: {prompt}"
    if negative:
        full_prompt += f". Avoid: {negative}"

    try:
        response = client.models.generate_content(
            model=IMAGE_MODEL,
            contents=full_prompt,
            config=types.GenerateContentConfig(
                response_modalities=["IMAGE", "TEXT"],
            ),
        )

        # Extract image data from response
        image_saved = False
        for part in response.candidates[0].content.parts:
            if hasattr(part, "inline_data") and part.inline_data is not None:
                # Decode and save image
                image_bytes = part.inline_data.data
                mime_type = part.inline_data.mime_type or "image/png"

                # Determine file extension from MIME type
                ext_map = {
                    "image/png": ".png",
                    "image/jpeg": ".jpg",
                    "image/webp": ".webp",
                }
                expected_ext = output_path.suffix
                actual_ext = ext_map.get(mime_type, ".png")

                # If the API returns a different format, adjust output path
                if expected_ext != actual_ext:
                    output_path = output_path.with_suffix(actual_ext)

                # Ensure output directory exists
                output_path.parent.mkdir(parents=True, exist_ok=True)

                # If image_bytes is base64 encoded string, decode it
                if isinstance(image_bytes, str):
                    image_bytes = base64.b64decode(image_bytes)

                with open(output_path, "wb") as f:
                    f.write(image_bytes)

                image_saved = True
                file_size = len(image_bytes)
                break

        if not image_saved:
            return {
                "success": False,
                "error": "No image data in response",
                "response_text": getattr(response, "text", ""),
            }

        return {
            "success": True,
            "output_path": str(output_path),
            "file_size_bytes": file_size,
            "mime_type": mime_type,
        }

    except Exception as e:
        error_msg = str(e)
        # Check for content filter blocks
        if "PROHIBITED_CONTENT" in error_msg or "SAFETY" in error_msg:
            return {
                "success": False,
                "error": f"Content filter blocked: {error_msg[:200]}",
                "blocked": True,
            }
        return {
            "success": False,
            "error": error_msg[:500],
        }


# ---------------------------------------------------------------------------
# CLI Commands
# ---------------------------------------------------------------------------
def cmd_list(manifest: dict) -> None:
    """List all image IDs."""
    items = get_all_items(manifest)
    print(f"\n📋 圖片清單 — 共 {len(items)} 張\n")

    current_category = ""
    for item in items:
        cat = item["_category"]
        if cat != current_category:
            current_category = cat
            cat_names = {
                "characters": "👤 角色 Characters",
                "scenes": "🏫 場景 Scenes",
                "modules": "📦 模組橫幅 Module Banners",
                "ui": "🎨 UI 插圖",
            }
            print(f"\n  {cat_names.get(cat, cat)}")
            print(f"  {'─' * 50}")

        exists = "✅" if resolve_output_path(item).exists() else "⬜"
        ar = item.get("aspect_ratio", "?")
        size = item.get("image_size", "?")
        print(f"  {exists}  {item['id']:<30} {item['name']:<10} [{ar}, {size}]")

    # Summary
    existing = sum(1 for i in items if resolve_output_path(i).exists())
    print(f"\n  📊 已生成: {existing}/{len(items)}\n")


def cmd_dry_run(
    items: list[dict], style: dict, style_name: str
) -> None:
    """Show prompts without generating."""
    print(f"\n🔍 Dry Run — 風格: {style_name} ({style.get('name', '')})\n")

    for item in items:
        prompt = compose_prompt(item, style)
        output = resolve_output_path(item)
        exists = "✅" if output.exists() else "⬜"

        print(f"  {exists} {item['id']} ({item['name']})")
        print(f"     輸出: {item['output']}")
        print(f"     尺寸: {item.get('aspect_ratio', '1:1')} / {item.get('image_size', '1K')}")
        print(f"     Prompt ({len(prompt)} chars):")
        # Truncate for display
        display = prompt[:200] + "..." if len(prompt) > 200 else prompt
        print(f"     {display}")
        if style.get("negative"):
            print(f"     Negative: {style['negative']}")
        print()

    print(f"  共 {len(items)} 張圖片待生成\n")


def cmd_generate(
    items: list[dict],
    style: dict,
    style_name: str,
    api_key: str,
    force_regen: bool = False,
) -> None:
    """Generate images."""
    from google import genai

    client = genai.Client(api_key=api_key)
    log = load_generation_log()
    timestamp = datetime.now(timezone.utc).isoformat()

    total = len(items)
    skipped = 0
    success = 0
    failed = 0

    print(f"\n🎨 開始生成 — 風格: {style_name} ({style.get('name', '')})")
    print(f"   模型: {IMAGE_MODEL}")
    print(f"   圖片數: {total}")
    print(f"   強制重生: {'是' if force_regen else '否'}")
    print()

    for idx, item in enumerate(items, 1):
        item_id = item["id"]
        output_path = resolve_output_path(item)

        # Skip if already exists and not forcing regen
        if output_path.exists() and not force_regen:
            print(f"  ⏭️  [{idx}/{total}] {item_id} — 已存在，跳過")
            skipped += 1
            continue

        prompt = compose_prompt(item, style)
        negative = style.get("negative", "")

        print(f"  🖌️  [{idx}/{total}] {item_id} ({item['name']})...", end=" ", flush=True)

        result = generate_single_image(
            client=client,
            prompt=prompt,
            output_path=output_path,
            aspect_ratio=item.get("aspect_ratio", "1:1"),
            negative=negative,
        )

        if result["success"]:
            size_kb = result.get("file_size_bytes", 0) / 1024
            print(f"✅ ({size_kb:.1f} KB)")
            success += 1
        else:
            blocked = result.get("blocked", False)
            icon = "🚫" if blocked else "❌"
            print(f"{icon} {result.get('error', 'unknown error')[:80]}")
            failed += 1

        # Log the generation attempt
        log["generated"][item_id] = {
            "timestamp": timestamp,
            "style": style_name,
            "prompt": prompt,
            "negative": negative,
            "aspect_ratio": item.get("aspect_ratio", "1:1"),
            "image_size": item.get("image_size", "1K"),
            "output_path": str(output_path),
            "result": {
                "success": result["success"],
                "error": result.get("error"),
                "file_size_bytes": result.get("file_size_bytes"),
                "mime_type": result.get("mime_type"),
                "blocked": result.get("blocked", False),
            },
        }

        # Rate limiting
        if idx < total:
            time.sleep(RATE_LIMIT_DELAY)

    # Save log
    log["last_run"] = {
        "timestamp": timestamp,
        "style": style_name,
        "total": total,
        "success": success,
        "failed": failed,
        "skipped": skipped,
    }
    save_generation_log(log)

    # Summary
    print(f"\n{'═' * 50}")
    print(f"  📊 生成完成")
    print(f"     ✅ 成功: {success}")
    print(f"     ❌ 失敗: {failed}")
    print(f"     ⏭️  跳過: {skipped}")
    print(f"     📄 日誌: {LOG_FILE}")
    print(f"{'═' * 50}\n")


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------
def main():
    parser = argparse.ArgumentParser(
        description="CounselorSim Image Generator — 輔你同行圖片生成腳本"
    )
    parser.add_argument(
        "--id",
        type=str,
        help="生成指定 ID 的圖片（如 char-a1-xiaoen）",
    )
    parser.add_argument(
        "--category",
        type=str,
        choices=["characters", "scenes", "modules", "ui"],
        help="生成指定分類的所有圖片",
    )
    parser.add_argument(
        "--style",
        type=str,
        help="覆蓋風格（如 flat_modern, soft_realistic, chibi_cute）",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="只顯示 prompt，不實際生成",
    )
    parser.add_argument(
        "--list",
        action="store_true",
        help="列出所有圖片 ID 及狀態",
    )
    parser.add_argument(
        "--regen",
        action="store_true",
        help="強制重新生成（覆蓋已存在的圖片）",
    )

    args = parser.parse_args()

    # Load config
    manifest = load_manifest()
    styles_config = load_styles()

    # Handle --list
    if args.list:
        cmd_list(manifest)
        return

    # Resolve style
    style_name = args.style or styles_config.get("active_style", "warm_anime")
    if style_name not in styles_config.get("styles", {}):
        print(f"❌ 未知風格: {style_name}")
        print(f"   可用風格: {', '.join(styles_config['styles'].keys())}")
        sys.exit(1)
    style = styles_config["styles"][style_name]

    # Collect target items
    all_items = get_all_items(manifest)

    if args.id:
        # Filter by specific ID
        items = [i for i in all_items if i["id"] == args.id]
        if not items:
            print(f"❌ 找不到 ID: {args.id}")
            print(f"   使用 --list 查看所有可用 ID")
            sys.exit(1)
    elif args.category:
        # Filter by category
        items = [i for i in all_items if i["_category"] == args.category]
        if not items:
            print(f"❌ 分類 {args.category} 中沒有圖片")
            sys.exit(1)
    else:
        items = all_items

    # Handle --dry-run
    if args.dry_run:
        cmd_dry_run(items, style, style_name)
        return

    # Generate
    api_key = load_api_key()
    cmd_generate(items, style, style_name, api_key, force_regen=args.regen)


if __name__ == "__main__":
    main()
