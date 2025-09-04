// Configuración del frontend
export const config = {
  // URL de la API del backend
  apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:3002',
  
  // URL del frontend
  frontendUrl: import.meta.env.VITE_FRONTEND_URL || 'http://localhost:5173',
  
  // Configuración de archivos
  files: {
    maxFileSize: import.meta.env.VITE_MAX_FILE_SIZE || '50MB',
    allowedImageTypes: (import.meta.env.VITE_ALLOWED_IMAGE_TYPES || 'jpg,jpeg,png,gif,bmp,webp').split(','),
    allowedPdfTypes: (import.meta.env.VITE_ALLOWED_PDF_TYPES || 'pdf').split(',')
  },
  
  // Configuración de la aplicación
  app: {
    name: 'Resiliente Manga',
    version: '1.0.0',
    description: 'Visualizador de imágenes de manga'
  },
  
  // Configuración de rutas
  paths: {
    pagesDir: import.meta.env.VITE_PAGES_DIR || 'pages',
    archivesDir: import.meta.env.VITE_ARCHIVES_DIR || 'archives'
  }
};

// Función helper para construir URLs de la API
export const buildApiUrl = (endpoint: string): string => {
  return `${config.apiUrl}${endpoint}`;
};

// Función helper para construir URLs de archivos
export const buildFileUrl = (filePath: string): string => {
  // Remover barra inicial si existe para evitar doble barra
  const cleanPath = filePath.startsWith('/') ? filePath.slice(1) : filePath;
  return `${config.apiUrl}/${cleanPath}`;
};
