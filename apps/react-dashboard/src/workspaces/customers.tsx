import styles from './WorkspacePage.module.css';
import { Ledger } from './views/Ledger';
import { Reader } from './views/Reader';

export default function Customers() {
  return (
    <section className={styles.workspace}>
      <h1>Account health review</h1>
      <Ledger
        title="Account book"
        columns={['Customer', 'Renewal', 'Health']}
        rows={[
          ['Tern Labs', 'Mar 12', 'At risk'],
          ['Alder Works', 'Apr 08', 'Stable'],
        ]}
      />
      <Reader
        title="Success plans"
        entries={[
          [
            'Tern Labs',
            'Schedule an adoption review before the March renewal.',
          ],
          [
            'Alder Works',
            'Introduce the analytics pilot to the operations lead.',
          ],
        ]}
      />
    </section>
  );
}
