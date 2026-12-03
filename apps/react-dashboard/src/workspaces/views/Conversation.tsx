import styles from './Conversation.module.css';
import { useState } from 'react';
const threads = [
  {
    subject: 'Damaged parcel',
    contact: 'Morgan Lee',
    opening: 'The glass vial arrived broken. Can you arrange a replacement?',
  },
  {
    subject: 'Invoice copy',
    contact: 'Sam Ortiz',
    opening: 'Could you resend the invoice for order 4831?',
  },
];
export function Conversation() {
  const [active, setActive] = useState(0);
  const [replies, setReplies] = useState<Record<number, string[]>>({});
  const [draft, setDraft] = useState('');
  const thread = threads[active];
  return (
    <div className={styles.inbox}>
      <nav aria-label="Support conversations">
        {threads.map((t, i) => (
          <button
            key={t.subject}
            aria-pressed={active === i}
            onClick={() => {
              setActive(i);
              setDraft('');
            }}
          >
            {t.subject}
          </button>
        ))}
      </nav>
      <section>
        <h3>{thread.contact}</h3>
        <p className={styles.incoming}>{thread.opening}</p>
        {replies[active]?.map((text, i) => (
          <p key={i} className={styles.outgoing}>
            {text}
          </p>
        ))}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!draft.trim()) return;
            setReplies({
              ...replies,
              [active]: [...(replies[active] ?? []), draft.trim()],
            });
            setDraft('');
          }}
        >
          <label>
            Reply
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
          </label>
          <button disabled={!draft.trim()}>Send reply</button>
        </form>
      </section>
    </div>
  );
}
