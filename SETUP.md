# Configuración Final - MyManga

## 🎯 Resumen del Proyecto

MyManga es una aplicación web para leer manga en formato PDF con una configuración completa de Docker para desarrollo local.

## 🐳 Configuración Docker

### Archivos de Configuración
- `Dockerfile` - Imagen de producción
- `Dockerfile.dev` - Imagen de desarrollo
- `docker-compose.yml` - Orquestación de servicios
- `docker-scripts.sh` - Scripts para Linux/Mac
- `docker-scripts.ps1` - Scripts para Windows
- `.dockerignore` - Archivos excluidos del build

### Servicios
1. **Frontend** (React + Vite)
   - Puerto: 5174 (externo) → 5173 (interno)
   - Hot reload habilitado
   - Volúmenes montados para desarrollo

2. **Backend** (Express)
   - Puerto: 3002 (externo) → 3002 (interno)
   - API REST para gestión de PDFs
   - Volumen para carpeta `archives/`

## 🚀 Comandos Rápidos

### Windows (PowerShell)
```powershell
# Construir e iniciar
.\docker-scripts.ps1 build
.\docker-scripts.ps1 up

# Ver logs
.\docker-scripts.ps1 logs

# Detener servicios
.\docker-scripts.ps1 down
```

### Linux/Mac (Bash)
```bash
# Dar permisos y ejecutar
chmod +x docker-scripts.sh
./docker-scripts.sh build
./docker-scripts.sh up
```

### Docker Compose Directo
```bash
# Construir e iniciar
docker-compose up --build

# Ejecutar en segundo plano
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener
docker-compose down
```

## 🌐 Acceso a la Aplicación

- **Frontend:** http://localhost:5174
- **Backend:** http://localhost:3002
- **API:** http://localhost:3002/api/flipbooks

## 📁 Estructura del Proyecto

```
mymanga/
├── src/                    # Código fuente React
├── archives/              # PDFs subidos (volumen Docker)
├── server.cjs            # Servidor Express
├── Dockerfile            # Imagen de producción
├── Dockerfile.dev        # Imagen de desarrollo
├── docker-compose.yml    # Orquestación
├── docker-scripts.sh     # Scripts bash
├── docker-scripts.ps1    # Scripts PowerShell
├── DOCKER.md             # Documentación Docker
└── README.md             # Documentación general
```

## 🔧 Configuración Técnica

### Tecnologías
- **Frontend:** React 19 + TypeScript + Vite
- **Backend:** Express.js + Node.js 20
- **Contenedores:** Docker + Docker Compose
- **PDF Viewer:** PDF.js

### Puertos
- Frontend: 5174 (evita conflicto con desarrollo local)
- Backend: 3002 (evita conflicto con desarrollo local)

### Volúmenes
- Código fuente montado para hot reload
- Carpeta `archives/` persistente
- `node_modules` excluido del montaje

## 📝 API Endpoints

- `GET /api/flipbooks` - Listar PDFs
- `POST /upload` - Subir PDF
- `DELETE /api/flipbooks/:filename` - Eliminar PDF
- `GET /archives/:filename` - Descargar PDF

## 🛠️ Desarrollo

### Hot Reload
- ✅ Frontend: Cambios automáticos en `src/`
- ⚠️ Backend: Requiere reiniciar contenedor

### Debugging
```bash
# Ver logs en tiempo real
docker-compose logs -f

# Acceder al shell del frontend
docker-compose exec frontend sh

# Acceder al shell del backend
docker-compose exec backend sh
```

### Troubleshooting
- **Puertos ocupados:** Cambiar en `docker-compose.yml`
- **Permisos:** Verificar acceso a carpeta `archives/`
- **Node.js:** Usar versión 20+ para compatibilidad con Vite

## 🚀 Próximos Pasos

1. **Desarrollo:** Usar Docker para desarrollo local
2. **Testing:** Agregar tests unitarios e integración
3. **CI/CD:** Configurar pipeline de despliegue
4. **Producción:** Optimizar imágenes para producción
5. **Monitoreo:** Agregar logs y métricas

## 📚 Documentación

- [README.md](./README.md) - Documentación general
- [DOCKER.md](./DOCKER.md) - Guía completa de Docker
- [API Documentation] - Endpoints y uso

---

**¡Tu proyecto está listo para desarrollo con Docker! 🎉**
