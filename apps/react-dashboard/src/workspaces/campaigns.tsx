import styles from './WorkspacePage.module.css';
import { Breakdown } from './views/Breakdown';
import { Schedule } from './views/Schedule';

export default function Campaigns() {
  return (
    <section className={styles.workspace}>
      <h1>Launch campaign calendar</h1>
      <Schedule
        title="Spring launch"
        days={[
          ['Monday', ['Email preview']],
          ['Wednesday', ['Partner webinar']],
          ['Friday', ['Launch email']],
        ]}
      />
      <Breakdown
        title="Responses by channel"
        unit="leads"
        values={[
          ['Email', 84],
          ['Partners', 53],
          ['Social', 21],
        ]}
      />
    </section>
  );
}
