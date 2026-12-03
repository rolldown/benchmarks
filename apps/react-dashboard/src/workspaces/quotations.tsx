import styles from './WorkspacePage.module.css';
import { Ledger } from './views/Ledger';
import { Worksheet } from './views/Worksheet';

export default function Quotations() {
  return (
    <section className={styles.workspace}>
      <h1>Quote worksheet</h1>
      <Ledger
        title="Quote Q-24"
        columns={['Line item', 'Quantity', 'Unit price']}
        rows={[
          ['Field sensor', '8', '$129'],
          ['Install kit', '8', '$24'],
        ]}
      />
      <Worksheet
        max={100}
        label="Discount"
        initial={5}
        unit="%"
        result="Quote total on $1,224"
        calculate={(value) => '$' + (1224 * (1 - value / 100)).toFixed(2)}
      />
    </section>
  );
}
