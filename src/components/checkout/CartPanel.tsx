import { CartLineRow } from './CartLineRow';
import { Button } from '../ui/Button';
import { useCart } from '../../state/cart/useCart';
import type { CartLine } from '../../types/checkout';
import styles from './CartPanel.module.css';

export interface CartPanelProps {
  lines: CartLine[];
  /** Closes the dialog so the guest can spin the wheel again. */
  onBrowse: () => void;
}

export function CartPanel({ lines, onBrowse }: CartPanelProps) {
  const { setQuantity, remove, clear } = useCart();

  if (lines.length === 0) {
    return (
      <div className={styles.empty}>
        <p className={styles.emptyTitle}>Nothing on the table yet</p>
        <p className={styles.emptyBody}>
          Spin the wheel, pick a plate and it lands here.
        </p>
        <Button onClick={onBrowse}>Back to the menu</Button>
      </div>
    );
  }

  return (
    <div className={styles.panel}>
      <ul className={styles.lines}>
        {lines.map((line) => (
          <CartLineRow
            key={line.dish.id}
            line={line}
            onQuantityChange={setQuantity}
            onRemove={remove}
          />
        ))}
      </ul>

      <div className={styles.actions}>
        <button type="button" className={styles.link} onClick={onBrowse}>
          Add another dish
        </button>
        <button type="button" className={styles.link} onClick={clear}>
          Empty the order
        </button>
      </div>
    </div>
  );
}
