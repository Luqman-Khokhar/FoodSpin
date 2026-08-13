import { FeaturedDish } from './FeaturedDish';
import { SpinControls } from './SpinControls';
import { SpinWheel } from './SpinWheel';
import type { Dish } from '../../types/dish';
import type { SpinCarousel } from '../../hooks/useSpinCarousel';
import styles from './SpinStage.module.css';

export interface SpinStageProps {
  dishes: Dish[];
  activeDish: Dish;
  slotCount: number;
  stepDeg: number;
  spin: SpinCarousel;
  className?: string;
}

/** Backdrop disc + orbit + hub plate + arrows, composed at artboard ratios. */
export function SpinStage({
  dishes,
  activeDish,
  slotCount,
  stepDeg,
  spin,
  className,
}: SpinStageProps) {
  return (
    <div className={[styles.stage, className].filter(Boolean).join(' ')}>
      <SpinWheel
        dishes={dishes}
        slotCount={slotCount}
        stepDeg={stepDeg}
        spin={spin}
        label="Dish carousel — drag or use the arrow keys to spin"
      />
      <FeaturedDish dishes={dishes} activeDishId={activeDish.id} />
      <SpinControls onPrev={spin.prev} onNext={spin.next} />
      <p className={styles.status} role="status">
        {activeDish.name} selected
      </p>
    </div>
  );
}
