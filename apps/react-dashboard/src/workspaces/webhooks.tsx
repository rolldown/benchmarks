import styles from './WorkspacePage.module.css';
import { Ledger } from './views/Ledger';
import { Reader } from './views/Reader';
import { Timeline } from './views/Timeline';

export default function Webhooks() {
  return (
    <section className={styles.workspace}>
      <h1>Webhook delivery inspector</h1>
      <Ledger
        title="Recent deliveries"
        columns={['Event', 'HTTP', 'Latency']}
        rows={[
          ['order.paid', '200', '84 ms'],
          ['stock.low', '503', '390 ms'],
        ]}
      />
      <Reader
        title="Response bodies"
        entries={[
          ['order.paid', 'Acknowledged by the accounting adapter.'],
          ['stock.low', 'Warehouse endpoint unavailable. Retry is scheduled.'],
        ]}
      />
      <Timeline
        title="Retry policy"
        events={[
          ['Attempt 1', 'Send immediately'],
          ['Attempt 2', 'Retry after 30 seconds'],
          ['Attempt 3', 'Retry after 5 minutes'],
        ]}
      />
    </section>
  );
}
