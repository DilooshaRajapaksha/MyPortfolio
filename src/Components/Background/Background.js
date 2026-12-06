import styles from './Background.module.css';

// small code symbols that float up the screen
const symbols = [
  { text: '</>', left: 8, size: 22, time: 26, delay: -4 },
  { text: '{ }', left: 22, size: 18, time: 32, delay: -18 },
  { text: '01', left: 36, size: 16, time: 24, delay: -9 },
  { text: ';', left: 50, size: 26, time: 30, delay: -22 },
  { text: '( )', left: 63, size: 20, time: 28, delay: -2 },
  { text: '#', left: 76, size: 20, time: 34, delay: -14 },
  { text: '&&', left: 88, size: 16, time: 25, delay: -11 },
  { text: '[ ]', left: 94, size: 22, time: 31, delay: -26 },
];

export default function Background() {
  return (
    <div className={styles.bg} aria-hidden="true">
      <div className={styles.dots}></div>

      <div className={`${styles.blob} ${styles.blue}`}></div>
      <div className={`${styles.blob} ${styles.indigo}`}></div>
      <div className={`${styles.blob} ${styles.coral}`}></div>
      <div className={`${styles.blob} ${styles.green}`}></div>

      {symbols.map((s) => (
        <span
          key={s.text}
          className={styles.symbol}
          style={{
            left: s.left + '%',
            fontSize: s.size + 'px',
            animationDuration: s.time + 's',
            animationDelay: s.delay + 's',
          }}
        >
          {s.text}
        </span>
      ))}
    </div>
  );
}
