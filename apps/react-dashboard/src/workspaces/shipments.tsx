import styles from './WorkspacePage.module.css';
import { Facts } from './views/Facts';
import { Timeline } from './views/Timeline';

export default function Shipments() {
  return (
    <section className={styles.workspace}>
      <h1>Shipment tracking</h1>
      <Facts
        title="Consignment SH-418"
        items={[
          ['Carrier', 'Northline'],
          ['Destination', 'Lyon'],
          ['Pieces', '8'],
        ]}
      />
      <Timeline
        title="Tracking events"
        events={[
          ['06:45', 'Manifest received'],
          ['08:10', 'Trailer departed the hub'],
          ['12:20', 'Accepted at regional depot'],
        ]}
      />
    </section>
  );
}
