import styles from './WorkspacePage.module.css';
import { Board } from './views/Board';
import { Reader } from './views/Reader';

export default function Returns() {
  return (
    <section className={styles.workspace}>
      <h1>Returns inspection</h1>
      <Board
        lanes={[
          { label: 'Received', cards: ['RMA-91 \u00b7 Sensor'] },
          { label: 'Testing', cards: ['RMA-87 \u00b7 Gateway'] },
          { label: 'Disposition', cards: ['RMA-82 \u00b7 Restock'] },
        ]}
      />
      <Reader
        title="Disposition guide"
        entries={[
          ['Restock', 'Return unopened units to available stock.'],
          ['Refurbish', 'Route tested units with cosmetic damage to repair.'],
        ]}
      />
    </section>
  );
}
