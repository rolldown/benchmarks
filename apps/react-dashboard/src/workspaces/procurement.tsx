import styles from './WorkspacePage.module.css';
import { Board } from './views/Board';
import { Ledger } from './views/Ledger';

export default function Procurement() {
  return (
    <section className={styles.workspace}>
      <h1>Purchase requisitions</h1>
      <Board
        lanes={[
          { label: 'Requested', cards: ['Calibration bench'] },
          { label: 'Sourcing', cards: ['Sensor housings'] },
          { label: 'Ordered', cards: ['Patch cables'] },
        ]}
      />
      <Ledger
        title="Vendor offers"
        columns={['Vendor', 'Quote', 'Delivery']}
        rows={[
          ['Arden', '$5,200', '14 days'],
          ['Lumen', '$5,450', '8 days'],
        ]}
      />
    </section>
  );
}
