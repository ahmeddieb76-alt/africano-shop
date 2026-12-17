'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { locales, useI18n } from '@/lib/i18n';
import type { Locale } from '@/lib/localized';

const nav = [
  { href: '/', key: 'nav.home' },
  { href: '/compatibility', key: 'nav.compat' },
  { href: '/sell', key: 'nav.sell' },
  { href: '/chat', key: 'nav.chat' },
  { href: '/profile', key: 'nav.profile' },
];

export default function Header() {
  const pathname = usePathname();
  const { t, locale, setLocale } = useI18n();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand text-lg font-extrabold text-gold shadow-card">
            أ
          </span>
          <span className="leading-tight">
            <span className="block text-base font-extrabold text-brand">{t('brand.name')}</span>
            <span className="block text-[11px] text-muted">{t('brand.tagline')}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => {
            const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  active
                    ? 'rounded-xl bg-brand-light px-3 py-2 text-sm font-bold text-brand'
                    : 'rounded-xl px-3 py-2 text-sm font-semibold text-muted transition hover:bg-canvas hover:text-ink'
                }
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <label className="sr-only" htmlFor="locale">
            {t('lang.label')}
          </label>
          <select
            id="locale"
            value={locale}
            onChange={(event) => setLocale(event.target.value as Locale)}
            className="rounded-xl border border-line bg-white px-2 py-2 text-xs font-bold text-ink outline-none focus:border-brand"
          >
            {locales.map((item) => (
              <option key={item.id} value={item.id}>
                {t(item.labelKey)}
              </option>
            ))}
          </select>
          <Link
            href="/sell"
            className="hidden rounded-xl bg-gold px-4 py-2 text-sm font-extrabold text-brand-deep shadow-card transition hover:bg-gold-dark hover:text-white sm:inline-flex"
          >
            {t('nav.addListing')}
          </Link>
        </div>
      </div>

      <nav className="flex gap-1 overflow-x-auto border-t border-line px-3 py-2 md:hidden">
        {nav.map((item) => {
          const active = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={
                active
                  ? 'whitespace-nowrap rounded-lg bg-brand-light px-3 py-1.5 text-xs font-bold text-brand'
                  : 'whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold text-muted'
              }
            >
              {t(item.key)}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
