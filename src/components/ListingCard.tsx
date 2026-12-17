'use client';

import Link from 'next/link';
import DeviceIcon from './DeviceIcon';
import FairPriceMeter from './FairPriceMeter';
import { sellerById } from '@/lib/data';
import { useI18n } from '@/lib/i18n';
import type { Listing } from '@/lib/types';

export default function ListingCard({ listing }: { listing: Listing }) {
  const { t, pick, price } = useI18n();
  const seller = sellerById(listing.sellerId);
  const verified = listing.passport.source === 'technician';

  return (
    <Link
      href={`/listing/${listing.id}`}
      className="group flex flex-col overflow-hidden rounded-xl2 border border-line bg-white shadow-card transition hover:-translate-y-0.5 hover:shadow-lift"
    >
      <div className={`relative flex h-40 items-center justify-center bg-gradient-to-br ${listing.tint}`}>
        <DeviceIcon category={listing.category} className="h-20 w-20 text-brand/60" />
        <span
          className={
            verified
              ? 'absolute top-3 end-3 rounded-lg bg-brand px-2 py-1 text-[11px] font-extrabold text-white'
              : 'absolute top-3 end-3 rounded-lg bg-white/90 px-2 py-1 text-[11px] font-extrabold text-muted ring-1 ring-line'
          }
        >
          {verified ? t('card.verified') : t('card.unverified')}
        </span>
        <span className="absolute top-3 start-3 rounded-lg bg-white/90 px-2 py-1 text-[11px] font-bold text-ink ring-1 ring-line">
          {t(`cond.${listing.condition === 'like-new' ? 'likeNew' : listing.condition}`)}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 text-sm font-extrabold leading-6 text-ink group-hover:text-brand">
          {pick(listing.title)}
        </h3>
        <p className="text-xs text-muted">
          {pick(listing.city)} · {pick(seller.name)}
        </p>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <div>
            <p className="text-base font-extrabold text-brand">{price(listing.price)}</p>
            <p className="text-[11px] text-muted">{t('card.marketAvg', { price: price(listing.marketAverage) })}</p>
          </div>
          <FairPriceMeter price={listing.price} marketAverage={listing.marketAverage} compact />
        </div>
      </div>
    </Link>
  );
}
