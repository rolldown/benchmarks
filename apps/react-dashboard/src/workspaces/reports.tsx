import styles from './WorkspacePage.module.css';
import { Reader } from './views/Reader';
import { Schedule } from './views/Schedule';

export default function Reports() {
  return (
    <section className={styles.workspace}>
      <h1>Report delivery desk</h1>
      <Schedule
        title="Scheduled exports"
        days={[
          ['Monday', ['Aged receivables CSV']],
          ['Friday', ['Weekly revenue workbook']],
        ]}
      />
      <Reader
        title="Report definitions"
        entries={[
          ['Net revenue', 'Booked sales less refunds and promotional credits.'],
          [
            'Receivables aging',
            'Open invoice amounts grouped by days past due.',
          ],
        ]}
      />
    </section>
  );
}
