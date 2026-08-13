import { useId } from 'react';
import type { InputHTMLAttributes } from 'react';
import styles from './Field.module.css';

type NativeInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'id' | 'value' | 'onChange' | 'className'
>;

export interface FieldProps extends NativeInputProps {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  error?: string;
  /** Columns to occupy in the parent form grid. */
  span?: 1 | 2;
  className?: string;
}

export function Field({
  label,
  value,
  onValueChange,
  error,
  span = 1,
  className,
  ...rest
}: FieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <p
      className={[styles.field, className].filter(Boolean).join(' ')}
      data-span={span}
      data-invalid={Boolean(error)}
    >
      {/* Label and error share one row so a failing field cannot grow the form. */}
      <span className={styles.head}>
        <label className={styles.label} htmlFor={id}>
          {label}
        </label>
        {error ? (
          <span id={errorId} className={styles.error} title={error}>
            {error}
          </span>
        ) : null}
      </span>
      <input
        id={id}
        className={styles.input}
        value={value}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onValueChange(event.target.value)}
        {...rest}
      />
    </p>
  );
}
