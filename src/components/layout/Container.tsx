import type { ElementType, ReactNode } from 'react';
import styles from './Container.module.css';

export interface ContainerProps {
  /** Rendered element — defaults to a plain div. */
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

/** 1080px content shell with the artboard's 100px page gutter. */
export function Container({
  as: Component = 'div',
  className,
  children,
}: ContainerProps) {
  return (
    <Component
      className={[styles.container, className].filter(Boolean).join(' ')}
    >
      {children}
    </Component>
  );
}
