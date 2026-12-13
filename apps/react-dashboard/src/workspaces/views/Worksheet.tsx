import styles from './Worksheet.module.css';
import { useState } from 'react';
export function Worksheet({
  label,
  initial,
  unit,
  result,
  calculate,
  max,
}: {
  label: string;
  initial: number;
  unit: string;
  result: string;
  calculate: (value: number) => string;
  max?: number;
}) {
  const [raw, setRaw] = useState(String(initial));
  const valid =
    raw.trim() !== '' &&
    Number.isFinite(Number(raw)) &&
    Number(raw) >= 0 &&
    (max === undefined || Number(raw) <= max);
  return (
    <div className={styles.sheet}>
      <label>
        {label}
        <span>
          <input
            type="number"
            min="0"
            max={max}
            step="any"
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
          />
          {unit}
        </span>
      </label>
      <div>
        <strong>{result}</strong>
        <output aria-live="polite">
          {valid
            ? calculate(Number(raw))
            : max === undefined
              ? 'Enter a non-negative value'
              : 'Enter a value from 0 to ' + max}
        </output>
      </div>
    </div>
  );
}
