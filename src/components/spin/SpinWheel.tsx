import { useEffect, useRef } from 'react';
import type { KeyboardEvent } from 'react';
import { DishPlate } from '../ui/DishPlate';
import type { Dish } from '../../types/dish';
import type { StyleWithVars } from '../../types/css';
import type { SpinCarousel } from '../../hooks/useSpinCarousel';
import styles from './SpinWheel.module.css';

export interface SpinWheelProps {
  dishes: Dish[];
  slotCount: number;
  stepDeg: number;
  spin: SpinCarousel;
  label: string;
}

/**
 * Dashed orbit with one plate per seat. Seats repeat the dish list so the ring
 * always reads as full — exactly how the artboard fills ten seats from five
 * photographs.
 */
export function SpinWheel({
  dishes,
  slotCount,
  stepDeg,
  spin,
  label,
}: SpinWheelProps) {
  const slotRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const { wheelRef, activeSlot } = spin;

  useEffect(() => {
    const ring = wheelRef.current;
    if (!ring || !ring.contains(document.activeElement)) return;
    slotRefs.current[activeSlot]?.focus();
  }, [activeSlot, wheelRef]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault();
        spin.next();
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault();
        spin.prev();
        break;
      case 'Home':
        event.preventDefault();
        spin.goToSlot(0);
        break;
      default:
        break;
    }
  };

  const ringStyle: StyleWithVars = { '--spin': `${spin.rotation}deg` };

  return (
    <div className={styles.backdrop}>
      <div
        ref={wheelRef}
        className={styles.ring}
        style={ringStyle}
        data-dragging={spin.isDragging}
        role="group"
        aria-label={label}
        onKeyDown={handleKeyDown}
        {...spin.dragHandlers}
      >
        <svg
          className={styles.track}
          viewBox="0 0 560 560"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <circle
            cx="280"
            cy="280"
            r="279"
            stroke="var(--color-ring)"
            strokeWidth="2"
            strokeDasharray="10 20"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {Array.from({ length: slotCount }, (_, slot) => {
          const dish = dishes[slot % dishes.length];
          const isActive = slot === activeSlot;
          const slotStyle: StyleWithVars = {
            '--slot-angle': `${slot * stepDeg}deg`,
          };

          return (
            <button
              key={slot}
              ref={(element) => {
                slotRefs.current[slot] = element;
              }}
              type="button"
              className={styles.slot}
              style={slotStyle}
              tabIndex={isActive ? 0 : -1}
              aria-current={isActive ? 'true' : undefined}
              aria-label={`Show ${dish.name}`}
              onClick={() => {
                if (spin.wasDragged()) return;
                spin.goToSlot(slot);
              }}
            >
              <span className={styles.slotInner} data-active={isActive}>
                <DishPlate dish={dish} decorative />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
