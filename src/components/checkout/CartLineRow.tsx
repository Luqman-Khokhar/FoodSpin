import { DishPlate } from '../ui/DishPlate';
import { QuantityStepper } from '../ui/QuantityStepper';
import { lineTotal } from '../../lib/cart';
import { formatCurrency } from '../../lib/money';
import type { CartLine } from '../../types/checkout';
import styles from './CartLineRow.module.css';

export interface CartLineRowProps {
  line: CartLine;
  onQuantityChange: (dishId: string, quantity: number) => void;
  onRemove: (dishId: string) => void;
}

export function CartLineRow({
  line,
  onQuantityChange,
  onRemove,
}: CartLineRowProps) {
  const { dish, quantity } = line;

  return (
    <li className={styles.row} data-accent={dish.accent}>
      <DishPlate
        className={styles.plate}
        dish={dish}
        diameter="var(--line-plate-d)"
        decorative
      />

      <span className={styles.text}>
        <span className={styles.name}>{dish.name}</span>
        <span className={styles.unit}>{formatCurrency(dish.price)} each</span>
      </span>

      <QuantityStepper
        value={quantity}
        itemName={dish.name}
        min={1}
        onChange={(next) => onQuantityChange(dish.id, next)}
      />

      <span className={styles.amount}>{formatCurrency(lineTotal(line))}</span>

      <button
        type="button"
        className={styles.remove}
        onClick={() => onRemove(dish.id)}
      >
        Remove
        <span className="visually-hidden"> {dish.name}</span>
      </button>
    </li>
  );
}
