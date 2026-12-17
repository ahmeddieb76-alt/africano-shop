'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import DeviceIcon from '@/components/DeviceIcon';
import PassportPanel from '@/components/PassportPanel';
import { sellerById } from '@/lib/data';
import { useI18n } from '@/lib/i18n';
import { useApp } from '@/lib/store';

export default function PassportPage() {
  const params = useParams<{ id: string }>();
  const { getListing } = useApp();
  const { t, pick, price, date } = useI18n();
  const listing = getListing(params.id);

  if (!listing) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <p className="text-4xl" aria-hidden>
          🔎
        </p>
        <h1 className="mt-4 text-lg font-extrabold text-ink">{t('pp.notFound')}</h1>
        <p className="mt-2 text-sm text-muted">{t('pp.notFoundText')}</p>
        <Link href="/" className="btn-primary mt-6">
          {t('pp.back')}
        </Link>
      </div>
    );
  }

  const seller = sellerById(listing.sellerId);
  const verified = listing.passport.source === 'technician';
  const reportId = `AFR-PP-${listing.id.replace(/[^a-z0-9]/gi, '').toUpperCase()}`;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="rounded-xl2 border border-line bg-white p-5 shadow-card">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-extrabold tracking-wide text-gold-dark">AFRICANO SHOP</p>
            <h1 className="mt-1 text-xl font-extrabold text-ink">{t('pp.title')}</h1>
            <p className="mt-1 text-xs text-muted">{t('pp.sub')}</p>
          </div>
          <span
            className={
              verified
                ? 'rounded-xl bg-brand px-3 py-1.5 text-[11px] font-extrabold text-white'
                : 'rounded-xl bg-canvas px-3 py-1.5 text-[11px] font-extrabold text-muted ring-1 ring-line'
            }
          >
            {verified ? t('pp.verified') : t('pp.unverified')}
          </span>
        </div>

        <div className="mt-5 flex items-center gap-3 rounded-xl bg-canvas p-3">
          <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-white text-brand ring-1 ring-line">
            <DeviceIcon category={listing.category} className="h-8 w-8" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-extrabold text-ink">{pick(listing.title)}</p>
            <p className="text-[11px] text-muted">
              {listing.brand} · {pick(listing.city)} · {pick(seller.name)}
            </p>
          </div>
          <p className="ms-auto shrink-0 whitespace-nowrap text-sm font-extrabold text-brand">
            {price(listing.price)}
          </p>
        </div>

        <dl className="mt-4 grid gap-2 text-xs sm:grid-cols-2">
          <div className="flex flex-wrap items-center justify-between gap-x-3 rounded-xl bg-canvas px-3 py-2">
            <dt className="text-muted">{t('pp.reportId')}</dt>
            <dd className="font-extrabold text-ink" dir="ltr">
              {reportId}
            </dd>
          </div>
          <div className="rounded-xl bg-canvas px-3 py-2">
            <dt className="text-muted">{t('passport.checkedOn', { date: date(listing.passport.checkedAt) })}</dt>
            <dd className="mt-0.5 font-extrabold text-ink">{listing.passport.technician ?? '—'}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-5">
        <PassportPanel passport={listing.passport} listingId={listing.id} showLink={false} />
      </div>

      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <Link href={`/listing/${listing.id}`} className="btn-primary flex-1">
          {t('pp.openListing')}
        </Link>
        <Link href="/" className="btn-ghost flex-1">
          {t('pp.back')}
        </Link>
      </div>

      <p className="mt-4 text-center text-[11px] leading-5 text-muted">{t('pp.disclaimer')}</p>
    </div>
  );
}
