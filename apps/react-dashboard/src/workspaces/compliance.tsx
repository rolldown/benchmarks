import styles from './WorkspacePage.module.css';
import { Checklist } from './views/Checklist';
import { Ledger } from './views/Ledger';
import { Timeline } from './views/Timeline';

export default function Compliance() {
  return (
    <section className={styles.workspace}>
      <h1>Controls assessment</h1>
      <Ledger
        title="Control register"
        columns={['Control', 'Evidence', 'Owner']}
        rows={[
          ['AC-04', 'Quarterly access review', 'Security'],
          ['DR-02', 'Restore test', 'Platform'],
        ]}
      />
      <Checklist
        title="Collect evidence"
        items={['Attach approved access report', 'Record latest recovery time']}
      />
      <Timeline
        title="Audit window"
        events={[
          ['Mar 06', 'Evidence cutoff'],
          ['Mar 13', 'Auditor walkthrough'],
        ]}
      />
    </section>
  );
}
