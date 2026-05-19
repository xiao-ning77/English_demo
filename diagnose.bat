@echo off
chcp 65001 >nul
title 托业应用诊断工具
color 0B

echo.
echo ========================================
echo    托业英语学习应用 - 诊断工具
echo ========================================
echo.

echo [检查1] Node.js 安装状态
echo ----------------------------------------
where node >nul 2>&1
if errorlevel 1 (
    echo [X] Node.js 未找到
    echo     请确认已正确安装Node.js
    goto :end
) else (
    echo [√] Node.js 已安装
    node --version
    npm --version
)
echo.

echo [检查2] 项目文件
echo ----------------------------------------
if exist "%~dp0backend\package.json" (
    echo [√] 后端项目文件存在
) else (
    echo [X] 后端项目文件缺失
)

if exist "%~dp0frontend\package.json" (
    echo [√] 前端项目文件存在
) else (
    echo [X] 前端项目文件缺失
)
echo.

echo [检查3] 依赖安装状态
echo ----------------------------------------
if exist "%~dp0backend\node_modules" (
    echo [√] 后端依赖已安装
) else (
    echo [!] 后端依赖未安装 - 需要运行 npm install
)

if exist "%~dp0frontend\node_modules" (
    echo [√] 前端依赖已安装
) else (
    echo [!] 前端依赖未安装 - 需要运行 npm install
)
echo.

echo [检查4] 端口占用
echo ----------------------------------------
netstat -ano | findstr ":8080" >nul
if errorlevel 1 (
    echo [√] 端口 8080 可用
) else (
    echo [X] 端口 8080 已被占用
)

netstat -ano | findstr ":3000" >nul
if errorlevel 1 (
    echo [√] 端口 3000 可用
) else (
    echo [X] 端口 3000 已被占用
)
echo.

echo ========================================
echo 诊断完成！
echo ========================================
echo.
echo 如果所有检查都通过，请运行 start-app.bat
echo.

:end
pause
