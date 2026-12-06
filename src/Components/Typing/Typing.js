'use client';
import { useState, useEffect } from 'react';

const words = [
  'Full-Stack Developer',
  'IoT & Embedded Builder',
  'AI Explorer',
  'Computer Science Undergraduate',
];

export default function Typing() {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(words[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    // no animation if the user turned it off in their system
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const word = words[wordIndex];
    let delay = deleting ? 40 : 80;
    if (!deleting && text === word) delay = 1800; // wait when the word is finished
    if (deleting && text === '') delay = 300;

    const timer = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === '') {
        setDeleting(false);
        setWordIndex((wordIndex + 1) % words.length);
      } else if (deleting) {
        setText(word.slice(0, text.length - 1));
      } else {
        setText(word.slice(0, text.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, wordIndex]);

  return (
    <span>
      {text}
      <span className="cursor"></span>
    </span>
  );
}
