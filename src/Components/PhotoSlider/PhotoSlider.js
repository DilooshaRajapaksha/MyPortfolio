'use client';
import { useState, useEffect } from 'react';
import styles from './PhotoSlider.module.css';
import { photos } from '../../data/gallery';

// my own photo comes first, then the pictures from the gallery
const slides = [{ src: '/DCR.jpg', caption: '' }, ...photos];

export default function PhotoSlider() {
  const [current, setCurrent] = useState(0);

  // go to the next picture after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrent((current + 1) % slides.length);
    }, 5000);
    return () => clearTimeout(timer);
  }, [current]);

  return (
    <div className={styles.photoWrap}>
      <div className={styles.frame}>
        {slides.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.caption || 'Diloosha Rajapaksha'}
            className={`${styles.slide} ${index === current ? styles.active : ''}`}
          />
        ))}

        {slides[current].caption && (
          <p className={styles.caption}>{slides[current].caption}</p>
        )}

        <div className={styles.dots}>
          {slides.map((slide, index) => (
            <button
              key={slide.src}
              aria-label={`Show picture ${index + 1}`}
              className={index === current ? styles.dotActive : ''}
              onClick={() => setCurrent(index)}
            ></button>
          ))}
        </div>
      </div>
    </div>
  );
}
