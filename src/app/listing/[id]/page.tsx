'use client';

import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import DeviceIcon from '@/components/DeviceIcon';
import FairPriceMeter from '@/components/FairPriceMeter';
import PassportPanel from '@/components/PassportPanel';
import Stars from '@/components/Stars';
import { sellerById } from '@/lib/data';
import { useI18n } from '@/lib/i18n';
import { useApp } from '@/lib/store';

export default function ListingPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { getListing, ensureConversation } = useApp();
  const { t, pick, price, num } = useI18n();
  const listing = getListing(params.id);

  if (!listing) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <p className="text-4xl" aria-hidden>
          📦
        </p>
        <h1 className="mt-4 text-lg font-extrabold text-ink">{t('listing.notFound')}</h1>
        <p className="mt-2 text-sm text-muted">{t('listing.notFoundText')}</p>
        <Link href="/" className="btn-primary mt-6">
          {t('listing.back')}
        </Link>
      </div>
    );
  }

  const seller = sellerById(listing.sellerId);
  const verified = listing.passport.source === 'technician';

  const openChat = () => {
    const id = ensureConversation(seller.id, listing.id);
    router.push(`/chat?c=${encodeURIComponent(id)}`);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <nav className="mb-4 flex items-center gap-2 text-xs text-muted">
        <Link href="/" className="hover:text-brand">
          {t('common.home')}
        </Link>
        <span aria-hidden>/</span>
        <span className="text-ink">{pick(listing.title)}</span>
      </nav>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-5">
          <div className={`relative flex h-64 items-center justify-center rounded-xl2 bg-gradient-to-br ${listing.tint} sm:h-80`}>
            <div className="flex flex-col items-center gap-3 px-6">
              <DeviceIcon category={listing.category} className="h-28 w-28 text-brand/60" />
              <p className="text-center text-xs font-bold text-muted">{t('listing.photoNote')}</p>
            </div>
            <span
              className={
                verified
                  ? 'absolute top-4 end-4 rounded-xl bg-brand px-3 py-1.5 text-xs font-extrabold text-white shadow-card'
                  : 'absolute top-4 end-4 rounded-xl bg-white px-3 py-1.5 text-xs font-extrabold text-muted ring-1 ring-line'
              }
            >
              {verified ? t('card.verified') : t('card.unverified')}
            </span>
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-lg bg-brand-light px-2 py-1 font-bold text-brand">
                {t(`cond.${listing.condition === 'like-new' ? 'likeNew' : listing.condition}`)}
              </span>
              <span className="rounded-lg bg-white px-2 py-1 font-bold text-muted ring-1 ring-line">
                {pick(listing.city)}
              </span>
              <span className="rounded-lg bg-white px-2 py-1 font-bold text-muted ring-1 ring-line">
                {listing.brand}
              </span>
            </div>
            <h1 className="mt-3 text-xl font-extrabold leading-8 text-ink md:text-2xl">{pick(listing.title)}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <p className="text-2xl font-extrabold text-brand">{price(listing.price)}</p>
              <p className="text-xs text-muted">{t('card.marketAvg', { price: price(listing.marketAverage) })}</p>
            </div>
          </div>

          <PassportPanel passport={listing.passport} listingId={listing.id} />

          <section className="card">
            <h2 className="text-sm font-extrabold text-ink">{t('listing.specs')}</h2>
            <dl className="mt-3 grid gap-2 sm:grid-cols-2">
              {listing.specs.map((spec) => (
                <div key={spec.labelKey} className="flex items-center justify-between gap-3 rounded-xl bg-canvas px-3 py-2.5">
                  <dt className="text-xs text-muted">{t(spec.labelKey)}</dt>
                  <dd className="text-xs font-extrabold text-ink">
                    {typeof spec.value === 'string' ? spec.value : pick(spec.value)}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="card">
            <h2 className="text-sm font-extrabold text-ink">{t('listing.description')}</h2>
            <p className="mt-2 text-sm leading-7 text-muted">{pick(listing.description)}</p>
          </section>

          <FairPriceMeter price={listing.price} marketAverage={listing.marketAverage} />
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="card">
            <p className="text-xs text-muted">{t('listing.price')}</p>
            <p className="text-2xl font-extrabold text-brand">{price(listing.price)}</p>

            <ul className="mt-3 space-y-2 text-xs text-muted">
              {['listing.escrow1', 'listing.escrow2', 'listing.escrow3'].map((key) => (
                <li key={key} className="flex gap-2">
                  <span className="text-brand" aria-hidden>
                    ✓
                  </span>
                  {t(key)}
                </li>
              ))}
            </ul>

            <Link href={`/checkout/${listing.id}`} className="btn-primary mt-4 w-full">
              {t('listing.buy')}
            </Link>
            <button type="button" onClick={openChat} className="btn-ghost mt-2 w-full">
              {t('listing.chat')}
            </button>
            <p className="mt-3 text-center text-[11px] text-muted">{t('listing.terms')}</p>
          </div>

          <div className="card">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-light text-sm font-extrabold text-brand">
                {pick(seller.name).slice(0, 1)}
              </span>
              <div>
                <p className="text-sm font-extrabold text-ink">{pick(seller.name)}</p>
                <p className="text-[11px] text-muted">
                  {seller.type === 'shop' ? t('listing.shop') : t('listing.individual')} · {pick(seller.city)}
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between rounded-xl bg-canvas px-3 py-2">
              <Stars rating={seller.rating} />
              <span className="text-[11px] text-muted">{t('listing.sales', { n: num(seller.sales) })}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
