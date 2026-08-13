import { useCallback, useEffect, useMemo, useReducer, useRef } from 'react';
import type { ReactNode } from 'react';
import { CheckoutContext } from './CheckoutContext';
import type { CheckoutContextValue } from './CheckoutContext';
import { INITIAL_CHECKOUT, checkoutReducer } from './checkoutReducer';
import { useCart } from '../cart/useCart';
import { calculateTotals } from '../../lib/cart';
import {
  digitsOnly,
  hasErrors,
  trimDraft,
  validateAddress,
  validatePayment,
} from '../../lib/validation';
import {
  FLOW_STEPS,
  PICKUP_ETA_MINUTES,
  getDeliverySlot,
} from '../../data/checkout';
import type { CheckoutStep, PlacedOrder } from '../../types/checkout';

/** Fake authorisation latency so the paying state is visible. */
const PLACE_ORDER_MS = 900;

function createReference(): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const noise = Math.floor(Math.random() * 46_656)
    .toString(36)
    .toUpperCase()
    .padStart(3, '0');
  return `FS-${stamp}${noise}`;
}

export interface CheckoutProviderProps {
  children: ReactNode;
}

export function CheckoutProvider({ children }: CheckoutProviderProps) {
  const cart = useCart();
  const [state, dispatch] = useReducer(checkoutReducer, INITIAL_CHECKOUT);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const totals = useMemo(
    () => calculateTotals(cart.lines, state.address.mode),
    [cart.lines, state.address.mode],
  );

  const open = useCallback(
    (step: CheckoutStep = 'cart') => dispatch({ type: 'open', step }),
    [],
  );

  const close = useCallback(() => dispatch({ type: 'close' }), []);

  const goTo = useCallback(
    (step: CheckoutStep) => dispatch({ type: 'goTo', step }),
    [],
  );

  const back = useCallback(() => {
    const index = FLOW_STEPS.findIndex((step) => step.id === state.step);
    if (index > 0) dispatch({ type: 'goTo', step: FLOW_STEPS[index - 1].id });
  }, [state.step]);

  const updateAddress = useCallback<CheckoutContextValue['updateAddress']>(
    (patch) => dispatch({ type: 'patchAddress', patch }),
    [],
  );

  const updatePayment = useCallback<CheckoutContextValue['updatePayment']>(
    (patch) => dispatch({ type: 'patchPayment', patch }),
    [],
  );

  const submitAddress = useCallback(() => {
    const errors = validateAddress(state.address);
    dispatch({ type: 'setAddressErrors', errors });
    if (!hasErrors(errors)) dispatch({ type: 'goTo', step: 'payment' });
  }, [state.address]);

  const submitPayment = useCallback(() => {
    if (state.isPlacing || cart.lines.length === 0) return;

    const errors = validatePayment(state.payment);
    dispatch({ type: 'setPaymentErrors', errors });
    if (hasErrors(errors)) return;

    // Everything the receipt needs is captured now; the card number is not.
    const address = trimDraft(state.address);
    const cardDigits = digitsOnly(state.payment.cardNumber);
    const order: PlacedOrder = {
      reference: createReference(),
      placedAt: Date.now(),
      etaMinutes:
        address.mode === 'pickup'
          ? PICKUP_ETA_MINUTES
          : getDeliverySlot(address.slotId).etaMinutes,
      lines: cart.lines,
      totals,
      address,
      methodId: state.payment.methodId,
      cardLast4: cardDigits ? cardDigits.slice(-4) : null,
    };

    dispatch({ type: 'placing' });
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      dispatch({ type: 'placed', order });
      cart.clear();
    }, PLACE_ORDER_MS);
  }, [cart, state.address, state.isPlacing, state.payment, totals]);

  const startNewOrder = useCallback(() => {
    dispatch({ type: 'reset' });
  }, []);

  const value = useMemo<CheckoutContextValue>(
    () => ({
      ...state,
      totals,
      isEmpty: cart.lines.length === 0,
      open,
      close,
      goTo,
      back,
      updateAddress,
      updatePayment,
      submitAddress,
      submitPayment,
      startNewOrder,
    }),
    [
      state,
      totals,
      cart.lines.length,
      open,
      close,
      goTo,
      back,
      updateAddress,
      updatePayment,
      submitAddress,
      submitPayment,
      startNewOrder,
    ],
  );

  return (
    <CheckoutContext.Provider value={value}>{children}</CheckoutContext.Provider>
  );
}
