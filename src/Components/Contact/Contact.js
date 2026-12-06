import styles from './Contact.module.css';
import Reveal from '../Reveal/Reveal';
import { profile } from '../../data/profile';

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <section className="section" id="contact">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2 className="sectionTitle">Let’s talk</h2>
          <p className="lead">
            I’m looking for an internship starting January 2027. If you have a
            role, a project or just a question, send me a message.
          </p>

          <a href={`mailto:${profile.email}`} className={styles.email}>
            {profile.email}
          </a>
        </Reveal>

        <Reveal>
          <ul className={styles.links}>
            <li>
              <span>Phone</span>
              <a href={profile.phoneHref}>{profile.phone}</a>
            </li>
            <li>
              <span>LinkedIn</span>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                diloosha-rajapaksha ↗
              </a>
            </li>
            <li>
              <span>GitHub</span>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                DilooshaRajapaksha ↗
              </a>
            </li>
            <li>
              <span>CV</span>
              <a href={profile.cv} download>
                Download PDF
              </a>
            </li>
          </ul>
        </Reveal>

        <footer className={styles.footer}>
          <p>© {year} Diloosha Rajapaksha</p>
          <p>Built with Next.js and React</p>
        </footer>
      </div>
    </section>
  );
}
