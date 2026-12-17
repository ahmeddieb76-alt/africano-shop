export type Locale = 'ar' | 'en' | 'fr';

export type Localized = Record<Locale, string>;

export function L(ar: string, en: string, fr: string): Localized {
  return { ar, en, fr };
}

export function pickLocalized(value: Localized, locale: Locale): string {
  return value[locale] ?? value.ar;
}
