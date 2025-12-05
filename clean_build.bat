@echo off
chcp 65001 >nul
echo ===== 1. 强制终止占用进程（java/node/kotlinc）=====
:: 强制结束Java/Node/Kotlin进程（忽略“找不到进程”的报错）
taskkill /f /im java.exe 2>nul
taskkill /f /im node.exe 2>nul
taskkill /f /im kotlinc.exe 2>nul
echo 进程终止完成！
echo.

echo ===== 2. 删除项目依赖和锁文件 =====
:: 删除node_modules目录（强制递归删除）
rd /s /q node_modules 2>nul
:: 删除各类锁文件（强制删除）
del /f /s /q package-lock.json 2>nul
del /f /s /q yarn.lock 2>nul
del /f /s /q pnpm-lock.yaml 2>nul
echo 依赖文件清理完成！
echo.

echo ===== 3. 清理Android构建缓存 =====
:: 进入android目录（如果不存在则跳过）
cd /d "%~dp0android" 2>nul
if %errorlevel% equ 0 (
    :: 删除Android目录下的缓存文件
    rd /s /q .gradle 2>nul
    rd /s /q build 2>nul
    del /f /s /q .ninja* 2>nul
    echo Android缓存清理完成！
) else (
    echo 未找到android目录，跳过Android缓存清理！
)
:: 返回项目根目录
cd /d "%~dp0"
echo.

echo ===== 4. 清理pnpm缓存（如有）=====
:: 检查是否安装pnpm，有则清理缓存
pnpm --version >nul 2>nul
if %errorlevel% equ 0 (
    pnpm store prune
    echo pnpm缓存清理完成！
) else (
    echo 未安装pnpm，跳过缓存清理！
)
echo.

echo ===== 所有清理操作完成！=====
echo 接下来将自动执行：npm install && npm run android -- --terminal cmd
echo 按任意键继续...
pause >nul

:: 自动执行依赖安装和Android启动（可选：不想自动执行可删除下面2行）
npm install
npm run android -- --terminal cmd

echo.
echo 操作结束！按任意键退出...
pause >nul