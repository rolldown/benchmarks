import styles from './Reader.module.css';
import { useState } from 'react';
export function Reader({
  title,
  entries,
}: {
  title: string;
  entries: [string, string][];
}) {
  const [index, setIndex] = useState(0);
  return (
    <section className={styles.reader}>
      <h3>{title}</h3>
      <div className={styles.split}>
        <ul>
          {entries.map(([name], i) => (
            <li key={name}>
              <button aria-pressed={i === index} onClick={() => setIndex(i)}>
                {name}
              </button>
            </li>
          ))}
        </ul>
        <article aria-live="polite">
          <h4>{entries[index][0]}</h4>
          <p>{entries[index][1]}</p>
        </article>
      </div>
    </section>
  );
}
