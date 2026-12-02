import { useEffect, useRef } from 'react';
import Icon from './Icon.jsx';
import './Lightbox.css';

export default function Lightbox({ items, index, onClose, onPrev, onNext }) {
  const closeRef = useRef(null);
  const item = items[index];

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Galeri foto"
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        className="lightbox__close"
        aria-label="Tutup galeri"
        onClick={(event) => {
          event.stopPropagation();
          onClose();
        }}
      >
        <Icon name="close" size={22} />
      </button>

      <button
        type="button"
        className="lightbox__nav lightbox__nav--prev"
        aria-label="Foto sebelumnya"
        onClick={(event) => {
          event.stopPropagation();
          onPrev();
        }}
      >
        <Icon name="chevron-left" size={24} />
      </button>

      <figure
        className="lightbox__content"
        onClick={(event) => event.stopPropagation()}
      >
        <img src={item.src} alt={item.caption} />
        <figcaption>
          <span>{item.caption}</span>
          <span className="lightbox__count">
            {index + 1} / {items.length}
          </span>
        </figcaption>
      </figure>

      <button
        type="button"
        className="lightbox__nav lightbox__nav--next"
        aria-label="Foto berikutnya"
        onClick={(event) => {
          event.stopPropagation();
          onNext();
        }}
      >
        <Icon name="chevron-right" size={24} />
      </button>
    </div>
  );
}
