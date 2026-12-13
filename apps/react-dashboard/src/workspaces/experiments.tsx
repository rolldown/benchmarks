import styles from './WorkspacePage.module.css';
import { Ledger } from './views/Ledger';
import { Worksheet } from './views/Worksheet';

export default function Experiments() {
  return (
    <section className={styles.workspace}>
      <h1>Experiment readout</h1>
      <Ledger
        title="Checkout test"
        columns={['Variant', 'Visitors', 'Purchases']}
        rows={[
          ['Control', '1,000', '48'],
          ['Express', '1,000', '56'],
        ]}
      />
      <Worksheet
        max={1000}
        label="Express purchases"
        initial={56}
        unit="per 1,000"
        result="Lift over 48 control purchases"
        calculate={(value) => ((value / 48 - 1) * 100).toFixed(1) + '%'}
      />
    </section>
  );
}
