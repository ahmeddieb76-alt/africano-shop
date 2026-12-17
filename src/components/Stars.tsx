export default function Stars({ rating }: { rating: number }) {
  const full = Math.round(rating);
  return (
    <span className="inline-flex items-center gap-1 text-xs font-bold text-gold-dark">
      <span aria-hidden>
        {'★'.repeat(full)}
        <span className="text-line">{'★'.repeat(5 - full)}</span>
      </span>
      <span className="text-muted">{rating.toFixed(1)}</span>
    </span>
  );
}
