# durangosys — EPOS Permission Manager

Página minimalista de descarga dedicada exclusivamente a EPOS Permission Manager. La página pública muestra nombre, versión, publicador y un único botón de descarga.

## Requisitos
- Node.js 20+
- Cuenta Cloudflare con dominio `durangosys.com`
- Git y repositorio GitHub

## Instalación local
```powershell
npm install
npm run dev
```
La vista local utiliza Pages Functions para consultar el backend; para probarlas completamente usa `npx wrangler pages dev` después de compilar y configurar los bindings.

## Recursos Cloudflare
1. Crea una base D1 llamada `durangosys-epos`.
2. Ejecuta el contenido de `schema.sql` en la consola D1.
3. Crea un bucket R2 llamado `durangosys-epos-installers`.
4. En Pages > Settings > Functions configura:
   - D1 binding `DB` → `durangosys-epos`
   - R2 binding `INSTALLERS` → `durangosys-epos-installers`
5. En Pages > Settings > Variables and Secrets agrega el secreto `PUBLISH_TOKEN` con una contraseña/token largo y aleatorio.
6. Reemplaza `REEMPLAZAR_CON_DATABASE_ID` en `wrangler.toml` por el ID real de D1.

## GitHub y Pages
Crea un repositorio vacío `durangosys-epos-download`, sube el proyecto y conéctalo en Cloudflare Pages:
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`

Agrega el dominio `updates.durangosys.com` en Pages > Custom domains.

## Publicar una versión nueva
La publicación se realiza desde una petición privada al endpoint `/api/admin/publish`, autenticada con `PUBLISH_TOKEN`. Así la página pública mantiene una sola función: descargar el instalador vigente.

Ejemplo PowerShell para publicar:
```powershell
$token = "PEGA_AQUI_TU_PUBLISH_TOKEN"
$file = Get-Item ".\EPOS-Permission-Manager-Setup.exe"
$form = @{
  version = "1.0.1"
  notes = "Correcciones y mejoras."
  file = $file
}
Invoke-RestMethod -Method Post `
  -Uri "https://updates.durangosys.com/api/admin/publish" `
  -Headers @{ Authorization = "Bearer $token" } `
  -Form $form
```
La publicación guarda el instalador en R2, calcula SHA-256 y marca como vigente la nueva versión. Las versiones anteriores quedan registradas en D1, pero no se exponen en la página pública.

## Consideraciones
- Límite inicial de subida: 100 MiB. Para instaladores mayores se debe implementar carga multipart directa a R2.
- El endpoint de publicación usa token secreto; nunca lo incluyas en React, archivos públicos, GitHub ni el instalador.
- La página pública no tiene panel, catálogo ni funciones adicionales.
- El endpoint de descarga transmite el objeto a través de Pages Functions. Para archivos grandes o alto tráfico, se recomienda migrar a descarga mediante dominio público de R2 o URL temporal firmada.
- No incorpora actualización automática del software instalado; únicamente publica y distribuye el instalador vigente.
