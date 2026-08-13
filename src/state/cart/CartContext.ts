import { createContext } from 'react';
import type { CartLine, OrderTotals } from '../../types/checkout';
import type { Dish } from '../../types/dish';

export interface CartContextValue {
  lines: CartLine[];
  /** Delivery-priced totals — the checkout re-prices for pickup itself. */
  totals: OrderTotals;
  itemCount: number;
  add: (dish: Dish, quantity?: number) => void;
  setQuantity: (dishId: string, quantity: number) => void;
  remove: (dishId: string) => void;
  clear: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);
