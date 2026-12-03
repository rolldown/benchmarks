import styles from './WorkspacePage.module.css';
import { Checklist } from './views/Checklist';
import { Facts } from './views/Facts';
import { Timeline } from './views/Timeline';

export default function Incidents() {
  return (
    <section className={styles.workspace}>
      <h1>Incident response room</h1>
      <Facts
        title="INC-204"
        items={[
          ['Severity', 'SEV-2'],
          ['Commander', 'Rae Kim'],
          ['Scope', 'EU checkout'],
        ]}
      />
      <Timeline
        title="Incident timeline"
        events={[
          ['14:02', 'Elevated latency detected'],
          ['14:08', 'Rollback initiated'],
          ['14:19', 'Recovery observed'],
        ]}
      />
      <Checklist
        title="Close incident"
        items={['Verify recovery', 'Schedule postmortem']}
      />
    </section>
  );
}
