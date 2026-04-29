@echo off
chcp 65001 >nul 2>nul
title CounselorSim Local Mode (LM Studio)

echo ============================================================
echo   輔你同行 CounselorSim — 本地端 AI 模式
echo ============================================================
echo.
echo   本模式連接 LM Studio 本地語言模型，
echo   所有輔導對話資料不會離開您的電腦。
echo.
echo   請確認：
echo   1. LM Studio 已啟動且載入模型
echo   2. LM Studio 的 Local Server 已開啟 (預設 port 1234)
echo.
echo ============================================================
echo.

:: 設定環境變數 — 本地模式
set AI_PROVIDER=local
set LM_STUDIO_BASE_URL=http://localhost:1234/v1

:: 檢查 LM Studio 是否在線
echo [檢查] 正在測試 LM Studio 連線...
curl -s -o nul -w "%%{http_code}" http://localhost:1234/v1/models > %TEMP%\lm_check.txt 2>nul
set /p LM_STATUS=<%TEMP%\lm_check.txt
del %TEMP%\lm_check.txt 2>nul

if "%LM_STATUS%"=="200" (
    echo [成功] LM Studio 已連線！
) else (
    echo [警告] 無法連接 LM Studio (http://localhost:1234)
    echo         請先啟動 LM Studio 並開啟 Local Server
    echo.
    choice /C YN /M "是否仍要繼續啟動？(Y/N)"
    if errorlevel 2 exit /b 1
)

echo.
echo [啟動] 正在啟動 Next.js 開發伺服器...
echo         開啟瀏覽器前往 http://localhost:3000
echo.

cd /d "%~dp0web"
npm run dev
