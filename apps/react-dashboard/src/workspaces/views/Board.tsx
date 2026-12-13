import styles from './Board.module.css';
export function Board({
  lanes,
}: {
  lanes: { label: string; cards: string[] }[];
}) {
  return (
    <div className={styles.board}>
      {lanes.map(({ label, cards }) => (
        <section key={label} className={styles.lane}>
          <h3>
            {label} <small>{cards.length}</small>
          </h3>
          <ul>
            {cards.map((card) => (
              <li key={card}>{card}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
