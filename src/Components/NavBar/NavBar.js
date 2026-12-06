'use client';
import { useEffect, useState } from 'react';
import styles from './NavBar.module.css';
import { profile } from '../../data/profile';

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // change the navbar background after scrolling a bit
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`${styles.navbar} ${scrolled || menuOpen ? styles.scrolled : ''}`}>
      <nav className={styles.inner}>
        <a href="#home" className={styles.logo} onClick={closeMenu}>
          <img src="/logo.svg" alt="DR logo" width="54" height="54" />
        </a>

        <ul className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
          <li><a href="#about" onClick={closeMenu}>About</a></li>
          <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
          <li><a href="#skills" onClick={closeMenu}>Skills</a></li>
          <li><a href="#journey" onClick={closeMenu}>Journey</a></li>
          <li><a href="#gallery" onClick={closeMenu}>Gallery</a></li>
          <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
          <li>
            <a href={profile.cv} download className={styles.cvLink}>CV</a>
          </li>
        </ul>

        <button className={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
        </button>
      </nav>
    </header>
  );
}
