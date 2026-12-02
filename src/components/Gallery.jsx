import { useState } from 'react';
import { gallery } from '../data/portfolio.js';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import SectionHeader from './SectionHeader.jsx';
import Lightbox from './Lightbox.jsx';
import './Gallery.css';

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const closeLightbox = () => setActiveIndex(null);

  const showPrev = () =>
    setActiveIndex((current) =>
      current === null ? current : (current - 1 + gallery.length) % gallery.length
    );

  const showNext = () =>
    setActiveIndex((current) =>
      current === null ? current : (current + 1) % gallery.length
    );

  return (
    <section id="gallery" className="section">
      <div className="container">
        <SectionHeader
          index="06"
          label="Gallery"
          title="Potongan cerita"
          lead="Beberapa momen dan karya yang aku simpan sebagai bagian dari perjalanan."
        />

        <div className="gallery__grid">
          {gallery.map((item, index) => (
            <Reveal
              key={item.src}
              className="gallery__item"
              delay={(index % 3) * 60}
            >
              <button
                type="button"
                className="gallery__button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Buka foto: ${item.caption}`}
              >
                <img src={item.src} alt={item.caption} loading="lazy" />
                <span className="gallery__index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="gallery__overlay">
                  <span className="gallery__caption">{item.caption}</span>
                  <span className="gallery__open">
                    <Icon name="arrow-up-right" size={16} />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {activeIndex !== null && (
        <Lightbox
          items={gallery}
          index={activeIndex}
          onClose={closeLightbox}
          onPrev={showPrev}
          onNext={showNext}
        />
      )}
    </section>
  );
}
