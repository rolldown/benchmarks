import styles from './WorkspacePage.module.css';
import { Ledger } from './views/Ledger';
import { Reader } from './views/Reader';

export default function Products() {
  return (
    <section className={styles.workspace}>
      <h1>Product catalog</h1>
      <Reader
        title="Product specifications"
        entries={[
          [
            'Field sensor',
            'IP67 enclosure, USB-C charging, 48-hour sampling window.',
          ],
          [
            'Gateway Mini',
            'Four radio channels, Ethernet uplink, DIN-rail mount.',
          ],
        ]}
      />
      <Ledger
        title="Sellable variants"
        columns={['SKU', 'Finish', 'List price']}
        rows={[
          ['FS-2A', 'Graphite', '$129'],
          ['GW-M1', 'Silver', '$249'],
        ]}
      />
    </section>
  );
}
