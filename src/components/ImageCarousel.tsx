import { useState, useEffect } from 'react';
import { buildApiUrl, buildFileUrl } from '../config';

export interface ImageData {
  id: number;
  name: string;
  url: string;
  path: string;
}

interface ImageCarouselProps {
  onClose?: () => void;
}

export default function ImageCarousel({ onClose }: ImageCarouselProps) {
  const [images, setImages] = useState<ImageData[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchImages();
  }, []);

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      switch (event.key) {
        case 'ArrowLeft':
          goToPrevious();
          break;
        case 'ArrowRight':
          goToNext();
          break;
        case 'Escape':
          if (onClose) onClose();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [images.length, onClose]);

  const fetchImages = async () => {
    try {
      setLoading(true);
      const response = await fetch(buildApiUrl('/api/images'));
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setImages(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching images:', err);
      setError('Error al cargar las imágenes');
    } finally {
      setLoading(false);
    }
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goToImage = (index: number) => {
    setCurrentIndex(index);
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '400px',
        fontSize: '18px'
      }}>
        Cargando imágenes...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '400px',
        color: 'red',
        fontSize: '18px'
      }}>
        {error}
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '400px',
        fontSize: '18px'
      }}>
        No hay imágenes disponibles
      </div>
    );
  }

  const currentImage = images[currentIndex];

  return (
    <div className="carousel-overlay">
      {/* Header con controles */}
      <div className="carousel-header">
        <h2 className="carousel-title">
          {currentImage.name} ({currentIndex + 1} de {images.length})
        </h2>
        {onClose && (
          <button
            onClick={onClose}
            className="carousel-close-btn"
          >
            ✕
          </button>
        )}
      </div>

      {/* Imagen principal */}
      <div className="carousel-image-container">
        <img
          src={buildFileUrl(currentImage.url)}
          alt={currentImage.name}
          className="carousel-image"
        />
      </div>

      {/* Controles de navegación */}
      <button
        onClick={goToPrevious}
        className="carousel-nav-btn prev"
      >
        ‹‹
      </button>

      <button
        onClick={goToNext}
        className="carousel-nav-btn next"
      >
        ››
      </button>

      {/* Miniaturas en la parte inferior */}
      <div className="carousel-thumbnails">
        {images.map((image, index) => (
          <img
            key={image.id}
            src={buildFileUrl(image.url)}
            alt={image.name}
            onClick={() => goToImage(index)}
            className={`carousel-thumbnail ${index === currentIndex ? 'active' : ''}`}
          />
        ))}
      </div>

      {/* Controles de teclado */}
      <div className="carousel-instructions">
        Usa las flechas ← → o haz clic en las miniaturas para navegar
      </div>
    </div>
  );
}
