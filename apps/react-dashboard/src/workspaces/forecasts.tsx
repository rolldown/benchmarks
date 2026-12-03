import styles from './WorkspacePage.module.css';
import { Timeline } from './views/Timeline';
import { Worksheet } from './views/Worksheet';

export default function Forecasts() {
  return (
    <section className={styles.workspace}>
      <h1>Demand planning</h1>
      <Worksheet
        label="Weekly demand"
        initial={280}
        unit="units"
        result="Four-week requirement"
        calculate={(value) => Math.ceil(value * 4) + ' units'}
      />
      <Timeline
        title="Forecast revisions"
        events={[
          ['Baseline', 'January sales run rate'],
          ['Revision 1', 'Added distributor replenishment'],
          ['Revision 2', 'Adjusted for spring promotion'],
        ]}
      />
    </section>
  );
}
