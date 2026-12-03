import styles from './WorkspacePage.module.css';
import { Schedule } from './views/Schedule';
import { Worksheet } from './views/Worksheet';

export default function Renewals() {
  return (
    <section className={styles.workspace}>
      <h1>Renewal calendar</h1>
      <Schedule
        title="Renewal windows"
        days={[
          ['March', ['Tern support agreement']],
          ['April', ['Alder data license']],
          ['May', ['Elm maintenance']],
        ]}
      />
      <Worksheet
        label="Renewing base"
        initial={56000}
        unit="USD"
        result="At 92% retention"
        calculate={(value) => '$' + (value * 0.92).toFixed(2)}
      />
    </section>
  );
}
