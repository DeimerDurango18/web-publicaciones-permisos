# VALIDACIÓN Y CHECKLIST - FUTURAS VERSIONES

Este archivo documenta los puntos críticos para que la publicación de nuevas versiones nunca falle.

---

## ✅ CHECKLIST ANTES DE PUBLICAR

Marca cada ítem antes de ejecutar `publicar-release.bat`:

- [ ] El instalador `.exe` está en: `EPOS-Permission-Manager-refactor\producción\`
- [ ] El archivo se llama exactamente: `EPOS-Permission-Manager.exe`
- [ ] GitHub CLI está instalado y autenticado (`gh auth login`)
- [ ] El número de versión es NUEVO (no se ha usado antes): ej: `1.0.2`, `1.1.0`
- [ ] No hay un release previo con el mismo número de versión en GitHub

---

## 🔄 FLUJO DE PUBLICACIÓN (resumen rápido)

```
1. Generas el .exe en: ...\EPOS-Permission-Manager-refactor\producción\
2. Ejecutas: publicar-release.bat
3. Presionas Enter para usar la versión detectada (o escribes una nueva)
4. El script crea el release en GitHub y sube el .exe
5. GitHub Actions actualiza version.json y despliega la web automáticamente
6. Tu sitio en https://web-publicaciones-permisos.pages.dev muestra la nueva versión
```

---

## ⚠️ PUNTOS DE FALLO Y CÓMO EVITARLOS

| Problema | Causa | Solución |
|----------|-------|----------|
| **Error 404 al descargar** | El `.exe` no se subió como asset al release | Verificar en GitHub Releases que el archivo aparezca en la sección Assets |
| **Tag duplicado** | Ya existe un release con ese número de versión | Usar una versión nueva (ej: 1.0.2 en lugar de 1.0.1) |
| **GitHub Actions falla** | Error en el workflow | Revisar la pestaña "Actions" en GitHub para ver el log de error |
| **Web no se actualiza** | El push a version.json falló | Verificar que el commit de GitHub Actions se hizo correctamente |
| **Nombre del .exe cambió** | El ejecutable se renombró | Mantener siempre el nombre `EPOS-Permission-Manager.exe` |

---

## 🛡️ ARMAS DE DEFENSA (qué ya está configurado)

### 1. GitHub Actions (`.github/workflows/release.yml`)
Detecta automáticamente cada release publicado y:
- Obtiene la URL real del archivo `.exe` subido (no asume un nombre fijo)
- Actualiza `public/version.json` con la versión y URL correctas
- Hace commit y push a GitHub
- Cloudflare Pages despliega automáticamente

### 2. Script local (`publicar-release.bat`)
- Lee la versión automáticamente de `version_info.txt`
- Sube el `.exe` al release de GitHub
- Solo necesita que presiones Enter (o escribas una versión diferente)

---

## 🌐 URLs IMPORTANTES

| Recurso | URL |
|---------|-----|
| Sitio web | `https://web-publicaciones-permisos.pages.dev` |
| JSON de versión | `https://web-publicaciones-permisos.pages.dev/version.json` |
| GitHub Releases | `https://github.com/DeimerDurango18/web-publicaciones-permisos/releases` |
| Acciones de GitHub | `https://github.com/DeimerDurango18/web-publicaciones-permisos/actions` |

---

## 🧪 CÓMO PROBAR QUE TODO FUNCIONA

Antes de publicar una versión real, puedes probar con una versión de prueba:

1. Copia el `.exe` actual a `producción\`
2. Ejecuta `publicar-release.bat`
3. Usa versión `9.9.9-test` (solo para probar)
4. Verifica que la web muestre `9.9.9` y la descarga funcione
5. Luego borra ese release de GitHub y usa la versión real

---

## 📞 SI ALGO FALLA

1. **Revisa Actions en GitHub:** Ve a tu repo → pestaña "Actions" → busca el workflow fallido
2. **Revisa el release:** Ve a tu repo → pestaña "Releases" → verifica que el .exe esté en Assets
3. **Revisa version.json:** Entra a `https://web-publicaciones-permisos.pages.dev/version.json` para ver qué versión tiene la web

---

**Fecha:** 01/12/2026  
**Autor:** durangosys  
**Versión del sistema:** 1.0.1
