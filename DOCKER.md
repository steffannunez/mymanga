# Docker Setup para MyManga

Este proyecto está configurado para ejecutarse completamente en contenedores Docker, facilitando el desarrollo y despliegue.

## Requisitos

- Docker Desktop instalado
- Docker Compose instalado
- Al menos 4GB de RAM disponible

## Estructura de Contenedores

### Frontend (React + Vite)
- **Puerto:** 5174 (externo) -> 5173 (interno)
- **Comando:** `npm run dev -- --host 0.0.0.0`
- **Volúmenes:** Código fuente montado para hot reload

### Backend (Express)
- **Puerto:** 3002 (externo) -> 3002 (interno)
- **Comando:** `node server.cjs`
- **Volúmenes:** Código fuente y carpeta `archives/` montados

## Comandos Rápidos

### Usando el script de conveniencia
```bash
# Dar permisos de ejecución (solo la primera vez)
chmod +x docker-scripts.sh

# Construir imágenes
./docker-scripts.sh build

# Iniciar servicios
./docker-scripts.sh up

# Detener servicios
./docker-scripts.sh down

# Ver logs
./docker-scripts.sh logs
```

### Usando Docker Compose directamente
```bash
# Construir e iniciar
docker-compose up --build

# Ejecutar en segundo plano
docker-compose up -d

# Detener servicios
docker-compose down

# Ver logs
docker-compose logs -f
```

## Desarrollo

### Hot Reload
Los volúmenes están configurados para que los cambios en el código se reflejen automáticamente:

- **Frontend:** Los cambios en `src/` se recargan automáticamente
- **Backend:** Los cambios en `server.cjs` requieren reiniciar el contenedor

### Acceso a los servicios
- **Frontend:** http://localhost:5174
- **Backend:** http://localhost:3002
- **API:** http://localhost:3002/api/flipbooks

### Shell en contenedores
```bash
# Acceder al shell del frontend
./docker-scripts.sh shell

# Acceder al shell del backend
./docker-scripts.sh backend-shell
```

## Gestión de Archivos

### Subir PDFs
Los archivos PDF se guardan en la carpeta `archives/` que está montada como volumen, por lo que:

- Los archivos persisten entre reinicios de contenedores
- Los archivos son accesibles desde el host
- Los cambios se reflejan inmediatamente

### Limpiar archivos
```bash
# Eliminar archivos PDF
rm -rf archives/*

# Limpiar contenedores e imágenes
./docker-scripts.sh clean
```

## Troubleshooting

### Puerto ya en uso
Si los puertos 5174 o 3002 están ocupados:
```bash
# Ver qué está usando los puertos
  netstat -tulpn | grep :5174
  netstat -tulpn | grep :3002

# O modificar puertos en docker-compose.yml
```

### Problemas de permisos
```bash
# En Linux/Mac, asegurar permisos correctos
sudo chown -R $USER:$USER archives/
chmod 755 archives/
```

### Contenedor no inicia
```bash
# Ver logs detallados
docker-compose logs

# Reconstruir imágenes
docker-compose build --no-cache
```

### Problemas de red
```bash
# Verificar red Docker
docker network ls
docker network inspect mymanga_mymanga-network
```

## Variables de Entorno

Puedes crear un archivo `.env` para configurar variables:

```env
NODE_ENV=development
PORT=3002
FRONTEND_PORT=5173
BACKEND_PORT=3002
```

## Producción

Para producción, considera usar:

1. **Dockerfile** (sin .dev) - Optimizado para producción
2. **Multi-stage builds** - Para reducir tamaño de imagen
3. **Nginx** - Como proxy reverso
4. **Volúmenes persistentes** - Para almacenamiento de archivos

### Ejemplo de docker-compose.prod.yml
```yaml
version: '3.8'
services:
  frontend:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "80:80"
    volumes:
      - ./archives:/app/archives
    environment:
      - NODE_ENV=production
```

## Comandos Útiles

```bash
# Ver estado de contenedores
docker-compose ps

# Reiniciar un servicio específico
docker-compose restart frontend

# Ejecutar comando en contenedor
docker-compose exec frontend npm run build

# Ver uso de recursos
docker stats

# Limpiar todo
docker system prune -a
```
