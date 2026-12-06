import styles from './Home.module.css';
import Typing from '../Typing/Typing';
import PhotoSlider from '../PhotoSlider/PhotoSlider';
import { profile } from '../../data/profile';

export default function Home() {
  return (
    <section className={styles.hero} id="home">
      <div className={`wrap ${styles.grid}`}>
        <div>
          <h1 className={styles.name}>
            Diloosha
            <br />
            <span className="gradText">Rajapaksha</span>
          </h1>

          <p className={styles.role}>
            <Typing />
          </p>

          <p className={styles.bio}>
            I’m a third-year Computer Science student at SLIIT. I build web apps,
            embedded systems and small AI tools, and I’m looking for an
            internship where I can work with a real team.
          </p>

          <div className={styles.buttons}>
            <a href="#projects" className={styles.primary}>See my projects</a>
            <a href={profile.cv} download className={styles.secondary}>Download CV</a>
          </div>

          <div className={styles.socials}>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
            <a href={`mailto:${profile.email}`}>Email</a>
          </div>
        </div>

        <PhotoSlider />
      </div>
    </section>
  );
}
