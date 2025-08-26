import type { Flipbook } from '../pages/Home';
import { useState } from 'react';
import FlipbookViewer from './FlipbookViewer';

interface FlipbookListProps {
  flipbooks: Flipbook[];
  onShowUpload?: () => void;
}

export default function FlipbookList({ flipbooks, onShowUpload }: FlipbookListProps) {
  const [selected, setSelected] = useState<Flipbook | null>(null);

  const handleDelete = async (filename: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este archivo?')) {
      try {
        console.log('Eliminando archivo:', filename);
        const encodedFilename = encodeURIComponent(filename);
        console.log('Nombre codificado:', encodedFilename);
        
        const url = `http://localhost:3002/api/flipbooks/${encodedFilename}`;
        console.log('URL de la petición:', url);
        
        const response = await fetch(url, {
          method: 'DELETE',
        });
        
        console.log('Respuesta del servidor:', response.status, response.statusText);
        
        if (response.ok) {
          const result = await response.json();
          console.log('Resultado:', result);
          alert('Archivo eliminado correctamente');
          // Recargar la página para actualizar la lista
          window.location.reload();
        } else {
          const errorData = await response.json();
          console.error('Error del servidor:', errorData);
          alert(`Error al eliminar el archivo: ${errorData.error || 'Error desconocido'}`);
        }
      } catch (error) {
        console.error('Error de red:', error);
        alert(`Error de conexión: ${error instanceof Error ? error.message : 'Error desconocido'}`);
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
            <FlipbookViewer file={selected.file} />
            </div>
        </div>
        )}
    </div>
  );
}