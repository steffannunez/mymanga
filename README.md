# MyManga - Lector de Manga

Una aplicación web para leer manga en formato PDF con una interfaz moderna y fácil de usar.

## Características

- 📚 Subir y leer archivos PDF de manga
- 🎨 Interfaz moderna y responsive
- 🐳 Configuración completa con Docker
- ⚡ Carga rápida con Vite
- 🔧 Desarrollado con React + TypeScript

## Tecnologías

- **Frontend:** React 19 + TypeScript + Vite
- **Backend:** Express.js + Node.js
- **PDF Viewer:** PDF.js
- **Contenedores:** Docker + Docker Compose
- **Estilos:** CSS personalizado

## Instalación y Desarrollo

### Opción 1: Con Docker (Recomendado)

#### Requisitos
- Docker Desktop instalado
- Docker Compose instalado

#### Comandos Rápidos
```bash
# Construir e iniciar servicios
docker-compose up --build

# O usar el script de conveniencia
chmod +x docker-scripts.sh
./docker-scripts.sh build
./docker-scripts.sh up
```

#### Acceso a la aplicación
- **Frontend:** http://localhost:5174
- **Backend:** http://localhost:3002

Para más detalles sobre Docker, consulta [DOCKER.md](./DOCKER.md).

### Opción 2: Desarrollo Local

#### Requisitos
- Node.js 18 o superior
- npm o yarn

#### Instalación
```bash
# Instalar dependencias
npm install

# Ejecutar frontend (puerto 5173)
npm run dev

# En otra terminal, ejecutar backend (puerto 3002)
node server.cjs
```

### Comandos Disponibles
```bash
npm run dev      # Servidor de desarrollo (frontend)
npm run build    # Construir para producción
npm run preview  # Previsualizar build de producción
npm run lint     # Ejecutar ESLint
```

## Estructura del Proyecto

```
├── src/
│   ├── components/          # Componentes React
│   │   ├── FlipbookList.tsx
│   │   ├── FlipbookViewer.tsx
│   │   └── PDFUpload.tsx
│   ├── pages/              # Páginas de la aplicación
│   │   ├── Home.tsx
│   │   └── FlipbookDetail.tsx
│   └── utils/              # Utilidades
│       └── pdfToImage.ts
├── archives/               # Archivos PDF subidos
├── server.cjs             # Servidor Express
├── Dockerfile             # Configuración Docker para producción
├── Dockerfile.dev         # Configuración Docker para desarrollo
├── docker-compose.yml     # Orquestación de contenedores
└── docker-scripts.sh      # Scripts de conveniencia
```

## Características Técnicas

- **Frontend:** React 19 con TypeScript y Vite
- **Backend:** Express.js con endpoints REST
- **Almacenamiento:** Archivos PDF en sistema de archivos
- **Contenedores:** Docker para desarrollo y producción
- **Hot Reload:** Cambios automáticos en desarrollo

## API Endpoints

- `GET /api/flipbooks` - Listar todos los PDFs
- `POST /upload` - Subir nuevo PDF
- `DELETE /api/flipbooks/:filename` - Eliminar PDF
- `GET /archives/:filename` - Descargar PDF

## Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request
