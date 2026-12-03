import styles from './WorkspacePage.module.css';
import { Reader } from './views/Reader';
import { Timeline } from './views/Timeline';

export default function Audit() {
  return (
    <section className={styles.workspace}>
      <h1>Audit trail</h1>
      <Timeline
        title="Privilege changes"
        events={[
          ['08:41', 'Nora requested billing access'],
          ['08:56', 'Emil approved temporary access'],
          ['09:00', 'Identity service applied grant'],
        ]}
      />
      <Reader
        title="Evidence records"
        entries={[
          ['Grant G-102', 'Ticket IAM-83 authorized a seven-day grant.'],
          [
            'Revocation G-098',
            'Temporary access expired at the end of the audit window.',
          ],
        ]}
      />
    </section>
  );
}
