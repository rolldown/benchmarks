import styles from './WorkspacePage.module.css';
import { Reader } from './views/Reader';
import { Worksheet } from './views/Worksheet';

export default function Subscriptions() {
  return (
    <section className={styles.workspace}>
      <h1>Subscription changes</h1>
      <Reader
        title="Plan entitlements"
        entries={[
          ['Team', 'Includes five seats and monthly invoicing.'],
          ['Business', 'Includes consolidated billing and SSO.'],
        ]}
      />
      <Worksheet
        label="Billable seats"
        initial={12}
        unit="seats"
        result="Monthly charge at $18 per seat"
        calculate={(value) => '$' + (value * 18).toFixed(2)}
      />
    </section>
  );
}
