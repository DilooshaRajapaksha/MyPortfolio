import styles from './Skills.module.css';
import Reveal from '../Reveal/Reveal';

// icon is the file name in public/icons, tile puts a light box behind dark icons
const groups = [
  {
    name: 'Languages',
    color: '#38bdf8',
    items: [
      { name: 'C', icon: 'c' },
      { name: 'C++', icon: 'cpp' },
      { name: 'Java', icon: 'java', tile: true },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Python', icon: 'python' },
      { name: 'SQL', icon: 'mysql', tile: true },
    ],
  },
  {
    name: 'Web & backend',
    color: '#818cf8',
    items: [
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'React.js', icon: 'react' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Spring Boot', icon: 'springboot' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'MySQL', icon: 'mysql', tile: true },
      { name: 'SQLite', icon: 'sqlite' },
    ],
  },
  {
    name: 'Embedded & electronics',
    color: '#34d399',
    items: [
      { name: 'ESP32', icon: 'esp32' },
      { name: 'Arduino Uno', icon: 'arduino' },
      { name: 'ATmega328P' },
      { name: 'KiCad' },
      { name: 'EasyEDA', icon: 'easyeda' },
      { name: 'Interrupts' },
      { name: 'ADC' },
      { name: 'PWM' },
      { name: 'Finite-state machines' },
      { name: 'PID control' },
      { name: 'Analog circuits' },
      { name: 'Digital logic' },
      { name: 'PCB design' },
    ],
  },
  {
    name: 'AI & cloud',
    color: '#fb7185',
    items: [
      { name: 'LangChain', icon: 'langchain' },
      { name: 'LangGraph' },
      { name: 'RAG' },
      { name: 'Gemini API', icon: 'gemini' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Kafka', icon: 'kafka' },
      { name: 'Azure', icon: 'azure' },
    ],
  },
  {
    name: 'Tools',
    color: '#38bdf8',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'JIRA', icon: 'jira' },
      { name: 'Postman', icon: 'postman' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'IntelliJ IDEA', icon: 'intellij' },
      { name: 'Arduino IDE', icon: 'arduino' },
      { name: 'Proteus' },
      { name: 'MATLAB', icon: 'matlab' },
    ],
  },
  {
    name: 'Working with people',
    color: '#818cf8',
    items: [
      { name: 'Team collaboration' },
      { name: 'Leadership' },
      { name: 'Problem solving' },
      { name: 'Time management' },
      { name: 'Event coordination' },
    ],
  },
];

export default function Skills() {
  return (
    <section className="section" id="skills">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Skills</p>
          <h2 className="sectionTitle">What I work with</h2>
          <p className="lead">
            Things I have used in my projects and coursework.
          </p>
        </Reveal>

        <div className={styles.list}>
          {groups.map((g) => (
            <Reveal key={g.name}>
              <div className={styles.row} style={{ '--c': g.color }}>
                <h3 className={styles.name}>{g.name}</h3>
                <ul className={styles.items}>
                  {g.items.map((item) => (
                    <li key={item.name}>
                      {item.icon ? (
                        <img
                          src={`/icons/${item.icon}.svg`}
                          alt=""
                          width="20"
                          height="20"
                          className={item.tile ? styles.tile : ''}
                        />
                      ) : (
                        <span className={styles.dot}></span>
                      )}
                      {item.name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
