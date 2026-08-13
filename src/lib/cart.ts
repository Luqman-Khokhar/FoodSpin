import {
  DELIVERY_FEE,
  FREE_DELIVERY_THRESHOLD,
  TAX_RATE,
} from '../data/checkout';
import { round2 } from './money';
import type { CartLine, FulfilmentMode, OrderTotals } from '../types/checkout';

export const EMPTY_TOTALS: OrderTotals = {
  itemCount: 0,
  subtotal: 0,
  delivery: 0,
  tax: 0,
  total: 0,
};

export function countItems(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

export function lineTotal(line: CartLine): number {
  return round2(line.dish.price * line.quantity);
}

/** Single source of truth for pricing — panels only ever read the result. */
export function calculateTotals(
  lines: CartLine[],
  mode: FulfilmentMode = 'delivery',
): OrderTotals {
  const itemCount = countItems(lines);

  if (itemCount === 0) return EMPTY_TOTALS;

  const subtotal = round2(
    lines.reduce((sum, line) => sum + line.dish.price * line.quantity, 0),
  );

  const chargesDelivery =
    mode === 'delivery' && subtotal < FREE_DELIVERY_THRESHOLD;
  const delivery = chargesDelivery ? DELIVERY_FEE : 0;
  const tax = round2(subtotal * TAX_RATE);

  return {
    itemCount,
    subtotal,
    delivery,
    tax,
    total: round2(subtotal + delivery + tax),
  };
}

/** How much more the basket needs before the courier is free. */
export function amountToFreeDelivery(subtotal: number): number {
  return Math.max(0, round2(FREE_DELIVERY_THRESHOLD - subtotal));
}
