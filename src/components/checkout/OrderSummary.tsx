import { amountToFreeDelivery } from '../../lib/cart';
import { formatCurrency } from '../../lib/money';
import type { OrderTotals } from '../../types/checkout';
import styles from './OrderSummary.module.css';

export interface OrderSummaryProps {
  totals: OrderTotals;
  /** Delivery row is hidden for pickup, where there is no courier. */
  showDelivery?: boolean;
  className?: string;
}

export function OrderSummary({
  totals,
  showDelivery = true,
  className,
}: OrderSummaryProps) {
  const missing = amountToFreeDelivery(totals.subtotal);
  const showNudge = showDelivery && totals.delivery > 0 && missing > 0;

  return (
    <aside
      className={[styles.summary, className].filter(Boolean).join(' ')}
      aria-label="Order summary"
    >
      <h3 className={styles.heading}>Summary</h3>

      <dl className={styles.rows}>
        <div className={styles.row}>
          <dt>
            Subtotal
            <span className={styles.count}>
              {' '}
              · {totals.itemCount} {totals.itemCount === 1 ? 'plate' : 'plates'}
            </span>
          </dt>
          <dd>{formatCurrency(totals.subtotal)}</dd>
        </div>

        {showDelivery ? (
          <div className={styles.row}>
            <dt>Delivery</dt>
            <dd>
              {totals.delivery > 0 ? formatCurrency(totals.delivery) : 'Free'}
            </dd>
          </div>
        ) : null}

        <div className={styles.row}>
          <dt>Tax</dt>
          <dd>{formatCurrency(totals.tax)}</dd>
        </div>

        <div className={`${styles.row} ${styles.total}`}>
          <dt>Total</dt>
          <dd>{formatCurrency(totals.total)}</dd>
        </div>
      </dl>

      {showNudge ? (
        <p className={styles.nudge}>
          {formatCurrency(missing)} more and delivery is on us.
        </p>
      ) : null}
    </aside>
  );
}
