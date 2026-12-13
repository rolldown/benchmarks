import styles from './WorkspacePage.module.css';
import { Checklist } from './views/Checklist';
import { Facts } from './views/Facts';
import { Ledger } from './views/Ledger';

export default function Payments() {
  return (
    <section className={styles.workspace}>
      <h1>Settlement reconciliation</h1>
      <Facts
        title="Bank settlement"
        items={[
          ['Batch', 'ACH-903'],
          ['Received', '$14,890'],
        ]}
      />
      <Checklist
        title="Match statement lines"
        items={[
          'Match reference 1047 to invoice 201',
          'Resolve unmatched transfer 1051',
        ]}
      />
      <Ledger
        title="Clearing entries"
        columns={['Reference', 'Method', 'Amount']}
        rows={[
          ['1047', 'ACH', '$4,800'],
          ['1051', 'Wire', '$750'],
        ]}
      />
    </section>
  );
}
