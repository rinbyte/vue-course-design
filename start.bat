@echo off
echo 正在启动星露谷物语网站...
echo Starting Stardew Valley Companion Website...

cd /d "%~dp0"

echo.
echo 正在安装依赖...
npm install

echo.
echo 正在启动开发服务器...
npm run dev

pause