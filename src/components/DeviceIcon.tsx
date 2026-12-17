import type { Category } from '@/lib/types';

const shapes: Record<Category, React.ReactNode> = {
  laptop: (
    <>
      <rect x="11" y="13" width="42" height="28" rx="3" />
      <path d="M7 49h50l-4-8H11z" />
    </>
  ),
  storage: (
    <>
      <rect x="8" y="19" width="48" height="26" rx="4" />
      <path d="M16 32h12" />
      <circle cx="40" cy="32" r="2.4" fill="currentColor" stroke="none" />
      <circle cx="47" cy="32" r="2.4" fill="currentColor" stroke="none" />
    </>
  ),
  ram: (
    <>
      <rect x="15" y="14" width="34" height="36" rx="3" />
      <path d="M24 14V9M32 14V9M40 14V9M22 50v5M32 50v5M42 50v5" />
      <path d="M23 24h18M23 32h18M23 40h18" />
    </>
  ),
  camera: (
    <>
      <rect x="6" y="19" width="52" height="33" rx="4" />
      <circle cx="32" cy="35" r="9.5" />
      <path d="M23 19l3-6h12l3 6" />
      <circle cx="48" cy="27" r="1.8" fill="currentColor" stroke="none" />
    </>
  ),
  accessory: (
    <>
      <path d="M23 9v10M41 9v10" />
      <path d="M17 19h30v6a15 15 0 0 1-15 15 15 15 0 0 1-15-15z" />
      <path d="M32 40v14" />
    </>
  ),
};

export default function DeviceIcon({
  category,
  className = 'h-12 w-12',
}: {
  category: Category;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {shapes[category]}
    </svg>
  );
}
