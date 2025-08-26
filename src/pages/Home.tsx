import { useEffect, useState } from 'react';
import PDFUpload from '../components/PDFUpload';
import FlipbookList from '../components/FlipbookList';

export interface Flipbook {
  id: string;
  name: string;
  file: string;
}

export default function Home() {
  const [flipbooks, setFlipbooks] = useState<Flipbook[]>([]);
  const [loading, setLoading] = useState(true);
  const [showUpload, setShowUpload] = useState(false);

  useEffect(() => {
    fetch('/api/flipbooks')
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then(data => {
        setFlipbooks(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching flipbooks:', error);
        setLoading(false);
        // Intentar con la URL directa del backend como fallback
        fetch('http://localhost:3002/api/flipbooks')
          .then(res => res.json())
          .then(data => {
            setFlipbooks(data);
          })
          .catch(err => {
            console.error('Fallback also failed:', err);
          });
      });
  }, []);

  const handleUpload = (file: File) => {
    setFlipbooks(prev => [
      ...prev,
      { id: prev.length + 1 + '', name: file.name, file: file.name }
    ]);
  };

  if (loading) return <div>Cargando...</div>;

  return (
    <div>
      <h1>Resiliente Manga</h1>
      {showUpload && <PDFUpload onUpload={handleUpload} onClose={() => setShowUpload(false)} />}
      <div className='container'>
        <FlipbookList flipbooks={flipbooks} onShowUpload={() => setShowUpload(true)} />
      </div>
      
    </div>
  );
}