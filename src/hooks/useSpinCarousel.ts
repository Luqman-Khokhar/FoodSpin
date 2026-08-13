import { useCallback, useMemo, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent, RefObject } from 'react';

export interface UseSpinCarouselOptions {
  /** Number of seats on the ring. */
  slotCount: number;
  /** Degrees between two seats. */
  stepDeg: number;
  /** Disable pointer dragging (used for reduced-motion / coarse fallbacks). */
  draggable?: boolean;
}

export interface SpinDragHandlers {
  onPointerDown: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerMove: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerUp: (event: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerCancel: (event: ReactPointerEvent<HTMLDivElement>) => void;
}

export interface SpinCarousel {
  /** Slot parked at the top of the ring, always within [0, slotCount). */
  activeSlot: number;
  /** Degrees to apply to the ring, drag included. */
  rotation: number;
  isDragging: boolean;
  wheelRef: RefObject<HTMLDivElement | null>;
  dragHandlers: SpinDragHandlers;
  goToSlot: (slot: number) => void;
  next: () => void;
  prev: () => void;
  /** True when the gesture that just ended was a spin rather than a tap. */
  wasDragged: () => boolean;
}

const DRAG_THRESHOLD_DEG = 4;

function wrap(value: number, size: number): number {
  return ((value % size) + size) % size;
}

function shortestDelta(from: number, to: number, size: number): number {
  const half = size / 2;
  return wrap(to - from + half, size) - half;
}

function angleFromCenter(
  element: HTMLElement,
  clientX: number,
  clientY: number,
): number {
  const rect = element.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI;
}

/**
 * Drives the orbit: keeps a continuous slot pointer so the ring always turns
 * the short way round and never snaps back through 0°.
 */
export function useSpinCarousel({
  slotCount,
  stepDeg,
  draggable = true,
}: UseSpinCarouselOptions): SpinCarousel {
  const [index, setIndex] = useState(0);
  const [drag, setDrag] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const wheelRef = useRef<HTMLDivElement>(null);
  const lastAngleRef = useRef(0);
  const dragTotalRef = useRef(0);
  const draggedRef = useRef(false);
  const activePointerRef = useRef<number | null>(null);

  const goToSlot = useCallback(
    (slot: number) => {
      setIndex((current) => {
        const target = wrap(slot, slotCount);
        const delta = shortestDelta(
          wrap(current, slotCount),
          target,
          slotCount,
        );
        return current + delta;
      });
    },
    [slotCount],
  );

  const next = useCallback(() => setIndex((current) => current + 1), []);
  const prev = useCallback(() => setIndex((current) => current - 1), []);

  const endDrag = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (activePointerRef.current !== event.pointerId) return;
      activePointerRef.current = null;
      setIsDragging(false);

      const travelled = dragTotalRef.current;
      dragTotalRef.current = 0;
      setDrag(0);
      if (travelled === 0) return;

      setIndex((current) => Math.round(current - travelled / stepDeg));
    },
    [stepDeg],
  );

  const dragHandlers = useMemo<SpinDragHandlers>(
    () => ({
      onPointerDown: (event) => {
        if (!draggable || activePointerRef.current !== null) return;
        const element = wheelRef.current;
        if (!element) return;

        activePointerRef.current = event.pointerId;
        draggedRef.current = false;
        dragTotalRef.current = 0;
        lastAngleRef.current = angleFromCenter(
          element,
          event.clientX,
          event.clientY,
        );
        setIsDragging(true);
        event.currentTarget.setPointerCapture(event.pointerId);
      },
      onPointerMove: (event) => {
        if (activePointerRef.current !== event.pointerId) return;
        const element = wheelRef.current;
        if (!element) return;

        const angle = angleFromCenter(element, event.clientX, event.clientY);
        const delta = shortestDelta(lastAngleRef.current, angle, 360);
        lastAngleRef.current = angle;
        dragTotalRef.current += delta;

        if (Math.abs(dragTotalRef.current) > DRAG_THRESHOLD_DEG) {
          draggedRef.current = true;
        }
        setDrag(dragTotalRef.current);
      },
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
    }),
    [draggable, endDrag],
  );

  return {
    activeSlot: wrap(index, slotCount),
    rotation: -index * stepDeg + drag,
    isDragging,
    wheelRef,
    dragHandlers,
    goToSlot,
    next,
    prev,
    wasDragged: () => draggedRef.current,
  };
}
