# ✅ Checklist de Despliegue en Vercel

Este documento verifica que el proyecto está correctamente configurado para desplegar en Vercel.

## 📋 Verificaciones Completadas

### ✓ Configuración de API

- [x] **client.js actualizado** - Usa `import.meta.env.VITE_API_BASE_URL`
  - Ubicación: `src/api/client.js`
  - Fallback: `http://localhost:8000/api/v1` (desarrollo local)
  - Producción: USA variables de entorno

- [x] **Token refresh actualizado** - Usa `getBaseURL()` dinámicamente
  - Ya no tiene URL hardcodeada
  - Se conectará a la URL correcta en producción

- [x] **Sintaxis corregida en archivos de API**
  - `src/api/users.js` ✓
  - `src/api/dashboards.js` ✓

### ✓ Variables de Entorno

- [x] `.env.example` - Creado con documentación
- [x] `.env.local` - Configurado para desarrollo local
- [x] `.env.production` - Configurado para producción
- [x] `.gitignore` - Excluye `.env.local` (no sube secretos)

### ✓ Configuración de Vercel

- [x] `vercel.json` - Creado con configuración necesaria
  - Build command: `npm run build`
  - Framework: `vite`
  - Output: `dist`
  - Rewrites: Configurado para SPA

### ✓ Configuración del Proyecto

- [x] `package.json` - Scripts correctos (dev, build, preview)
- [x] `vite.config.js` - Configuración básica válida
- [x] `tailwind.config.js` - Presente
- [x] `postcss.config.js` - Presente
- [x] `index.html` - Punto de entrada correcto

## 🚀 Pasos Finales para Desplegar

### 1. Verificar localmente
```bash
cd frontend
npm install
npm run build
npm run preview
```

### 2. Commit de cambios
```bash
git add .
git commit -m "Fix: Prepare frontend for Vercel deployment"
git push
```

### 3. En Vercel Dashboard

1. Crear nuevo proyecto: https://vercel.com/new
2. Importar repositorio
3. Configurar:
   - Root Directory: `./frontend`
   - Build Command: `npm run build`
   - Environment Variables:
     ```
     VITE_API_BASE_URL = https://prodesal-backend.onrender.com/api/v1
     ```
4. Deploy

### 4. Verificar despliegue
- [ ] Frontend carga correctamente
- [ ] Login funciona (conecta con el backend)
- [ ] Endpoints responden correctamente
- [ ] Tokens se renuevan correctamente
- [ ] Errores 401 se manejan correctamente

## 🔍 Problemas Comunes y Soluciones

### Error: "API fetch failed" o "CORS"
- **Causa**: URL de API incorrecta o variable de entorno no configurada
- **Solución**: Verifica la variable `VITE_API_BASE_URL` en Vercel → Settings → Environment Variables

### Error: "Cannot find module"
- **Causa**: Dependencias no instaladas
- **Solución**: Vercel debería ejecutar `npm install` automáticamente

### Error: "404 Not Found" en rutas
- **Causa**: SPA no está configurada correctamente
- **Solución**: Verifica `vercel.json` con rewrites hacia `/`

### Tokens expirados en producción
- **Causa**: Desincronización de relojes o configuración de CORS
- **Solución**: El interceptor maneja renovación automática de tokens

## 📞 Soporte

Si tienes problemas:
1. Revisa los logs en Vercel Dashboard
2. Comprueba la consola del navegador (F12)
3. Verifica que el backend esté funcionando: https://prodesal-backend.onrender.com
4. Compara variables de entorno entre Vercel y desarrollo local

---

**Última actualización**: 24 de marzo de 2026
**Estado**: ✅ Listo para desplegar
