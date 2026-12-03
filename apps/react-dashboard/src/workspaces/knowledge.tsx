import styles from './WorkspacePage.module.css';
import { Reader } from './views/Reader';

export default function Knowledge() {
  return (
    <section className={styles.workspace}>
      <h1>Support knowledge base</h1>
      <Reader
        title="Troubleshooting articles"
        entries={[
          [
            'Reconnect a gateway',
            'Check the link light, then renew the gateway lease.',
          ],
          [
            'Reset an operator account',
            'Verify the recovery address before sending a reset link.',
          ],
          [
            'Export a statement',
            'Open Billing, select the month, and download CSV.',
          ],
        ]}
      />
    </section>
  );
}
