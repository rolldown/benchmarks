import styles from './WorkspacePage.module.css';
import { Checklist } from './views/Checklist';
import { Worksheet } from './views/Worksheet';

export default function Payroll() {
  return (
    <section className={styles.workspace}>
      <h1>Pay run preview</h1>
      <Worksheet
        label="Gross earnings"
        initial={3200}
        unit="USD"
        result="Net after 18% withholding"
        calculate={(value) => '$' + (value * 0.82).toFixed(2)}
      />
      <Checklist
        title="Release pay run"
        items={['Reconcile deductions', 'Authorize bank transfer']}
      />
    </section>
  );
}
