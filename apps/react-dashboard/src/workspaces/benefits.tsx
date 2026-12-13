import styles from './WorkspacePage.module.css';
import { Reader } from './views/Reader';
import { Worksheet } from './views/Worksheet';

export default function Benefits() {
  return (
    <section className={styles.workspace}>
      <h1>Benefits enrollment</h1>
      <Reader
        title="Available plans"
        entries={[
          [
            'Health Plus',
            'Family cover with a $35 monthly payroll contribution.',
          ],
          [
            'Transit pass',
            'Pre-tax commuter contribution up to $120 per month.',
          ],
        ]}
      />
      <Worksheet
        label="Monthly contribution"
        initial={35}
        unit="USD"
        result="Annual contribution"
        calculate={(value) => '$' + (value * 12).toFixed(2)}
      />
    </section>
  );
}
