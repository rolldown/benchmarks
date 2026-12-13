import styles from './WorkspacePage.module.css';
import { Board } from './views/Board';
import { Breakdown } from './views/Breakdown';

export default function Projects() {
  return (
    <section className={styles.workspace}>
      <h1>Delivery portfolio</h1>
      <Board
        lanes={[
          { label: 'Planning', cards: ['Warehouse refresh'] },
          { label: 'In delivery', cards: ['Portal migration'] },
          { label: 'Handover', cards: ['Mobile rollout'] },
        ]}
      />
      <Breakdown
        title="Assigned capacity"
        unit="hours"
        values={[
          ['Portal', 72],
          ['Warehouse', 24],
          ['Mobile', 16],
        ]}
      />
    </section>
  );
}
