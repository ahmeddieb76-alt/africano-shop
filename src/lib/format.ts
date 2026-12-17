import type { Condition } from './types';

export function egp(value: number): string {
  const n = new Intl.NumberFormat('en-US').format(Math.round(value));
  return `${n} ج.م`;
}

export function num(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

export type FairBand = 'deal' | 'fair' | 'high';

export function fairBand(price: number, marketAverage: number): {
  band: FairBand;
  label: string;
  ratio: number;
  diff: number;
} {
  const ratio = marketAverage > 0 ? price / marketAverage : 1;
  const diff = Math.round(((price - marketAverage) / (marketAverage || 1)) * 100);
  if (ratio <= 0.9) return { band: 'deal', label: 'أقل من السوق', ratio, diff };
  if (ratio <= 1.08) return { band: 'fair', label: 'سعر عادل', ratio, diff };
  return { band: 'high', label: 'أعلى من السوق', ratio, diff };
}

export const conditionLabels: Record<Condition, string> = {
  new: 'جديد بالكرتونة',
  'like-new': 'كالجديد',
  good: 'حالة جيدة',
  fair: 'حالة مقبولة',
};

export function dateAr(iso: string): string {
  try {
    return new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long' }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function dateTimeAr(iso: string): string {
  try {
    return new Intl.DateTimeFormat('ar-EG', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function hoursLeft(iso: string): number {
  const ms = new Date(iso).getTime() - Date.now();
  return Math.max(0, Math.round(ms / 3600000));
}
