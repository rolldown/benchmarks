import styles from './WorkspacePage.module.css';
import { Board } from './views/Board';
import { Ledger } from './views/Ledger';

export default function Orders() {
  return (
    <section className={styles.workspace}>
      <h1>Order fulfillment queue</h1>
      <Ledger
        title="Order lines"
        columns={['Order', 'Customer', 'Ship by']}
        rows={[
          ['SO-4821', 'Tern Labs', 'Mar 04'],
          ['SO-4822', 'Northline', 'Mar 05'],
        ]}
      />
      <Board
        lanes={[
          { label: 'Picking', cards: ['SO-4821'] },
          { label: 'Packing', cards: ['SO-4809'] },
          { label: 'Dispatched', cards: ['SO-4794'] },
        ]}
      />
    </section>
  );
}
