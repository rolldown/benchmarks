import { useState } from 'react';
import styles from './WorkspacePage.module.css';
import form from './settings.module.css';

const topics = ['Billing changes', 'Capacity reports', 'Approval requests'];
const frequencies = ['Immediately', 'Daily digest', 'Off'];
export default function Settings() {
  const [delivery, setDelivery] = useState(() =>
    topics.map(
      (topic) =>
        sessionStorage.getItem('notifications:' + topic) ?? frequencies[1],
    ),
  );
  return (
    <section className={styles.workspace}>
      <h1>Workspace preferences</h1>
      <fieldset className={form.preferences}>
        <legend>Notification delivery</legend>
        {topics.map((topic, i) => (
          <label key={topic}>
            {topic}
            <select
              value={delivery[i]}
              onChange={(e) => {
                const value = e.target.value;
                sessionStorage.setItem('notifications:' + topic, value);
                setDelivery(delivery.map((f, j) => (j === i ? value : f)));
              }}
            >
              {frequencies.map((f) => (
                <option key={f}>{f}</option>
              ))}
            </select>
          </label>
        ))}
      </fieldset>
    </section>
  );
}
