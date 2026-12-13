import styles from './WorkspacePage.module.css';
import { Breakdown } from './views/Breakdown';
import { Worksheet } from './views/Worksheet';

export default function Analytics() {
  return (
    <section className={styles.workspace}>
      <h1>Acquisition funnel</h1>
      <Breakdown
        title="Conversion funnel"
        unit="visits"
        values={[
          ['Landing', 840],
          ['Signup', 218],
          ['Activation', 97],
        ]}
      />
      <Worksheet
        max={218}
        label="Activated accounts"
        initial={97}
        unit="of 218 signups"
        result="Activation rate"
        calculate={(value) => ((value / 218) * 100).toFixed(1) + '%'}
      />
    </section>
  );
}
