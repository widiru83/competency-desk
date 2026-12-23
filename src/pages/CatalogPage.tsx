import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PaginationControls } from '../components/PaginationControls';
import { TrackMaturityBadge } from '../components/TrackMaturityBadge';
import { TrackRatingBadge } from '../components/TrackRatingBadge';
import { TrackReviewModal, type TrackReviewTarget } from '../components/TrackReviewModal';
import { fetchCommunityHubData, type TrackRatingSummary } from '../utils/communityScoreboard';
import {
  Search,
  CheckCircle2,
  Clock,
  Archive,
  Play,
  Info,
  BookOpen,
  X,
} from 'lucide-react';
import { MASTER_CATALOG } from '../data/masterCatalog';
import { ACADEMIC_CURRICULUM_MATRIX } from '../data/academicCurriculumData';
import { useAppStore } from '../stores/appStore';
import type { CatalogTrack } from '../types/domain';

export type AcademyScope = 'certifications' | 'professional' | 'academic' | 'executive' | 'all';

interface CatalogPageProps {
  scope: AcademyScope;
}

const SCOPE_GROUPS: Record<AcademyScope, string[] | null> = {
  certifications: ['A', 'B', 'C', 'D', 'E', 'F'],
  professional: ['G', 'H', 'I', 'J', 'K', 'L', 'M', 'N'],
  academic: ['O', 'P', 'Q', 'R', 'S', 'T'],
  executive: ['U'],
  all: null,
};

const SCOPE_TITLES: Record<AcademyScope, { en: string; id: string; descEn: string; descId: string }> = {
  certifications: {
    en: 'Certification Academy (Tracks 001–032)',
    id: 'Akademi Sertifikasi (Jalur 001–032)',
    descEn: 'Project, program, portfolio, Agile, Scrum.org, PRINCE2, and PMO certification tracks with verified blueprints and legacy notices.',
    descId: 'Jalur sertifikasi proyek, program, portofolio, Agile, Scrum.org, PRINCE2, dan PMO lengkap dengan blueprint terverifikasi dan status pensiun.',
  },
  professional: {
    en: 'Professional Competency Academy (Tracks 033–132)',
    id: 'Akademi Kompetensi Profesional (Jalur 033–132)',
    descEn: 'Cybersecurity, Business Analysis, Strategic Communication, Risk, Procurement, Stakeholder, Data, and AI competency tracks.',
    descId: 'Jalur kompetensi Keamanan Siber, Analisis Bisnis, Komunikasi Strategis, Risiko, Pengadaan, Data, dan Kecerdasan Buatan.',
  },
  academic: {
    en: 'Academic Academy — IT & Business Degrees (Tracks 133–179)',
    id: 'Akademi Akademik — Kurikulum TI & Bisnis (Jalur 133–179)',
    descEn: 'Structured Bachelor, Master, and Doctoral Information Technology and Business Management assessments aligned with ACM/IEEE, AACSB, and KKNI.',
    descId: 'Asesmen terstruktur S1, S2, dan S3 Teknologi Informasi dan Manajemen Bisnis selaras ACM/IEEE, AACSB, dan KKNI.',
  },
  executive: {
    en: 'Executive & Cross-Domain Academy (Tracks 180–200)',
    id: 'Akademi Eksekutif & Lintas Domain (Jalur 180–200)',
    descEn: 'Enterprise architecture, C-suite decision intelligence, governance, and cross-domain transformation leadership.',
    descId: 'Arsitektur perusahaan, intelijen keputusan eksekutif, tata kelola, dan kepemimpinan transformasi lintas domain.',
  },
  all: {
    en: `Master Catalog (${MASTER_CATALOG.length} Tracks)`,
    id: `Katalog Induk (${MASTER_CATALOG.length} Jalur)`,
    descEn: `Complete ${MASTER_CATALOG.length}-track Free Web Edition catalog — every track ships an offline downloadable practice package.`,
    descId: `Katalog lengkap ${MASTER_CATALOG.length} jalur Edisi Web Gratis — seluruh jalur dilengkapi paket soal siap unduh offline.`,
  },
};

export const CatalogPage: React.FC<CatalogPageProps> = ({ scope }) => {
  const { settings, installedPackIds } = useAppStore();
  const lang = settings.language;
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'PILOT' | 'INSTALLED'>('ALL');
  const [reviewTarget, setReviewTarget] = useState<TrackReviewTarget | null>(null);
  const [ratingSummaries, setRatingSummaries] = useState<Record<string, TrackRatingSummary>>({});
  const [page, setPage] = useState(1);

  useEffect(() => {
    void fetchCommunityHubData(undefined, false).then((hub) => {
      if (hub.configured) setRatingSummaries(hub.ratingSummaries);
    });
  }, []);
  const [pageSize, setPageSize] = useState(18);
  const [selectedBlueprint, setSelectedBlueprint] = useState<CatalogTrack | null>(null);

  useEffect(() => {
    setPage(1);
  }, [scope, query, statusFilter]);

  const allowedGroups = SCOPE_GROUPS[scope];
  const header = SCOPE_TITLES[scope];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MASTER_CATALOG.filter((tr) => {
      if (allowedGroups && !allowedGroups.includes(tr.groupCode)) return false;
      if (statusFilter === 'PILOT' && !tr.isPilot) return false;
      if (statusFilter === 'INSTALLED' && !installedPackIds.includes(tr.trackId)) return false;
      if (!q) return true;
      const hay = [
        tr.trackId,
        tr.name.en,
        tr.name.id,
        tr.provider,
        tr.groupName.en,
        tr.groupName.id,
        tr.blueprint.sourceTitle,
        ...tr.blueprint.domains.map((d) => `${d.label.en} ${d.label.id}`),
      ]
        .join(' ')
        .toLowerCase();
      return q.split(/\s+/).every((term) => hay.includes(term));
    });
  }, [allowedGroups, statusFilter, installedPackIds, query]);

  const pagedTracks = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page, pageSize]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{header[lang]}</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {lang === 'id' ? header.descId : header.descEn}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <div className="relative min-w-0 basis-full sm:basis-auto sm:flex-1 sm:min-w-[220px]">
            <Search className="absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === 'id' ? 'Filter kode jalur, nama, atau penyedia...' : 'Filter track ID, name, or provider...'}
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pr-4 pl-9 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </div>

          <div className="flex gap-1.5 rounded-xl border border-slate-200 p-1 dark:border-slate-700">
            {(['ALL', 'PILOT', 'INSTALLED'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  statusFilter === tab
                    ? 'bg-emerald-700 text-white'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {tab === 'ALL'
                  ? lang === 'id'
                    ? 'Semua'
                    : 'All'
                  : tab === 'PILOT'
                    ? 'Pilot Available'
                    : lang === 'id'
                      ? 'Terpasang'
                      : 'Installed'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Academic Curriculum Matrix Table when viewing Academic Academy */}
      {scope === 'academic' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-2 flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
            <BookOpen className="h-4 w-4 text-emerald-600" />
            {lang === 'id'
              ? 'Matriks Kurikulum Akademik & Prasyarat'
              : 'Academic Curriculum Matrix & Prerequisites'}
          </h2>
          <p className="mb-4 text-xs text-slate-500 dark:text-slate-400">
            {lang === 'id'
              ? 'Pemetaan mata kuliah inti TI, Manajemen Bisnis, dan Metodologi Riset Doktoral (ACM/IEEE, AACSB, KKNI).'
              : 'Subject hierarchy mapping across IT, Business Management, and Doctoral Research curricula (ACM/IEEE, AACSB, KKNI).'}
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-slate-500 uppercase dark:border-slate-800">
                <tr>
                  <th className="py-2 pr-3">Code</th>
                  <th className="py-2 pr-3">Level / Sem</th>
                  <th className="py-2 pr-3">Subject</th>
                  <th className="py-2 pr-3">Prereqs</th>
                  <th className="py-2 pr-3">Standard</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {ACADEMIC_CURRICULUM_MATRIX.map((sub) => (
                  <tr key={sub.code}>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-emerald-700 dark:text-emerald-400">{sub.code}</td>
                    <td className="py-2.5 pr-3 text-slate-600 dark:text-slate-300">{sub.level} · S{sub.semester}</td>
                    <td className="py-2.5 pr-3">
                      <div className="font-semibold text-slate-900 dark:text-white">{sub.name[lang]}</div>
                      <div className="text-[11px] text-slate-500">{sub.moduleTopics[lang]}</div>
                    </td>
                    <td className="py-2.5 pr-3 text-slate-500">{sub.prerequisites.join(', ') || '—'}</td>
                    <td className="py-2.5 pr-3 text-slate-600 dark:text-slate-400">{sub.references}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <PaginationControls
        totalItems={filtered.length}
        page={page}
        pageSize={pageSize}
        pageSizeOptions={[12, 18, 36, 60, 200]}
        onPageChange={setPage}
        onPageSizeChange={(sz) => {
          setPageSize(sz);
          setPage(1);
        }}
        lang={lang}
        itemLabel={{ en: 'tracks', id: 'jalur' }}
      />

      {/* Track Cards */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {pagedTracks.map((tr) => {
          const isInstalled = installedPackIds.includes(tr.trackId);
          return (
            <div
              key={tr.trackId}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-slate-500">
                    #{String(tr.number).padStart(3, '0')} · {tr.trackId}
                  </span>
                  {tr.status === 'AVAILABLE' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" />
                      {isInstalled
                        ? lang === 'id'
                          ? 'Terpasang'
                          : 'Installed'
                        : `${tr.isPilot ? 'Pilot' : lang === 'id' ? 'Paket' : 'Pack'} · ${tr.questionCountAvailable} ${lang === 'id' ? 'Soal' : 'Qs'}`}
                    </span>
                  )}
                  {tr.status === 'IN_DEVELOPMENT' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      <Clock className="h-3 w-3" />
                      {lang === 'id' ? 'Dalam Pengembangan' : 'In Development'}
                    </span>
                  )}
                  {tr.status === 'LEGACY_RETIRED' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      <Archive className="h-3 w-3" />
                      {lang === 'id' ? 'Sertifikasi Lama / Pensiun' : 'Legacy / Retired'}
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{tr.name[lang]}</h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {tr.provider} · {tr.category}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <TrackMaturityBadge trackId={tr.trackId} lang={lang} />
                  <TrackRatingBadge
                    trackId={tr.trackId}
                    summary={ratingSummaries[tr.trackId]}
                    lang={lang}
                    onClick={() => setReviewTarget({ trackId: tr.trackId, trackTitle: tr.name[lang] })}
                  />
                </div>
                {tr.retirementNote && (
                  <p className="mt-2 rounded-lg bg-amber-50 p-2 text-[11px] text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
                    {tr.retirementNote[lang]}
                  </p>
                )}
              </div>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setSelectedBlueprint(tr)}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <Info className="h-3.5 w-3.5" />
                  Blueprint
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      isInstalled
                        ? `/exam-simulator?track=${encodeURIComponent(tr.trackId)}`
                        : `/downloads?focus=${encodeURIComponent(tr.trackId)}`
                    )
                  }
                  className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800"
                >
                  <Play className="h-3.5 w-3.5" />
                  {isInstalled ? (lang === 'id' ? 'Buka Ujian' : 'Open Exam') : lang === 'id' ? 'Unduh Paket' : 'Get Package'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <PaginationControls
        totalItems={filtered.length}
        page={page}
        pageSize={pageSize}
        pageSizeOptions={[12, 18, 36, 60, 200]}
        onPageChange={setPage}
        onPageSizeChange={(sz) => {
          setPageSize(sz);
          setPage(1);
        }}
        lang={lang}
        itemLabel={{ en: 'tracks', id: 'jalur' }}
      />

      {/* Blueprint Modal */}
      {selectedBlueprint && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-slate-950/60 px-3 py-4 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(1rem+env(safe-area-inset-bottom))] sm:p-6"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedBlueprint(null)}
        >
          <div className="mx-auto flex min-h-full w-full max-w-xl flex-col">
            <div
              className="my-auto max-h-[85dvh] w-full overflow-y-auto rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-6 dark:border-slate-700 dark:bg-slate-900"
              onClick={(e) => e.stopPropagation()}
            >
            <div className="mb-4 flex items-start justify-between gap-2">
              <div>
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                  {selectedBlueprint.trackId} · {selectedBlueprint.blueprint.blueprintVersion}
                </span>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {selectedBlueprint.name[lang]}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBlueprint(null)}
                aria-label="Close blueprint"
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-1 gap-2 rounded-xl bg-slate-50 p-3 sm:grid-cols-3 dark:bg-slate-800">
                <div>
                  <div className="text-slate-500">Official Qs</div>
                  <div className="tnum font-bold">{selectedBlueprint.blueprint.officialQuestionCount}</div>
                </div>
                <div>
                  <div className="text-slate-500">Duration</div>
                  <div className="tnum font-bold">{selectedBlueprint.blueprint.officialDurationMinutes} min</div>
                </div>
                <div>
                  <div className="text-slate-500">Status</div>
                  <div className="font-bold">{selectedBlueprint.blueprint.verificationStatus}</div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-700">
                <div className="font-semibold text-slate-800 dark:text-slate-200">Domain Distribution</div>
                <ul className="mt-2 space-y-1.5">
                  {selectedBlueprint.blueprint.domains.map((d) => (
                    <li key={d.key} className="flex items-center justify-between gap-2">
                      <span>{d.label[lang]}</span>
                      <span className="tnum font-semibold text-slate-700 dark:text-slate-300">
                        {d.officialWeightPublished ? `${d.weightPct}%` : d.weightPct > 0 ? `${d.weightPct}% (internal)` : 'N/A (equal pool)'}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-slate-600 dark:text-slate-300">
                <strong>Passing Note:</strong> {selectedBlueprint.blueprint.officialPassNote[lang]}
              </p>
              <p className="text-slate-500">
                <strong>Source:</strong> {selectedBlueprint.blueprint.sourceTitle}
              </p>
            </div>
            </div>
          </div>
        </div>
      )}
      <TrackReviewModal
        open={Boolean(reviewTarget)}
        onClose={() => setReviewTarget(null)}
        target={reviewTarget}
      />
    </div>
  );
};
