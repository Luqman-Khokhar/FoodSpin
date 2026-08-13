import { MAX_LINE_QUANTITY } from '../../data/checkout';
import styles from './QuantityStepper.module.css';

export interface QuantityStepperProps {
  value: number;
  /** Named so screen readers hear which dish is being changed. */
  itemName: string;
  onChange: (quantity: number) => void;
  min?: number;
  max?: number;
  className?: string;
}

export function QuantityStepper({
  value,
  itemName,
  onChange,
  min = 0,
  max = MAX_LINE_QUANTITY,
  className,
}: QuantityStepperProps) {
  return (
    <span className={[styles.stepper, className].filter(Boolean).join(' ')}>
      <button
        type="button"
        className={styles.step}
        aria-label={`One less ${itemName}`}
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
      >
        &minus;
      </button>

      <output className={styles.value} aria-label={`${itemName} quantity`}>
        {value}
      </output>

      <button
        type="button"
        className={styles.step}
        aria-label={`One more ${itemName}`}
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </span>
  );
}
