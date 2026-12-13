import styles from './WorkspacePage.module.css';
import { Breakdown } from './views/Breakdown';
import { Worksheet } from './views/Worksheet';

export default function Inventory() {
  return (
    <section className={styles.workspace}>
      <h1>Stock replenishment</h1>
      <Breakdown
        title="Stock on hand"
        unit="units"
        values={[
          ['Field sensor', 48],
          ['Gateway Mini', 17],
          ['Mounting kit', 106],
        ]}
      />
      <Worksheet
        label="Available gateways"
        initial={17}
        unit="units"
        result="Reorder to target of 40"
        calculate={(value) => Math.max(0, 40 - value) + ' units'}
      />
    </section>
  );
}
