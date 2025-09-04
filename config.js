// Configuración de la aplicación
export default {
  // Configuración del servidor
  server: {
    port: process.env.PORT || 3002,
    nodeEnv: process.env.NODE_ENV || 'development'
  },

  // Configuración del frontend
  frontend: {
    apiUrl: process.env.VITE_API_URL || 'http://localhost:3002',
    frontendUrl: process.env.VITE_FRONTEND_URL || 'http://localhost:5173'
  },

  // Configuración de CORS
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173'
  },

  // Rutas de archivos
  paths: {
    pagesDir: process.env.PAGES_DIR || 'pages',
    archivesDir: process.env.ARCHIVES_DIR || 'archives'
  },

  // Configuración de archivos
  files: {
    maxFileSize: process.env.MAX_FILE_SIZE || '50MB',
    allowedImageTypes: (process.env.ALLOWED_IMAGE_TYPES || 'jpg,jpeg,png,gif,bmp,webp').split(','),
    allowedPdfTypes: (process.env.ALLOWED_PDF_TYPES || 'pdf').split(',')
  },

  // Configuración de la base de datos (para futuras implementaciones)
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 27017,
    name: process.env.DB_NAME || 'mymanga',
    user: process.env.DB_USER || '',
    password: process.env.DB_PASSWORD || ''
  },

  // Configuración de seguridad
  security: {
    jwtSecret: process.env.JWT_SECRET || 'your-secret-key-here',
    sessionSecret: process.env.SESSION_SECRET || 'your-session-secret-here'
  }
};
