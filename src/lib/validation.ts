import { getPaymentMethod } from '../data/checkout';
import type {
  AddressDraft,
  FieldErrors,
  PaymentDraft,
} from '../types/checkout';

const PHONE_RE = /^[+()\d][\d\s()-]{6,19}$/;
const POSTCODE_RE = /^[A-Za-z\d][A-Za-z\d\s-]{2,9}$/;
const EXPIRY_RE = /^(0[1-9]|1[0-2])\/\d{2}$/;

export function digitsOnly(value: string): string {
  return value.replace(/\D/g, '');
}

/** Trim every string field so validation and storage see the same value. */
export function trimDraft<T extends object>(draft: T): T {
  const out = { ...draft };
  for (const key of Object.keys(out) as (keyof T)[]) {
    const value = out[key];
    if (typeof value === 'string') {
      out[key] = value.trim() as T[keyof T];
    }
  }
  return out;
}

/** Groups of four, capped at 19 digits (Amex renders 4-6-5 well enough). */
export function formatCardNumber(value: string): string {
  return (
    digitsOnly(value)
      .slice(0, 19)
      .match(/.{1,4}/g)
      ?.join(' ') ?? ''
  );
}

export function formatExpiry(value: string): string {
  const digits = digitsOnly(value).slice(0, 4);
  if (digits.length < 3) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export function luhn(cardNumber: string): boolean {
  const digits = digitsOnly(cardNumber);
  if (digits.length < 13) return false;

  let sum = 0;
  let double = false;

  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let digit = Number(digits[i]);
    if (double) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    double = !double;
  }

  return sum % 10 === 0;
}

export function isExpiryInFuture(expiry: string, now = new Date()): boolean {
  if (!EXPIRY_RE.test(expiry)) return false;

  const [month, year] = expiry.split('/').map(Number);
  const endOfMonth = new Date(2000 + year, month, 1);
  return endOfMonth > now;
}

export function validateAddress(draft: AddressDraft): FieldErrors<AddressDraft> {
  const errors: FieldErrors<AddressDraft> = {};

  if (draft.fullName.trim().length < 2) errors.fullName = 'Tell us who to ask for.';
  if (!PHONE_RE.test(draft.phone.trim())) errors.phone = 'Enter a reachable number.';

  if (draft.mode === 'delivery') {
    if (draft.street.trim().length < 4) errors.street = 'Street and number, please.';
    if (draft.city.trim().length < 2) errors.city = 'Which city?';
    if (!POSTCODE_RE.test(draft.postcode.trim())) {
      errors.postcode = 'Check the postcode.';
    }
  }

  return errors;
}

export function validatePayment(draft: PaymentDraft): FieldErrors<PaymentDraft> {
  const errors: FieldErrors<PaymentDraft> = {};

  if (!getPaymentMethod(draft.methodId).needsCardDetails) return errors;

  if (draft.cardName.trim().length < 2) errors.cardName = 'Name as printed on the card.';
  if (!luhn(draft.cardNumber)) errors.cardNumber = 'That card number looks wrong.';
  if (!isExpiryInFuture(draft.expiry)) errors.expiry = 'Use a future MM/YY.';

  const cvc = digitsOnly(draft.cvc);
  if (cvc.length < 3 || cvc.length > 4) errors.cvc = '3 or 4 digits.';

  return errors;
}

export function hasErrors(errors: Record<string, string | undefined>): boolean {
  return Object.values(errors).some(Boolean);
}
