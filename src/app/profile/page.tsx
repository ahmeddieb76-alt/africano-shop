'use client';

import Link from 'next/link';
import { useState } from 'react';
import DeviceIcon from '@/components/DeviceIcon';
import EscrowSteps from '@/components/EscrowSteps';
import { paymentMethods } from '@/lib/data';
import { hoursLeft } from '@/lib/format';
import { useI18n } from '@/lib/i18n';
import { useApp } from '@/lib/store';
import type { OrderStatus } from '@/lib/types';

const statusKeys: Record<OrderStatus, string> = {
  held: 'profile.statusHeld',
  inspection: 'profile.statusInspection',
  released: 'profile.statusReleased',
  disputed: 'profile.statusDisputed',
};

const statusStyles: Record<OrderStatus, string> = {
  held: 'bg-brand-light text-brand',
  inspection: 'bg-gold-light text-gold-dark',
  released: 'bg-canvas text-muted',
  disputed: 'bg-red-50 text-red-700',
};

export default function ProfilePage() {
  const { orders, listings, setOrderStatus } = useApp();
  const { t, pick, price, num } = useI18n();
  const [tab, setTab] = useState<'orders' | 'listings'>('orders');

  const myListings = listings.filter((listing) => listing.id.startsWith('lst-user-'));

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <section className="flex flex-col items-start gap-4 rounded-xl2 bg-gradient-to-l from-brand to-brand-deep p-5 text-white sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-xl font-extrabold text-gold">
            أ
          </span>
          <div>
            <h1 className="text-lg font-extrabold">{t('profile.name')}</h1>
            <p className="text-xs text-white/70">{t('profile.verified')}</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div>
            <p className="text-lg font-extrabold text-gold">{num(orders.length)}</p>
            <p className="text-[11px] text-white/70">{t('profile.orders')}</p>
          </div>
          <div>
            <p className="text-lg font-extrabold text-gold">{num(myListings.length)}</p>
            <p className="text-[11px] text-white/70">{t('profile.listings')}</p>
          </div>
          <div>
            <p className="text-lg font-extrabold text-gold">{num(0)}</p>
            <p className="text-[11px] text-white/70">{t('profile.disputes')}</p>
          </div>
        </div>
      </section>

      <div className="mt-5 flex gap-2">
        <button
          type="button"
          onClick={() => setTab('orders')}
          className={
            tab === 'orders'
              ? 'rounded-xl bg-brand px-4 py-2 text-xs font-extrabold text-white'
              : 'rounded-xl border border-line bg-white px-4 py-2 text-xs font-bold text-muted'
          }
        >
          {t('profile.tabOrders', { n: num(orders.length) })}
        </button>
        <button
          type="button"
          onClick={() => setTab('listings')}
          className={
            tab === 'listings'
              ? 'rounded-xl bg-brand px-4 py-2 text-xs font-extrabold text-white'
              : 'rounded-xl border border-line bg-white px-4 py-2 text-xs font-bold text-muted'
          }
        >
          {t('profile.tabListings', { n: num(myListings.length) })}
        </button>
      </div>

      {tab === 'orders' ? (
        <div className="mt-4 space-y-4">
          {orders.length === 0 ? (
            <div className="card text-center">
              <p className="text-sm font-bold text-ink">{t('profile.emptyOrdersTitle')}</p>
              <p className="mt-1 text-xs text-muted">{t('profile.emptyOrdersText')}</p>
              <Link href="/" className="btn-primary mt-4">
                {t('profile.browse')}
              </Link>
            </div>
          ) : (
            orders.map((order) => {
              const method = paymentMethods.find((item) => item.id === order.payment);
              const remaining = num(hoursLeft(order.releaseAt));
              return (
                <article key={order.id} className="card">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-canvas text-brand">
                        <DeviceIcon category={order.category} className="h-7 w-7" />
                      </span>
                      <div className="min-w-0">
                        <Link
                          href={`/listing/${order.listingId}`}
                          className="line-clamp-1 text-sm font-extrabold text-ink hover:text-brand"
                        >
                          {pick(order.title)}
                        </Link>
                        <p className="text-[11px] text-muted">
                          {order.id} · {method ? t(method.labelKey) : order.payment} · {order.city}
                        </p>
                      </div>
                    </div>
                    <div className="text-end">
                      <p className="text-sm font-extrabold text-brand">{price(order.total)}</p>
                      {order.tradeInCredit > 0 && (
                        <p className="text-[11px] text-muted">{t('profile.credit', { amount: price(order.tradeInCredit) })}</p>
                      )}
                      <span className={`mt-1 inline-block rounded-lg px-2 py-0.5 text-[11px] font-extrabold ${statusStyles[order.status]}`}>
                        {t(statusKeys[order.status])}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <EscrowSteps status={order.status} />
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[11px] text-muted">
                      {order.status === 'held' && t('profile.heldNote', { n: remaining })}
                      {order.status === 'inspection' && t('profile.inspectionNote', { n: remaining })}
                      {order.status === 'released' && t('profile.releasedNote')}
                      {order.status === 'disputed' && t('profile.disputedNote')}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {order.status === 'held' && (
                        <button
                          type="button"
                          onClick={() => setOrderStatus(order.id, 'inspection')}
                          className="rounded-xl bg-brand px-3 py-2 text-[11px] font-extrabold text-white"
                        >
                          {t('profile.actReceive')}
                        </button>
                      )}
                      {order.status === 'inspection' && (
                        <button
                          type="button"
                          onClick={() => setOrderStatus(order.id, 'released')}
                          className="rounded-xl bg-brand px-3 py-2 text-[11px] font-extrabold text-white"
                        >
                          {t('profile.actRelease')}
                        </button>
                      )}
                      {(order.status === 'held' || order.status === 'inspection') && (
                        <button
                          type="button"
                          onClick={() => setOrderStatus(order.id, 'disputed')}
                          className="rounded-xl border border-red-200 px-3 py-2 text-[11px] font-extrabold text-red-700"
                        >
                          {t('profile.actDispute')}
                        </button>
                      )}
                      {order.status === 'disputed' && (
                        <button
                          type="button"
                          onClick={() => setOrderStatus(order.id, 'released')}
                          className="rounded-xl border border-line px-3 py-2 text-[11px] font-extrabold text-ink"
                        >
                          {t('profile.actResolve')}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {myListings.length === 0 ? (
            <div className="card text-center">
              <p className="text-sm font-bold text-ink">{t('profile.emptyListingsTitle')}</p>
              <p className="mt-1 text-xs text-muted">{t('profile.emptyListingsText')}</p>
              <Link href="/sell" className="btn-primary mt-4">
                {t('profile.addListing')}
              </Link>
            </div>
          ) : (
            myListings.map((listing) => (
              <Link
                key={listing.id}
                href={`/listing/${listing.id}`}
                className="flex items-center gap-3 rounded-xl2 border border-line bg-white p-4 shadow-card transition hover:shadow-lift"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-canvas text-brand">
                  <DeviceIcon category={listing.category} className="h-7 w-7" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-extrabold text-ink">{pick(listing.title)}</p>
                  <p className="text-[11px] text-muted">
                    {pick(listing.city)} · {price(listing.price)} ·{' '}
                    {listing.passport.source === 'technician' ? t('card.verified') : t('profile.awaiting')}
                  </p>
                </div>
                <span className="rounded-lg bg-gold-light px-2 py-1 text-[11px] font-extrabold text-gold-dark">
                  {t('profile.view')}
                </span>
              </Link>
            ))
          )}
        </div>
      )}
    </div>
  );
}
