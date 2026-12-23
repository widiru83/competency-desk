import React from 'react';
import { Star } from 'lucide-react';
import type { Language } from '../types/domain';
import type { TrackRatingSummary } from '../utils/communityScoreboard';

interface TrackRatingBadgeProps {
  trackId: string;
  summary?: TrackRatingSummary;
  lang: Language;
  onClick?: () => void;
}

export const TrackRatingBadge: React.FC<TrackRatingBadgeProps> = ({
  trackId,
  summary,
  lang,
  onClick,
}) => {
  const count = summary?.count ?? 0;
  const avg = summary?.avgRating ?? 0;
  const tooltip =
    lang === 'id'
      ? 'Ulasan Komunitas (bukan validasi pakar/SME)'
      : 'Community User Reviews (not independent SME validation)';

  const content = (
    <>
      <Star
        className={`h-3 w-3 ${count > 0 ? 'fill-amber-400 text-amber-500' : 'text-slate-400'}`}
      />
      {count > 0 ? (
        <span className="tnum font-semibold">
          {avg.toFixed(1)} ({count})
        </span>
      ) : (
        <span>{lang === 'id' ? 'Belum ada ulasan' : 'No reviews yet'}</span>
      )}
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        data-testid={`rating-badge-${trackId}`}
        onClick={onClick}
        title={tooltip}
        className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] text-slate-700 transition hover:border-amber-300 hover:bg-amber-50 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-amber-700"
      >
        {content}
      </button>
    );
  }

  return (
    <span
      data-testid={`rating-badge-${trackId}`}
      title={tooltip}
      className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
    >
      {content}
    </span>
  );
};
