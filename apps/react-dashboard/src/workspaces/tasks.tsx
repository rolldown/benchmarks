import { useState } from 'react';
import { Checklist } from './views/Checklist';
import styles from './WorkspacePage.module.css';
import task from './tasks.module.css';

const stages = ['Ready', 'In progress', 'Review', 'Done'];
const items = [
  'Write import schema',
  'Map customer fields',
  'Validate fixtures',
];
export default function Tasks() {
  const [positions, setPositions] = useState([0, 1, 2]);
  return (
    <section className={styles.workspace}>
      <h1>Sprint workbench</h1>
      <div className={task.queue}>
        {stages.map((stage, i) => (
          <section key={stage}>
            <h2>{stage}</h2>
            {items.map(
              (name, j) =>
                positions[j] === i && (
                  <div key={name} className={task.ticket}>
                    <span>{name}</span>
                    {i < stages.length - 1 && (
                      <button
                        onClick={() =>
                          setPositions(
                            positions.map((s, k) => (j === k ? s + 1 : s)),
                          )
                        }
                      >
                        Move to {stages[i + 1]}
                      </button>
                    )}
                  </div>
                ),
            )}
          </section>
        ))}
      </div>
      <Checklist
        title="Definition of done"
        items={[
          'Cover empty import',
          'Run migration preview',
          'Review exception report',
        ]}
      />
    </section>
  );
}
