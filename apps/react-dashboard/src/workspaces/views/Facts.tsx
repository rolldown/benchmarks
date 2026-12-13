import styles from './Facts.module.css';
export function Facts({
  title,
  items,
}: {
  title: string;
  items: [string, string][];
}) {
  return (
    <section className={styles.summary}>
      <h3>{title}</h3>
      <dl>
        {items.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
