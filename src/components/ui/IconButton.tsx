import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './IconButton.module.css';

export type IconButtonVariant = 'accent' | 'plain';

export interface IconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Accessible name — icon buttons never have visible text. */
  label: string;
  variant?: IconButtonVariant;
  icon: ReactNode;
}

export function IconButton({
  label,
  icon,
  variant = 'accent',
  type = 'button',
  className,
  ...rest
}: IconButtonProps) {
  const classes = [styles.iconButton, styles[variant], className]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} aria-label={label} {...rest}>
      {icon}
    </button>
  );
}
