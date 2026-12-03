import styles from './WorkspacePage.module.css';
import { Facts } from './views/Facts';
import { Reader } from './views/Reader';
import { Timeline } from './views/Timeline';

export default function Contracts() {
  return (
    <section className={styles.workspace}>
      <h1>Contract review</h1>
      <Reader
        title="Clause library"
        entries={[
          [
            'Service levels',
            'Availability is reviewed against a monthly 99.9% target.',
          ],
          ['Termination', 'Either party may give ninety days written notice.'],
        ]}
      />
      <Timeline
        title="Legal review"
        events={[
          ['Mar 02', 'Counterparty returned redlines'],
          ['Mar 05', 'Counsel review scheduled'],
        ]}
      />
      <Facts
        title="Agreement C-412"
        items={[
          ['Counterparty', 'Elm Freight'],
          ['Term', '24 months'],
        ]}
      />
    </section>
  );
}
