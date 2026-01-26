@echo off
REM MechAgrinics Setup Script for Windows
REM This script helps set up the development environment

echo.
echo 🌱 MechAgrinics - Setup Script
echo ================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
) else (
    echo ✅ Node.js found
    node --version
)

REM Check if pnpm is installed
where pnpm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ⚠️  pnpm is not installed. Installing pnpm...
    call npm install -g pnpm
    echo ✅ pnpm installed successfully
) else (
    echo ✅ pnpm found
    pnpm --version
)

echo.
echo 📦 Installing dependencies...
call pnpm install

if %ERRORLEVEL% EQU 0 (
    echo ✅ Dependencies installed successfully!
) else (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo 📄 Creating .env file...
if not exist .env (
    copy .env.example .env
    echo ✅ .env file created from .env.example
) else (
    echo ⚠️  .env file already exists, skipping...
)

echo.
echo ================================
echo ✅ Setup complete!
echo.
echo To start the development server, run:
echo   pnpm dev
echo.
echo To build for production, run:
echo   pnpm build
echo.
echo Happy coding! 🚀
echo.
pause
