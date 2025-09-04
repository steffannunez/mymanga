import express from 'express';
import fs from 'fs';
import path from 'path';
import cors from 'cors';
import { fileURLToPath } from 'url';
import config from './config.js';

// Obtener __dirname en ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = config.server.port;

// Permitir peticiones desde el frontend
app.use(cors({
  origin: config.cors.origin,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type']
}));


// Endpoint de prueba
app.get('/test', (req, res) => {
  res.json({ message: 'Servidor funcionando correctamente' });
});


// Endpoint para listar imágenes en /pages
app.get('/api/images', (req, res) => {
  const pagesDir = path.join(__dirname, config.paths.pagesDir);
  fs.readdir(pagesDir, (err, files) => {
    if (err) {
      return res.status(500).json({ error: 'No se pudo leer el directorio de páginas' });
    }
    // Filtra solo archivos de imagen usando configuración
    const imageExtensions = config.files.allowedImageTypes.map(ext => `.${ext}`);
    const images = files
      .filter(file => {
        const ext = path.extname(file).toLowerCase();
        return imageExtensions.includes(ext);
      })
      .sort() // Ordenar alfabéticamente
      .map((file, index) => ({
        id: index + 1,
        name: file,
        url: `/${config.paths.pagesDir}/${file}`,
        path: path.join(pagesDir, file)
      }));
    res.json(images);
  });
});

// Sirve archivos estáticos de /pages
app.use(`/${config.paths.pagesDir}`, express.static(path.join(__dirname, config.paths.pagesDir)));

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});