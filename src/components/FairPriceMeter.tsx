'use client';

import { useI18n } from '@/lib/i18n';
import { fairBand } from '@/lib/format';

const tones: Record<string, { chip: string; bar: string; text: string }> = {
  deal: { chip: 'bg-brand-light text-brand', bar: 'bg-brand', text: 'text-brand' },
  fair: { chip: 'bg-gold-light text-gold-dark', bar: 'bg-gold', text: 'text-gold-dark' },
  high: { chip: 'bg-red-50 text-red-700', bar: 'bg-red-500', text: 'text-red-700' },
};

export default function FairPriceMeter({
  price,
  marketAverage,
  compact = false,
}: {
  price: number;
  marketAverage: number;
  compact?: boolean;
}) {
  const { t } = useI18n();
  const fair = fairBand(price, marketAverage);
  const tone = tones[fair.band];
  const position = Math.min(92, Math.max(4, (price / marketAverage) * 62));
  const label = t(`fair.${fair.band}`);

  if (compact) {
    return (
      <span className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-extrabold ${tone.chip}`}>
        <span aria-hidden>⚖</span>
        {label}
      </span>
    );
  }

  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-extrabold text-ink">{t('fair.title')}</h3>
        <span className={`rounded-lg px-2 py-1 text-[11px] font-extrabold ${tone.chip}`}>{label}</span>
      </div>
      <div className="relative h-2.5 rounded-full bg-line">
        <div className="absolute inset-y-0 end-0 w-1/3 rounded-e-full bg-brand/20" />
        <div className="absolute inset-y-0 start-1/3 w-1/3 bg-gold/30" />
        <div
          className={`absolute h-4 w-1.5 rounded-full ${tone.bar}`}
          style={{ insetInlineStart: `${position}%`, top: '-3px' }}
        />
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-muted">
        <span>{t('fair.axisLow')}</span>
        <span>{t('fair.axisMid')}</span>
        <span>{t('fair.axisHigh')}</span>
      </div>
      <p className={`mt-3 text-sm font-bold ${tone.text}`}>
        {fair.diff === 0
          ? t('fair.equal')
          : fair.diff < 0
            ? t('fair.less', { n: Math.abs(fair.diff) })
            : t('fair.more', { n: fair.diff })}
      </p>
      <p className="mt-1 text-xs text-muted">{t('fair.note')}</p>
    </div>
  );
}
