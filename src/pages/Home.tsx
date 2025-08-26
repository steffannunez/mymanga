import { useEffect, useState } from 'react';
import PDFUpload from '../components/PDFUpload';
import FlipbookList from '../components/FlipbookList';
import { flipbookService, type Flipbook } from '../services/flipbookService';

export default function Home() {
  const [flipbooks, setFlipbooks] = useState<Flipbook[]>([]);
  const [loading, setLoading] = useState(true);
  const [showUpload, setShowUpload] = useState(false);

  const loadFlipbooks = async () => {
    try {
      const data = await flipbookService.getFlipbooks();
      setFlipbooks(data);
    } catch (error) {
      console.error('Error al cargar flipbooks:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFlipbooks();
  }, []);

  const handleUpload = async (_file: File) => {
    try {
      await loadFlipbooks(); // Recargar la lista después de subir
    } catch (error) {
      console.error('Error al actualizar lista:', error);
    }
  };

  if (loading) return <div>Cargando...</div>;

  return (
    <div>
      <h1>Resiliente Manga</h1>
      {showUpload && <PDFUpload onUpload={handleUpload} onClose={() => setShowUpload(false)} />}
      <div className='container'>
        <FlipbookList 
          flipbooks={flipbooks} 
          onShowUpload={() => setShowUpload(true)} 
          onRefresh={loadFlipbooks}
        />
      </div>
      
    </div>
  );
}