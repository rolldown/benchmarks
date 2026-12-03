import styles from './WorkspacePage.module.css';
import { Checklist } from './views/Checklist';
import { Reader } from './views/Reader';

export default function Integrations() {
  return (
    <section className={styles.workspace}>
      <h1>Connected services</h1>
      <Reader
        title="Connector setup"
        entries={[
          [
            'Accounting',
            'Sync settled invoices to the finance ledger every hour.',
          ],
          ['Warehouse', 'Import bin counts after the nightly stocktake.'],
        ]}
      />
      <Checklist
        title="Connection test"
        items={[
          'Validate credentials',
          'Check read scope',
          'Fetch sample record',
        ]}
      />
    </section>
  );
}
