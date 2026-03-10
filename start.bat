@echo off
chcp 65001 >nul
title 輔你同行 CounselorSim — 啟動中...

echo ============================================
echo   輔你同行 CounselorSim — 啟動程式
echo ============================================
echo.

:: 切換到 web 資料夾
cd /d "%~dp0web"

:: 確認 Node.js 是否已安裝
where node >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo [錯誤] 找不到 Node.js，請先安裝 Node.js：
    echo   https://nodejs.org/
    pause
    exit /b 1
)

:: 確認 npm 是否可用
where npm >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo [錯誤] 找不到 npm，請確認 Node.js 安裝是否正常。
    pause
    exit /b 1
)

:: 確認 node_modules 是否存在，否則先執行 npm install
if not exist "node_modules\" (
    echo [提示] 首次執行，正在安裝相依套件（可能需要幾分鐘）...
    echo.
    npm install
    if %ERRORLEVEL% neq 0 (
        echo [錯誤] npm install 失敗，請檢查網路連線後再試。
        pause
        exit /b 1
    )
    echo.
    echo [完成] 套件安裝完成！
    echo.
)

:: 確認 .env.local 是否存在
if not exist ".env.local" (
    echo [警告] 找不到 .env.local 設定檔。
    if exist ".env.example" (
        echo [提示] 已從 .env.example 複製為 .env.local，請記得填入您的 API Key。
        copy ".env.example" ".env.local" >nul
    ) else (
        echo [提示] 請建立 .env.local 並填入：
        echo   GOOGLE_GENERATIVE_AI_API_KEY=您的金鑰
    )
    echo.
)

echo [啟動] 正在啟動開發伺服器...
echo [提示] 伺服器啟動後，請在瀏覽器開啟：http://localhost:3000
echo [提示] 按下 Ctrl+C 可停止伺服器。
echo.

:: 自動在瀏覽器中打開（稍作延遲等伺服器就緒）
start "" cmd /c "timeout /t 4 >nul && start http://localhost:3000"

:: 啟動 Next.js dev server
npm run dev

pause
