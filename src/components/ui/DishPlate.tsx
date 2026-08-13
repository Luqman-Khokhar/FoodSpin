import type { Dish } from '../../types/dish';
import type { StyleWithVars } from '../../types/css';
import styles from './DishPlate.module.css';

export interface DishPlateProps {
  dish: Dish;
  /** Any CSS length; falls back to the inherited --plate-d. */
  diameter?: string;
  /** Hide from assistive tech when the plate only repeats nearby copy. */
  decorative?: boolean;
  /** Native <img> loading hint. */
  loading?: 'eager' | 'lazy';
  className?: string;
}

/**
 * Circular masked plate. The bitmap offsets come from the dish data so the same
 * component renders both the 100px orbit dishes and the 289px hub plate.
 */
export function DishPlate({
  dish,
  diameter,
  decorative = false,
  loading = 'lazy',
  className,
}: DishPlateProps) {
  const style: StyleWithVars = {
    '--plate-img-w': `${dish.crop.width}%`,
    '--plate-img-h': `${dish.crop.height}%`,
    '--plate-img-x': `${dish.crop.x}%`,
    '--plate-img-y': `${dish.crop.y}%`,
  };

  if (diameter) style['--plate-d'] = diameter;

  return (
    <span
      className={[styles.plate, className].filter(Boolean).join(' ')}
      style={style}
    >
      <img
        className={styles.image}
        src={dish.image}
        alt={decorative ? '' : dish.alt}
        loading={loading}
        decoding="async"
        draggable={false}
      />
    </span>
  );
}
