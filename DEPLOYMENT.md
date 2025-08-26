# Guía de Despliegue en Netlify

## Configuración Actual

Tu proyecto ha sido configurado para funcionar completamente en el frontend usando localStorage para almacenar los PDFs. Esto significa que:

- ✅ No necesitas un servidor backend
- ✅ Los PDFs se almacenan en el navegador del usuario
- ✅ Funciona perfectamente en Netlify (sitio estático)
- ✅ No necesitas Docker ni configuración compleja

## Pasos para Desplegar en Netlify

### Opción 1: Despliegue desde GitHub (Recomendado)

1. **Sube tu código a GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Configuración para Netlify"
   git branch -M main
   git remote add origin https://github.com/tu-usuario/tu-repositorio.git
   git push -u origin main
   ```

2. **Ve a [Netlify](https://netlify.com) y crea una cuenta**

3. **Haz clic en "New site from Git"**

4. **Conecta tu repositorio de GitHub**

5. **Configura el build:**
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
   - **Node version:** `18` (o la versión que uses)

6. **Haz clic en "Deploy site"**

### Opción 2: Despliegue Manual

1. **Construye tu proyecto localmente:**
   ```bash
   npm install
   npm run build
   ```

2. **Ve a [Netlify](https://netlify.com)**

3. **Arrastra la carpeta `dist` a la zona de drop de Netlify**

## Configuración Automática

El archivo `netlify.toml` ya está configurado con:
- Comando de build: `npm run build`
- Directorio de publicación: `dist`
- Redirecciones para SPA (Single Page Application)
- Headers CORS para archivos

## Diferencias con el Desarrollo Local

### Antes (con servidor):
- `npm run dev` - Frontend en puerto 5173
- `node server.cjs` - Backend en puerto 3001
- Los PDFs se guardaban en la carpeta `archives/`

### Ahora (Netlify):
- Solo frontend estático
- Los PDFs se guardan en localStorage del navegador
- No necesitas ejecutar ningún servidor

## Limitaciones

- Los PDFs solo están disponibles en el navegador donde se subieron
- El almacenamiento está limitado por el localStorage del navegador (~5-10MB)
- Los datos se pierden si el usuario limpia su navegador

## Próximos Pasos (Opcional)

Si quieres persistencia de datos, considera:
1. **Firebase Storage** - Para almacenar PDFs en la nube
2. **Supabase** - Base de datos y almacenamiento
3. **Vercel + API Routes** - Para funciones serverless
4. **Railway/Render** - Para desplegar el servidor backend

## Comandos Útiles

```bash
# Desarrollo local (solo frontend ahora)
npm run dev

# Construir para producción
npm run build

# Previsualizar build de producción
npm run preview
```

## Solución de Problemas

### Error de build en Netlify
- Verifica que Node.js 18 esté configurado
- Revisa los logs de build en Netlify
- Asegúrate de que todas las dependencias estén en `package.json`

### PDFs no se cargan
- Verifica que el PDF no sea muy grande (>5MB)
- Revisa la consola del navegador para errores
- Asegúrate de que el PDF sea válido

### Problemas de CORS
- El archivo `netlify.toml` ya incluye headers CORS
- Si persisten, verifica la configuración de redirecciones
