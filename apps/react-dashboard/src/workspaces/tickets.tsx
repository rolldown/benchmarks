import styles from './WorkspacePage.module.css';
import { Board } from './views/Board';
import { Timeline } from './views/Timeline';

export default function Tickets() {
  return (
    <section className={styles.workspace}>
      <h1>Service desk triage</h1>
      <Board
        lanes={[
          { label: 'New', cards: ['T-14 \u00b7 Login loop'] },
          { label: 'Investigating', cards: ['T-11 \u00b7 Export timeout'] },
          { label: 'Resolved', cards: ['T-08 \u00b7 Reset link'] },
        ]}
      />
      <Timeline
        title="SLA clock for T-14"
        events={[
          ['09:14', 'Request received'],
          ['09:30', 'Assigned to identity team'],
          ['10:14', 'First response due'],
        ]}
      />
    </section>
  );
}
