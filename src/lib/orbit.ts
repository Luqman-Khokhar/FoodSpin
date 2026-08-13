/**
 * The artboard seats ten plates 36° apart and fills them from five photographs.
 * Any other menu length keeps that density but rounds the seat count to a whole
 * number of repeats, so two identical plates never end up side by side.
 */
export const ORBIT_TARGET_SLOTS = 10;

export function getOrbitSlots(dishCount: number): number {
  if (dishCount <= 0) return ORBIT_TARGET_SLOTS;
  const repeats = Math.max(1, Math.floor(ORBIT_TARGET_SLOTS / dishCount));
  return dishCount * repeats;
}

export function getOrbitStep(slotCount: number): number {
  return 360 / slotCount;
}
