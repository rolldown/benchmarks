import styles from './WorkspacePage.module.css';
import { Checklist } from './views/Checklist';
import { Ledger } from './views/Ledger';
import { Reader } from './views/Reader';

export default function Expenses() {
  return (
    <section className={styles.workspace}>
      <h1>Expense claim review</h1>
      <Ledger
        title="Submitted receipts"
        columns={['Merchant', 'Category', 'Amount']}
        rows={[
          ['Central Rail', 'Transport', '$64'],
          ['Park Hotel', 'Lodging', '$185'],
        ]}
      />
      <Reader
        title="Reimbursement rules"
        entries={[
          ['Transport', 'Economy fares qualify when a receipt is attached.'],
          ['Lodging', 'Nightly rates above $200 require manager approval.'],
        ]}
      />
      <Checklist
        title="Verify claim"
        items={['Match receipt date', 'Confirm cost center']}
      />
    </section>
  );
}
