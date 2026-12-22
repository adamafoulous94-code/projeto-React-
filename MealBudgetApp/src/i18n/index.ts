import { en } from './en';
import { pt } from './pt';

export type { Strings } from './pt';
export type Language = 'pt' | 'en';

export const strings = { pt, en };

const locales = { pt: 'pt-PT', en: 'en-IE' };

export function formatMoney(cents: number, language: Language) {
  return new Intl.NumberFormat(locales[language], { style: 'currency', currency: 'EUR' }).format(
    cents / 100,
  );
}

export function formatDate(date: Date, language: Language, options?: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat(locales[language], options).format(date);
}

export function formatWeek(dates: Date[], language: Language) {
  const dayAndMonth = (date: Date) =>
    `${date.getDate()} ${formatDate(date, language, { month: 'short' })}`;
  return `${dayAndMonth(dates[0])} – ${dayAndMonth(dates[dates.length - 1])}`;
}
