import styles from './WorkspacePage.module.css';
import { Reader } from './views/Reader';
import { Timeline } from './views/Timeline';

export default function Documents() {
  return (
    <section className={styles.workspace}>
      <h1>Document library</h1>
      <Reader
        title="Document preview"
        entries={[
          [
            'Vendor handbook',
            'Submit an order confirmation before arranging collection.',
          ],
          ['Expense policy', 'Attach an itemized receipt to claims over $25.'],
        ]}
      />
      <Timeline
        title="Revision history"
        events={[
          ['v1.2', 'Updated receipt threshold'],
          ['v1.1', 'Added travel policy appendix'],
        ]}
      />
    </section>
  );
}
