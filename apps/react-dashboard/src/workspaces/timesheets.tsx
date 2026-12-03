import { useState } from 'react';
import styles from './WorkspacePage.module.css';
import sheet from './timesheets.module.css';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
export default function Timesheets() {
  const [hours, setHours] = useState(['7.5', '6', '8', '', '']);
  return (
    <section className={styles.workspace}>
      <h1>Weekly time entry</h1>
      <fieldset className={sheet.sheet}>
        <legend>Portal migration · week of March 2</legend>
        <div className={sheet.week}>
          {days.map((day, i) => (
            <label key={day}>
              {day}
              <input
                type="number"
                min="0"
                max="24"
                step="0.25"
                value={hours[i]}
                onChange={(e) => {
                  const value = e.target.value;
                  if (e.target.validity.valid)
                    setHours(hours.map((h, j) => (j === i ? value : h)));
                }}
              />
            </label>
          ))}
        </div>
        <output>
          Week total · {hours.reduce((total, h) => total + Number(h), 0)} hours
        </output>
      </fieldset>
    </section>
  );
}
