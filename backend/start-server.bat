@echo off
REM Arranca el backend: activa el entorno virtual y lanza uvicorn.
REM Doble clic sobre este archivo (o ejecutalo desde una terminal) para arrancar la API.
cd /d "%~dp0"
call .venv\Scripts\activate.bat
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
pause
