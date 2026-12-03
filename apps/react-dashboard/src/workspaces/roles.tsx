import styles from './WorkspacePage.module.css';
import { Permissions } from './views/Permissions';

export default function Roles() {
  return (
    <section className={styles.workspace}>
      <h1>Access control</h1>
      <Permissions />
    </section>
  );
}
