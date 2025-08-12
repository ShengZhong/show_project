@echo off
chcp 65001 >nul
echo 🚀 启动中枢业务平台...

REM 检查Node.js版本
for /f "tokens=1,2 delims=." %%a in ('node --version') do set NODE_VERSION=%%a
set NODE_VERSION=%NODE_VERSION:~1%
echo 📦 当前Node.js版本: v%NODE_VERSION%

REM 设置环境变量解决OpenSSL兼容性问题
if %NODE_VERSION% geq 18 (
    echo ⚠️  检测到Node.js 18+，设置OpenSSL兼容性环境变量...
    set NODE_OPTIONS=--openssl-legacy-provider
    echo ✅ 环境变量已设置: NODE_OPTIONS=%NODE_OPTIONS%
) else (
    echo ✅ Node.js版本兼容，无需设置特殊环境变量
)

REM 检查依赖是否安装
if not exist "node_modules" (
    echo 📥 安装项目依赖...
    npm install
    if errorlevel 1 (
        echo ❌ 依赖安装失败，请检查网络连接和npm配置
        pause
        exit /b 1
    )
    echo ✅ 依赖安装完成
) else (
    echo ✅ 依赖已安装
)

REM 启动开发服务器
echo 🌐 启动开发服务器...
echo 📍 访问地址: http://localhost:8000
echo 📍 TikTok开户页面: http://localhost:8000/tiktok
echo.
echo 按 Ctrl+C 停止服务器
echo.

npm run dev
pause
