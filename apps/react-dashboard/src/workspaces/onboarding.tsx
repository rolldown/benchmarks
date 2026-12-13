import styles from './WorkspacePage.module.css';
import { Checklist } from './views/Checklist';
import { Timeline } from './views/Timeline';

export default function Onboarding() {
  return (
    <section className={styles.workspace}>
      <h1>New hire checklist</h1>
      <Checklist
        title="First week"
        items={[
          'Collect laptop',
          'Enroll security key',
          'Meet your onboarding buddy',
        ]}
      />
      <Timeline
        title="Induction schedule"
        events={[
          ['Day 1', 'Welcome and equipment handover'],
          ['Day 3', 'Customer workflow shadowing'],
          ['Day 5', 'Manager check-in'],
        ]}
      />
    </section>
  );
}
