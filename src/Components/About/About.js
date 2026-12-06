import styles from './About.module.css';
import Reveal from '../Reveal/Reveal';
import { profile } from '../../data/profile';

const facts = [
  ['Studying', 'BSc (Hons) Computer Science, SLIIT'],
  ['Now', 'Year 3, Semester 1'],
  ['Based in', profile.location],
  ['Speaks', 'English, Sinhala'],
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">About</p>
          <h2 className="sectionTitle">A bit about me</h2>
        </Reveal>

        <div className={styles.grid}>
          <Reveal className={styles.text}>
            <p>
              I’m a third-year Computer Science student at SLIIT. I enjoy projects
              where code meets something real: a dashboard fed by live sensor
              data, a shop that an actual owner will use, a study assistant that
              answers in Sinhala.
            </p>
            <p>
              Most of my work so far is full-stack, with React on the front and
              Spring Boot and MySQL behind it. I also work with ESP32 boards and
              control systems, and I’m digging into AI, especially RAG over my
              own lecture notes.
            </p>
            <p>
              Outside class I help organise events, including SLIITExtreme 5.0. I’m
              looking for an internship where I can ship real features, learn
              from a team and keep building.
            </p>
          </Reveal>

          <Reveal>
            <dl className={styles.facts}>
              {facts.map(([k, v]) => (
                <div key={k} className={styles.fact}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
