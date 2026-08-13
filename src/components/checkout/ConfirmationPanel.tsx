import { DishPlate } from '../ui/DishPlate';
import { CheckIcon } from '../ui/icons/CheckIcon';
import { getPaymentMethod } from '../../data/checkout';
import { formatCurrency } from '../../lib/money';
import type { PlacedOrder } from '../../types/checkout';
import styles from './ConfirmationPanel.module.css';

export interface ConfirmationPanelProps {
  order: PlacedOrder;
}

function formatEta(placedAt: number, etaMinutes: number): string {
  return new Date(placedAt + etaMinutes * 60_000).toLocaleTimeString([], {
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function ConfirmationPanel({ order }: ConfirmationPanelProps) {
  const method = getPaymentMethod(order.methodId);
  const isDelivery = order.address.mode === 'delivery';
  const destination = isDelivery
    ? [order.address.street, order.address.apartment, order.address.city]
        .filter(Boolean)
        .join(', ')
    : 'Collection at the counter';

  return (
    <div className={styles.panel}>
      <div className={styles.headline}>
        <span className={styles.badge} aria-hidden="true">
          <CheckIcon />
        </span>

        <p className={styles.eta}>
          {isDelivery ? 'At your door around' : 'Ready for collection at'}{' '}
          <strong>{formatEta(order.placedAt, order.etaMinutes)}</strong>
        </p>

        <p className={styles.reference}>
          Reference <strong>{order.reference}</strong>
        </p>

        <ul className={styles.plates}>
          {order.lines.map((line) => (
            <li key={line.dish.id} className={styles.plateItem}>
              <DishPlate
                dish={line.dish}
                diameter="var(--confirm-plate-d)"
                decorative
              />
              {line.quantity > 1 ? (
                <span className={styles.quantity}>{line.quantity}</span>
              ) : null}
            </li>
          ))}
        </ul>
      </div>

      <dl className={styles.recap}>
        <div className={styles.recapRow}>
          <dt>{isDelivery ? 'Delivering to' : 'Collected by'}</dt>
          <dd>
            {order.address.fullName}
            <span className={styles.sub}>{destination}</span>
          </dd>
        </div>

        <div className={styles.recapRow}>
          <dt>Paid with</dt>
          <dd>
            {method.label}
            {order.cardLast4 ? (
              <span className={styles.sub}>•••• {order.cardLast4}</span>
            ) : (
              <span className={styles.sub}>{method.hint}</span>
            )}
          </dd>
        </div>

        <div className={`${styles.recapRow} ${styles.totalRow}`}>
          <dt>Total</dt>
          <dd>{formatCurrency(order.totals.total)}</dd>
        </div>
      </dl>
    </div>
  );
}
