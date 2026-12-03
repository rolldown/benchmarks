import styles from './WorkspacePage.module.css';
import { Breakdown } from './views/Breakdown';
import { Reader } from './views/Reader';

export default function Segments() {
  return (
    <section className={styles.workspace}>
      <h1>Audience builder</h1>
      <Reader
        title="Audience definitions"
        entries={[
          ['Returning buyers', 'Purchased twice within the last 90 days.'],
          [
            'Dormant accounts',
            'No orders in 180 days, excluding closed accounts.',
          ],
        ]}
      />
      <Breakdown
        title="Eligible accounts"
        unit="accounts"
        values={[
          ['Returning', 326],
          ['Dormant', 118],
        ]}
      />
    </section>
  );
}
