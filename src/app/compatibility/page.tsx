'use client';

import Link from 'next/link';
import { useState } from 'react';
import ListingCard from '@/components/ListingCard';
import { laptopModels } from '@/lib/data';
import { useI18n } from '@/lib/i18n';
import { useApp } from '@/lib/store';

export default function CompatibilityPage() {
  const { listings } = useApp();
  const { t, pick } = useI18n();
  const [modelId, setModelId] = useState(laptopModels[0].id);
  const model = laptopModels.find((item) => item.id === modelId) ?? laptopModels[0];
  const parts = listings.filter((listing) => listing.category === 'ram' || listing.category === 'storage');

  const rows = [
    { label: t('compat.ramType'), value: pick(model.ramType) },
    { label: t('compat.maxRam'), value: model.maxRam },
    { label: t('compat.slots'), value: pick(model.slots) },
    { label: t('compat.storage'), value: model.storage },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-xl font-extrabold text-ink">{t('compat.title')}</h1>
      <p className="mt-1 text-sm text-muted">{t('compat.sub')}</p>

      <div className="card mt-5">
        <label className="label" htmlFor="model">
          {t('compat.model')}
        </label>
        <select id="model" className="field max-w-md" value={modelId} onChange={(event) => setModelId(event.target.value)}>
          {laptopModels.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {rows.map((row) => (
            <div key={row.label} className="rounded-xl bg-canvas px-3 py-3">
              <p className="text-[11px] text-muted">{row.label}</p>
              <p className="mt-1 text-sm font-extrabold text-ink">{row.value}</p>
            </div>
          ))}
        </div>

        <p className="mt-4 rounded-xl bg-gold-light px-3 py-3 text-xs leading-6 text-gold-dark">
          <span className="font-extrabold">{t('compat.tip')}</span>
          {pick(model.note)}
        </p>
      </div>

      <div className="mt-8">
        <div className="mb-3 flex items-end justify-between">
          <h2 className="text-lg font-extrabold text-ink">{t('compat.parts')}</h2>
          <Link href="/" className="text-xs font-bold text-brand hover:underline">
            {t('compat.all')}
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {parts.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>
      </div>

      <div className="mt-8 rounded-xl2 border border-line bg-white p-5">
        <h2 className="text-sm font-extrabold text-ink">{t('compat.upgradeTitle')}</h2>
        <p className="mt-2 text-xs leading-6 text-muted">{t('compat.upgradeText')}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/sell" className="btn-ghost">
            {t('compat.tradeCta')}
          </Link>
          <Link href="/chat" className="btn-primary">
            {t('compat.bookTech')}
          </Link>
        </div>
      </div>
    </div>
  );
}
