import { FLOW_STEPS } from '../../data/checkout';
import type { CheckoutStep } from '../../types/checkout';
import styles from './CheckoutSteps.module.css';

export interface CheckoutStepsProps {
  current: CheckoutStep;
  /** Jump back to a step already completed; forward jumps stay disabled. */
  onJump: (step: CheckoutStep) => void;
  className?: string;
}

export function CheckoutSteps({ current, onJump, className }: CheckoutStepsProps) {
  const currentIndex = FLOW_STEPS.findIndex((step) => step.id === current);
  // The confirmation sits past the flow, so treat it as "everything done".
  const activeIndex = currentIndex === -1 ? FLOW_STEPS.length : currentIndex;

  return (
    <ol className={[styles.steps, className].filter(Boolean).join(' ')}>
      {FLOW_STEPS.map((step, index) => {
        const state =
          index < activeIndex ? 'done' : index === activeIndex ? 'current' : 'todo';

        return (
          <li key={step.id} className={styles.item} data-state={state}>
            <button
              type="button"
              className={styles.button}
              disabled={state !== 'done'}
              aria-current={state === 'current' ? 'step' : undefined}
              onClick={() => onJump(step.id)}
            >
              <span className={styles.marker} aria-hidden="true">
                {index + 1}
              </span>
              <span className={styles.label}>{step.label}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
