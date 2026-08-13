import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { HTMLAttributes, ReactNode } from 'react';
import { IconButton } from './IconButton';
import { CloseIcon } from './icons/CloseIcon';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll';
import styles from './Modal.module.css';

export interface ModalProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className'> {
  open: boolean;
  onClose: () => void;
  /** id of the element naming the dialog. */
  labelledBy: string;
  describedBy?: string;
  header?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  closeLabel?: string;
  className?: string;
}

/**
 * Screen-sized dialog: header / body / footer in a fixed grid so the card can
 * never outgrow the viewport. The body clips rather than scrolls — panels are
 * responsible for fitting the space they are given.
 */
export function Modal({
  open,
  onClose,
  labelledBy,
  describedBy,
  header,
  footer,
  children,
  closeLabel = 'Close',
  className,
  ...rest
}: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useLockBodyScroll(open);
  useFocusTrap(dialogRef, open);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className={styles.overlay}>
      {/* Click-out shortcut only — Escape and the close button carry the keyboard. */}
      <div className={styles.backdrop} aria-hidden="true" onClick={onClose} />

      <div
        ref={dialogRef}
        className={[styles.dialog, className].filter(Boolean).join(' ')}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        tabIndex={-1}
        {...rest}
      >
        <IconButton
          className={styles.close}
          variant="plain"
          label={closeLabel}
          icon={<CloseIcon />}
          onClick={onClose}
        />

        {header ? <div className={styles.header}>{header}</div> : null}
        <div className={styles.body}>{children}</div>
        {footer ? <div className={styles.footer}>{footer}</div> : null}
      </div>
    </div>,
    document.body,
  );
}
