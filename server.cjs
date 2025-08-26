const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Permitir peticiones desde el frontend
app.use(cors({
  origin: 'http://localhost:5173', // URL del frontend de Vite
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type']
}));

// Configuración de almacenamiento para Multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, 'archives'));
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  }
});
const upload = multer({ storage });

// Endpoint de prueba
app.get('/test', (req, res) => {
  res.json({ message: 'Servidor funcionando correctamente' });
});

// Endpoint para subir PDF
app.post('/upload', upload.single('pdf'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No se subió ningún archivo' });
  }
  res.json({ message: 'Archivo subido correctamente', filename: req.file.originalname });
});

// Endpoint para listar PDFs en /archives
app.get('/api/flipbooks', (req, res) => {
  const archivesDir = path.join(__dirname, 'archives');
  fs.readdir(archivesDir, (err, files) => {
    if (err) {
      return res.status(500).json({ error: 'No se pudo leer el directorio' });
    }
    // Filtra solo archivos PDF
    const pdfs = files
      .filter(file => file.toLowerCase().endsWith('.pdf'))
      .map(file => ({
        id: file.replace(/\.pdf$/i, ''),
        name: file,
        file: `/archives/${file}`,
      }));
    res.json(pdfs);
  });
});

// Endpoint para eliminar PDF
app.delete('/api/flipbooks/:filename', (req, res) => {
  try {
    const filename = decodeURIComponent(req.params.filename);
    const filePath = path.join(__dirname, 'archives', filename);
    
    console.log('Intentando eliminar archivo:', filename);
    console.log('Ruta completa:', filePath);
    
    // Verificar que el archivo existe
    if (!fs.existsSync(filePath)) {
      console.log('Archivo no encontrado:', filePath);
      return res.status(404).json({ error: 'Archivo no encontrado' });
    }
    
    // Eliminar el archivo
    fs.unlink(filePath, (err) => {
      if (err) {
        console.error('Error al eliminar archivo:', err);
        return res.status(500).json({ error: 'Error al eliminar el archivo: ' + err.message });
      }
      console.log('Archivo eliminado correctamente:', filename);
      res.json({ message: 'Archivo eliminado correctamente' });
    });
  } catch (error) {
    console.error('Error en endpoint de eliminación:', error);
    res.status(500).json({ error: 'Error interno del servidor: ' + error.message });
  }
});

// Sirve archivos estáticos de /archives
app.use('/archives', express.static(path.join(__dirname, 'archives')));

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});