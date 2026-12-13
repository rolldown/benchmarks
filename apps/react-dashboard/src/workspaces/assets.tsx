import styles from './WorkspacePage.module.css';
import { Ledger } from './views/Ledger';
import { Timeline } from './views/Timeline';

export default function Assets() {
  return (
    <section className={styles.workspace}>
      <h1>Equipment assignment</h1>
      <Ledger
        title="Asset custody"
        columns={['Asset tag', 'Assigned to', 'Condition']}
        rows={[
          ['LT-880', 'Emil Park', 'In use'],
          ['SC-224', 'Lab 2', 'Calibration due'],
        ]}
      />
      <Timeline
        title="Custody history \u00b7 SC-224"
        events={[
          ['Jan 08', 'Received from supplier'],
          ['Feb 15', 'Transferred to Lab 2'],
        ]}
      />
    </section>
  );
}
