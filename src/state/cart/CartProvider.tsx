import { useCallback, useMemo, useReducer } from 'react';
import type { ReactNode } from 'react';
import { CartContext } from './CartContext';
import type { CartContextValue } from './CartContext';
import { INITIAL_CART, cartReducer } from './cartReducer';
import { calculateTotals, countItems } from '../../lib/cart';
import type { Dish } from '../../types/dish';

export interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [lines, dispatch] = useReducer(cartReducer, INITIAL_CART);

  const add = useCallback(
    (dish: Dish, quantity?: number) => dispatch({ type: 'add', dish, quantity }),
    [],
  );

  const setQuantity = useCallback(
    (dishId: string, quantity: number) =>
      dispatch({ type: 'setQuantity', dishId, quantity }),
    [],
  );

  const remove = useCallback(
    (dishId: string) => dispatch({ type: 'remove', dishId }),
    [],
  );

  const clear = useCallback(() => dispatch({ type: 'clear' }), []);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      totals: calculateTotals(lines),
      itemCount: countItems(lines),
      add,
      setQuantity,
      remove,
      clear,
    }),
    [lines, add, setQuantity, remove, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
