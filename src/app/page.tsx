'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import ListingCard from '@/components/ListingCard';
import { categories } from '@/lib/data';
import { useI18n } from '@/lib/i18n';
import { useApp } from '@/lib/store';
import type { Category } from '@/lib/types';

type Sort = 'recommended' | 'price-asc' | 'price-desc';

export default function HomePage() {
  const { listings } = useApp();
  const { t, num } = useI18n();
  const [category, setCategory] = useState<Category | 'all'>('all');
  const [query, setQuery] = useState('');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sort, setSort] = useState<Sort>('recommended');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = listings.filter((listing) => {
      if (category !== 'all' && listing.category !== category) return false;
      if (verifiedOnly && listing.passport.source !== 'technician') return false;
      if (!q) return true;
      const haystack = [
        listing.title.ar,
        listing.title.en,
        listing.title.fr,
        listing.brand,
        listing.description.ar,
        listing.description.en,
        listing.description.fr,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    if (sort === 'price-asc') return [...out].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') return [...out].sort((a, b) => b.price - a.price);

    return [...out].sort((a, b) => {
      const rank = (source: string) => (source === 'technician' ? 0 : 1);
      const byPassport = rank(a.passport.source) - rank(b.passport.source);
      if (byPassport !== 0) return byPassport;
      return a.price / a.marketAverage - b.price / b.marketAverage;
    });
  }, [listings, category, query, verifiedOnly, sort]);

  const verifiedCount = listings.filter((listing) => listing.passport.source === 'technician').length;
  const trustPoints = [
    { title: t('home.trust1Title'), text: t('home.trust1Text'), icon: '🛡' },
    { title: t('home.trust2Title'), text: t('home.trust2Text'), icon: '📋' },
    { title: t('home.trust3Title'), text: t('home.trust3Text'), icon: '🔍' },
  ];

  return (
    <div>
      <section className="relative overflow-hidden bg-brand-deep text-white">
        <div className="pointer-events-none absolute -start-24 top-0 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
        <div className="pointer-events-none absolute -end-20 bottom-0 h-64 w-64 rounded-full bg-brand/40 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 md:py-20">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-gold ring-1 ring-white/15">
            {t('home.badge')}
          </span>
          <h1 className="mt-5 max-w-2xl text-3xl font-extrabold leading-[1.35] md:text-5xl md:leading-[1.3]">
            {t('home.title1')} <span className="text-gold">{t('home.title2')}</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 md:text-base">{t('home.sub')}</p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <div className="flex flex-1 items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-lift">
              <span className="text-muted" aria-hidden>
                ⌕
              </span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t('home.search')}
                className="w-full bg-transparent text-sm font-semibold text-ink outline-none placeholder:font-normal placeholder:text-muted"
              />
            </div>
            <Link href="/sell" className="btn-gold shrink-0">
              {t('home.sellCta')}
            </Link>
          </div>

          <dl className="mt-9 grid max-w-2xl grid-cols-3 gap-4 text-center sm:text-start">
            {[
              { value: t('home.statVerified', { n: verifiedCount }), label: t('home.statVerifiedLabel') },
              { value: t('home.statHours'), label: t('home.statHoursLabel') },
              { value: t('home.statTechs'), label: t('home.statTechsLabel') },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl bg-white/5 px-3 py-3 ring-1 ring-white/10">
                <dt className="text-xl font-extrabold text-gold md:text-2xl" dir="ltr">{stat.value}</dt>
                <dd className="mt-1 text-[11px] text-white/70 md:text-xs">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-6 max-w-6xl px-4">
        <div className="grid gap-3 sm:grid-cols-3">
          {trustPoints.map((point) => (
            <div key={point.title} className="rounded-xl2 border border-line bg-white p-4 shadow-card">
              <div className="flex items-center gap-2">
                <span className="text-lg" aria-hidden>
                  {point.icon}
                </span>
                <h3 className="text-sm font-extrabold text-ink">{point.title}</h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">{point.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-ink">{t('home.listingsTitle')}</h2>
            <p className="mt-1 text-xs text-muted">{t('home.count', { n: num(filtered.length) })}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2 text-xs font-bold text-ink">
              <input
                type="checkbox"
                checked={verifiedOnly}
                onChange={(event) => setVerifiedOnly(event.target.checked)}
                className="h-4 w-4 accent-brand"
              />
              {t('home.verifiedOnly')}
            </label>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as Sort)}
              className="rounded-xl border border-line bg-white px-3 py-2 text-xs font-bold text-ink outline-none"
            >
              <option value="recommended">{t('home.sortRecommended')}</option>
              <option value="price-asc">{t('home.sortAsc')}</option>
              <option value="price-desc">{t('home.sortDesc')}</option>
            </select>
          </div>
        </div>

        <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
          {categories.map((item) => {
            const active = category === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCategory(item.id)}
                className={
                  active
                    ? 'shrink-0 rounded-xl bg-brand px-3.5 py-2 text-xs font-extrabold text-white shadow-card'
                    : 'shrink-0 rounded-xl border border-line bg-white px-3.5 py-2 text-xs font-bold text-muted transition hover:border-brand hover:text-brand'
                }
              >
                {t(item.labelKey)}
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="card text-center">
            <p className="text-sm font-bold text-ink">{t('home.emptyTitle')}</p>
            <p className="mt-1 text-xs text-muted">{t('home.emptyText')}</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('all');
                setVerifiedOnly(false);
              }}
              className="btn-ghost mt-4"
            >
              {t('home.clearFilters')}
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </section>

      <section className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col items-start gap-4 rounded-xl2 bg-gradient-to-l from-brand to-brand-deep p-6 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-extrabold">{t('home.bannerTitle')}</h2>
            <p className="mt-1 text-sm text-white/75">{t('home.bannerText')}</p>
          </div>
          <Link href="/compatibility" className="btn-gold shrink-0">
            {t('home.bannerCta')}
          </Link>
        </div>
      </section>
    </div>
  );
}
