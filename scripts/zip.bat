@echo off
del /q build.zip
call npm run build
robocopy microgames/authors dist/authors /E /XF *.ts *.js
robocopy microgames/public/shared dist/shared /E
cd dist
7z a ..\build.zip *
exit