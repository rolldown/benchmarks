import { useState } from 'react';
import styles from './WorkspacePage.module.css';
import directory from './contacts.module.css';

const contacts = [
  {
    name: 'Nora Chen',
    role: 'Procurement lead',
    company: 'Tern Labs',
    email: 'nora@example.com',
  },
  {
    name: 'Emil Park',
    role: 'Finance controller',
    company: 'Alder Works',
    email: 'emil@example.com',
  },
  {
    name: 'Rae Kim',
    role: 'Account director',
    company: 'Tern Labs',
    email: 'rae@example.com',
  },
];

export default function Contacts() {
  const [query, setQuery] = useState('');
  const visible = contacts.filter((c) =>
    (c.name + ' ' + c.company)
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <section className={styles.workspace}>
      <h1>Contact directory</h1>
      <div className={directory.directory}>
        <label>
          Find a person or company
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <ul>
          {visible.map((c) => (
            <li key={c.email}>
              <strong>{c.name}</strong>
              <span>
                {c.role} · {c.company}
              </span>
              <a href={'mailto:' + c.email}>{c.email}</a>
            </li>
          ))}
        </ul>
        {!visible.length && <p>No matching contacts.</p>}
      </div>
    </section>
  );
}
