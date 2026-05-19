@echo off
chcp 65001 >nul
title 托业英语学习应用 - 启动程序
color 0A

echo.
echo ========================================
echo    托业英语学习应用 - 启动程序
echo ========================================
echo.

REM 检查Node.js
where node >nul 2>&1
if errorlevel 1 (
    echo [错误] 未找到Node.js，请确认已正确安装
    pause
    exit /b 1
)

echo [√] Node.js已安装
node --version
echo.

REM 后端目录
echo [步骤1/4] 检查后端依赖...
cd /d "%~dp0backend"
if not exist "node_modules" (
    echo [安装] 正在安装后端依赖，请稍候...
    call npm install
    if errorlevel 1 (
        echo [错误] 后端依赖安装失败
        pause
        exit /b 1
    )
    echo [√] 后端依赖安装完成
) else (
    echo [√] 后端依赖已存在
)
echo.

REM 前端目录
echo [步骤2/4] 检查前端依赖...
cd /d "%~dp0frontend"
if not exist "node_modules" (
    echo [安装] 正在安装前端依赖，请稍候...
    call npm install
    if errorlevel 1 (
        echo [错误] 前端依赖安装失败
        pause
        exit /b 1
    )
    echo [√] 前端依赖安装完成
) else (
    echo [√] 前端依赖已存在
)
echo.

REM 启动后端
echo [步骤3/4] 启动后端服务...
cd /d "%~dp0backend"
start "托业应用 - 后端服务 (端口8080)" cmd /c "npm run dev"
timeout /t 3 /nobreak >nul
echo [√] 后端服务已启动
echo.

REM 启动前端
echo [步骤4/4] 启动前端服务...
cd /d "%~dp0frontend"
start "托业应用 - 前端服务 (端口3000)" cmd /c "npm run dev"
timeout /t 5 /nobreak >nul
echo [√] 前端服务已启动
echo.

echo ========================================
echo           启动完成！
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
echo ========================================
echo 提示：
echo - 请保持两个服务窗口打开
echo - 按 Ctrl+C 可停止服务
echo - 关闭窗口也会停止服务
echo ========================================
echo.
pause
