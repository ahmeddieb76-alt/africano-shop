'use client';

import Link from 'next/link';
import { useI18n } from '@/lib/i18n';

export default function NotFound() {
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <p className="text-5xl" aria-hidden>
        🔍
      </p>
      <h1 className="mt-4 text-xl font-extrabold text-ink">{t('listing.notFound')}</h1>
      <p className="mt-2 text-sm text-muted">{t('listing.notFoundText')}</p>
      <Link href="/" className="btn-primary mt-6">
        {t('listing.back')}
      </Link>
    </div>
  );
}
