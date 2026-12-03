import styles from './WorkspacePage.module.css';
import { Conversation } from './views/Conversation';

export default function Conversations() {
  return (
    <section className={styles.workspace}>
      <h1>Support inbox</h1>
      <Conversation />
    </section>
  );
}
