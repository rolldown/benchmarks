import styles from './WorkspacePage.module.css';
import { Breakdown } from './views/Breakdown';
import { Reader } from './views/Reader';

export default function Feedback() {
  return (
    <section className={styles.workspace}>
      <h1>Customer feedback digest</h1>
      <Breakdown
        title="Feedback themes"
        unit="mentions"
        values={[
          ['Search', 18],
          ['Mobile', 12],
          ['Exports', 7],
        ]}
      />
      <Reader
        title="Customer notes"
        entries={[
          [
            'Search filters',
            'It would help to save a filter for all overdue orders.',
          ],
          [
            'CSV exports',
            'Our weekly review needs the original currency column.',
          ],
        ]}
      />
    </section>
  );
}
