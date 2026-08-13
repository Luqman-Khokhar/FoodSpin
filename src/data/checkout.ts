import type {
  CheckoutStepMeta,
  DeliverySlot,
  PaymentMethod,
} from '../types/checkout';

/** Flat courier fee, waived once the basket clears the threshold. */
export const DELIVERY_FEE = 4.5;
export const FREE_DELIVERY_THRESHOLD = 60;
export const TAX_RATE = 0.085;
export const PICKUP_ETA_MINUTES = 15;

/** Guard rail so one guest cannot order ninety plates by leaning on a key. */
export const MAX_LINE_QUANTITY = 9;

export const CHECKOUT_STEPS: CheckoutStepMeta[] = [
  { id: 'cart', label: 'Order', title: 'Your order' },
  { id: 'address', label: 'Address', title: 'Where is it going?' },
  { id: 'payment', label: 'Payment', title: 'How are you paying?' },
  { id: 'confirmation', label: 'Done', title: 'Order confirmed' },
];

/** Steps the guest walks through — confirmation is an outcome, not a step. */
export const FLOW_STEPS = CHECKOUT_STEPS.filter(
  (step) => step.id !== 'confirmation',
);

export const DELIVERY_SLOTS: DeliverySlot[] = [
  { id: 'asap', label: 'As soon as possible', etaMinutes: 35 },
  { id: 'in-1h', label: 'In about an hour', etaMinutes: 60 },
  { id: 'tonight', label: 'Tonight, 7:30 pm', etaMinutes: 180 },
];

export const DEFAULT_SLOT_ID = DELIVERY_SLOTS[0].id;

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'card',
    label: 'Card',
    hint: 'Visa, Mastercard or Amex',
    needsCardDetails: true,
  },
  {
    id: 'wallet',
    label: 'Wallet',
    hint: 'Pay from your FoodSpin balance',
    needsCardDetails: false,
  },
  {
    id: 'cash',
    label: 'Cash',
    hint: 'Pay the courier at the door',
    needsCardDetails: false,
  },
];

export function getPaymentMethod(id: string): PaymentMethod {
  return PAYMENT_METHODS.find((method) => method.id === id) ?? PAYMENT_METHODS[0];
}

export function getDeliverySlot(id: string): DeliverySlot {
  return DELIVERY_SLOTS.find((slot) => slot.id === id) ?? DELIVERY_SLOTS[0];
}
