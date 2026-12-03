import styles from './WorkspacePage.module.css';
import { Facts } from './views/Facts';
import { Worksheet } from './views/Worksheet';

export default function Discounts() {
  return (
    <section className={styles.workspace}>
      <h1>Promotion simulator</h1>
      <Worksheet
        label="Basket subtotal"
        initial={120}
        unit="USD"
        result="After 15% promotion"
        calculate={(value) => '$' + (value * 0.85).toFixed(2)}
      />
      <Facts
        title="Spring promotion"
        items={[
          ['Code', 'SPRING15'],
          ['Eligible', 'Retail orders'],
          ['Stacking', 'Disabled'],
        ]}
      />
    </section>
  );
}
