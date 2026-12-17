'use client';

import Link from 'next/link';
import { useI18n } from '@/lib/i18n';

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="mt-16 border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 md:grid-cols-4">
        <div className="sm:col-span-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand font-extrabold text-gold">
              أ
            </span>
            <span className="text-base font-extrabold text-brand">{t('brand.name')}</span>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">{t('footer.about')}</p>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-extrabold text-ink">{t('footer.shop')}</h3>
          <ul className="space-y-2 text-sm text-muted">
            <li>
              <Link className="hover:text-brand" href="/">
                {t('footer.allDevices')}
              </Link>
            </li>
            <li>
              <Link className="hover:text-brand" href="/compatibility">
                {t('footer.compat')}
              </Link>
            </li>
            <li>
              <Link className="hover:text-brand" href="/sell">
                {t('footer.sell')}
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-extrabold text-ink">{t('footer.safety')}</h3>
          <ul className="space-y-2 text-sm text-muted">
            <li>{t('footer.escrow')}</li>
            <li>{t('footer.serial')}</li>
            <li>{t('footer.cod')}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line px-4 py-4 text-center text-xs text-muted">{t('footer.demo')}</div>
    </footer>
  );
}
