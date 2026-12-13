import { useState } from 'react';
import { Schedule } from './views/Schedule';
import styles from './WorkspacePage.module.css';
import calendar from './calendar.module.css';

const weeks: { title: string; days: [string, string[]][] }[] = [
  {
    title: 'March 2–6',
    days: [
      ['Mon 02', ['09:30 Planning']],
      ['Tue 03', ['14:00 Design review']],
      ['Wed 04', ['11:00 Customer demo']],
      ['Thu 05', ['10:00 Release check']],
      ['Fri 06', ['15:00 Retrospective']],
    ],
  },
  {
    title: 'March 9–13',
    days: [
      ['Mon 09', ['09:30 Planning']],
      ['Tue 10', []],
      ['Wed 11', ['10:00 Pilot review']],
      ['Thu 12', ['13:00 Partner call']],
      ['Fri 13', ['15:00 Sprint demo']],
    ],
  },
];
export default function Calendar() {
  const [index, setIndex] = useState(0);
  return (
    <section className={styles.workspace}>
      <h1>Team week planner</h1>
      <div className={calendar.planner}>
        <div className={calendar.toolbar}>
          <button disabled={index === 0} onClick={() => setIndex(index - 1)}>
            Previous week
          </button>
          <span>Europe/London</span>
          <button
            disabled={index === weeks.length - 1}
            onClick={() => setIndex(index + 1)}
          >
            Next week
          </button>
        </div>
        <Schedule title={weeks[index].title} days={weeks[index].days} />
      </div>
    </section>
  );
}
