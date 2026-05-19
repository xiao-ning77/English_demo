@echo off
chcp 65001 >nul
echo ========================================
echo 托业英语学习应用 - 启动脚本
echo ========================================
echo.

REM 检查Node.js是否安装
node --version >nul 2>&1
if errorlevel 1 (
    echo [错误] 未检测到Node.js安装
    echo.
    echo 请先安装Node.js:
    echo 1. 访问 https://nodejs.org/
    echo 2. 下载并安装LTS版本
    echo 3. 重启终端后重新运行此脚本
    echo.
    pause
    exit /b 1
)

echo [√] Node.js已安装
node --version
echo.

REM 检查backend依赖
if not exist "backend\node_modules" (
    echo [安装] 正在安装后端依赖...
    cd backend
    call npm install
    cd ..
    echo [√] 后端依赖安装完成
    echo.
)

REM 检查frontend依赖
if not exist "frontend\node_modules" (
    echo [安装] 正在安装前端依赖...
    cd frontend
    call npm install
    cd ..
    echo [√] 前端依赖安装完成
    echo.
)

echo ========================================
echo 启动服务
echo ========================================
echo.

REM 启动后端服务
echo [启动] 后端服务 (端口 8080)...
start "托业应用 - 后端" cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak >nul

REM 启动前端服务
echo [启动] 前端服务 (端口 3000)...
start "托业应用 - 前端" cmd /k "cd frontend && npm run dev"
timeout /t 5 /nobreak >nul

echo.
echo ========================================
echo 服务已启动！
echo ========================================
echo.
echo 后端地址: http://localhost:8080
echo 前端地址: http://localhost:3000
echo.
echo 正在打开浏览器...
timeout /t 2 /nobreak >nul

REM 打开浏览器
start http://localhost:3000

echo.
echo [√] 浏览器已打开
echo.
echo 提示：
echo - 保持两个终端窗口打开
echo - 按 Ctrl+C 可停止服务
echo - 关闭终端窗口也会停止服务
echo.
pause
