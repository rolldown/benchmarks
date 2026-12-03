import styles from './Checklist.module.css';
import { useState } from 'react';
export function Checklist({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  const [done, setDone] = useState<string[]>([]);
  return (
    <fieldset className={styles.list}>
      <legend>{title}</legend>
      {items.map((item) => (
        <label key={item}>
          <input
            type="checkbox"
            checked={done.includes(item)}
            onChange={(e) =>
              setDone(
                e.target.checked
                  ? [...done, item]
                  : done.filter((i) => i !== item),
              )
            }
          />
          <span>{item}</span>
        </label>
      ))}
      <output>
        {done.length} of {items.length} complete
      </output>
    </fieldset>
  );
}
