import styles from './Timeline.module.css';
export function Timeline({
  title,
  events,
}: {
  title: string;
  events: [string, string][];
}) {
  return (
    <section className={styles.history}>
      <h3>{title}</h3>
      <ol>
        {events.map(([time, label]) => (
          <li key={time}>
            <strong>{time}</strong>
            <span>{label}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
