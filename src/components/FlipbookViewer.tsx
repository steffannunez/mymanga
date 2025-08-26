import { pdfjs } from 'react-pdf';
import 'pdfjs-dist/web/pdf_viewer.css';
import { useState, useEffect } from 'react';
import { flipbookService } from '../services/flipbookService';

// Configura la ruta del worker de PDF.js
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

interface FlipbookViewerProps {
  file: string; // URL del PDF o ID del flipbook
  flipbookId?: string; // ID del flipbook para obtener datos del localStorage
}

export default function FlipbookViewer({ file, flipbookId }: FlipbookViewerProps) {
  const [pdfUrl, setPdfUrl] = useState<string>('');

  useEffect(() => {
    const loadPDF = async () => {
      if (flipbookId) {
        // Si tenemos un ID, obtener los datos del localStorage
        const flipbook = await flipbookService.getFlipbook(flipbookId);
        if (flipbook?.data) {
          setPdfUrl(flipbook.data);
        }
      } else {
        // Si no tenemos ID, usar la URL directamente
        setPdfUrl(file);
      }
    };

    loadPDF();
  }, [file, flipbookId]);

  if (!pdfUrl) {
    return <div>Cargando PDF...</div>;
  }

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        width: '200%',
        minHeight: '800px',
      }}
    >
      <iframe
        src={pdfUrl}
        width="100%"
        height="800px"
        style={{ border: 'none', boxShadow: '0 0 16px #0002', background: '#fff' }}
        title="Visualizador PDF"
      />
    </div>
  );
}