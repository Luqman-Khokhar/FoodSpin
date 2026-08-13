const CURRENCY = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export function formatCurrency(amount: number): string {
  return CURRENCY.format(amount);
}

/** Money maths in floats needs pinning to cents before it is displayed. */
export function toCents(amount: number): number {
  return Math.round(amount * 100);
}

export function round2(amount: number): number {
  return toCents(amount) / 100;
}
