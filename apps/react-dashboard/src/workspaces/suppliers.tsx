import styles from './WorkspacePage.module.css';
import { Checklist } from './views/Checklist';
import { Ledger } from './views/Ledger';

export default function Suppliers() {
  return (
    <section className={styles.workspace}>
      <h1>Supplier qualification</h1>
      <Ledger
        title="Approved vendors"
        columns={['Supplier', 'Lead time', 'Terms']}
        rows={[
          ['Arden Metal', '14 days', 'Net 30'],
          ['Lumen Parts', '6 days', 'Net 15'],
        ]}
      />
      <Checklist
        title="Onboard a supplier"
        items={[
          'Obtain quality certificate',
          'Verify bank details',
          'Approve sample shipment',
        ]}
      />
    </section>
  );
}
