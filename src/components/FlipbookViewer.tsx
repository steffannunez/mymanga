import { useEffect, useState } from 'react';
import HTMLFlipBook from 'react-pageflip';
import { pdfjs } from 'react-pdf';
import 'pdfjs-dist/web/pdf_viewer.css';

// Configura la ruta del worker de PDF.js
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

interface FlipbookViewerProps {
  file: string; // URL del PDF
}

export default function FlipbookViewer({ file }: FlipbookViewerProps) {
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
        src={file}
        width="100%"
        height="800px"
        style={{ border: 'none', boxShadow: '0 0 16px #0002', background: '#fff' }}
        title="Visualizador PDF"
      />
    </div>
  );
}