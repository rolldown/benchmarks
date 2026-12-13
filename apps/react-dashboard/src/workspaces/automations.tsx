import styles from './WorkspacePage.module.css';
import { Checklist } from './views/Checklist';
import { Timeline } from './views/Timeline';

export default function Automations() {
  return (
    <section className={styles.workspace}>
      <h1>Rule execution flow</h1>
      <Timeline
        title="Low-stock rule"
        events={[
          ['Trigger', 'Available stock falls below the reorder point'],
          ['Condition', 'No open purchase order exists'],
          ['Action', 'Create a draft requisition'],
        ]}
      />
      <Checklist
        title="Enable rule"
        items={['Validate warehouse scope', 'Preview a matching event']}
      />
    </section>
  );
}
