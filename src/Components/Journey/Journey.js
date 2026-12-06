import styles from './Journey.module.css';
import Reveal from '../Reveal/Reveal';

const education = [
  {
    when: 'Expected 2028',
    title: 'BSc (Hons) in Computer Science',
    place: 'Sri Lanka Institute of Information Technology (SLIIT)',
    note: 'Currently in Year 3, Semester 1',
  },
  {
    when: '2022',
    title: 'G.C.E. Advanced Level, Physical Science stream',
    place: 'Lakdasa De Mel College, Kurunegala',
    note: 'English medium',
  },
];

const involvement = [
  {
    heading: 'Competitions',
    items: [
      { title: 'SLIIT Mini Hackathon', note: '1st runner-up' },
      { title: 'TransisionX', note: 'Colombo Dockyard PLC project' },
      { title: 'SLIIT CodeFest 2026', note: 'Participant' },
    ],
  },
  {
    heading: 'Volunteering',
    items: [
      { title: 'SLIITExtreme 5.0', note: 'Coordination member' },
      { title: 'LEGACIEEE', note: 'Event Handling member' },
    ],
  },
  {
    heading: 'Membership',
    items: [{ title: 'IEEE', note: 'Student member, 2026' }],
  },
];

export default function Journey() {
  return (
    <section className="section" id="journey">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Journey</p>
          <h2 className="sectionTitle">Education & activities</h2>
        </Reveal>

        <div className={styles.grid}>
          <Reveal>
            <h3 className={styles.colTitle}>Education</h3>
            <ol className={styles.timeline}>
              {education.map((e) => (
                <li key={e.title}>
                  <span className={styles.when}>{e.when}</span>
                  <p className={styles.title}>{e.title}</p>
                  <p className={styles.place}>{e.place}</p>
                  <p className={styles.note}>{e.note}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal>
            {involvement.map((group) => (
              <div key={group.heading} className={styles.group}>
                <h3 className={styles.colTitle}>{group.heading}</h3>
                <ul className={styles.items}>
                  {group.items.map((it) => (
                    <li key={it.title}>
                      <span className={styles.itemTitle}>{it.title}</span>
                      <span className={styles.itemNote}>{it.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
