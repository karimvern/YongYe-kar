@echo off
chcp 65001 >nul
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0crop_zhanfa_icon.ps1" %*
if not "%~1"=="" (
    echo.
    pause
)
