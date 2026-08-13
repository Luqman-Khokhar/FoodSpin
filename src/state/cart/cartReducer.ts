import { MAX_LINE_QUANTITY } from '../../data/checkout';
import type { CartLine } from '../../types/checkout';
import type { Dish } from '../../types/dish';

export type CartAction =
  | { type: 'add'; dish: Dish; quantity?: number }
  | { type: 'setQuantity'; dishId: string; quantity: number }
  | { type: 'remove'; dishId: string }
  | { type: 'clear' };

function clampQuantity(quantity: number): number {
  return Math.min(MAX_LINE_QUANTITY, Math.max(0, Math.round(quantity)));
}

export const INITIAL_CART: CartLine[] = [];

export function cartReducer(state: CartLine[], action: CartAction): CartLine[] {
  switch (action.type) {
    case 'add': {
      const step = action.quantity ?? 1;
      const existing = state.find((line) => line.dish.id === action.dish.id);

      if (!existing) {
        const quantity = clampQuantity(step);
        return quantity > 0 ? [...state, { dish: action.dish, quantity }] : state;
      }

      const quantity = clampQuantity(existing.quantity + step);
      // Already at the cap — return the same reference so React can bail out.
      if (quantity === existing.quantity) return state;

      return state.map((line) =>
        line.dish.id === action.dish.id ? { ...line, quantity } : line,
      );
    }

    case 'setQuantity': {
      const quantity = clampQuantity(action.quantity);
      if (quantity === 0) {
        return state.filter((line) => line.dish.id !== action.dishId);
      }

      return state.map((line) =>
        line.dish.id === action.dishId ? { ...line, quantity } : line,
      );
    }

    case 'remove':
      return state.filter((line) => line.dish.id !== action.dishId);

    case 'clear':
      return state.length === 0 ? state : INITIAL_CART;

    default:
      return state;
  }
}
