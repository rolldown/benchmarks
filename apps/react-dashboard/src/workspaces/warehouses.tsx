import { useState } from 'react';
import { Schedule } from './views/Schedule';
import styles from './WorkspacePage.module.css';
import bins from './warehouses.module.css';

const zones = [
  { name: 'Receiving', location: 'West dock', used: 14, capacity: 20 },
  { name: 'Cold store', location: 'Chilled aisle', used: 28, capacity: 30 },
  { name: 'Bulk floor', location: 'East hall', used: 65, capacity: 100 },
  { name: 'Dispatch', location: 'South dock', used: 22, capacity: 35 },
];

export default function Warehouses() {
  const [selected, setSelected] = useState(zones[0]);
  return (
    <section className={styles.workspace}>
      <h1>Warehouse capacity</h1>
      <section className={bins.plan}>
        <h2>Pallet locations</h2>
        <div className={bins.floor}>
          {zones.map((zone) => (
            <button
              key={zone.name}
              aria-pressed={selected === zone}
              onClick={() => setSelected(zone)}
            >
              {zone.name}
              <meter
                min={0}
                max={zone.capacity}
                value={zone.used}
                aria-label={zone.name + ' occupancy'}
              />
            </button>
          ))}
        </div>
        <output>
          {selected.location} · {selected.capacity - selected.used} pallet
          positions available
        </output>
      </section>
      <Schedule
        title="Dock appointments"
        days={[
          ['Bay A', ['08:30 Inbound steel']],
          ['Bay B', ['10:15 Outbound sensors']],
        ]}
      />
    </section>
  );
}
