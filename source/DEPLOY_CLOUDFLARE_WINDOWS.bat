@echo off
title Student Companion - Cloudflare Deploy
echo Installing project dependencies...
pnpm install
if errorlevel 1 goto error
echo.
echo Building Student Companion...
pnpm run build
if errorlevel 1 goto error
echo.
echo Opening Cloudflare login...
pnpm exec wrangler login
if errorlevel 1 goto error
echo.
echo Deploying to Cloudflare Workers...
pnpm run deploy
if errorlevel 1 goto error
echo.
echo Deployment command completed. Copy the workers.dev URL shown above.
pause
exit /b 0
:error
echo.
echo A step failed. Read the error above, then check README.md.
pause
exit /b 1
