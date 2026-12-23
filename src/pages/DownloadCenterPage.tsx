import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Download,
  Trash2,
  ShieldCheck,
  Upload,
  CheckCircle2,
  AlertCircle,
  HardDrive,
  Search,
  AlertTriangle,
  Play,
  BookOpen,
  X,
  MoreVertical,
  ChevronDown,
} from 'lucide-react';
import { MASTER_CATALOG, MASTER_CATALOG_MAP } from '../data/masterCatalog';
import { PaginationControls } from '../components/PaginationControls';
import { getStudyGuideIdForTrack, TrackMaturityBadge } from '../components/TrackMaturityBadge';
import { TrackRatingBadge } from '../components/TrackRatingBadge';
import { TrackReviewModal, type TrackReviewTarget } from '../components/TrackReviewModal';
import { fetchCommunityHubData, type TrackRatingSummary } from '../utils/communityScoreboard';
import { db, getStorageStats } from '../database/db';
import {
  downloadAndInstallPackage,
  fetchAvailablePackageIndex,
  importLocalPackageBytes,
  removeInstalledPackage,
  verifyInstalledPackageIntegrity,
} from '../services/packageManager';
import { useAppStore } from '../stores/appStore';
import type { InstalledPackageRecord, QuestionPackageManifest } from '../types/domain';

type PackGroupFilter = 'all' | 'certifications' | 'professional' | 'academic' | 'executive' | 'installed';

function formatTrackHeading(trackId: string, name?: string): string {
  if (!name) return trackId;
  return name.toUpperCase().startsWith(trackId.toUpperCase()) ? name : `${trackId} — ${name}`;
}

export const DownloadCenterPage: React.FC = () => {
  const { settings, refreshInstalledPackages } = useAppStore();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const lang = settings.language;
  const bannerRef = useRef<HTMLDivElement | null>(null);

  const [manifests, setManifests] = useState<QuestionPackageManifest[]>([]);
  const [installedMap, setInstalledMap] = useState<Record<string, InstalledPackageRecord>>({});
  const [storage, setStorage] = useState<{ usageBytes: number; quotaBytes: number; persisted: boolean } | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [query, setQuery] = useState(() => searchParams.get('focus') ?? '');
  const [scopeFilter, setScopeFilter] = useState<PackGroupFilter>('all');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [bulkConfirmTargets, setBulkConfirmTargets] = useState<QuestionPackageManifest[] | null>(null);
  const [reviewTarget, setReviewTarget] = useState<TrackReviewTarget | null>(null);
  const [ratingSummaries, setRatingSummaries] = useState<Record<string, TrackRatingSummary>>({});
  const [statusMessage, setStatusMessage] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [lastDownloadedNotice, setLastDownloadedNotice] = useState<
    | { mode: 'single'; trackId: string; trackName: string }
    | { mode: 'batch'; count: number; trackIds: string[] }
    | null
  >(null);

  const reload = async () => {
    const [installedRows, st] = await Promise.all([
      db.installedPackages.toArray(),
      getStorageStats(),
    ]);
    const map: Record<string, InstalledPackageRecord> = {};
    installedRows.forEach((r) => {
      map[r.trackId] = r;
    });
    setInstalledMap(map);
    setStorage(st);
    await refreshInstalledPackages();
  };

  useEffect(() => {
    void (async () => {
      await Promise.all([
        reload(),
        fetchAvailablePackageIndex()
          .then((idx) => {
            setManifests(idx.packages);
          })
          .catch((err) => {
            setStatusMessage({
              kind: 'err',
              text: err instanceof Error ? err.message : 'Unable to fetch remote catalog index (check offline cache).',
            });
          }),
      ]);
      void fetchCommunityHubData(undefined, false).then((hub) => {
        if (hub.configured) setRatingSummaries(hub.ratingSummaries);
      });
    })();
  }, []);

  const announceReady = (
    notice:
      | { mode: 'single'; trackId: string; trackName: string }
      | { mode: 'batch'; count: number; trackIds: string[] }
  ) => {
    setLastDownloadedNotice(notice);
    if (bannerRef.current && typeof bannerRef.current.scrollIntoView === 'function') {
      bannerRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const installOne = async (manifest: QuestionPackageManifest, suppressBanner = false): Promise<boolean> => {
    setBusyId(manifest.trackId);
    setStatusMessage(null);
    try {
      const rec = await downloadAndInstallPackage(manifest);
      await reload();
      setStatusMessage({
        kind: 'ok',
        text:
          lang === 'id'
            ? `${manifest.trackId} v${rec.version} terpasang (${rec.questionCount} soal · siap untuk latihan (Practice Preview; belum direview SME), SHA-256 terverifikasi).`
            : `${manifest.trackId} v${rec.version} installed (${rec.questionCount} items · ready for practice (Practice Preview; pending SME review), SHA-256 verified).`,
      });
      if (!suppressBanner) {
        const meta = MASTER_CATALOG_MAP.get(manifest.trackId);
        announceReady({
          mode: 'single',
          trackId: manifest.trackId,
          trackName: meta ? meta.name[lang] : manifest.trackId,
        });
      }
      return true;
    } catch (err) {
      setStatusMessage({ kind: 'err', text: err instanceof Error ? err.message : String(err) });
      return false;
    } finally {
      setBusyId(null);
    }
  };

  const filteredManifests = useMemo(() => {
    const q = query.trim().toLowerCase();
    return manifests.filter((m) => {
      const tr = MASTER_CATALOG_MAP.get(m.trackId);
      if (scopeFilter === 'installed' && !installedMap[m.trackId]) return false;
      if (scopeFilter === 'certifications' && tr && !['A', 'B', 'C', 'D', 'E', 'F'].includes(tr.groupCode)) return false;
      if (scopeFilter === 'professional' && tr && !['G', 'H', 'I', 'J', 'K', 'L', 'M', 'N'].includes(tr.groupCode)) return false;
      if (scopeFilter === 'academic' && tr && !['O', 'P', 'Q', 'R', 'S', 'T'].includes(tr.groupCode)) return false;
      if (scopeFilter === 'executive' && tr && tr.groupCode !== 'U') return false;
      if (!q) return true;
      const hay = [
        m.trackId,
        tr?.name.en ?? '',
        tr?.name.id ?? '',
        tr?.provider ?? '',
        tr?.groupName.en ?? '',
        tr?.groupName.id ?? '',
        tr?.blueprint.sourceTitle ?? '',
        ...(tr?.blueprint.domains.map((d) => `${d.label.en} ${d.label.id}`) ?? []),
      ]
        .join(' ')
        .toLowerCase();
      return q.split(/\s+/).every((term) => hay.includes(term));
    });
  }, [manifests, query, scopeFilter, installedMap]);

  useEffect(() => {
    setPage(1);
  }, [query, scopeFilter]);

  const totalCatalogCapacity = MASTER_CATALOG.length;
  const totalAvailableQuestions = useMemo(
    () => manifests.reduce((sum, m) => sum + m.availableQuestionCount, 0),
    [manifests]
  );
  const pagedManifests = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredManifests.slice(start, start + pageSize);
  }, [filteredManifests, page, pageSize]);

  const executeBatchInstall = async (targets: QuestionPackageManifest[]) => {
    const okIds: string[] = [];
    for (const m of targets) {
      if (await installOne(m, true)) okIds.push(m.trackId);
    }
    setSelectedIds([]);
    if (okIds.length === 1) {
      const tid = okIds[0]!;
      const meta = MASTER_CATALOG_MAP.get(tid);
      announceReady({ mode: 'single', trackId: tid, trackName: meta ? meta.name[lang] : tid });
    } else if (okIds.length > 1) {
      announceReady({ mode: 'batch', count: okIds.length, trackIds: okIds });
    }
  };

  const installSelected = async () => {
    const targets = manifests.filter((m) => selectedIds.includes(m.trackId));
    if (targets.length > 5 || (quotaWouldWarn(targets))) {
      setBulkConfirmTargets(targets);
      return;
    }
    await executeBatchInstall(targets);
  };

  const removeSelected = async () => {
    const targets = selectedIds.filter((id) => Boolean(installedMap[id]));
    if (targets.length === 0) return;
    setBusyId('BATCH_REMOVE');
    for (const tid of targets) {
      await removeInstalledPackage(tid);
    }
    await reload();
    setSelectedIds([]);
    setBusyId(null);
    setStatusMessage({
      kind: 'ok',
      text:
        lang === 'id'
          ? `${targets.length} paket dihapus bersih. Riwayat ujian & sertifikat lokal tetap tersimpan.`
          : `${targets.length} packages removed cleanly. Exam history and issued certificates remain preserved.`,
    });
  };

  const quotaWouldWarn = (targets: QuestionPackageManifest[]) => {
    if (!storage || storage.quotaBytes <= 0) return false;
    const rawNeeded = targets.reduce((s, m) => s + (m.uncompressedSizeBytes || 0), 0);
    return rawNeeded > Math.max(0, storage.quotaBytes - storage.usageBytes);
  };

  const visibleUninstalled = useMemo(
    () =>
      filteredManifests.filter(
        (m) => !installedMap[m.trackId] || installedMap[m.trackId]!.version !== m.version
      ),
    [filteredManifests, installedMap]
  );

  const storageBudget = useMemo(() => {
    const usageBytes = storage?.usageBytes ?? 0;
    const quotaBytes = storage?.quotaBytes ?? 0;
    const remainingBytes = quotaBytes > 0 ? Math.max(0, quotaBytes - usageBytes) : Infinity;
    const usagePct = quotaBytes > 0 ? (usageBytes / quotaBytes) * 100 : 0;
    const visibleRawBytes = visibleUninstalled.reduce(
      (sum, m) => sum + (m.uncompressedSizeBytes || 0),
      0
    );
    const visibleGzBytes = visibleUninstalled.reduce(
      (sum, m) => sum + (m.compressedSizeBytes || 0),
      0
    );
    const isHighUsage = usagePct >= 70;
    const isWebKitConstrained = quotaBytes > 0 && quotaBytes <= 1200 * 1024 * 1024;
    const insufficientForVisible =
      quotaBytes > 0 && visibleUninstalled.length > 0 && visibleRawBytes > remainingBytes;
    const showWarning = Boolean(
      storage && (isHighUsage || isWebKitConstrained || insufficientForVisible)
    );
    return {
      usagePct,
      remainingBytes,
      visibleRawBytes,
      visibleGzBytes,
      isHighUsage,
      isWebKitConstrained,
      insufficientForVisible,
      showWarning,
    };
  }, [storage, visibleUninstalled]);

  const installAllVisible = async () => {
    const targets = visibleUninstalled;
    if (targets.length === 0) return;
    if (targets.length > 5 || storageBudget.insufficientForVisible) {
      setBulkConfirmTargets(targets);
      return;
    }
    await executeBatchInstall(targets);
  };

  const outdatedInstalled = useMemo(
    () => manifests.filter((m) => installedMap[m.trackId] && installedMap[m.trackId]!.version !== m.version),
    [manifests, installedMap]
  );

  const updateAllInstalled = async () => {
    for (const m of outdatedInstalled) {
      await installOne(m);
    }
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusyId('IMPORT');
    setStatusMessage(null);
    try {
      const buf = new Uint8Array(await file.arrayBuffer());
      const rec = await importLocalPackageBytes(file.name, buf);
      await reload();
      setStatusMessage({
        kind: 'ok',
        text: `Imported ${rec.trackId} v${rec.version} (${rec.questionCount} questions).`,
      });
      const meta = MASTER_CATALOG_MAP.get(rec.trackId);
      announceReady({
        mode: 'single',
        trackId: rec.trackId,
        trackName: meta ? meta.name[lang] : rec.trackId,
      });
    } catch (err) {
      setStatusMessage({ kind: 'err', text: err instanceof Error ? err.message : String(err) });
    } finally {
      setBusyId(null);
      e.target.value = '';
    }
  };

  const handleVerify = async (trackId: string) => {
    const check = await verifyInstalledPackageIntegrity(trackId);
    setStatusMessage({
      kind: check.ok ? 'ok' : 'err',
      text: `${trackId}: ${check.ok ? `Verified (${check.storedCount}/${check.expectedCount} items, 0 structural errors)` : `Check failed (${check.storedCount}/${check.expectedCount} items, ${check.structuralErrors} errors)`}`,
    });
  };

  const handleRemove = async (trackId: string) => {
    setBusyId(trackId);
    await removeInstalledPackage(trackId);
    await reload();
    setStatusMessage({
      kind: 'ok',
      text: `${trackId} package removed cleanly. Exam history and issued certificates remain preserved.`,
    });
    setBusyId(null);
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {lang === 'id' ? 'Pusat Unduhan & Manajer Paket' : 'Download Center & Package Manager'}
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {lang === 'id'
                ? 'Unduh paket latihan sekali untuk belajar penuh tanpa internet di perangkat Anda.'
                : 'Download learning packs once for full offline practice directly on this device.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <Upload className="h-4 w-4" />
              {lang === 'id' ? 'Impor Paket Lokal (.json/.gz)' : 'Import Local Package (.json/.gz)'}
              <input
                type="file"
                accept=".json,.gz,.json.gz"
                onChange={(e) => void handleImportFile(e)}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {storage && (
          <div className="mt-4 space-y-2">
            <div
              className="flex flex-wrap items-center gap-4 rounded-xl bg-slate-50 px-4 py-2.5 text-xs text-slate-600 dark:bg-slate-800/70 dark:text-slate-300"
              title={
                lang === 'id'
                  ? 'Estimasi browser (navigator.storage.estimate) mencakup cache PWA, indeks IndexedDB, dan overhead browser di luar ukuran mentah paket soal.'
                  : 'Browser storage estimate (navigator.storage.estimate) includes PWA cache, IndexedDB indexes, and browser overhead beyond raw pack payload bytes.'
              }
            >
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <HardDrive className="h-4 w-4 text-emerald-600" />
                {lang === 'id' ? 'Penyimpanan Terpakai:' : 'Storage Used:'}{' '}
                {(storage.usageBytes / (1024 * 1024)).toFixed(2)} MB
                {storage.quotaBytes > 0 ? ` (${storageBudget.usagePct.toFixed(1)}%)` : ''}
              </span>
              <span>
                {lang === 'id' ? 'Kuota:' : 'Quota:'}{' '}
                {storage.quotaBytes
                  ? `${(storage.quotaBytes / (1024 * 1024)).toFixed(0)} MB (${((storage.quotaBytes - storage.usageBytes) / (1024 * 1024)).toFixed(0)} MB ${lang === 'id' ? 'tersisa' : 'free'})`
                  : 'Auto'}
              </span>
              <span className="tnum font-semibold text-emerald-700 dark:text-emerald-400">
                {lang === 'id'
                  ? `Katalog Tersedia: ${manifests.length} / ${totalCatalogCapacity} Paket (Maks ${totalCatalogCapacity})`
                  : `Catalog Packages: ${manifests.length} / ${totalCatalogCapacity} Ready (Max ${totalCatalogCapacity})`}
              </span>
              <span className="tnum">
                {lang === 'id' ? 'Paket Terpasang:' : 'Installed Packs:'} {Object.keys(installedMap).length} / {totalCatalogCapacity}
              </span>
              <span className="tnum">
                {totalAvailableQuestions.toLocaleString()} {lang === 'id' ? 'Soal Dwibahasa' : 'Bilingual Qs'}
              </span>
            </div>

            {storageBudget.showWarning && (
              <div
                data-testid="storage-budget-warning"
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-950 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <div>
                  <span className="font-bold">
                    {lang === 'id'
                      ? 'Peringatan Kapasitas Penyimpanan Browser (Safari/WebKit & Perangkat Terbatas): '
                      : 'Browser Storage Budget Notice (Safari/WebKit & Low-Quota Devices): '}
                  </span>
                  {lang === 'id'
                    ? `Terpakai ${storageBudget.usagePct.toFixed(1)}% dari kuota ${(storage.quotaBytes / (1024 * 1024)).toFixed(0)} MB${storageBudget.insufficientForVisible ? ` (estimasi paket tampil ~${(storageBudget.visibleRawBytes / (1024 * 1024)).toFixed(1)} MB melebihi sisa kuota)` : ''}. Pengguna Safari/iOS atau kuota terbatas disarankan hanya mengunduh jalur ujian yang sedang dipelajari secara aktif.`
                    : `Using ${storageBudget.usagePct.toFixed(1)}% of ${(storage.quotaBytes / (1024 * 1024)).toFixed(0)} MB browser quota${storageBudget.insufficientForVisible ? ` (visible packs require ~${(storageBudget.visibleRawBytes / (1024 * 1024)).toFixed(1)} MB raw, exceeding remaining quota)` : ''}. Safari/iOS and mobile users are advised to download only the tracks they actively study.`}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <div className="relative min-w-0 basis-full sm:basis-auto sm:flex-1 sm:min-w-[220px]">
            <Search className="absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === 'id' ? 'Cari kode jalur, sertifikasi, atau akademik...' : 'Search track ID, certification, or degree...'}
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pr-4 pl-9 text-xs dark:border-slate-700 dark:bg-slate-950"
            />
          </div>

          <div className="flex flex-wrap gap-1 rounded-xl border border-slate-200 p-1 dark:border-slate-700">
            {(
              [
                ['all', lang === 'id' ? `Semua (${manifests.length || totalCatalogCapacity})` : `All (${manifests.length || totalCatalogCapacity})`],
                ['certifications', lang === 'id' ? 'Sertifikasi' : 'Certs'],
                ['professional', lang === 'id' ? 'Profesi' : 'Prof'],
                ['academic', lang === 'id' ? 'Akademik' : 'Academic'],
                ['executive', lang === 'id' ? 'Eksekutif' : 'Exec'],
                ['installed', lang === 'id' ? 'Terpasang' : 'Installed'],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setScopeFilter(k)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  scopeFilter === k ? 'bg-emerald-700 text-white' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          {outdatedInstalled.length > 0 && (
            <button
              type="button"
              disabled={Boolean(busyId)}
              onClick={() => void updateAllInstalled()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-700 disabled:opacity-60"
            >
              <Download className="h-3.5 w-3.5" />
              {lang === 'id'
                ? `Perbarui Paket Terpasang (${outdatedInstalled.length})`
                : `Update Installed (${outdatedInstalled.length})`}
            </button>
          )}

          {visibleUninstalled.length > 0 && (
            <button
              type="button"
              disabled={Boolean(busyId)}
              onClick={() => void installAllVisible()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Download className="h-3.5 w-3.5" />
              {lang === 'id'
                ? `Pasang Semua Tampil (${visibleUninstalled.length} · ~${(storageBudget.visibleRawBytes / (1024 * 1024)).toFixed(1)} MB)`
                : `Install Visible (${visibleUninstalled.length} · ~${(storageBudget.visibleRawBytes / (1024 * 1024)).toFixed(1)} MB)`}
            </button>
          )}
        </div>

        {statusMessage && (
          <div
            role="status"
            className={`mt-4 flex items-center gap-2 rounded-xl px-4 py-3 text-xs font-medium ${
              statusMessage.kind === 'ok'
                ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                : 'bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-red-200'
            }`}
          >
            {statusMessage.kind === 'ok' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            <span>{statusMessage.text}</span>
          </div>
        )}
        {lastDownloadedNotice && (
          <div
            ref={bannerRef}
            data-testid="post-download-next-steps"
            role="region"
            aria-live="polite"
            className="mt-4 rounded-xl border-2 border-emerald-500 bg-emerald-50/90 p-4 text-xs text-emerald-950 shadow-xs dark:border-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-100"
          >
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 font-bold text-emerald-900 dark:text-emerald-200">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
                  {lastDownloadedNotice.mode === 'single'
                    ? lang === 'id'
                      ? `Paket ${lastDownloadedNotice.trackId} (${lastDownloadedNotice.trackName}) siap digunakan secara offline`
                      : `Package ${lastDownloadedNotice.trackId} (${lastDownloadedNotice.trackName}) is ready offline`
                    : lang === 'id'
                      ? `${lastDownloadedNotice.count} paket siap digunakan secara offline (${lastDownloadedNotice.trackIds.slice(0, 4).join(', ')}${lastDownloadedNotice.count > 4 ? '...' : ''})`
                      : `${lastDownloadedNotice.count} packages are ready offline (${lastDownloadedNotice.trackIds.slice(0, 4).join(', ')}${lastDownloadedNotice.count > 4 ? '...' : ''})`}
                </div>
                <p className="text-[11px] font-medium text-emerald-900/90 dark:text-emerald-200/90">
                  {lang === 'id'
                    ? '1. Terunduh offline → 2. Klik "Mulai Latihan" → 3. Pantau progres di Riwayat Belajar'
                    : '1. Downloaded offline → 2. Click "Start Practice" → 3. Track progress in Learning History'}
                </p>
                <p className="text-[11px] text-amber-800 dark:text-amber-300">
                  {lang === 'id'
                    ? 'Catatan: Jalur berstatus Practice Preview — penerbitan sertifikat tetap terkunci sampai tinjauan SME independen selesai.'
                    : 'Note: Track is in Practice Preview — certificate issuance remains locked until independent SME review is complete.'}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                {lastDownloadedNotice.mode === 'single' ? (
                  <>
                    <button
                      type="button"
                      data-testid="post-download-start-cta"
                      onClick={() => navigate(`/exam-simulator?track=${encodeURIComponent(lastDownloadedNotice.trackId)}`)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-emerald-800"
                    >
                      <Play className="h-3.5 w-3.5" />
                      {lang === 'id' ? 'Mulai Latihan Sekarang' : 'Start Practicing Now'}
                    </button>
                    <button
                      type="button"
                      data-testid="post-download-study-cta"
                      onClick={() =>
                        navigate(`/exam-simulator?track=${encodeURIComponent(lastDownloadedNotice.trackId)}&mode=study_mode`)
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400 bg-white px-3.5 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      {lang === 'id' ? 'Mode Belajar' : 'Study Mode'}
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    data-testid="post-download-browse-installed"
                    onClick={() => {
                      setScopeFilter('installed');
                      setPage(1);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-emerald-800"
                  >
                    <Play className="h-3.5 w-3.5" />
                    {lang === 'id' ? 'Lihat Paket Terunduh' : 'View Installed Packs'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setLastDownloadedNotice(null)}
                  aria-label="Dismiss next-step notice"
                  className="rounded-lg border border-emerald-300 p-1.5 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-700 dark:text-emerald-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      <PaginationControls
        totalItems={filteredManifests.length}
        page={page}
        pageSize={pageSize}
        pageSizeOptions={[10, 20, 50, 100, 200]}
        onPageChange={setPage}
        onPageSizeChange={(sz) => {
          setPageSize(sz);
          setPage(1);
        }}
        lang={lang}
        itemLabel={{ en: 'packages', id: 'paket' }}
      />

      <div className="space-y-3">
        {pagedManifests.map((m) => {
          const inst = installedMap[m.trackId];
          const trMeta = MASTER_CATALOG_MAP.get(m.trackId);
          const isBusy = busyId === m.trackId;
          const isChecked = selectedIds.includes(m.trackId);

          return (
            <div
              key={m.packageId}
              data-testid={`pack-row-${m.trackId}`}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() =>
                    setSelectedIds((prev) =>
                      prev.includes(m.trackId) ? prev.filter((x) => x !== m.trackId) : [...prev, m.trackId]
                    )
                  }
                  aria-label={`Select ${m.trackId}`}
                  className="mt-1 h-4 w-4 rounded border-slate-300"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    {trMeta && (
                      <span className="tnum rounded bg-emerald-50 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                        #{String(trMeta.number).padStart(3, '0')}/{totalCatalogCapacity}
                      </span>
                    )}
                    <span className="font-bold text-slate-900 dark:text-white">
                      {formatTrackHeading(m.trackId, trMeta?.name[lang])}
                    </span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] dark:bg-slate-800">
                      v{m.version}
                    </span>
                    {inst && inst.version !== m.version && (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                        {lang === 'id'
                          ? `Pembaruan Tersedia (v${inst.version} → v${m.version})`
                          : `Update Available (v${inst.version} → v${m.version})`}
                      </span>
                    )}
                    {inst && inst.version === m.version && (
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        {lang === 'id' ? 'Terpasang' : 'Installed'}
                      </span>
                    )}
                    <TrackMaturityBadge trackId={m.trackId} lang={lang} />
                    <TrackRatingBadge
                      trackId={m.trackId}
                      summary={ratingSummaries[m.trackId]}
                      lang={lang}
                      onClick={() =>
                        setReviewTarget({
                          trackId: m.trackId,
                          trackTitle: trMeta?.name[lang] ?? m.trackId,
                        })
                      }
                    />
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {m.availableQuestionCount} {lang === 'id' ? 'soal dwibahasa' : 'bilingual questions'} · {(m.compressedSizeBytes / 1024).toFixed(0)} KB · {m.learningObjectivesCount} {lang === 'id' ? 'tujuan belajar' : 'learning objectives'}
                  </p>
                  <details className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                    <summary className="inline-flex cursor-pointer items-center gap-1 font-medium text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-400">
                      <ChevronDown className="h-3 w-3" />
                      {lang === 'id' ? 'Detail Teknis Paket' : 'Technical Details'}
                    </summary>
                    <div className="mt-1 space-y-0.5 rounded-lg bg-slate-50 px-2.5 py-2 font-mono text-[10px] dark:bg-slate-800/70">
                      <div>Blueprint: {m.blueprintVersion} · {(m.compressedSizeBytes / 1024).toFixed(1)} KB gzipped ({(m.uncompressedSizeBytes / 1024).toFixed(1)} KB raw)</div>
                      <div className="break-all">SHA-256: {m.sha256}</div>
                      <div>{m.contentReviewStatus}</div>
                    </div>
                  </details>
                </div>
              </div>

              <div className="relative flex flex-wrap items-center gap-2">
                {inst ? (
                  <>
                    <button
                      type="button"
                      data-testid={`start-practice-${m.trackId}`}
                      onClick={() => navigate(`/exam-simulator?track=${encodeURIComponent(m.trackId)}`)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-emerald-800"
                    >
                      <Play className="h-3.5 w-3.5" />
                      {lang === 'id' ? 'Mulai Latihan' : 'Start Practice'}
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate(`/exam-simulator?track=${encodeURIComponent(m.trackId)}&mode=study_mode`)}
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-300 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200"
                    >
                      {lang === 'id' ? 'Mode Belajar' : 'Study Mode'}
                    </button>
                    {getStudyGuideIdForTrack(m.trackId) && (
                      <button
                        type="button"
                        onClick={() =>
                          navigate(
                            `/knowledge-library?tab=guides&topic=${encodeURIComponent(
                              getStudyGuideIdForTrack(m.trackId)!
                            )}`
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        {lang === 'id' ? 'Panduan' : 'Study Guide'}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setOpenMenuId((cur) => (cur === m.trackId ? null : m.trackId))}
                      aria-expanded={openMenuId === m.trackId}
                      aria-label={lang === 'id' ? `Kelola paket ${m.trackId}` : `Manage ${m.trackId}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <MoreVertical className="h-3.5 w-3.5" />
                      {lang === 'id' ? 'Kelola' : 'Manage'}
                    </button>
                    {openMenuId === m.trackId && (
                      <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 p-1.5 dark:border-slate-700 dark:bg-slate-800">
                        <button
                          type="button"
                          onClick={() => {
                            setOpenMenuId(null);
                            void handleVerify(m.trackId);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
                        >
                          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                          {lang === 'id' ? 'Verifikasi' : 'Verify'}
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => {
                            setOpenMenuId(null);
                            void installOne(m);
                          }}
                          className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                            inst.version !== m.version
                              ? 'bg-amber-600 text-white hover:bg-amber-700'
                              : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200'
                          }`}
                        >
                          {inst.version !== m.version
                            ? lang === 'id'
                              ? `Perbarui v${m.version}`
                              : `Update v${m.version}`
                            : lang === 'id'
                              ? 'Pasang Ulang'
                              : 'Reinstall'}
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => {
                            setOpenMenuId(null);
                            void handleRemove(m.trackId);
                          }}
                          className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1 text-xs font-semibold text-red-700 hover:bg-red-50 dark:border-red-900 dark:bg-slate-900 dark:text-red-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          {lang === 'id' ? 'Hapus' : 'Remove'}
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <button
                    type="button"
                    data-testid={`download-pack-${m.trackId}`}
                    disabled={isBusy}
                    onClick={() => void installOne(m)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-60"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {isBusy
                      ? lang === 'id'
                        ? 'Mengunduh...'
                        : 'Installing...'
                      : `${lang === 'id' ? 'Unduh' : 'Download'} (${(m.compressedSizeBytes / 1024).toFixed(0)} KB)`}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <PaginationControls
        totalItems={filteredManifests.length}
        page={page}
        pageSize={pageSize}
        pageSizeOptions={[10, 20, 50, 100, 200]}
        onPageChange={setPage}
        onPageSizeChange={(sz) => {
          setPageSize(sz);
          setPage(1);
        }}
        lang={lang}
        itemLabel={{ en: 'packages', id: 'paket' }}
      />

      {/* Sticky Batch Selection Bar */}
      {selectedIds.length > 0 && (
        <div
          data-testid="batch-action-bar"
          className="sticky bottom-3 z-20 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-500 bg-white/95 px-4 py-3 text-xs shadow-lg backdrop-blur-xs dark:border-emerald-700 dark:bg-slate-900/95"
        >
          <span className="font-bold text-slate-900 dark:text-white">
            {lang === 'id' ? `${selectedIds.length} paket dipilih` : `${selectedIds.length} selected`}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={Boolean(busyId)}
              onClick={() => void installSelected()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 font-semibold text-white hover:bg-emerald-800"
            >
              <Download className="h-3.5 w-3.5" />
              {lang === 'id' ? `Unduh Pilihan (${selectedIds.length})` : `Install Selected (${selectedIds.length})`}
            </button>
            {selectedIds.some((id) => Boolean(installedMap[id])) && (
              <button
                type="button"
                disabled={Boolean(busyId)}
                onClick={() => void removeSelected()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-300 px-3 py-2 font-semibold text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
                {lang === 'id'
                  ? `Hapus Pilihan (${selectedIds.filter((id) => Boolean(installedMap[id])).length})`
                  : `Remove Selected (${selectedIds.filter((id) => Boolean(installedMap[id])).length})`}
              </button>
            )}
            <button
              type="button"
              onClick={() => setSelectedIds([])}
              className="rounded-lg border border-slate-300 px-3 py-2 font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
            >
              {lang === 'id' ? 'Batal' : 'Clear'}
            </button>
          </div>
        </div>
      )}

      {/* Bulk Install Safety Confirmation Modal */}
      {bulkConfirmTargets && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-slate-950/70 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          data-testid="bulk-install-confirm-modal"
          onClick={() => setBulkConfirmTargets(null)}
        >
          <div className="mx-auto flex min-h-full w-full max-w-md flex-col">
            <div
              className="my-auto w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                <div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    {lang === 'id'
                      ? `Konfirmasi Unduh Massal (${bulkConfirmTargets.length} Paket)`
                      : `Confirm Bulk Download (${bulkConfirmTargets.length} Packs)`}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {lang === 'id'
                      ? `Estimasi unduhan ~${(
                          bulkConfirmTargets.reduce((s, m) => s + (m.compressedSizeBytes || 0), 0) /
                          (1024 * 1024)
                        ).toFixed(1)} MB terkompresi (~${(
                          bulkConfirmTargets.reduce((s, m) => s + (m.uncompressedSizeBytes || 0), 0) /
                          (1024 * 1024)
                        ).toFixed(1)} MB tersimpan di IndexedDB). Pada Safari/iOS atau perangkat berkuota terbatas, disarankan mengunduh jalur yang sedang dipelajari saja.`
                      : `Estimated transfer ~${(
                          bulkConfirmTargets.reduce((s, m) => s + (m.compressedSizeBytes || 0), 0) /
                          (1024 * 1024)
                        ).toFixed(1)} MB compressed (~${(
                          bulkConfirmTargets.reduce((s, m) => s + (m.uncompressedSizeBytes || 0), 0) /
                          (1024 * 1024)
                        ).toFixed(1)} MB stored in IndexedDB). On Safari/iOS or constrained devices, installing only active study tracks is recommended.`}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setBulkConfirmTargets(null)}
                  className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200"
                >
                  {lang === 'id' ? 'Batal' : 'Cancel'}
                </button>
                <button
                  type="button"
                  data-testid="confirm-bulk-install-btn"
                  onClick={() => {
                    const targets = bulkConfirmTargets;
                    setBulkConfirmTargets(null);
                    void executeBatchInstall(targets);
                  }}
                  className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800"
                >
                  {lang === 'id' ? 'Lanjutkan Unduh' : 'Continue Install'}
                </button>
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
