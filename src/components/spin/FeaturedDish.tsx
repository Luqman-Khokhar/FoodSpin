import { DishPlate } from '../ui/DishPlate';
import type { Dish } from '../../types/dish';
import styles from './FeaturedDish.module.css';

export interface FeaturedDishProps {
  dishes: Dish[];
  activeDishId: string;
}

/**
 * Hub plate. Every dish is kept mounted so swapping is a cross-fade rather
 * than a flash of an unloaded bitmap.
 */
export function FeaturedDish({ dishes, activeDishId }: FeaturedDishProps) {
  return (
    <div className={styles.featured}>
      {dishes.map((dish) => (
        <div
          key={dish.id}
          className={styles.layer}
          data-active={dish.id === activeDishId}
        >
          <DishPlate
            dish={dish}
            decorative
            loading={dish.id === activeDishId ? 'eager' : 'lazy'}
          />
        </div>
      ))}
    </div>
  );
}
