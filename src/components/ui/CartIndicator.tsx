import { CartIcon } from './icons/CartIcon';
import styles from './CartIndicator.module.css';

export interface CartIndicatorProps {
  count: number;
  /** Given a handler the basket becomes the entry point to the checkout. */
  onClick?: () => void;
  className?: string;
}

/**
 * The artboard shows the basket with an accent dot and no cart screen behind
 * it. It now opens the order, and still announces its own contents.
 */
export function CartIndicator({ count, onClick, className }: CartIndicatorProps) {
  const label = count === 1 ? '1 dish in your order' : `${count} dishes in your order`;
  const classes = [styles.cart, className].filter(Boolean).join(' ');
  const content = (
    <>
      <CartIcon className={styles.icon} showBadge={count > 0 && !onClick} />
      {count > 0 && onClick ? (
        <span className={styles.badge} aria-hidden="true">
          {count}
        </span>
      ) : null}
      <span className="visually-hidden">{label}</span>
    </>
  );

  if (!onClick) {
    return (
      <p className={classes} data-filled={count > 0} role="status">
        {content}
      </p>
    );
  }

  return (
    <>
      <button
        type="button"
        className={classes}
        data-filled={count > 0}
        aria-label={`Open your order — ${label}`}
        onClick={onClick}
      >
        {content}
      </button>
      {/* Announcements live outside the button so its label stays stable. */}
      <span className="visually-hidden" role="status">
        {label}
      </span>
    </>
  );
}
