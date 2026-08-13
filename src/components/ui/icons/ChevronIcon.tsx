export type ChevronDirection = 'up' | 'down' | 'left' | 'right';

export interface ChevronIconProps {
  direction?: ChevronDirection;
  className?: string;
}

const ROTATION: Record<ChevronDirection, number> = {
  down: 0,
  left: 90,
  up: 180,
  right: -90,
};

/** Arrow glyph from the artboard control buttons (Figma #5:139 / #5:140). */
export function ChevronIcon({
  direction = 'down',
  className,
}: ChevronIconProps) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      style={{ transform: `rotate(${ROTATION[direction]}deg)` }}
    >
      <path
        d="M6 12L12 18L18 12M12 18V6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
