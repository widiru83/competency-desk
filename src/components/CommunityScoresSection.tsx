import React, { useEffect, useMemo, useState } from 'react';
import { Users, RefreshCw, ShieldCheck } from 'lucide-react';
import { useAppStore } from '../stores/appStore';
import { PaginationControls } from './PaginationControls';
import {
  fetchCommunityScores,
  type CommunityFeedResponse,
} from '../utils/communityScoreboard';

interface CommunityScoresSectionProps {
  endpointOverride?: string;
}

export const CommunityScoresSection: React.FC<CommunityScoresSectionProps> = ({ endpointOverride }) => {
  const lang = useAppStore((s) => s.settings.language);
  const [feed, setFeed] = useState<CommunityFeedResponse>({
    configured: false,
    items: [],
    cachedAt: null,
    offlineFallback: false,
  });
  const [loading, setLoading] = useState(false);
  const [trackFilter, setTrackFilter] = useState('ALL');
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const loadFeed = async (force = false) => {
    setLoading(true);
    try {
      const res = await fetchCommunityScores(endpointOverride, force);
      setFeed(res);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadFeed(false);
  }, [endpointOverride]);

  const trackOptions = useMemo(() => {
    const ids = new Set(feed.items.map((x) => x.trackId));
    return ['ALL', ...Array.from(ids).sort()];
  }, [feed.items]);

  const filteredItems = useMemo(
    () =>
      feed.items
        .filter((it) => trackFilter === 'ALL' || it.trackId === trackFilter)
        .slice(0, 20),
    [feed.items, trackFilter]
  );

  const pagedItems = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredItems.slice(start, start + pageSize);
  }, [filteredItems, page]);

  useEffect(() => {
    setPage(1);
  }, [trackFilter]);

  return (
    <section
      data-testid="community-scoreboard-section"
      className="rounded-xl border border-slate-200 border-t-[3px] border-t-[#78be20] bg-white p-5 shadow-xs dark:border-slate-800 dark:border-t-[#86bc40] dark:bg-[#0f1715]"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Users className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {lang === 'id' ? 'Papan Skor Komunitas (Opsional)' : 'Community Practice Scoreboard (Opt-In)'}
            </h2>
            <span className="rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-900 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200">
              Self-Reported · Practice Preview
            </span>
          </div>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {lang === 'id'
              ? 'Skor latihan yang dibagikan secara sukarela setelah moderasi (tanpa email, tanpa NIK, tanpa pelacakan otomatis).'
              : 'Voluntary, moderated practice scores shared explicitly by learners (zero automatic tracking, zero PII).'}
          </p>
        </div>

        {feed.configured && (
          <div className="flex flex-wrap items-center gap-2">
            {trackOptions.length > 1 && (
              <select
                aria-label="Filter community scores by track"
                value={trackFilter}
                onChange={(e) => setTrackFilter(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
              >
                {trackOptions.map((tid) => (
                  <option key={tid} value={tid}>
                    {tid === 'ALL' ? (lang === 'id' ? 'Semua Jalur' : 'All Tracks') : tid}
                  </option>
                ))}
              </select>
            )}
            <button
              type="button"
              disabled={loading}
              onClick={() => void loadFeed(true)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              {lang === 'id' ? 'Muat Ulang' : 'Refresh'}
            </button>
          </div>
        )}
      </div>

      {feed.offlineFallback && feed.cachedAt && (
        <div className="mb-3 rounded-lg bg-amber-50 px-3 py-2 text-[11px] text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
          {lang === 'id'
            ? `Data offline terakhir: ${feed.cachedAt.slice(0, 16).replace('T', ' ')}`
            : `Cached offline snapshot: ${feed.cachedAt.slice(0, 16).replace('T', ' ')}`}
        </div>
      )}

      {!feed.configured ? (
        <div
          data-testid="community-scoreboard-empty"
          className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
        >
          <div className="flex items-start gap-2">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
            <div>
              <div className="font-bold text-slate-900 dark:text-white">
                {lang === 'id'
                  ? 'Mode Lokal-Penuh Aktif — Feed Komunitas Belum Diaktifkan'
                  : 'Local-Only Mode Active — Community Feed Not Configured'}
              </div>
              <p className="mt-1 leading-relaxed">
                {lang === 'id'
                  ? 'Seluruh riwayat skor Anda tetap tersimpan privat di browser ini (IndexedDB). Setelah pengelola menghubungkan Google Sheet & Apps Script lewat variabel `VITE_COMMUNITY_SCOREBOARD_ENDPOINT`, Anda dapat memilih secara sukarela tombol "Bagikan Skor ke Publik" setelah ujian.'
                  : 'All scores remain private in this browser (IndexedDB). Once the maintainer sets `VITE_COMMUNITY_SCOREBOARD_ENDPOINT`, you may optionally share approved practice scores from Exam Results or Learning History.'}
              </p>
            </div>
          </div>
        </div>
      ) : pagedItems.length === 0 ? (
        <div
          data-testid="community-scoreboard-empty"
          className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
        >
          {lang === 'id'
            ? 'Belum ada skor terverifikasi moderasi yang dibagikan pada filter ini. Selesaikan simulasi dan gunakan tombol "Bagikan Skor ke Publik" untuk berpartisipasi.'
            : 'No moderated community scores match this filter yet. Complete a session and use "Share Score Publicly" to opt in.'}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-slate-500 uppercase dark:border-slate-800">
                <tr>
                  <th className="py-2 pr-3">{lang === 'id' ? 'Pengguna / Alias' : 'Learner / Alias'}</th>
                  <th className="py-2 pr-3">{lang === 'id' ? 'Jalur' : 'Track'}</th>
                  <th className="py-2 pr-3">{lang === 'id' ? 'Level / Mode' : 'Level / Mode'}</th>
                  <th className="py-2 pr-3">{lang === 'id' ? 'Skor' : 'Score'}</th>
                  <th className="py-2 pr-3">{lang === 'id' ? 'Akurasi' : 'Accuracy'}</th>
                  <th className="py-2 pr-3">{lang === 'id' ? 'Tanggal' : 'Date'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {pagedItems.map((it, idx) => (
                  <tr key={`${it.trackId}-${it.completedAt}-${idx}`}>
                    <td className="py-2 pr-3 font-semibold text-slate-900 dark:text-white">{it.alias}</td>
                    <td className="py-2 pr-3 font-mono font-bold text-emerald-700 dark:text-emerald-400">
                      {it.trackId}
                    </td>
                    <td className="py-2 pr-3">
                      L{it.level} · {it.mode.replace(/_/g, ' ')}
                    </td>
                    <td className="tnum py-2 pr-3 font-semibold">
                      {it.score}/{it.totalQuestions}
                    </td>
                    <td className="tnum py-2 pr-3 font-bold text-emerald-700 dark:text-emerald-400">
                      {it.accuracyPct.toFixed(1)}%
                    </td>
                    <td className="py-2 pr-3 text-slate-500">
                      {it.completedAt.slice(0, 10)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredItems.length > pageSize && (
            <PaginationControls
              totalItems={filteredItems.length}
              page={page}
              pageSize={pageSize}
              pageSizeOptions={[10, 20]}
              onPageChange={setPage}
              onPageSizeChange={() => setPage(1)}
              lang={lang}
              itemLabel={{ en: 'scores', id: 'skor' }}
            />
          )}
        </div>
      )}
    </section>
  );
};
