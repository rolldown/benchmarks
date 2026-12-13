import styles from './WorkspacePage.module.css';
import { Facts } from './views/Facts';
import { Ledger } from './views/Ledger';

export default function Approvals() {
  return (
    <section className={styles.workspace}>
      <h1>Approval inbox</h1>
      <Ledger
        title="Requests awaiting sign-off"
        columns={['Request', 'Approver', 'Limit']}
        rows={[
          ['Travel exception', 'Finance lead', '$450'],
          ['Annual support', 'Director', '$8,000'],
        ]}
      />
      <Facts
        title="Delegation"
        items={[
          ['Backup approver', 'M. Liu'],
          ['Escalate after', '2 business days'],
        ]}
      />
    </section>
  );
}
