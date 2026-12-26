@echo off
chcp 65001 >nul
title jonas.dev
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js nao foi encontrado no seu computador.
  echo Instale em: https://nodejs.org/ e execute este arquivo novamente.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Instalando dependencias pela primeira vez...
  call npm install
  if errorlevel 1 (
    echo.
    echo Ocorreu um erro ao instalar as dependencias.
    pause
    exit /b 1
  )
)

echo.
echo Iniciando o site em http://localhost:3000 ...
echo Pressione Ctrl + C para encerrar.
echo.
call npm run dev
pause
