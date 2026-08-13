import { DEFAULT_SLOT_ID } from '../../data/checkout';
import type {
  AddressDraft,
  CheckoutStep,
  FieldErrors,
  PaymentDraft,
  PlacedOrder,
} from '../../types/checkout';

export interface CheckoutState {
  isOpen: boolean;
  step: CheckoutStep;
  address: AddressDraft;
  payment: PaymentDraft;
  addressErrors: FieldErrors<AddressDraft>;
  paymentErrors: FieldErrors<PaymentDraft>;
  isPlacing: boolean;
  order: PlacedOrder | null;
}

export type CheckoutAction =
  | { type: 'open'; step: CheckoutStep }
  | { type: 'close' }
  | { type: 'goTo'; step: CheckoutStep }
  | { type: 'patchAddress'; patch: Partial<AddressDraft> }
  | { type: 'patchPayment'; patch: Partial<PaymentDraft> }
  | { type: 'setAddressErrors'; errors: FieldErrors<AddressDraft> }
  | { type: 'setPaymentErrors'; errors: FieldErrors<PaymentDraft> }
  | { type: 'placing' }
  | { type: 'placed'; order: PlacedOrder }
  | { type: 'reset' };

export const EMPTY_ADDRESS: AddressDraft = {
  mode: 'delivery',
  fullName: '',
  phone: '',
  street: '',
  apartment: '',
  city: '',
  postcode: '',
  slotId: DEFAULT_SLOT_ID,
  note: '',
};

export const EMPTY_PAYMENT: PaymentDraft = {
  methodId: 'card',
  cardName: '',
  cardNumber: '',
  expiry: '',
  cvc: '',
};

export const INITIAL_CHECKOUT: CheckoutState = {
  isOpen: false,
  step: 'cart',
  address: EMPTY_ADDRESS,
  payment: EMPTY_PAYMENT,
  addressErrors: {},
  paymentErrors: {},
  isPlacing: false,
  order: null,
};

/**
 * Editing a field clears only that field's error, so the form stops shouting
 * as soon as the guest starts fixing it.
 */
function clearTouched<T>(
  errors: FieldErrors<T>,
  patch: Partial<T>,
): FieldErrors<T> {
  const next = { ...errors };
  for (const key of Object.keys(patch) as (keyof T)[]) {
    delete next[key];
  }
  return next;
}

export function checkoutReducer(
  state: CheckoutState,
  action: CheckoutAction,
): CheckoutState {
  switch (action.type) {
    case 'open':
      return { ...state, isOpen: true, step: action.step };

    case 'close':
      return { ...state, isOpen: false, isPlacing: false };

    case 'goTo':
      return { ...state, step: action.step };

    case 'patchAddress':
      return {
        ...state,
        address: { ...state.address, ...action.patch },
        addressErrors: clearTouched(state.addressErrors, action.patch),
      };

    case 'patchPayment':
      return {
        ...state,
        payment: { ...state.payment, ...action.patch },
        paymentErrors: clearTouched(state.paymentErrors, action.patch),
      };

    case 'setAddressErrors':
      return { ...state, addressErrors: action.errors };

    case 'setPaymentErrors':
      return { ...state, paymentErrors: action.errors };

    case 'placing':
      return { ...state, isPlacing: true, paymentErrors: {} };

    case 'placed':
      return {
        ...state,
        isPlacing: false,
        order: action.order,
        step: 'confirmation',
        // The PAN never survives the transaction.
        payment: { ...EMPTY_PAYMENT, methodId: state.payment.methodId },
      };

    case 'reset':
      return { ...INITIAL_CHECKOUT, address: state.address };

    default:
      return state;
  }
}
