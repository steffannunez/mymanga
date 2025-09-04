# Configuración de Variables de Entorno

Este proyecto utiliza variables de entorno para manejar configuraciones sensibles y específicas del entorno.

## Archivos de Configuración

### 1. Crear archivo `.env` en la raíz del proyecto

Crea un archivo `.env` en la raíz del proyecto con el siguiente contenido:

```env
# Configuración del servidor
PORT=3002
NODE_ENV=development

# Configuración del frontend
VITE_API_URL=http://localhost:3002
VITE_FRONTEND_URL=http://localhost:5173

# Configuración de CORS
CORS_ORIGIN=http://localhost:5173

# Rutas de archivos
PAGES_DIR=pages
ARCHIVES_DIR=archives

# Configuración de la base de datos (para futuras implementaciones)
# DB_HOST=localhost
# DB_PORT=27017
# DB_NAME=mymanga
# DB_USER=
# DB_PASSWORD=

# Configuración de seguridad
# JWT_SECRET=your-secret-key-here
# SESSION_SECRET=your-session-secret-here

# Configuración de archivos
MAX_FILE_SIZE=50MB
ALLOWED_IMAGE_TYPES=jpg,jpeg,png,gif,bmp,webp
ALLOWED_PDF_TYPES=pdf
```

### 2. Variables de Entorno Disponibles

#### Servidor (Backend)
- `PORT`: Puerto del servidor (default: 3002)
- `NODE_ENV`: Entorno de ejecución (development/production)
- `CORS_ORIGIN`: Origen permitido para CORS
- `PAGES_DIR`: Directorio de páginas/imágenes
- `ARCHIVES_DIR`: Directorio de archivos
- `MAX_FILE_SIZE`: Tamaño máximo de archivos
- `ALLOWED_IMAGE_TYPES`: Tipos de imagen permitidos
- `ALLOWED_PDF_TYPES`: Tipos de PDF permitidos

#### Frontend
- `VITE_API_URL`: URL de la API del backend
- `VITE_FRONTEND_URL`: URL del frontend
- `VITE_PAGES_DIR`: Directorio de páginas (frontend)
- `VITE_ARCHIVES_DIR`: Directorio de archivos (frontend)
- `VITE_MAX_FILE_SIZE`: Tamaño máximo de archivos (frontend)
- `VITE_ALLOWED_IMAGE_TYPES`: Tipos de imagen permitidos (frontend)
- `VITE_ALLOWED_PDF_TYPES`: Tipos de PDF permitidos (frontend)

## Configuración por Entorno

### Desarrollo
```env
NODE_ENV=development
PORT=3002
VITE_API_URL=http://localhost:3002
```

### Producción
```env
NODE_ENV=production
PORT=8080
VITE_API_URL=https://tu-dominio.com
CORS_ORIGIN=https://tu-dominio.com
```

## Seguridad

### Variables Sensibles
Las siguientes variables contienen información sensible y NO deben ser commitadas al repositorio:

- `JWT_SECRET`
- `SESSION_SECRET`
- `DB_PASSWORD`
- `DB_USER`

### Archivo .gitignore
Asegúrate de que tu archivo `.gitignore` incluya:

```gitignore
# Variables de entorno
.env
.env.local
.env.development.local
.env.test.local
.env.production.local
```

## Uso en el Código

### Backend (server.js)
```javascript
import config from './config.js';

// Usar configuración
const port = config.server.port;
const corsOrigin = config.cors.origin;
```

### Frontend (React)
```typescript
import { config, buildApiUrl } from './config';

// Usar configuración
const apiUrl = config.apiUrl;
const endpoint = buildApiUrl('/api/images');
```

## Instalación

1. Copia el contenido del archivo `.env` de ejemplo
2. Crea el archivo `.env` en la raíz del proyecto
3. Modifica los valores según tu entorno
4. Reinicia el servidor y el frontend

## Notas Importantes

- Las variables que empiezan con `VITE_` son accesibles en el frontend
- Las variables sin prefijo son solo para el backend
- Siempre usa valores por defecto en el código para mayor robustez
- Nunca commites archivos `.env` al repositorio
