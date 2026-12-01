@echo off
setlocal enabledelayedexpansion

echo ============================================
echo  DESPLEGUE EPOS - CLOUDFLARE PAGES
echo ============================================
echo.

:: Carpeta del proyecto (ajusta si moved el archivo)
set "PROJECT_DIR=D:\proyectos\colocar permisos pos01 - eticos\web publicaciones"
cd /d "%PROJECT_DIR%"

echo [1/6] Iniciando sesion en Cloudflare (wrangler login)...
npx wrangler login
echo.
echo Presiona cualquier tecla despues de autorizar en el navegador...
pause >nul
echo.

echo [2/6] Creando base de datos D1 "durangosys-epos"...
npx wrangler d1 create durangosys-epos
echo.
echo ============================================
echo  IMPORTANTE: Copia el database_id que aparecio arriba
echo  y pegalo en wrangler.toml donde dice:
echo  database_id = "REEMPLAZAR_CON_DATABASE_ID"
echo ============================================
echo.
echo Presiona cualquier tecla despues de editar wrangler.toml...
pause >nul
echo.

echo [3/6] Aplicando esquema de base de datos (schema.sql)...
npx wrangler d1 execute durangosys-epos --file=./schema.sql
echo.

echo [4/6] Creando bucket R2 "durangosys-epos-installers"...
npx wrangler r2 bucket create durangosys-epos-installers
echo.

echo [5/6] Configurando token de publicacion (PUBLISH_TOKEN)...
echo Escribe un token seguro (ejemplo: una cadena larga aleatoria).
npx wrangler secret put PUBLISH_TOKEN
echo.

echo [6/6] Construyendo proyecto y desplegando a Cloudflare Pages...
npm run build
if %errorlevel% neq 0 (
    echo ERROR: Fallo el build de Vite.
    pause
    exit /b 1
)

npx wrangler pages deploy dist --project-name=durangosys-epos-download
echo.
echo ============================================
echo  DESPLEGUE COMPLETADO
echo ============================================
echo Sitio: https://durangosys-epos-download.pages.dev
echo API version: https://durangosys-epos-download.pages.dev/api/version
echo.
echo Para subir una nueva version del instalador (.exe), usa:
echo curl -X POST https://durangosys-epos-download.pages.dev/api/admin/publish ^
     -H "Authorization: Bearer TU_PUBLISH_TOKEN" ^
     -F "version=1.0.1" ^
     -F "notes=Descripcion" ^
     -F "file=@ruta\al\instalador.exe"
echo.
pause
