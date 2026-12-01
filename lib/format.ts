// Argentine number format for prices: "USD 9.500". Currency lives in config so
// other countries can reuse the same components later.
export const CURRENCY = { code: "USD", locale: "es-AR" } as const;
const NBSP = String.fromCharCode(160); // keeps "USD" and the amount on one line

export function usd(amount: number) {
  return `${CURRENCY.code}${NBSP}${new Intl.NumberFormat(CURRENCY.locale, { maximumFractionDigits: 0 }).format(amount)}`;
}
