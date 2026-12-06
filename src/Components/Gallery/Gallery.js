'use client';
import { useState, useEffect } from 'react';
import styles from './Gallery.module.css';
import Reveal from '../Reveal/Reveal';
import { photos } from '../../data/gallery';

export default function Gallery() {
  // index of the photo that is open, null when nothing is open
  const [current, setCurrent] = useState(null);

  function showNext() {
    setCurrent((current + 1) % photos.length);
  }

  function showPrev() {
    setCurrent((current - 1 + photos.length) % photos.length);
  }

  // keyboard keys while a photo is open
  useEffect(() => {
    if (current === null) return;

    function handleKey(e) {
      if (e.key === 'Escape') setCurrent(null);
      if (e.key === 'ArrowRight') setCurrent((c) => (c + 1) % photos.length);
      if (e.key === 'ArrowLeft') setCurrent((c) => (c - 1 + photos.length) % photos.length);
    }

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [current]);

  return (
    <section className="section" id="gallery">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Gallery</p>
          <h2 className="sectionTitle">Moments</h2>
          <p className="lead">
            Some pictures from competitions, events and the projects I worked on.
          </p>
        </Reveal>

        <div className={styles.grid}>
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              className={`${styles.tile} ${photo.wide ? styles.wide : ''}`}
              onClick={() => setCurrent(index)}
            >
              <img src={photo.src} alt={photo.caption || 'Gallery photo'} />
              {(photo.caption || photo.tag) && (
                <div className={styles.overlay}>
                  {photo.tag && <span className={styles.tag}>{photo.tag}</span>}
                  {photo.caption && <span className={styles.caption}>{photo.caption}</span>}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {current !== null && (
        <div className={styles.lightbox} onClick={() => setCurrent(null)}>
          <button className={styles.close} onClick={() => setCurrent(null)}>
            ✕
          </button>

          <button
            className={`${styles.arrow} ${styles.left}`}
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
          >
            ‹
          </button>

          <figure onClick={(e) => e.stopPropagation()}>
            <img src={photos[current].src} alt={photos[current].caption || 'Gallery photo'} />
            {photos[current].caption && <figcaption>{photos[current].caption}</figcaption>}
          </figure>

          <button
            className={`${styles.arrow} ${styles.right}`}
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
          >
            ›
          </button>
        </div>
      )}
    </section>
  );
}
