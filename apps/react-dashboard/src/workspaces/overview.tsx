import styles from './WorkspacePage.module.css';
import { Facts } from './views/Facts';
import { Timeline } from './views/Timeline';

export default function Overview() {
  return (
    <section className={styles.workspace}>
      <h1>Operating review</h1>
      <Facts
        title="Quarter to date"
        items={[
          ['Net receipts', '$184,300'],
          ['Open orders', '47'],
          ['Service level', '98.6%'],
        ]}
      />
      <Timeline
        title="Decision log"
        events={[
          ['Monday', 'Approved a second dispatch window'],
          ['Tuesday', 'Assigned owners for overdue renewals'],
        ]}
      />
    </section>
  );
}
