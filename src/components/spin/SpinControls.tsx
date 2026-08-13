import { IconButton } from '../ui/IconButton';
import { ChevronIcon } from '../ui/icons/ChevronIcon';
import styles from './SpinControls.module.css';

export interface SpinControlsProps {
  onPrev: () => void;
  onNext: () => void;
  prevLabel?: string;
  nextLabel?: string;
}

export function SpinControls({
  onPrev,
  onNext,
  prevLabel = 'Previous dish',
  nextLabel = 'Next dish',
}: SpinControlsProps) {
  return (
    <div className={styles.controls}>
      <IconButton
        className={styles.prev}
        label={prevLabel}
        icon={<ChevronIcon direction="left" />}
        onClick={onPrev}
      />
      <IconButton
        className={styles.next}
        label={nextLabel}
        icon={<ChevronIcon direction="right" />}
        onClick={onNext}
      />
    </div>
  );
}
