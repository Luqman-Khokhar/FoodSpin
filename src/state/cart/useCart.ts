import { useContext } from 'react';
import { CartContext } from './CartContext';
import type { CartContextValue } from './CartContext';

export function useCart(): CartContextValue {
  const value = useContext(CartContext);

  if (!value) {
    throw new Error('useCart must be used inside <CartProvider>.');
  }

  return value;
}
