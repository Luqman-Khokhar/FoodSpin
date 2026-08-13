export interface LogoMarkProps {
  className?: string;
}

/** Brand mark: accent disc with the white droplet (Figma #8:12 + #8:13). */
export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="8" cy="8" r="8" fill="var(--theme-accent)" />
      <path
        d="M6 7.5C6 5.84315 3 0 3 0C3 0 0 5.84315 0 7.5C0 9.15685 1.34315 10.5 3 10.5C4.65685 10.5 6 9.15685 6 7.5Z"
        fill="var(--color-white)"
        transform="translate(5 5.5)"
      />
    </svg>
  );
}
