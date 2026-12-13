import styles from './WorkspacePage.module.css';
import { Breakdown } from './views/Breakdown';
import { Worksheet } from './views/Worksheet';

export default function Budgets() {
  return (
    <section className={styles.workspace}>
      <h1>Budget allocation</h1>
      <Breakdown
        title="Department allocation"
        unit="USD"
        values={[
          ['Support', 18500],
          ['Delivery', 32000],
          ['Sales', 24000],
        ]}
      />
      <Worksheet
        label="Planned spend"
        initial={21500}
        unit="USD"
        result="Remaining delivery budget"
        calculate={(value) => '$' + (32000 - value).toFixed(2)}
      />
    </section>
  );
}
