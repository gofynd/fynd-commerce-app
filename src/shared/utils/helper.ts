import {NATIVE_ROUTE_MAPPING} from '../../app/config/config';
import {URL} from 'react-native-url-polyfill';
export function debounce<Params extends any[]>(
  func: any,
  timeout: number,
): (...args: Params) => void {
  let timer: NodeJS.Timeout;
  return (...args: Params) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      func(...args);
    }, timeout);
  };
}

export const getPageSlug = (url: string) => {
  const parsedURL = new URL(url);
  let path: string = parsedURL.pathname;
  if (path[0] === '/') {
    path = path.slice(1); // remove leading slash
  }
  return path;
};

export const checkIfNativeNavigation = (urlOrPath: string) => {
  let path: string;

  try {
    // Try parsing as full URL
    const parsedURL = new URL(urlOrPath);
    path = parsedURL.pathname;
  } catch (err) {
    // Not a full URL, treat it as path
    path = urlOrPath;
  }

  // Normalize path
  if (path.startsWith('/')) {
    path = path.slice(1);
  }

  return NATIVE_ROUTE_MAPPING[path]
    ? {
        ...NATIVE_ROUTE_MAPPING[path],
        params: {},
      }
    : false;
};
/**
 * Format a numeric value into a locale-aware string, optionally prefixed by a currency symbol.
 *
 * @param value           The number to format (may be 0). If null or undefined, returns empty string.
 * @param currencySymbol  Either an uppercase currency code (e.g. “USD”) or any other symbol/text to prefix.
 * @param locale          A BCP 47 locale tag (default “en-IN”).
 * @returns               A formatted string, e.g. “USD 1,234” or “₹1234”, or "" if value is nullish.
 */
export function currencyFormat(
  value: number | null | undefined,
  currencySymbol?: string,
  locale: string = 'en-IN',
): string {
  // Only format if value is defined (including 0)
  if (value != null) {
    // format the number part according to locale
    const formatted = value.toLocaleString(locale);

    if (currencySymbol) {
      // uppercase codes like “USD”, “EUR” → prefix with a space
      if (/^[A-Z]+$/.test(currencySymbol)) {
        return `${currencySymbol} ${formatted}`;
      }
      // any other symbol/text → prefix without space
      return `${currencySymbol}${formatted}`;
    }

    // no symbol → just the number
    return formatted;
  }

  // null or undefined → empty string
  return '';
}

/**
/**
 * @param tag  The locale identifier to validate (e.g. "en-US", "fr", "es-MX").
 * @returns    `true` if the runtime recognizes `tag` as a valid locale; otherwise `false`.
 */
export function isValidLocale(tag: string): boolean {
  try {
    (Intl as any).getCanonicalLocales(tag);
    return true;
  } catch {
    return false;
  }
}

/**
 * Returns a locale string for formatting dates or numbers.
 *
 * - If `locale` is `"en"` or falsy:
 *   - and `isCurrencyLocale` is true → returns DEFAULT_CURRENCY_LOCALE
 *   - otherwise → returns DEFAULT_UTC_LOCALE
 * - Otherwise, appends `countryCode` (if given) to `locale` unless it already contains a hyphen,
 *   then validates it via `isValidLocale`.
 *   Falls back to DEFAULT_UTC_LOCALE if invalid.
 *
 * @param locale            BCP-47 language tag (e.g. "en", "fr", "es-MX")
 * @param countryCode       ISO 3166-1 alpha-2 country code (e.g. "US", "IN")
 * @param isCurrencyLocale  whether we're looking for a currency-specific locale
 * @returns                 a valid locale string
 */
export function formatLocale(
  locale?: string,
  countryCode?: string,
  isCurrencyLocale: boolean = false,
): string {
  // If base language is English (or missing)
  if ((locale === 'en' || !locale) && isCurrencyLocale) {
    return 'en-IN';
  }
  if (locale === 'en' || !locale) {
    return 'en-US';
  }

  // Compose final locale, adding country code when needed
  const finalLocale = locale.includes('-')
    ? locale
    : `${locale}${countryCode ? `-${countryCode}` : ''}`;

  // Validate and return, or fall back
  return isValidLocale(finalLocale) ? finalLocale : 'en-US';
}
