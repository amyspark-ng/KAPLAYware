@echo off
del /q build.zip
call npm run build %ONLY_BASE%
if "%ONLY_BASE%"=="true" (
    robocopy microgames/authors/amyspark-ng dist/authors/amyspark-ng /E /XF *.ts *.js
) else (
    robocopy microgames/authors dist/authors /E /XF *.ts *.js
)
robocopy microgames/public/shared dist/shared /E
cd dist
7z a ..\build.zip *
exit