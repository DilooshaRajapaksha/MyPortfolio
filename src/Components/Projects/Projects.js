'use client';
import { useState } from 'react';
import styles from './Projects.module.css';
import Reveal from '../Reveal/Reveal';
import { projects, filters } from '../../data/projects';

export default function Projects() {
  const [selected, setSelected] = useState('all');
  const [openCard, setOpenCard] = useState(null);

  const visibleProjects =
    selected === 'all' ? projects : projects.filter((p) => p.kind === selected);

  // makes the glow and the small tilt follow the mouse
  function handleMove(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mx', x + 'px');
    card.style.setProperty('--my', y + 'px');
    card.style.setProperty('--rx', (y / rect.height - 0.5) * -5 + 'deg');
    card.style.setProperty('--ry', (x / rect.width - 0.5) * 5 + 'deg');
  }

  function handleLeave(e) {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  }

  return (
    <section className="section" id="projects">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Projects</p>
          <h2 className="sectionTitle">Things I’ve built</h2>
          <p className="lead">
            Some are university work, some are team projects and some I made for
            myself. Click “Details” on a card to see what I did.
          </p>
        </Reveal>

        <div className={styles.filters}>
          {filters.map((f) => (
            <button
              key={f.key}
              data-kind={f.key}
              className={`${styles.filter} ${selected === f.key ? styles.on : ''}`}
              onClick={() => {
                setSelected(f.key);
                setOpenCard(null);
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {visibleProjects.map((p, index) => {
            const isOpen = openCard === p.title;
            return (
              <article
                key={p.title}
                data-kind={p.kind}
                className={`${styles.card} ${isOpen ? styles.open : ''}`}
                onMouseMove={handleMove}
                onMouseLeave={handleLeave}
              >
                <div className={styles.top}>
                  <span className={styles.index}>0{index + 1}</span>
                  <span className={styles.status}>{p.status}</span>
                </div>

                <h3 className={styles.title}>{p.title}</h3>
                <p className={styles.subtitle}>{p.subtitle}</p>
                <p className={styles.context}>{p.context}</p>
                <p className={styles.summary}>{p.summary}</p>

                <div className={styles.details}>
                  <ul>
                    {p.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>

                <ul className={styles.tech}>
                  {p.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>

                <div className={styles.actions}>
                  <button
                    className={styles.toggle}
                    onClick={() => setOpenCard(isOpen ? null : p.title)}
                  >
                    {isOpen ? 'Hide details −' : 'Details +'}
                  </button>

                  {p.links.code && (
                    <a href={p.links.code} target="_blank" rel="noopener noreferrer">
                      Code ↗
                    </a>
                  )}
                  {p.links.live && (
                    <a href={p.links.live} target="_blank" rel="noopener noreferrer">
                      Live ↗
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
