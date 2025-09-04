import { useState, useRef } from 'react';
import ImageCarousel from '../components/ImageCarousel';

export default function Home() {
  const [showImageCarousel, setShowImageCarousel] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  return (
    <div>
      <h1>Resiliente Manga</h1>
      
      {/* Carrusel horizontal de portadas */}
      <div className="carousel-controls">
        <button onClick={scrollLeft} className="carousel-btn" title="Anterior">
          ‹
        </button>
        <button onClick={scrollRight} className="carousel-btn" title="Siguiente">
          ›
        </button>
      </div>
      
      <div className="portadas-carousel" ref={carouselRef}>
        <div className="portada-item">
          <img 
            src="/src/assets/portada1.jpeg" 
            alt="Portada Capítulo 1"
            className="cover-image"
          />
          <div className="cover-overlay">
            Capítulo 1
          </div>
        </div>
        
        <div className="portada-item">
          <img 
            src="/src/assets/portada2.jpeg" 
            alt="Portada Capítulo 2"
            className="cover-image"
          />
          <div className="cover-overlay">
            Capítulo 2
          </div>
        </div>
        
        {/* Puedes agregar más portadas aquí */}
        <div className="portada-item">
          <img 
            src="/src/assets/portada3.png" 
            alt="Portada Capítulo 3"
            className="cover-image"
          />
          <div className="cover-overlay">
            Capítulo 3
          </div>
        </div>
        
        <div className="portada-item">
          <img 
            src="/src/assets/portada4.jpeg" 
            alt="Portada Capítulo 4"
            className="cover-image"
          />
          <div className="cover-overlay">
            Capítulo 4
          </div>
        </div>
      </div>
      
      {showImageCarousel && <ImageCarousel onClose={() => setShowImageCarousel(false)} />}
      
      <div className="main-content">
        <h2 className="subtitle">Visualizador de Imágenes</h2>
        <button 
          onClick={() => setShowImageCarousel(true)}
          className="primary-button"
        >
          Ver Capítulo
        </button>
      </div>
    </div>
  );
}