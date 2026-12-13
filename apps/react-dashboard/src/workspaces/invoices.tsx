import styles from './WorkspacePage.module.css';
import { Breakdown } from './views/Breakdown';
import { Ledger } from './views/Ledger';

export default function Invoices() {
  return (
    <section className={styles.workspace}>
      <h1>Accounts receivable</h1>
      <Ledger
        title="Unpaid invoices"
        columns={['Invoice', 'Due', 'Outstanding']}
        rows={[
          ['INV-201', 'Mar 15', '$4,800'],
          ['INV-198', 'Feb 25', '$1,240'],
        ]}
      />
      <Breakdown
        title="Receivables aging"
        unit="USD"
        values={[
          ['Current', 4800],
          ['1\u201330 days', 1240],
          ['31\u201360 days', 520],
        ]}
      />
    </section>
  );
}
