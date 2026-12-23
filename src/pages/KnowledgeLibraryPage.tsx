import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  BookOpen,
  Bookmark,
  CheckCircle2,
  ExternalLink,
  Search,
  StickyNote,
  History,
  Play,
  Lock,
  Unlock,
} from 'lucide-react';
import { db } from '../database/db';
import { PaginationControls } from '../components/PaginationControls';
import { getReferenceEntry, REFERENCE_CATALOG } from '../data/referenceCatalog';
import { STUDY_MATERIALS } from '../data/studyMaterials';
import { generateUuid } from '../security/crypto';
import { useAppStore } from '../stores/appStore';
import type {
  AccessClassification,
  PersonalNoteRecord,
  QuestionItem,
  ReadingHistoryRecord,
  ReadingListRecord,
  ReferenceCatalogEntry,
} from '../types/domain';

type LibraryTab = 'guides' | 'catalog' | 'reading_list' | 'notes' | 'history';

export const KnowledgeLibraryPage: React.FC = () => {
  const { settings } = useAppStore();
  const lang = settings.language;
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const initialTabParam = searchParams.get('tab');
  const [tab, setTab] = useState<LibraryTab>(
    initialTabParam === 'guides' || (!searchParams.get('ref') && !searchParams.get('track')) ? 'guides' : 'catalog'
  );
  const [selectedGuideId, setSelectedGuideId] = useState(
    searchParams.get('topic') || STUDY_MATERIALS[0]!.id
  );
  const [guideQuery, setGuideQuery] = useState('');
  const [query, setQuery] = useState(searchParams.get('ref') || '');
  const [trackFilter, setTrackFilter] = useState(searchParams.get('track') || 'ALL');
  const [accessFilter, setAccessFilter] = useState<'ALL' | AccessClassification>('ALL');
  const [orgFilter, setOrgFilter] = useState('ALL');
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [frameworkFilter, setFrameworkFilter] = useState('ALL');
  const [yearFilter, setYearFilter] = useState('ALL');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(15);

  const [readingList, setReadingList] = useState<ReadingListRecord[]>([]);
  const [readingHistory, setReadingHistory] = useState<ReadingHistoryRecord[]>([]);
  const [notes, setNotes] = useState<PersonalNoteRecord[]>([]);
  const [installedQuestions, setInstalledQuestions] = useState<QuestionItem[]>([]);

  const [selectedRef, setSelectedRef] = useState<ReferenceCatalogEntry | null>(() => {
    const pre = searchParams.get('ref');
    return pre ? REFERENCE_CATALOG.find((r) => r.referenceId === pre) ?? null : null;
  });
  const [refNoteDraft, setRefNoteDraft] = useState('');
  const [noteStatus, setNoteStatus] = useState('');

  const reloadPersonal = async () => {
    const [rl, rh, pn, qs] = await Promise.all([
      db.readingList.orderBy('savedAt').reverse().toArray(),
      db.readingHistory.orderBy('timestamp').reverse().limit(50).toArray(),
      db.personalNotes.orderBy('updatedAt').reverse().toArray(),
      db.questionBank.toArray(),
    ]);
    setReadingList(rl);
    setReadingHistory(rh);
    setNotes(pn);
    setInstalledQuestions(qs);
  };

  useEffect(() => {
    void (async () => {
      // Seed referenceCatalog cleanly into IndexedDB for offline inspection queries
      await db.referenceCatalog.bulkPut(REFERENCE_CATALOG);
      await reloadPersonal();
    })();
  }, []);

  useEffect(() => {
    if (!selectedRef) return;
    const note = notes.find((n) => n.noteId === `ref:${selectedRef.referenceId}`);
    setRefNoteDraft(note?.content ?? '');
    setNoteStatus('');
  }, [selectedRef?.referenceId, notes]);

  const facets = useMemo(() => {
    return {
      tracks: Array.from(new Set(REFERENCE_CATALOG.flatMap((r) => r.relatedTrackIds))).sort(),
      orgs: Array.from(new Set(REFERENCE_CATALOG.map((r) => r.authorOrOrg))).sort(),
      levels: Array.from(new Set(REFERENCE_CATALOG.map((r) => r.academicLevel))).sort(),
      frameworks: Array.from(new Set(REFERENCE_CATALOG.map((r) => r.framework))).sort(),
      years: Array.from(new Set(REFERENCE_CATALOG.map((r) => String(r.publicationYear)))).sort().reverse(),
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REFERENCE_CATALOG.filter((r) => {
      if (trackFilter !== 'ALL' && !r.relatedTrackIds.includes(trackFilter)) return false;
      if (accessFilter !== 'ALL' && r.accessClassification !== accessFilter) return false;
      if (orgFilter !== 'ALL' && r.authorOrOrg !== orgFilter) return false;
      if (levelFilter !== 'ALL' && r.academicLevel !== levelFilter) return false;
      if (frameworkFilter !== 'ALL' && r.framework !== frameworkFilter) return false;
      if (yearFilter !== 'ALL' && String(r.publicationYear) !== yearFilter) return false;
      if (!q) return true;
      return (
        r.referenceId.toLowerCase().includes(q) ||
        r.exactTitle.toLowerCase().includes(q) ||
        r.framework.toLowerCase().includes(q) ||
        r.authorOrOrg.toLowerCase().includes(q) ||
        r.competencies.some((c) => c.toLowerCase().includes(q)) ||
        r.educationalSummary[lang].toLowerCase().includes(q)
      );
    });
  }, [query, trackFilter, accessFilter, orgFilter, levelFilter, frameworkFilter, yearFilter, lang]);

  useEffect(() => {
    setPage(1);
  }, [query, trackFilter, accessFilter, orgFilter, levelFilter, frameworkFilter, yearFilter]);

  const pagedRefs = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page, pageSize]);

  const readingMap = useMemo(() => new Map(readingList.map((r) => [r.referenceId, r])), [readingList]);

  const toggleSaveReading = async (ref: ReferenceCatalogEntry, markAsRead = false) => {
    const now = new Date().toISOString();
    const prev = readingMap.get(ref.referenceId);
    const nextStatus = markAsRead ? 'read' : prev?.status === 'read' ? 'read' : 'unread';
    await db.readingList.put({
      id: ref.referenceId,
      referenceId: ref.referenceId,
      trackId: ref.relatedTrackIds[0],
      status: nextStatus,
      savedAt: prev?.savedAt ?? now,
      ...(markAsRead ? { readAt: now } : {}),
    });
    await db.readingHistory.put({
      eventId: `RH-${generateUuid()}`,
      referenceId: ref.referenceId,
      action: markAsRead ? 'MARKED_READ' : 'SAVED',
      timestamp: now,
    });
    await reloadPersonal();
  };

  const handleOpenDetail = async (ref: ReferenceCatalogEntry) => {
    setSelectedRef(ref);
    await db.readingHistory.put({
      eventId: `RH-${generateUuid()}`,
      referenceId: ref.referenceId,
      action: 'VIEWED',
      timestamp: new Date().toISOString(),
    });
    await reloadPersonal();
  };

  const handleSaveRefNote = async () => {
    if (!selectedRef) return;
    await db.personalNotes.put({
      noteId: `ref:${selectedRef.referenceId}`,
      targetType: 'reference',
      targetId: selectedRef.referenceId,
      trackId: selectedRef.relatedTrackIds[0],
      content: refNoteDraft.trim(),
      updatedAt: new Date().toISOString(),
    });
    await reloadPersonal();
    setNoteStatus('Note saved in IndexedDB');
  };

  const relatedQuestionsForSelected = useMemo(() => {
    if (!selectedRef) return [];
    return installedQuestions.filter((q) =>
      q.referenceMappings?.some((m) => m.referenceId === selectedRef.referenceId)
    );
  }, [selectedRef, installedQuestions]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white">
              <BookOpen className="h-6 w-6 text-emerald-700" />
              {lang === 'id' ? 'Perpustakaan Pengetahuan & Katalog Referensi' : 'Knowledge Library & Normalized Reference Catalog'}
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              {lang === 'id'
                ? 'Metadata referensi resmi, pemisahan edisi ketat, ringkasan belajar offline, daftar bacaan, dan catatan pribadi di IndexedDB.'
                : 'Separated official framework editions, access disclosures, offline educational summaries, reading list, and personal notes in IndexedDB.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 p-1 text-xs dark:border-slate-700">
            {(
              [
                ['guides', lang === 'id' ? `Materi Belajar (${STUDY_MATERIALS.length})` : `Study Guides (${STUDY_MATERIALS.length})`],
                ['catalog', lang === 'id' ? `Katalog (${REFERENCE_CATALOG.length})` : `Catalog (${REFERENCE_CATALOG.length})`],
                ['reading_list', lang === 'id' ? `Daftar Bacaan (${readingList.length})` : `Reading List (${readingList.length})`],
                ['notes', lang === 'id' ? `Catatan (${notes.length})` : `Notes (${notes.length})`],
                ['history', lang === 'id' ? `Riwayat (${readingHistory.length})` : `History (${readingHistory.length})`],
              ] as Array<[LibraryTab, string]>
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setTab(k)}
                className={`rounded-lg px-3 py-1.5 font-semibold transition ${
                  tab === k ? 'bg-emerald-700 text-white' : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        {tab === 'catalog' && (
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative sm:col-span-2">
              <Search className="absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={lang === 'id' ? 'Cari judul, kerangka kerja, organisasi, atau kompetensi...' : 'Search title, framework, organization, competency...'}
                className="w-full rounded-xl border border-slate-300 bg-white py-2 pr-3 pl-9 text-xs dark:border-slate-700 dark:bg-slate-950"
              />
            </div>

            <select
              aria-label="Filter by track"
              value={trackFilter}
              onChange={(e) => setTrackFilter(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="ALL">{lang === 'id' ? 'Semua Jalur Ujian' : 'All Exam Tracks'}</option>
              {facets.tracks.map((tr) => (
                <option key={tr} value={tr}>
                  {tr}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by access"
              value={accessFilter}
              onChange={(e) => setAccessFilter(e.target.value as 'ALL' | AccessClassification)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="ALL">{lang === 'id' ? 'Gratis & Terbatas' : 'Free & Restricted'}</option>
              <option value="PUBLIC_FREE">{lang === 'id' ? 'Sumber Publik Gratis' : 'Free Public Resources'}</option>
              <option value="RESTRICTED_PURCHASE">{lang === 'id' ? 'Berbayar / Salinan Anggota' : 'Restricted / Member Copy'}</option>
            </select>

            <select
              aria-label="Filter by organization"
              value={orgFilter}
              onChange={(e) => setOrgFilter(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="ALL">{lang === 'id' ? 'Semua Organisasi' : 'All Organizations'}</option>
              {facets.orgs.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by framework"
              value={frameworkFilter}
              onChange={(e) => setFrameworkFilter(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="ALL">{lang === 'id' ? 'Semua Kerangka Kerja' : 'All Frameworks'}</option>
              {facets.frameworks.map((fw) => (
                <option key={fw} value={fw}>
                  {fw}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by academic level"
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="ALL">{lang === 'id' ? 'Semua Level Akademik' : 'All Academic Levels'}</option>
              {facets.levels.map((lv) => (
                <option key={lv} value={lv}>
                  {lv}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by publication year"
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="ALL">All Years</option>
              {facets.years.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {tab === 'guides' && (
        <div className="space-y-4">
          <div className="relative max-w-md">
            <Search className="absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={guideQuery}
              onChange={(e) => setGuideQuery(e.target.value)}
              placeholder={lang === 'id' ? 'Cari materi (chip, blockchain, kripto, antivirus, bnsp, lkpp, uu pdp, pajak, k3)...' : 'Search study guides (chip, blockchain, crypto, antivirus, bnsp, lkpp, tax)...'}
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pr-3 pl-9 text-xs dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-3">
            {STUDY_MATERIALS.filter((mod) => {
              const gq = guideQuery.trim().toLowerCase();
              if (!gq) return true;
              const blob = `${mod.id} ${mod.trackId} ${mod.categoryBadge.en} ${mod.categoryBadge.id} ${mod.title.en} ${mod.title.id} ${mod.subtitle.en} ${mod.subtitle.id} ${mod.overview.en} ${mod.overview.id}`.toLowerCase();
              return gq.split(/\s+/).every((t) => blob.includes(t));
            }).map((mod) => {
              const active = selectedGuideId === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setSelectedGuideId(mod.id)}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    active
                      ? 'border-emerald-600 bg-emerald-50/70 ring-1 ring-emerald-600 dark:border-emerald-500 dark:bg-emerald-950/40'
                      : 'border-slate-200 bg-white hover:border-emerald-300 dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <div className="mb-1 flex items-center justify-between gap-2 text-[11px]">
                    <span className="rounded bg-emerald-100 px-2 py-0.5 font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      {mod.categoryBadge[lang]}
                    </span>
                    <span className="font-mono font-bold text-slate-500">{mod.trackId}</span>
                  </div>
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white">{mod.title[lang]}</h2>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{mod.subtitle[lang]}</p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-2">
            {(() => {
              const mod = STUDY_MATERIALS.find((m) => m.id === selectedGuideId) ?? STUDY_MATERIALS[0]!;
              const refs = mod.referenceIds
                .map((id) => getReferenceEntry(id))
                .filter((r): r is NonNullable<typeof r> => Boolean(r));
              return (
                <article className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                    <div>
                      <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                        {mod.id} · {mod.trackId} · ~{mod.estimatedMinutes} min
                      </span>
                      <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white">{mod.title[lang]}</h2>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{mod.overview[lang]}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => navigate(`/downloads?focus=${encodeURIComponent(mod.trackId)}`)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                      >
                        <Play className="h-3.5 w-3.5" />
                        {lang === 'id' ? `Unduh & Latih ${mod.trackId}` : `Get Pack & Practice ${mod.trackId}`}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {mod.sections.map((sec, sIdx) => (
                      <section
                        key={sIdx}
                        className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/60"
                      >
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">{sec.heading[lang]}</h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                          {sec.summary[lang]}
                        </p>
                        <ul className="mt-2.5 list-disc space-y-1 pl-5 text-xs text-slate-600 dark:text-slate-400">
                          {sec.keyPoints[lang].map((pt, pIdx) => (
                            <li key={pIdx}>{pt}</li>
                          ))}
                        </ul>
                      </section>
                    ))}
                  </div>

                  <div className="rounded-xl border border-slate-200 p-4 text-xs dark:border-slate-800">
                    <div className="mb-2 font-bold text-slate-800 uppercase dark:text-slate-200">
                      {lang === 'id' ? 'Referensi Resmi Shahih Terlampir' : 'Verified Authoritative Sources'}
                    </div>
                    <ul className="space-y-2">
                      {refs.map((r) => (
                        <li key={r.referenceId} className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="font-semibold text-slate-900 dark:text-white">{r.exactTitle}</span>
                            <span className="ml-2 text-slate-500">
                              ({r.authorOrOrg}, {r.publicationYear})
                            </span>
                          </div>
                          {(r.freeAlternativeUrl || r.officialUrl) && (
                            <a
                              href={r.freeAlternativeUrl || r.officialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700 hover:underline dark:bg-emerald-950/60 dark:text-emerald-300"
                            >
                              <ExternalLink className="h-3 w-3" />
                              {lang === 'id' ? 'Buka Sumber' : 'Open Source'}
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })()}
          </div>
        </div>
        </div>
      )}

      {tab === 'catalog' && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-3 lg:col-span-2">
            <PaginationControls
              totalItems={filtered.length}
              page={page}
              pageSize={pageSize}
              pageSizeOptions={[10, 15, 30, 60]}
              onPageChange={setPage}
              onPageSizeChange={(sz) => {
                setPageSize(sz);
                setPage(1);
              }}
              lang={lang}
              itemLabel={{ en: 'references', id: 'referensi' }}
            />
            {pagedRefs.map((r) => {
              const saved = readingMap.get(r.referenceId);
              const isSelected = selectedRef?.referenceId === r.referenceId;
              return (
                <div
                  key={r.referenceId}
                  className={`rounded-2xl border bg-white p-4 transition dark:bg-slate-900 ${
                    isSelected
                      ? 'border-emerald-600 ring-1 ring-emerald-600'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => void handleOpenDetail(r)}
                      className="flex-1 text-left"
                    >
                      <div className="mb-1 flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                          {r.referenceId}
                        </span>
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 font-semibold dark:bg-slate-800">
                          {r.frameworkEdition} ({r.publicationYear})
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-semibold ${
                            r.accessClassification === 'PUBLIC_FREE'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                              : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          }`}
                        >
                          {r.accessClassification === 'PUBLIC_FREE' ? <Unlock className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                          {r.accessClassification === 'PUBLIC_FREE' ? 'Free Resource' : 'Restricted'}
                        </span>
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium dark:bg-slate-800">
                          {r.sourceClassification.replace(/_/g, ' ')}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">{r.exactTitle}</h3>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                        {r.educationalSummary[lang]}
                      </p>
                    </button>

                    <div className="flex shrink-0 gap-1.5">
                      <button
                        type="button"
                        onClick={() => void toggleSaveReading(r, false)}
                        title="Save to Reading List"
                        className={`rounded-lg border p-1.5 text-xs ${
                          saved ? 'border-amber-400 bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300' : 'border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        <Bookmark className="h-3.5 w-3.5" fill={saved ? 'currentColor' : 'none'} />
                      </button>
                      <button
                        type="button"
                        onClick={() => void toggleSaveReading(r, true)}
                        title="Mark as Read"
                        className={`rounded-lg border p-1.5 text-xs ${
                          saved?.status === 'read'
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
            <PaginationControls
              totalItems={filtered.length}
              page={page}
              pageSize={pageSize}
              pageSizeOptions={[10, 15, 30, 60]}
              onPageChange={setPage}
              onPageSizeChange={(sz) => {
                setPageSize(sz);
                setPage(1);
              }}
              lang={lang}
              itemLabel={{ en: 'references', id: 'referensi' }}
            />
          </div>

          {/* Selected Reference Inspector */}
          <aside className="rounded-2xl border border-slate-200 bg-white p-5 lg:sticky lg:top-20 lg:self-start dark:border-slate-800 dark:bg-slate-900">
            {selectedRef ? (
              <div className="space-y-3 text-xs">
                <div className="font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                  {selectedRef.referenceId}
                </div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  {selectedRef.exactTitle}
                </h2>
                <div className="space-y-1 text-slate-600 dark:text-slate-300">
                  <div><strong>Publisher / Org:</strong> {selectedRef.publisher} ({selectedRef.publicationYear})</div>
                  <div><strong>Edition / Version:</strong> {selectedRef.frameworkEdition} · {selectedRef.version}</div>
                  <div><strong>Effective:</strong> {selectedRef.effectiveDate} · <strong>Status:</strong> {selectedRef.verificationStatus}</div>
                  <div><strong>Access Note:</strong> {selectedRef.accessNote[lang]}</div>
                  <div><strong>License:</strong> {selectedRef.licenseInfo}</div>
                </div>

                <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
                  <div className="font-bold">Offline Educational Summary</div>
                  <p className="mt-1 text-slate-700 dark:text-slate-200">
                    {selectedRef.educationalSummary[lang]}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {(selectedRef.officialUrl || selectedRef.freeAlternativeUrl) && (
                    <a
                      href={selectedRef.officialUrl || selectedRef.freeAlternativeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-3 py-1.5 font-semibold text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Official Page
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => navigate(`/exam-simulator?track=${encodeURIComponent(selectedRef.relatedTrackIds[0] || 'PMP')}`)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 font-semibold dark:border-slate-700"
                  >
                    <Play className="h-3.5 w-3.5" />
                    Practice Track
                  </button>
                </div>

                <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
                  <div className="font-bold">
                    Installed Mapped Questions ({relatedQuestionsForSelected.length})
                  </div>
                  {relatedQuestionsForSelected.length > 0 ? (
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {relatedQuestionsForSelected.slice(0, 8).map((q) => (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => navigate(`/question-bank?track=${encodeURIComponent(q.trackId)}`)}
                          className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] hover:bg-emerald-100 dark:bg-slate-800"
                        >
                          {q.id}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-1 text-[11px] text-slate-400">
                      Install related packs from Download Center to browse linked items.
                    </p>
                  )}
                </div>

                <div className="border-t border-slate-200 pt-3 dark:border-slate-800">
                  <div className="mb-1 flex items-center gap-1 font-bold">
                    <StickyNote className="h-3.5 w-3.5" />
                    Personal Reference Note
                  </div>
                  <textarea
                    rows={3}
                    value={refNoteDraft}
                    onChange={(e) => setRefNoteDraft(e.target.value)}
                    placeholder="Add offline study notes for this publication..."
                    className="w-full rounded-lg border border-slate-300 bg-white p-2 dark:border-slate-700 dark:bg-slate-950"
                  />
                  <div className="mt-1.5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => void handleSaveRefNote()}
                      className="rounded-lg bg-emerald-700 px-3 py-1.5 font-semibold text-white"
                    >
                      Save Note
                    </button>
                    {noteStatus && <span className="text-emerald-700 dark:text-emerald-400">{noteStatus}</span>}
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500">
                Select any publication on the left to inspect its provenance metadata, edition boundaries, offline summary, mapped exam items, and personal notes.
              </p>
            )}
          </aside>
        </div>
      )}

      {tab === 'reading_list' && (
        <div className="space-y-3">
          {readingList.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900">
              No saved publications yet. Click Bookmark on any reference in the Catalog or from Exam Review.
            </div>
          ) : (
            readingList.map((item) => {
              const ref = REFERENCE_CATALOG.find((r) => r.referenceId === item.referenceId);
              return (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900"
                >
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">
                      {ref?.exactTitle ?? item.referenceId}
                    </div>
                    <div className="text-slate-500">
                      Status: <strong>{item.status.toUpperCase()}</strong> · Saved {item.savedAt.slice(0, 10)}
                    </div>
                  </div>
                  {ref && item.status !== 'read' && (
                    <button
                      type="button"
                      onClick={() => void toggleSaveReading(ref, true)}
                      className="rounded-lg bg-emerald-700 px-3 py-1.5 font-semibold text-white"
                    >
                      Mark as Read
                    </button>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {tab === 'notes' && (
        <div className="space-y-3">
          {notes.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900">
              No personal notes recorded yet. Add notes from Study Mode, Exam Review, or the Knowledge Library.
            </div>
          ) : (
            notes.map((n) => (
              <div
                key={n.noteId}
                className="rounded-2xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex justify-between font-bold">
                  <span>{n.targetType.toUpperCase()} · {n.targetId}</span>
                  <span className="text-slate-400">{n.updatedAt.slice(0, 10)}</span>
                </div>
                <p className="mt-1.5 whitespace-pre-wrap text-slate-700 dark:text-slate-200">{n.content}</p>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'history' && (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-3 flex items-center gap-2 text-sm font-bold">
            <History className="h-4 w-4 text-emerald-600" />
            Reading Activity Log
          </h2>
          {readingHistory.length === 0 ? (
            <p className="text-xs text-slate-500">No Knowledge Library interactions logged yet.</p>
          ) : (
            <ul className="divide-y divide-slate-100 text-xs dark:divide-slate-800">
              {readingHistory.map((h) => (
                <li key={h.eventId} className="flex justify-between py-2">
                  <span>
                    <strong>{h.action}</strong> · {REFERENCE_CATALOG.find((r) => r.referenceId === h.referenceId)?.exactTitle ?? h.referenceId}
                  </span>
                  <span className="text-slate-400">{h.timestamp.slice(0, 16).replace('T', ' ')}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};
