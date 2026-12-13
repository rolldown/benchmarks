import styles from './WorkspacePage.module.css';
import { Ledger } from './views/Ledger';
import { Schedule } from './views/Schedule';

export default function Teams() {
  return (
    <section className={styles.workspace}>
      <h1>Team coverage</h1>
      <Schedule
        title="On-call rotation"
        days={[
          ['Monday', ['Platform']],
          ['Tuesday', ['Commerce']],
          ['Wednesday', ['Support']],
        ]}
      />
      <Ledger
        title="Team roster"
        columns={['Team', 'Lead', 'Region']}
        rows={[
          ['Platform', 'Emil', 'Europe'],
          ['Commerce', 'Nora', 'Americas'],
        ]}
      />
    </section>
  );
}
