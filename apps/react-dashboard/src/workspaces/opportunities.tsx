import styles from './WorkspacePage.module.css';
import { Board } from './views/Board';
import { Worksheet } from './views/Worksheet';

export default function Opportunities() {
  return (
    <section className={styles.workspace}>
      <h1>Deal pipeline</h1>
      <Board
        lanes={[
          { label: 'Discovery', cards: ['Portside renewal'] },
          { label: 'Proposal', cards: ['Mica fleet'] },
          { label: 'Negotiation', cards: ['Elm expansion'] },
        ]}
      />
      <Worksheet
        label="Deal value"
        initial={48000}
        unit="USD"
        result="Weighted at 65%"
        calculate={(value) =>
          new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
          }).format(value * 0.65)
        }
      />
    </section>
  );
}
