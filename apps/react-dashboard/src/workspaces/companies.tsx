import styles from './WorkspacePage.module.css';
import { Facts } from './views/Facts';
import { Ledger } from './views/Ledger';

export default function Companies() {
  return (
    <section className={styles.workspace}>
      <h1>Company register</h1>
      <Facts
        title="Northline Group"
        items={[
          ['Headquarters', 'Leeds'],
          ['Registration', 'GB-4820'],
          ['Subsidiaries', '2'],
        ]}
      />
      <Ledger
        title="Legal entities"
        columns={['Entity', 'Jurisdiction', 'Relationship']}
        rows={[
          ['Northline Europe', 'Ireland', 'Subsidiary'],
          ['Northline Freight', 'UK', 'Subsidiary'],
        ]}
      />
    </section>
  );
}
