import type { Dish } from './dish';

/** One dish plus how many of it the guest wants. */
export interface CartLine {
  dish: Dish;
  quantity: number;
}

export interface OrderTotals {
  /** Number of plates, not number of distinct dishes. */
  itemCount: number;
  subtotal: number;
  delivery: number;
  tax: number;
  total: number;
}

export type FulfilmentMode = 'delivery' | 'pickup';

export type CheckoutStep = 'cart' | 'address' | 'payment' | 'confirmation';

export interface CheckoutStepMeta {
  id: CheckoutStep;
  label: string;
  /** Shown as the modal heading for this step. */
  title: string;
}

export interface DeliverySlot {
  id: string;
  label: string;
  /** Minutes from "order placed" to "at the door", used for the ETA. */
  etaMinutes: number;
}

export type PaymentMethodId = 'card' | 'wallet' | 'cash';

export interface PaymentMethod {
  id: PaymentMethodId;
  label: string;
  hint: string;
  /** Card is the only method that opens a details form. */
  needsCardDetails: boolean;
}

export interface AddressDraft {
  mode: FulfilmentMode;
  fullName: string;
  phone: string;
  street: string;
  apartment: string;
  city: string;
  postcode: string;
  slotId: string;
  note: string;
}

export interface PaymentDraft {
  methodId: PaymentMethodId;
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
}

/**
 * What survives after "Pay". The card number is deliberately absent — only the
 * last four digits are kept, so the PAN never outlives the form state.
 */
export interface PlacedOrder {
  reference: string;
  placedAt: number;
  etaMinutes: number;
  lines: CartLine[];
  totals: OrderTotals;
  address: AddressDraft;
  methodId: PaymentMethodId;
  cardLast4: string | null;
}

export type FieldErrors<T> = Partial<Record<keyof T, string>>;
