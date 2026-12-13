import styles from './WorkspacePage.module.css';
import { Checklist } from './views/Checklist';
import { Facts } from './views/Facts';

export default function Releases() {
  return (
    <section className={styles.workspace}>
      <h1>Release readiness</h1>
      <Checklist
        title="Release 3.8"
        items={[
          'Verify migration rollback',
          'Sign release artifacts',
          'Approve canary rollout',
        ]}
      />
      <Facts
        title="Release window"
        items={[
          ['Version', '3.8.0'],
          ['Channel', 'Stable'],
          ['Window', 'Friday 17:00 UTC'],
        ]}
      />
    </section>
  );
}
