@echo off
echo 正在停止星露谷物语网站...
echo Stopping Stardew Valley Companion Website...

netstat -ano | findstr ":3000" && (
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":3000"') do (
        echo 发现进程 %%a，正在停止...
        taskkill /F /PID %%a
        echo 进程 %%a 已停止
    )
) || (
    echo 未发现3000端口的进程
)

echo.
echo 如果仍有其他端口被占用，请手动运行：
echo taskkill /F /PID [进程ID]
echo.

pause