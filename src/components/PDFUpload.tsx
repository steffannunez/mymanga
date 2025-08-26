import { flipbookService } from '../services/flipbookService';

interface PDFUploadProps {
  onUpload: (file: File) => void;
  onClose?: () => void;
}

export default function PDFUpload({ onUpload, onClose }: PDFUploadProps) {
  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      try {
        // Usar el servicio local en lugar del backend
        await flipbookService.uploadPDF(file);
        onUpload(file);
      } catch (error) {
        console.error('Error al subir el archivo:', error);
        alert('Error al subir el archivo. Por favor, intenta de nuevo.');
      }
    }
  };

  return (
    <div style={{ position: 'relative' }}>
      {onClose && (
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '50%',
            right: '5px',
            transform: 'translateY(-50%)',
            width: '30px',
            height: '30px',
            border: 'none',
            borderRadius: '50%',
            backgroundColor: '#ff4444',
            color: 'white',
            fontSize: '18px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
          }}
          title="Cerrar"
        >
          ✕
        </button>
      )}
      <input type="file" accept="application/pdf" onChange={handleChange} />
    </div>
  );
}