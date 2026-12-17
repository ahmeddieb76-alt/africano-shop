'use client';

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ar } from './ar';
import { en } from './en';
import { fr } from './fr';
import { pickLocalized, type Locale, type Localized } from '../localized';

const dictionaries: Record<Locale, Record<string, string>> = { ar, en, fr };

export const locales: { id: Locale; labelKey: string }[] = [
  { id: 'ar', labelKey: 'lang.ar' },
  { id: 'en', labelKey: 'lang.en' },
  { id: 'fr', labelKey: 'lang.fr' },
];

const STORAGE_KEY = 'africano-market:locale';

export type { Locale, Localized };

interface I18nState {
  locale: Locale;
  dir: 'rtl' | 'ltr';
  setLocale: (locale: Locale) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  pick: (value: Localized) => string;
  price: (value: number) => string;
  num: (value: number) => string;
  date: (iso: string) => string;
  dateTime: (iso: string) => string;
}

const I18nContext = createContext<I18nState | null>(null);

function interpolate(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    vars[name] === undefined ? match : String(vars[name]),
  );
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('ar');

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === 'ar' || stored === 'en' || stored === 'fr') setLocaleState(stored);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // ignore storage errors
    }
  }, [locale]);

  const value = useMemo<I18nState>(() => {
    const dict = dictionaries[locale];
    const numberTag = locale === 'fr' ? 'fr-FR' : 'en-US';
    const dateTag = locale === 'ar' ? 'ar-EG' : locale === 'fr' ? 'fr-FR' : 'en-GB';
    const numberFormatter = new Intl.NumberFormat(numberTag, { maximumFractionDigits: 0 });
    const dateFormatter = new Intl.DateTimeFormat(dateTag, { day: 'numeric', month: 'long' });
    const dateTimeFormatter = new Intl.DateTimeFormat(dateTag, {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });

    return {
      locale,
      dir: locale === 'ar' ? 'rtl' : 'ltr',
      setLocale: setLocaleState,
      t: (key, vars) =>
        interpolate(dict[key] ?? dictionaries.en[key] ?? dictionaries.ar[key] ?? key, vars),
      pick: (localized) => pickLocalized(localized, locale),
      price: (amount) => {
        const formatted = numberFormatter.format(Math.round(amount));
        return locale === 'ar' ? `${formatted} ج.م` : `EGP ${formatted}`;
      },
      num: (amount) => numberFormatter.format(amount),
      date: (iso) => dateFormatter.format(new Date(iso)),
      dateTime: (iso) => dateTimeFormatter.format(new Date(iso)),
    };
  }, [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nState {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}
