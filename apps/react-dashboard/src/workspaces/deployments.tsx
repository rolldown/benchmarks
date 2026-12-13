import styles from './WorkspacePage.module.css';
import { Board } from './views/Board';
import { Breakdown } from './views/Breakdown';
import { Timeline } from './views/Timeline';

export default function Deployments() {
  return (
    <section className={styles.workspace}>
      <h1>Deployment environments</h1>
      <Board
        lanes={[
          { label: 'Staging', cards: ['api 3.8.1'] },
          { label: 'Canary', cards: ['api 3.8.0'] },
          { label: 'Production', cards: ['api 3.7.9'] },
        ]}
      />
      <Timeline
        title="Production rollout"
        events={[
          ['17:00', 'Published artifact'],
          ['17:05', 'Routed 5% of traffic'],
          ['17:20', 'Completed health check'],
        ]}
      />
      <Breakdown
        title="Traffic split"
        unit="%"
        values={[
          ['Stable', 95],
          ['Canary', 5],
        ]}
      />
    </section>
  );
}
