import { createContext } from 'react';
import type {
  AddressDraft,
  CheckoutStep,
  FieldErrors,
  OrderTotals,
  PaymentDraft,
  PlacedOrder,
} from '../../types/checkout';

export interface CheckoutContextValue {
  isOpen: boolean;
  step: CheckoutStep;
  address: AddressDraft;
  payment: PaymentDraft;
  addressErrors: FieldErrors<AddressDraft>;
  paymentErrors: FieldErrors<PaymentDraft>;
  isPlacing: boolean;
  order: PlacedOrder | null;
  /** Totals re-priced for the chosen fulfilment mode. */
  totals: OrderTotals;
  /** True while the basket is empty and there is nothing to check out. */
  isEmpty: boolean;
  open: (step?: CheckoutStep) => void;
  close: () => void;
  goTo: (step: CheckoutStep) => void;
  back: () => void;
  updateAddress: (patch: Partial<AddressDraft>) => void;
  updatePayment: (patch: Partial<PaymentDraft>) => void;
  /** Validates the address step and advances on success. */
  submitAddress: () => void;
  /** Validates payment, places the order and moves to the confirmation. */
  submitPayment: () => void;
  /** Clears the finished order and returns to the wheel. */
  startNewOrder: () => void;
}

export const CheckoutContext = createContext<CheckoutContextValue | null>(null);
