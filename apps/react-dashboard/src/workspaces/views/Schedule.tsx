import styles from './Schedule.module.css';
export function Schedule({
  title,
  days,
}: {
  title: string;
  days: [string, string[]][];
}) {
  return (
    <section className={styles.schedule}>
      <h3>{title}</h3>
      <div className={styles.days}>
        {days.map(([day, events]) => (
          <section key={day}>
            <h4>{day}</h4>
            <ul>
              {events.map((event) => (
                <li key={event}>{event}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
