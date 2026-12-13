import styles from './WorkspacePage.module.css';
import { Board } from './views/Board';
import { Schedule } from './views/Schedule';

export default function Recruitment() {
  return (
    <section className={styles.workspace}>
      <h1>Candidate pipeline</h1>
      <Board
        lanes={[
          { label: 'Screen', cards: ['Devon Brooks'] },
          { label: 'Interview', cards: ['Rae Kim'] },
          { label: 'Offer', cards: ['Ellis York'] },
        ]}
      />
      <Schedule
        title="Interview loop"
        days={[
          ['Thursday', ['10:00 Technical interview']],
          ['Friday', ['14:00 Team conversation']],
        ]}
      />
    </section>
  );
}
