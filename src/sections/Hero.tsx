import { Container } from '../components/layout/Container';
import { DishDetails } from '../components/spin/DishDetails';
import { SpinStage } from '../components/spin/SpinStage';
import { getOrbitSlots, getOrbitStep } from '../lib/orbit';
import { useInView } from '../hooks/useInView';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useSpinCarousel } from '../hooks/useSpinCarousel';
import type { Dish } from '../types/dish';
import styles from './Hero.module.css';

const HEADING_ID = 'featured-dish-title';

export interface HeroProps {
  dishes: Dish[];
  onOrder: (dish: Dish) => void;
}

/**
 * Frames "1", "2" and "3" of the artboard are three keyframes of this one
 * screen: the orbit turns, the hub plate swaps and the palette follows the
 * dish. Selection state lives here because the copy and the wheel share it.
 */
export function Hero({ dishes, onOrder }: HeroProps) {
  const reduceMotion = useReducedMotion();
  const slotCount = getOrbitSlots(dishes.length);
  const stepDeg = getOrbitStep(slotCount);
  const spin = useSpinCarousel({
    slotCount,
    stepDeg,
    draggable: !reduceMotion,
  });
  const [heroRef, revealed] = useInView<HTMLElement>({
    disabled: reduceMotion,
  });

  const activeDish = dishes[spin.activeSlot % dishes.length];

  return (
    <section
      ref={heroRef}
      className={styles.hero}
      data-accent={activeDish.accent}
      data-revealed={revealed}
      aria-labelledby={HEADING_ID}
    >
      <Container className={styles.grid}>
        <div className={styles.copy}>
          <DishDetails
            key={activeDish.id}
            dish={activeDish}
            headingId={HEADING_ID}
            onOrder={onOrder}
          />
        </div>

        <SpinStage
          className={styles.stage}
          dishes={dishes}
          activeDish={activeDish}
          slotCount={slotCount}
          stepDeg={stepDeg}
          spin={spin}
        />
      </Container>
    </section>
  );
}
