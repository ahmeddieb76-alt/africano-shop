'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import QRCode from 'react-qr-code';
import { useI18n } from '@/lib/i18n';
import type { Passport } from '@/lib/types';

export default function PassportPanel({
  passport,
  listingId,
  showLink = true,
}: {
  passport: Passport;
  listingId: string;
  showLink?: boolean;
}) {
  const { t, pick, date, num } = useI18n();
  const [origin, setOrigin] = useState('');

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const verified = passport.source === 'technician';
  const reportUrl = `${origin}/passport/${listingId}`;

  const rows: { label: string; value: string }[] = [];
  if (typeof passport.health === 'number')
    rows.push({ label: t('passport.health'), value: `${passport.health}%` });
  if (typeof passport.powerOnHours === 'number')
    rows.push({ label: t('passport.powerOn'), value: t('passport.hours', { n: num(passport.powerOnHours) }) });
  if (typeof passport.reallocatedSectors === 'number')
    rows.push({ label: t('passport.realloc'), value: num(passport.reallocatedSectors) });
  if (typeof passport.batteryHealth === 'number')
    rows.push({ label: t('passport.battery'), value: `${passport.batteryHealth}%` });
  if (typeof passport.batteryCycles === 'number')
    rows.push({ label: t('passport.cycles'), value: num(passport.batteryCycles) });
  if (passport.memoryTest)
    rows.push({
      label: t('passport.memTest'),
      value: passport.memoryTest === 'passed' ? t('passport.passed') : t('passport.failed'),
    });
  if (typeof passport.shutterCount === 'number')
    rows.push({ label: t('passport.shutter'), value: num(passport.shutterCount) });

  const serialLabel =
    passport.serialCheck === 'clean'
      ? t('passport.serialClean')
      : passport.serialCheck === 'reported'
        ? t('passport.serialReported')
        : t('passport.serialUnknown');

  return (
    <section className="overflow-hidden rounded-xl2 bg-brand-deep text-white shadow-lift">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
        <div>
          <p className="text-[11px] font-bold tracking-wide text-gold">DEVICE PASSPORT</p>
          <h2 className="text-lg font-extrabold">{t('passport.title')}</h2>
        </div>
        <span
          className={
            verified
              ? 'rounded-lg bg-gold px-2.5 py-1 text-[11px] font-extrabold text-brand-deep'
              : 'rounded-lg bg-white/15 px-2.5 py-1 text-[11px] font-extrabold text-white'
          }
        >
          {verified ? t('passport.verifiedBy') : t('passport.sellerUploaded')}
        </span>
      </div>

      <div className="grid gap-5 px-5 py-5 sm:grid-cols-[1fr_auto]">
        <div>
          <div className="grid grid-cols-2 gap-3">
            {rows.map((row) => (
              <div key={row.label} className="rounded-xl bg-white/10 px-3 py-2">
                <p className="text-[11px] text-white/60">{row.label}</p>
                <p className="text-sm font-extrabold">{row.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center gap-2 rounded-xl bg-white/10 px-3 py-2">
            <span
              className={
                passport.serialCheck === 'clean'
                  ? 'flex h-6 w-6 items-center justify-center rounded-full bg-gold text-xs font-extrabold text-brand-deep'
                  : 'flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-xs font-extrabold'
              }
              aria-hidden
            >
              {passport.serialCheck === 'clean' ? '✓' : '!'}
            </span>
            <p className="text-xs font-bold">{serialLabel}</p>
          </div>

          {passport.notes.length > 0 && (
            <ul className="mt-4 space-y-1.5 text-xs text-white/75">
              {passport.notes.map((note) => {
                const text = pick(note);
                return (
                  <li key={text} className="flex gap-2">
                    <span className="text-gold" aria-hidden>
                      ◆
                    </span>
                    <span>{text}</span>
                  </li>
                );
              })}
            </ul>
          )}

          <p className="mt-4 text-[11px] text-white/50">
            {t('passport.checkedOn', { date: date(passport.checkedAt) })}
            {passport.technician ? ` · ${passport.technician}` : ''}
          </p>
        </div>

        <div className="flex flex-col items-center justify-start gap-2">
          <div className="rounded-xl bg-white p-2.5">
            {origin ? (
              <QRCode value={reportUrl} size={104} bgColor="#ffffff" fgColor="#053B2B" />
            ) : (
              <div className="h-[104px] w-[104px] rounded bg-line" />
            )}
          </div>
          <p className="text-center text-[10px] text-white/60">{t('passport.scanHint')}</p>
          {showLink && (
            <Link href={`/passport/${listingId}`} className="text-[11px] font-bold text-gold hover:underline">
              {t('passport.openReport')}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
