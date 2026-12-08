@echo off
setlocal
cd /d "%~dp0"

where python >nul 2>&1
if %errorlevel%==0 (
    set "STUDY_PYTHON=python"
) else (
    where py >nul 2>&1
    if %errorlevel%==0 set "STUDY_PYTHON=py -3"
)

if not defined STUDY_PYTHON (
    echo 未找到 Python，改为直接打开网页。部分浏览器可能限制本地存储。
    start "" "%~dp0index.html"
    exit /b 0
)

echo 正在启动巷陌无猫了的学习知识库……
echo 地址：http://127.0.0.1:8765/index.html
echo 本服务仅监听本机，不需要联网。关闭此窗口即可停止服务。
start "" powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 2; Start-Process 'http://127.0.0.1:8765/index.html'"
%STUDY_PYTHON% -m http.server 8765 --bind 127.0.0.1
endlocal
