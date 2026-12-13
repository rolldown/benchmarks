import styles from './WorkspacePage.module.css';
import { Facts } from './views/Facts';
import { Reader } from './views/Reader';

export default function Members() {
  return (
    <section className={styles.workspace}>
      <h1>Member directory</h1>
      <Reader
        title="Staff profiles"
        entries={[
          [
            'Jules Ellis',
            'Support engineer \u00b7 Berlin \u00b7 identity and access.',
          ],
          [
            'Pia Rossi',
            'Implementation lead \u00b7 Milan \u00b7 partner onboarding.',
          ],
        ]}
      />
      <Facts
        title="Directory coverage"
        items={[
          ['Locations', 'Berlin, Milan'],
          ['Teams', 'Support, Delivery'],
        ]}
      />
    </section>
  );
}
