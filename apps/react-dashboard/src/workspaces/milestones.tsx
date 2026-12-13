import styles from './WorkspacePage.module.css';
import { Checklist } from './views/Checklist';
import { Timeline } from './views/Timeline';

export default function Milestones() {
  return (
    <section className={styles.workspace}>
      <h1>Delivery gates</h1>
      <Timeline
        title="Release milestones"
        events={[
          ['Mar 04', 'Design sign-off'],
          ['Mar 11', 'Pilot exit'],
          ['Mar 21', 'General availability'],
        ]}
      />
      <Checklist
        title="Pilot exit criteria"
        items={['Collect partner feedback', 'Close priority defects']}
      />
    </section>
  );
}
