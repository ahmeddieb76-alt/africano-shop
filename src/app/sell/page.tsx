'use client';

import Link from 'next/link';
import { useState } from 'react';
import { categories, tradeInEstimate } from '@/lib/data';
import { useI18n } from '@/lib/i18n';
import { L } from '@/lib/localized';
import { useApp } from '@/lib/store';
import type { Category, Condition, Listing } from '@/lib/types';

const conditionValues: Condition[] = ['new', 'like-new', 'good', 'fair'];

export default function SellPage() {
  const { addListing } = useApp();
  const { t, price, locale } = useI18n();
  const [form, setForm] = useState({
    title: '',
    brand: '',
    category: 'laptop' as Category,
    condition: 'good' as Condition,
    price: '',
    city: '',
    description: '',
  });
  const [error, setError] = useState('');
  const [created, setCreated] = useState<Listing | null>(null);
  const [trade, setTrade] = useState({ category: 'laptop' as Category, condition: 'good' as Condition, years: 3 });

  const estimate = tradeInEstimate(trade.category, trade.condition, trade.years);

  const submit = () => {
    const amount = Number(form.price);
    if (!form.title.trim() || !form.city.trim() || !form.description.trim()) {
      setError(t('sell.errRequired'));
      return;
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      setError(t('sell.errPrice'));
      return;
    }
    setError('');

    const listing: Listing = {
      id: `lst-user-${Date.now()}`,
      title: L(form.title.trim(), form.title.trim(), form.title.trim()),
      brand: form.brand.trim() || '—',
      category: form.category,
      condition: form.condition,
      price: amount,
      marketAverage: Math.round(amount * 1.08),
      city: L(form.city.trim(), form.city.trim(), form.city.trim()),
      tint: 'from-brand/10 via-canvas to-gold/20',
      specs: [
        {
          labelKey: 'spec.condition',
          value: t(`cond.${form.condition === 'like-new' ? 'likeNew' : form.condition}`),
        },
        {
          labelKey: 'spec.type',
          value: t(categories.find((item) => item.id === form.category)?.labelKey ?? 'cat.all'),
        },
      ],
      passport: {
        source: 'seller',
        checkedAt: new Date().toISOString().slice(0, 10),
        serialCheck: 'unknown',
        notes: [
          L(t('sell.note1'), t('sell.note1'), t('sell.note1')),
          L(t('sell.note2'), t('sell.note2'), t('sell.note2')),
        ],
      },
      sellerId: 'sel-2',
      description: L(form.description.trim(), form.description.trim(), form.description.trim()),
      createdAt: new Date().toISOString().slice(0, 10),
    };

    addListing(listing);
    setCreated(listing);
  };

  if (created) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <p className="text-5xl" aria-hidden>
          ✅
        </p>
        <h1 className="mt-4 text-xl font-extrabold text-ink">{t('sell.successTitle')}</h1>
        <p className="mt-2 text-sm text-muted">
          {t('sell.successText', { title: created.title[locale], price: price(created.price) })}
        </p>
        <div className="mt-6 flex flex-col gap-2">
          <Link href={`/listing/${created.id}`} className="btn-primary">
            {t('sell.view')}
          </Link>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              setCreated(null);
              setForm({ title: '', brand: '', category: 'laptop', condition: 'good', price: '', city: '', description: '' });
            }}
          >
            {t('sell.again')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-xl font-extrabold text-ink">{t('sell.title')}</h1>
      <p className="mt-1 text-sm text-muted">{t('sell.sub')}</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          <section className="card">
            <h2 className="text-sm font-extrabold text-ink">{t('sell.device')}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="label" htmlFor="title">
                  {t('sell.listingTitle')}
                </label>
                <input
                  id="title"
                  className="field"
                  value={form.title}
                  onChange={(event) => setForm({ ...form, title: event.target.value })}
                  placeholder={t('sell.listingTitlePh')}
                />
              </div>
              <div>
                <label className="label" htmlFor="brand">
                  {t('sell.brand')}
                </label>
                <input
                  id="brand"
                  className="field"
                  value={form.brand}
                  onChange={(event) => setForm({ ...form, brand: event.target.value })}
                  placeholder={t('sell.brandPh')}
                />
              </div>
              <div>
                <label className="label" htmlFor="category">
                  {t('sell.category')}
                </label>
                <select
                  id="category"
                  className="field"
                  value={form.category}
                  onChange={(event) => setForm({ ...form, category: event.target.value as Category })}
                >
                  {categories
                    .filter((item) => item.id !== 'all')
                    .map((item) => (
                      <option key={item.id} value={item.id}>
                        {t(item.labelKey)}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="condition">
                  {t('sell.condition')}
                </label>
                <select
                  id="condition"
                  className="field"
                  value={form.condition}
                  onChange={(event) => setForm({ ...form, condition: event.target.value as Condition })}
                >
                  {conditionValues.map((value) => (
                    <option key={value} value={value}>
                      {t(`cond.${value === 'like-new' ? 'likeNew' : value}`)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="price">
                  {t('sell.price')}
                </label>
                <input
                  id="price"
                  className="field"
                  inputMode="numeric"
                  value={form.price}
                  onChange={(event) => setForm({ ...form, price: event.target.value })}
                  placeholder={t('sell.pricePh')}
                />
              </div>
              <div>
                <label className="label" htmlFor="city">
                  {t('sell.city')}
                </label>
                <input
                  id="city"
                  className="field"
                  value={form.city}
                  onChange={(event) => setForm({ ...form, city: event.target.value })}
                  placeholder={t('sell.cityPh')}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="description">
                  {t('sell.description')}
                </label>
                <textarea
                  id="description"
                  className="field min-h-28"
                  value={form.description}
                  onChange={(event) => setForm({ ...form, description: event.target.value })}
                  placeholder={t('sell.descriptionPh')}
                />
              </div>
            </div>

            {error && <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-[11px] font-bold text-red-700">{error}</p>}

            <button type="button" onClick={submit} className="btn-primary mt-4 w-full sm:w-auto">
              {t('sell.publish')}
            </button>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="card">
            <h2 className="text-sm font-extrabold text-ink">{t('sell.tradeTitle')}</h2>
            <p className="mt-1 text-[11px] text-muted">{t('sell.tradeHint')}</p>
            <div className="mt-3 space-y-3">
              <div>
                <label className="label" htmlFor="trade-category">
                  {t('sell.tradeType')}
                </label>
                <select
                  id="trade-category"
                  className="field"
                  value={trade.category}
                  onChange={(event) => setTrade({ ...trade, category: event.target.value as Category })}
                >
                  {categories
                    .filter((item) => item.id !== 'all')
                    .map((item) => (
                      <option key={item.id} value={item.id}>
                        {t(item.labelKey)}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="trade-condition">
                  {t('sell.tradeCondition')}
                </label>
                <select
                  id="trade-condition"
                  className="field"
                  value={trade.condition}
                  onChange={(event) => setTrade({ ...trade, condition: event.target.value as Condition })}
                >
                  {conditionValues.map((value) => (
                    <option key={value} value={value}>
                      {t(`cond.${value === 'like-new' ? 'likeNew' : value}`)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="trade-years">
                  {t('sell.tradeAge', { n: trade.years })}
                </label>
                <input
                  id="trade-years"
                  type="range"
                  min={0}
                  max={8}
                  value={trade.years}
                  onChange={(event) => setTrade({ ...trade, years: Number(event.target.value) })}
                  className="w-full accent-brand"
                />
              </div>
            </div>
            <div className="mt-4 rounded-xl bg-brand-light px-3 py-3 text-center">
              <p className="text-[11px] text-brand">{t('sell.estimate')}</p>
              <p className="text-xl font-extrabold text-brand">{price(estimate)}</p>
            </div>
            <p className="mt-2 text-[11px] leading-5 text-muted">{t('sell.estimateNote')}</p>
          </div>

          <div className="card">
            <h3 className="text-sm font-extrabold text-ink">{t('sell.verifyTitle')}</h3>
            <ol className="mt-2 space-y-2 text-xs leading-6 text-muted">
              <li>1. {t('sell.verify1')}</li>
              <li>2. {t('sell.verify2')}</li>
              <li>3. {t('sell.verify3')}</li>
            </ol>
          </div>
        </aside>
      </div>
    </div>
  );
}
