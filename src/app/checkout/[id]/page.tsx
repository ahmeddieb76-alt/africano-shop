'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';
import DeviceIcon from '@/components/DeviceIcon';
import { categories, paymentMethods, tradeInEstimate } from '@/lib/data';
import { useI18n } from '@/lib/i18n';
import { useApp } from '@/lib/store';
import type { Category, Condition, Order, PaymentMethodId } from '@/lib/types';

export default function CheckoutPage() {
  const params = useParams<{ id: string }>();
  const { getListing, placeOrder } = useApp();
  const { t, pick, price } = useI18n();
  const listing = getListing(params.id);

  const [form, setForm] = useState({ name: '', phone: '', city: '', address: '' });
  const [payment, setPayment] = useState<PaymentMethodId>('vodafone-cash');
  const [error, setError] = useState('');
  const [orderId, setOrderId] = useState('');
  const [tradeInOn, setTradeInOn] = useState(false);
  const [tradeIn, setTradeIn] = useState({ category: 'laptop' as Category, condition: 'good' as Condition, years: 3 });

  if (!listing) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <h1 className="text-lg font-extrabold text-ink">{t('listing.notFound')}</h1>
        <Link href="/" className="btn-primary mt-6">
          {t('listing.back')}
        </Link>
      </div>
    );
  }

  const estimate = tradeInEstimate(tradeIn.category, tradeIn.condition, tradeIn.years);
  const credit = tradeInOn ? Math.min(estimate, listing.price) : 0;
  const total = listing.price - credit;
  const capped = tradeInOn && estimate > listing.price;

  if (orderId) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <p className="text-5xl" aria-hidden>
          🔒
        </p>
        <h1 className="mt-4 text-xl font-extrabold text-ink">{t('checkout.successTitle')}</h1>
        <p className="mt-2 text-sm text-muted">{t('checkout.successText', { id: orderId })}</p>
        <div className="mt-6 flex flex-col gap-2">
          <Link href="/profile" className="btn-primary">
            {t('checkout.track')}
          </Link>
          <Link href="/" className="btn-ghost">
            {t('checkout.keepShopping')}
          </Link>
        </div>
      </div>
    );
  }

  const submit = () => {
    if (!form.name.trim() || !form.phone.trim() || !form.city.trim() || !form.address.trim()) {
      setError(t('checkout.errRequired'));
      return;
    }
    if (!/^0\d{9,10}$/.test(form.phone.trim())) {
      setError(t('checkout.errPhone'));
      return;
    }
    setError('');
    const now = new Date();
    const order: Order = {
      id: `AFR-${now.getTime().toString(36).toUpperCase().slice(-6)}`,
      listingId: listing.id,
      title: listing.title,
      price: listing.price,
      total,
      tradeInCredit: credit,
      category: listing.category,
      payment,
      status: 'held',
      createdAt: now.toISOString(),
      releaseAt: new Date(now.getTime() + 48 * 3600 * 1000).toISOString(),
      city: form.city.trim(),
    };
    placeOrder(order);
    setOrderId(order.id);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-xl font-extrabold text-ink">{t('checkout.title')}</h1>
      <p className="mt-1 text-sm text-muted">{t('checkout.sub')}</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          <section className="card">
            <h2 className="text-sm font-extrabold text-ink">{t('checkout.delivery')}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="name">
                  {t('checkout.name')}
                </label>
                <input
                  id="name"
                  className="field"
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  placeholder={t('checkout.namePh')}
                />
              </div>
              <div>
                <label className="label" htmlFor="phone">
                  {t('checkout.phone')}
                </label>
                <input
                  id="phone"
                  className="field"
                  inputMode="tel"
                  value={form.phone}
                  onChange={(event) => setForm({ ...form, phone: event.target.value })}
                  placeholder={t('checkout.phonePh')}
                />
              </div>
              <div>
                <label className="label" htmlFor="city">
                  {t('checkout.city')}
                </label>
                <input
                  id="city"
                  className="field"
                  value={form.city}
                  onChange={(event) => setForm({ ...form, city: event.target.value })}
                  placeholder={t('checkout.cityPh')}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="label" htmlFor="address">
                  {t('checkout.address')}
                </label>
                <input
                  id="address"
                  className="field"
                  value={form.address}
                  onChange={(event) => setForm({ ...form, address: event.target.value })}
                  placeholder={t('checkout.addressPh')}
                />
              </div>
            </div>
          </section>

          <section className="card">
            <h2 className="text-sm font-extrabold text-ink">{t('checkout.payment')}</h2>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {paymentMethods.map((method) => {
                const active = payment === method.id;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setPayment(method.id)}
                    className={
                      active
                        ? 'flex items-start gap-3 rounded-xl border-2 border-brand bg-brand-light/60 px-3 py-3 text-start'
                        : 'flex items-start gap-3 rounded-xl border border-line bg-white px-3 py-3 text-start transition hover:border-brand/40'
                    }
                  >
                    <span
                      className={
                        active
                          ? 'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 border-brand'
                          : 'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-muted/40'
                      }
                      aria-hidden
                    >
                      {active && <span className="h-2 w-2 rounded-full bg-brand" />}
                    </span>
                    <span>
                      <span className="block text-sm font-extrabold text-ink">{t(method.labelKey)}</span>
                      <span className="block text-[11px] text-muted">{t(method.hintKey)}</span>
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-3 rounded-xl bg-canvas px-3 py-2 text-[11px] text-muted">{t('checkout.demoNote')}</p>
          </section>

          <section className="card">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-sm font-extrabold text-ink">{t('checkout.tradeIn')}</h2>
                <p className="mt-1 text-[11px] text-muted">{t('checkout.tradeInHint')}</p>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-bold text-ink">
                <input
                  type="checkbox"
                  checked={tradeInOn}
                  onChange={(event) => setTradeInOn(event.target.checked)}
                  className="h-4 w-4 accent-brand"
                />
                <span className="rounded-lg bg-brand-light px-2 py-1 text-brand">{price(credit)}</span>
              </label>
            </div>

            {tradeInOn && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="trade-category">
                    {t('checkout.tradeInType')}
                  </label>
                  <select
                    id="trade-category"
                    className="field"
                    value={tradeIn.category}
                    onChange={(event) => setTradeIn({ ...tradeIn, category: event.target.value as Category })}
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
                    {t('checkout.tradeInCondition')}
                  </label>
                  <select
                    id="trade-condition"
                    className="field"
                    value={tradeIn.condition}
                    onChange={(event) => setTradeIn({ ...tradeIn, condition: event.target.value as Condition })}
                  >
                    {(['new', 'like-new', 'good', 'fair'] as Condition[]).map((value) => (
                      <option key={value} value={value}>
                        {t(`cond.${value === 'like-new' ? 'likeNew' : value}`)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="label" htmlFor="trade-years">
                    {t('checkout.tradeInAge', { n: tradeIn.years })}
                  </label>
                  <input
                    id="trade-years"
                    type="range"
                    min={0}
                    max={8}
                    value={tradeIn.years}
                    onChange={(event) => setTradeIn({ ...tradeIn, years: Number(event.target.value) })}
                    className="w-full accent-brand"
                  />
                </div>
                <p className="sm:col-span-2 rounded-xl bg-brand-light px-3 py-2 text-[11px] font-bold text-brand">
                  {t('checkout.tradeInValue')}: {price(credit)}
                  {capped ? ` — ${t('checkout.tradeInCapped')}` : ''}
                </p>
              </div>
            )}
          </section>

          <section className="card">
            <h2 className="text-sm font-extrabold text-ink">{t('checkout.steps')}</h2>
            <ol className="mt-3 space-y-3">
              {['checkout.step1', 'checkout.step2', 'checkout.step3', 'checkout.step4'].map((key, index) => (
                <li key={key} className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-[11px] font-extrabold text-white">
                    {index + 1}
                  </span>
                  <span className="text-xs leading-6 text-muted">{t(key)}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="card">
            <div className="flex items-center gap-3">
              <span className={`flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${listing.tint} text-brand`}>
                <DeviceIcon category={listing.category} className="h-8 w-8" />
              </span>
              <div className="min-w-0">
                <p className="line-clamp-2 text-xs font-extrabold leading-5 text-ink">{pick(listing.title)}</p>
                <p className="text-[11px] text-muted">{pick(listing.city)}</p>
              </div>
            </div>

            <dl className="mt-4 space-y-2 border-t border-line pt-3 text-xs">
              <div className="flex justify-between">
                <dt className="text-muted">{t('checkout.item')}</dt>
                <dd className="font-bold text-ink">{price(listing.price)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">{t('checkout.shipping')}</dt>
                <dd className="font-bold text-brand">{t('checkout.free')}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">{t('checkout.fee')}</dt>
                <dd className="font-bold text-ink">{price(0)}</dd>
              </div>
              {credit > 0 && (
                <div className="flex justify-between">
                  <dt className="text-muted">{t('checkout.tradeInValue')}</dt>
                  <dd className="font-bold text-brand">{'−' + price(credit)}</dd>
                </div>
              )}
              <div className="flex justify-between border-t border-line pt-2 text-sm">
                <dt className="font-extrabold text-ink">{t('checkout.total')}</dt>
                <dd className="font-extrabold text-brand">{price(total)}</dd>
              </div>
            </dl>

            {error && <p className="mt-3 rounded-xl bg-red-50 px-3 py-2 text-[11px] font-bold text-red-700">{error}</p>}

            <button type="button" onClick={submit} className="btn-primary mt-4 w-full">
              {t('checkout.confirm', { total: price(total) })}
            </button>
            <Link href={`/listing/${listing.id}`} className="btn-ghost mt-2 w-full">
              {t('checkout.back')}
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
