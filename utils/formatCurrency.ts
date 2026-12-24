/**
 * The one way the site writes an amount of money: "€20,315", "£9,790",
 * "CHF 1,460", "€512.50".
 *
 * The locale is fixed to en-GB on purpose. Number.prototype.toLocaleString()
 * without a locale follows the runtime: the server (Node, en-US) wrote
 * "€20,315" and a browser set to Italian or German wrote "€20.315", so the
 * same figure changed with the reader's browser (seen on /compare, a client
 * component). With a fixed locale the server and every browser agree.
 */
export type Currency = "EUR" | "GBP" | "CHF";

const formatters = new Map<string, Intl.NumberFormat>();

function formatter(currency: Currency, decimals: 0 | 2): Intl.NumberFormat {
  const key = `${currency}:${decimals}`;
  let f = formatters.get(key);
  if (!f) {
    f = new Intl.NumberFormat("en-GB", { style: "currency", currency, minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    formatters.set(key, f);
  }
  return f;
}

/** Whole amounts without decimals ("€1,200"), others with two ("€512.50"). */
export function formatCurrency(amount: number, currency: Currency = "EUR"): string {
  return formatter(currency, Number.isInteger(amount) ? 0 : 2).format(amount);
}
