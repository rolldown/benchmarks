import styles from './WorkspacePage.module.css';
import { Board } from './views/Board';
import { Checklist } from './views/Checklist';

export default function Leads() {
  return (
    <section className={styles.workspace}>
      <h1>Lead qualification</h1>
      <Board
        lanes={[
          { label: 'New', cards: ['Harbor pilot', 'Mica referral'] },
          { label: 'Contacted', cards: ['Juniper trial'] },
          { label: 'Qualified', cards: ['Eastline expansion'] },
        ]}
      />
      <Checklist
        title="Qualification criteria"
        items={[
          'Confirm buying authority',
          'Verify implementation timeline',
          'Capture budget range',
        ]}
      />
    </section>
  );
}
