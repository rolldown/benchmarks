import styles from './WorkspacePage.module.css';
import { Facts } from './views/Facts';
import { Reader } from './views/Reader';

export default function Notifications() {
  return (
    <section className={styles.workspace}>
      <h1>Notification center</h1>
      <Reader
        title="Inbox"
        entries={[
          [
            'Approval required',
            'A purchase requisition for the calibration bench needs sign-off.',
          ],
          ['Export ready', 'The weekly revenue workbook is ready to download.'],
        ]}
      />
      <Facts
        title="Delivery channels"
        items={[
          ['Urgent', 'In-app and email'],
          ['Digest', 'Email at 08:00'],
        ]}
      />
    </section>
  );
}
