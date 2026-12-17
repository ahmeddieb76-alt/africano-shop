'use client';

import { useI18n } from '@/lib/i18n';
import type { OrderStatus } from '@/lib/types';

function activeIndex(status: OrderStatus): number {
  if (status === 'held') return 0;
  if (status === 'inspection') return 1;
  if (status === 'released') return 2;
  return 1;
}

export default function EscrowSteps({ status }: { status: OrderStatus }) {
  const { t } = useI18n();
  const active = activeIndex(status);
  const steps = ['escrow.s1', 'escrow.s2', 'escrow.s3'];

  return (
    <div className="flex items-start gap-2">
      {steps.map((step, index) => {
        const done = index <= active;
        return (
          <div key={step} className="flex-1">
            <div className={`h-1.5 rounded-full ${done ? 'bg-brand' : 'bg-line'}`} />
            <p className={`mt-1.5 text-[11px] ${done ? 'font-extrabold text-brand' : 'text-muted'}`}>{t(step)}</p>
          </div>
        );
      })}
    </div>
  );
}
