import { Button } from '../ui/Button';
import type { Dish } from '../../types/dish';
import styles from './DishDetails.module.css';

export interface DishDetailsProps {
  dish: Dish;
  headingId: string;
  onOrder: (dish: Dish) => void;
}

export function DishDetails({ dish, headingId, onOrder }: DishDetailsProps) {
  return (
    <div className={`${styles.details} ${styles.swap}`}>
      <p className={styles.price}>${dish.price}</p>
      <h1 id={headingId} className={styles.name}>
        {dish.name}
      </h1>
      <p className={styles.description}>{dish.description}</p>
      <Button className={styles.action} onClick={() => onOrder(dish)}>
        Order now
      </Button>
    </div>
  );
}
