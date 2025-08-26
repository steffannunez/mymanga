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
      .then(res => res.json())
      .then(data => {
        setFlipbooks(data);
        setLoading(false);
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