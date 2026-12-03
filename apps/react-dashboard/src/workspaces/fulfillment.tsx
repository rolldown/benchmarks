import styles from './WorkspacePage.module.css';
import { Checklist } from './views/Checklist';
import { Schedule } from './views/Schedule';

export default function Fulfillment() {
  return (
    <section className={styles.workspace}>
      <h1>Pick wave planner</h1>
      <Checklist
        title="Wave W-16"
        items={[
          'Pick SKU FS-2A from A-14',
          'Scan two cartons at pack station',
          'Print pallet label',
        ]}
      />
      <Schedule
        title="Dispatch slots"
        days={[
          ['08:00', ['Domestic parcels']],
          ['13:00', ['Export pallets']],
          ['16:30', ['Final carrier collection']],
        ]}
      />
    </section>
  );
}
