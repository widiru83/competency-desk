import React, { useEffect, useMemo, useState } from 'react';
import { Users, RefreshCw, ShieldCheck, Star, MessageSquare } from 'lucide-react';
import { useAppStore } from '../stores/appStore';
import { PaginationControls } from './PaginationControls';
import {
  fetchCommunityHubData,
  REVIEW_CATEGORIES,
  type CommunityHubFeedResponse,
} from '../utils/communityScoreboard';

interface CommunityHubSectionProps {
  endpointOverride?: string;
  initialTab?: 'scores' | 'reviews';
}

export const CommunityHubSection: React.FC<CommunityHubSectionProps> = ({
  endpointOverride,
  initialTab = 'scores',
}) => {
  const lang = useAppStore((s) => s.settings.language);
  const [activeTab, setActiveTab] = useState<'scores' | 'reviews'>(initialTab);
  const [feed, setFeed] = useState<CommunityHubFeedResponse>({
    configured: false,
    scores: [],
    reviews: [],
    ratingSummaries: {},
    cachedAt: null,
    offlineFallback: false,
  });
  const [loading, setLoading] = useState(false);
  const [trackFilter, setTrackFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const loadFeed = async (force = false) => {
    setLoading(true);
    try {
      const res = await fetchCommunityHubData(endpointOverride, force);
      setFeed(res);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadFeed(false);
  }, [endpointOverride]);

  const trackOptions = useMemo(() => {
    const source = activeTab === 'scores' ? feed.scores : feed.reviews;
    const ids = new Set(source.map((x) => x.trackId));
    return ['ALL', ...Array.from(ids).sort()];
  }, [feed.scores, feed.reviews, activeTab]);

  const filteredScores = useMemo(
    () =>
      feed.scores
        .filter((it) => trackFilter === 'ALL' || it.trackId === trackFilter)
        .slice(0, 50),
    [feed.scores, trackFilter]
  );

  const filteredReviews = useMemo(
    () =>
      feed.reviews
        .filter((it) => trackFilter === 'ALL' || it.trackId === trackFilter)
        .filter((it) => categoryFilter === 'ALL' || it.category === categoryFilter)
        .slice(0, 50),
    [feed.reviews, trackFilter, categoryFilter]
  );

  const activeTotal = activeTab === 'scores' ? filteredScores.length : filteredReviews.length;
  const pagedScores = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredScores.slice(start, start + pageSize);
  }, [filteredScores, page]);

  const pagedReviews = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredReviews.slice(start, start + pageSize);
  }, [filteredReviews, page]);

  useEffect(() => {
    setPage(1);
  }, [trackFilter, categoryFilter, activeTab]);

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
              {lang === 'id' ? 'Hub Komunitas (Opsional)' : 'Community Hub (Opt-In)'}
            </h2>
            {activeTab === 'scores' ? (
              <span className="rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-900 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200">
                Self-Reported · Practice Preview
              </span>
            ) : (
              <span className="rounded-full border border-sky-300 bg-sky-50 px-2 py-0.5 text-[10px] font-bold text-sky-900 dark:border-sky-700 dark:bg-sky-950/60 dark:text-sky-200">
                {lang === 'id'
                  ? 'Ulasan Pengguna Komunitas · Bukan Validasi SME'
                  : 'Community User Reviews · Not SME Validation'}
              </span>
            )}
          </div>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {activeTab === 'scores'
              ? lang === 'id'
                ? 'Skor latihan yang dibagikan secara sukarela oleh peserta (tanpa email, tanpa NIK, tanpa pelacakan otomatis).'
                : 'Voluntary practice scores shared explicitly by learners (zero automatic tracking, zero PII).'
              : lang === 'id'
                ? 'Rating bintang & masukan pengguna yang sudah dimoderasi untuk prioritas pembaruan mutu soal.'
                : 'Moderated learner star ratings & comments used to prioritize question quality improvements.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 p-0.5 text-xs dark:border-slate-700">
            <button
              type="button"
              data-testid="hub-tab-scores"
              onClick={() => setActiveTab('scores')}
              className={`rounded-md px-2.5 py-1 font-semibold transition ${
                activeTab === 'scores'
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {lang === 'id' ? 'Skor Komunitas' : 'Community Scores'}
            </button>
            <button
              type="button"
              data-testid="hub-tab-reviews"
              onClick={() => setActiveTab('reviews')}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 font-semibold transition ${
                activeTab === 'reviews'
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <MessageSquare className="h-3 w-3" />
              {lang === 'id' ? 'Ulasan Terbaru' : 'Recent Reviews'}
            </button>
          </div>

          {feed.configured && (
            <>
              {trackOptions.length > 1 && (
                <select
                  aria-label="Filter community hub by track"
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
              {activeTab === 'reviews' && (
                <select
                  aria-label="Filter reviews by category"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-900"
                >
                  <option value="ALL">{lang === 'id' ? 'Semua Kategori' : 'All Categories'}</option>
                  {REVIEW_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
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
            </>
          )}
        </div>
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
          data-testid={activeTab === 'scores' ? 'community-scoreboard-empty' : 'community-reviews-empty'}
          className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
        >
          <div className="flex items-start gap-2">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
            <div>
              <div className="font-bold text-slate-900 dark:text-white">
                {lang === 'id'
                  ? 'Mode Lokal-Penuh Aktif — Hub Komunitas Belum Diaktifkan'
                  : 'Local-Only Mode Active — Community Hub Not Configured'}
              </div>
              <p className="mt-1 leading-relaxed">
                {lang === 'id'
                  ? 'Seluruh riwayat skor Anda tetap tersimpan privat di browser ini (IndexedDB). Setelah pengelola menghubungkan Google Sheet & Apps Script lewat variabel `VITE_COMMUNITY_SCOREBOARD_ENDPOINT`, Anda dapat membagikan skor maupun mengirim rating bintang & komentar topik secara sukarela.'
                  : 'All scores remain private in this browser (IndexedDB). Once the maintainer sets `VITE_COMMUNITY_SCOREBOARD_ENDPOINT`, you may optionally share practice scores or submit star ratings & topic reviews.'}
              </p>
            </div>
          </div>
        </div>
      ) : activeTab === 'scores' ? (
        pagedScores.length === 0 ? (
          <div
            data-testid="community-scoreboard-empty"
            className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
          >
            {lang === 'id'
              ? 'Belum ada skor komunitas yang dibagikan pada filter ini. Selesaikan simulasi dan gunakan tombol "Bagikan Skor ke Publik" untuk berpartisipasi.'
              : 'No community scores match this filter yet. Complete a session and use "Share Score Publicly" to opt in.'}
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
                  {pagedScores.map((item, idx) => (
                    <tr key={`${item.trackId}-${item.completedAt}-${idx}`}>
                      <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-white">{item.alias}</td>
                      <td className="py-2.5 pr-3 font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                        {item.trackId}
                      </td>
                      <td className="py-2.5 pr-3 text-slate-600 dark:text-slate-300">
                        L{item.level} · {item.mode.replace(/_/g, ' ')}
                      </td>
                      <td className="tnum py-2.5 pr-3 font-semibold">
                        {item.score}/{item.totalQuestions}
                      </td>
                      <td className="tnum py-2.5 pr-3 font-bold text-emerald-700 dark:text-emerald-400">
                        {item.accuracyPct.toFixed(1)}%
                      </td>
                      <td className="py-2.5 pr-3 text-slate-500">{item.completedAt.slice(0, 10)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {activeTotal > pageSize && (
              <PaginationControls
                totalItems={activeTotal}
                page={page}
                pageSize={pageSize}
                pageSizeOptions={[10]}
                onPageChange={setPage}
                onPageSizeChange={() => setPage(1)}
                lang={lang}
                itemLabel={{ en: 'scores', id: 'skor' }}
              />
            )}
          </div>
        )
      ) : pagedReviews.length === 0 ? (
        <div
          data-testid="community-reviews-empty"
          className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300"
        >
          {lang === 'id'
            ? 'Belum ada ulasan komunitas yang disetujui pada filter ini. Gunakan "Beri Rating & Komentar" setelah latihan untuk mengirim masukan.'
            : 'No approved community reviews match this filter yet. Use "Rate & Review" after practice to contribute feedback.'}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="space-y-2.5">
            {pagedReviews.map((rev, idx) => (
              <div
                key={`${rev.trackId}-${rev.createdAt}-${idx}`}
                className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-0.5 font-bold text-amber-500">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" />
                      {rev.rating}/5
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">{rev.alias}</span>
                    <span className="font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                      {rev.trackId}
                    </span>
                    <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {rev.category}
                    </span>
                    {rev.questionId && (
                      <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-mono text-[10px] text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        {rev.questionId}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-slate-500">{rev.createdAt.slice(0, 10)}</span>
                </div>
                <p className="mt-1.5 leading-relaxed text-slate-700 dark:text-slate-300">{rev.comment}</p>
              </div>
            ))}
          </div>

          {activeTotal > pageSize && (
            <PaginationControls
              totalItems={activeTotal}
              page={page}
              pageSize={pageSize}
              pageSizeOptions={[10]}
              onPageChange={setPage}
              onPageSizeChange={() => setPage(1)}
              lang={lang}
              itemLabel={{ en: 'reviews', id: 'ulasan' }}
            />
          )}
        </div>
      )}
    </section>
  );
};
