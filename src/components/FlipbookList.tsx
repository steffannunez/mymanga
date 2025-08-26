import type { Flipbook } from '../services/flipbookService';
import { useState } from 'react';
import FlipbookViewer from './FlipbookViewer';
import { flipbookService } from '../services/flipbookService';

interface FlipbookListProps {
  flipbooks: Flipbook[];
  onShowUpload?: () => void;
  onRefresh?: () => void;
}

export default function FlipbookList({ flipbooks, onShowUpload, onRefresh }: FlipbookListProps) {
  const [selected, setSelected] = useState<Flipbook | null>(null);

  const handleDelete = async (filename: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este archivo?')) {
      try {
        await flipbookService.deleteFlipbook(filename);
        alert('Archivo eliminado correctamente');
        // Actualizar la lista
        if (onRefresh) {
          onRefresh();
        } else {
          window.location.reload();
        }
      } catch (error) {
        console.error('Error al eliminar:', error);
        alert(`Error al eliminar el archivo: ${error instanceof Error ? error.message : 'Error desconocido'}`);
      }
    }
  };

  return (
    <div>
      <h2>Capítulos</h2>
      {onShowUpload && <button onClick={onShowUpload}>Subir Nuevo Capítulo</button>}
      <ul>
        {flipbooks.map(fb => (
          <li key={fb.id} style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '10px',
            marginBottom: '5px'
          }}>
            <button onClick={() => setSelected(fb)}>{fb.name}</button>
            <button
              onClick={() => handleDelete(fb.name)}
              style={{
                width: '25px',
                height: '25px',
                border: 'none',
                borderRadius: '50%',
                backgroundColor: '#ff4444',
                color: 'white',
                fontSize: '12px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 1px 3px rgba(0,0,0,0.2)'
              }}
              title="Eliminar archivo"
            >
              🗑️
            </button>
          </li>
        ))}
      </ul>
      {selected && (
        <div
            style={{
            marginTop: 20,
            marginLeft: "-150%",
            display: "flex",
            justifyContent: "center", // centra horizontal
            justifyItems: "center", // centra vertical
            width: "300%", // toda la pantalla
            }}
        >
            <div>
            <h3>Visualizando: {selected.name}</h3>
            <FlipbookViewer file={selected.file} flipbookId={selected.id} />
            </div>
        </div>
        )}
    </div>
  );
}