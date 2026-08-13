import type { ReactNode } from 'react';
import styles from './ChoiceCard.module.css';

export interface ChoiceCardProps {
  /** Radio group name — cards sharing it behave as one group. */
  name: string;
  value: string;
  checked: boolean;
  onSelect: (value: string) => void;
  title: string;
  hint?: string;
  meta?: ReactNode;
  className?: string;
}

/** Radio dressed as a card. Native input keeps arrow-key group behaviour. */
export function ChoiceCard({
  name,
  value,
  checked,
  onSelect,
  title,
  hint,
  meta,
  className,
}: ChoiceCardProps) {
  return (
    <label
      className={[styles.card, className].filter(Boolean).join(' ')}
      data-checked={checked}
    >
      <input
        className={styles.input}
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onSelect(value)}
      />

      <span className={styles.dot} aria-hidden="true" />

      <span className={styles.text}>
        <span className={styles.title}>{title}</span>
        {hint ? <span className={styles.hint}>{hint}</span> : null}
      </span>

      {meta ? <span className={styles.meta}>{meta}</span> : null}
    </label>
  );
}
