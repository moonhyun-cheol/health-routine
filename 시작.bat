@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo  오늘의 건강 루틴 실행 중...
echo  브라우저가 자동으로 열립니다.
echo  종료하려면 이 창을 닫으세요.
echo.
start "" "index.html"
