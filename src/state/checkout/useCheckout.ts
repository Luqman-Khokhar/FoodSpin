import { useContext } from 'react';
import { CheckoutContext } from './CheckoutContext';
import type { CheckoutContextValue } from './CheckoutContext';

export function useCheckout(): CheckoutContextValue {
  const value = useContext(CheckoutContext);

  if (!value) {
    throw new Error('useCheckout must be used inside <CheckoutProvider>.');
  }

  return value;
}
