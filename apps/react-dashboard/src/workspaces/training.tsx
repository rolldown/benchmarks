import styles from './WorkspacePage.module.css';
import { Checklist } from './views/Checklist';
import { Schedule } from './views/Schedule';

export default function Training() {
  return (
    <section className={styles.workspace}>
      <h1>Learning plan</h1>
      <Checklist
        title="Operator certification"
        items={[
          'Complete safety module',
          'Pass equipment assessment',
          'Attend supervised shift',
        ]}
      />
      <Schedule
        title="Live workshops"
        days={[
          ['Mar 05', ['Equipment safety']],
          ['Mar 12', ['Incident response']],
        ]}
      />
    </section>
  );
}
