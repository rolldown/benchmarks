import styles from './Breakdown.module.css';
export function Breakdown({
  title,
  unit,
  values,
}: {
  title: string;
  unit: string;
  values: [string, number][];
}) {
  const max = Math.max(1, ...values.map(([, v]) => v));
  return (
    <figure className={styles.figure}>
      <figcaption>{title}</figcaption>
      {values.map(([label, n]) => (
        <div className={styles.row} key={label}>
          <span>{label}</span>
          <div className={styles.track}>
            <i style={{ width: (100 * n) / max + '%' }} />
          </div>
          <strong>
            {n} {unit}
          </strong>
        </div>
      ))}
    </figure>
  );
}
