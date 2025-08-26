# MyManga - Lector de Manga

Una aplicación web para leer manga en formato PDF con una interfaz moderna y fácil de usar.

## Características

- 📚 Subir y leer archivos PDF de manga
- 🎨 Interfaz moderna y responsive
- 💾 Almacenamiento local en el navegador
- ⚡ Carga rápida con Vite
- 🔧 Desarrollado con React + TypeScript

## Tecnologías

- **Frontend:** React 19 + TypeScript + Vite
- **PDF Viewer:** PDF.js
- **Estilos:** CSS personalizado
- **Despliegue:** Netlify (sitio estático)

## Instalación y Desarrollo

### Requisitos
- Node.js 18 o superior
- npm o yarn

### Instalación
```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/mymanga.git
cd mymanga

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
```

### Comandos Disponibles
```bash
npm run dev      # Servidor de desarrollo
npm run build    # Construir para producción
npm run preview  # Previsualizar build de producción
npm run lint     # Ejecutar ESLint
```

## Despliegue

Para desplegar en Netlify, consulta el archivo [DEPLOYMENT.md](./DEPLOYMENT.md) para instrucciones detalladas.

### Despliegue Rápido
1. Sube tu código a GitHub
2. Ve a [Netlify](https://netlify.com)
3. Conecta tu repositorio
4. Configura build: `npm run build`
5. ¡Listo!

## Estructura del Proyecto

```
src/
├── components/          # Componentes React
│   ├── FlipbookList.tsx
│   ├── FlipbookViewer.tsx
│   └── PDFUpload.tsx
├── pages/              # Páginas de la aplicación
│   ├── Home.tsx
│   └── FlipbookDetail.tsx
├── services/           # Servicios y lógica de negocio
│   └── flipbookService.ts
└── utils/              # Utilidades
    └── pdfToImage.ts
```

## Características Técnicas

- **Almacenamiento Local:** Los PDFs se guardan en localStorage del navegador
- **Sin Backend:** Aplicación completamente frontend
- **Responsive:** Funciona en móviles y desktop
- **PWA Ready:** Preparado para convertirse en PWA

## Limitaciones Actuales

- Los PDFs solo están disponibles en el navegador donde se subieron
- Límite de almacenamiento (~5-10MB por navegador)
- Los datos se pierden al limpiar el navegador

## Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request
