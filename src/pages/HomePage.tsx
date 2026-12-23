import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Play,
  Download,
  BookOpen,
  Award,
  AlertTriangle,
  HardDrive,
  ArrowRight,
  Clock,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { db, getStorageStats } from '../database/db';
import { MASTER_CATALOG } from '../data/masterCatalog';
import {
  downloadAndInstallPackage,
  fetchAvailablePackageIndex,
} from '../services/packageManager';
import { useAppStore } from '../stores/appStore';
import { CommunityHubSection } from '../components/CommunityHubSection';
import type {
  CertificateRecord,
  ExamResultRecord,
  ExamSessionRecord,
  QuestionPackageManifest,
} from '../types/domain';

export const HomePage: React.FC = () => {
  const { profile, settings, installedPackIds, refreshInstalledPackages } = useAppStore();
  const lang = settings.language;
  const navigate = useNavigate();

  const [activeSessions, setActiveSessions] = useState<ExamSessionRecord[]>([]);
  const [recentResults, setRecentResults] = useState<ExamResultRecord[]>([]);
  const [certs, setCerts] = useState<CertificateRecord[]>([]);
  const [manifests, setManifests] = useState<QuestionPackageManifest[]>([]);
  const [storage, setStorage] = useState<{ usageBytes: number; quotaBytes: number; persisted: boolean } | null>(null);
  const [installingId, setInstallingId] = useState<string | null>(null);
  const [installError, setInstallError] = useState('');

  useEffect(() => {
    void (async () => {
      const [sessions, results, certRows, st] = await Promise.all([
        db.examSessions.where('status').equals('active').toArray(),
        db.examResults.orderBy('completedAt').reverse().limit(6).toArray(),
        db.certificates.toArray(),
        getStorageStats(),
      ]);
      setActiveSessions(sessions);
      setRecentResults(results);
      setCerts(certRows);
      setStorage(st);

      try {
        const idx = await fetchAvailablePackageIndex();
        setManifests(idx.packages);
      } catch {
        // Offline prior to cache — gracefully ignore
      }
    })();
  }, [installedPackIds.length]);

  const pilotTracks = MASTER_CATALOG.filter((tr) => tr.isPilot);
  const weakestDomain = recentResults
    .flatMap((r) => r.domainResults)
    .filter((d) => d.totalItems >= 3)
    .sort((a, b) => a.accuracyPct - b.accuracyPct)[0];

  const handleQuickInstall = async (trackId: string) => {
    setInstallError('');
    setInstallingId(trackId);
    try {
      let target = manifests.find((m) => m.trackId === trackId);
      if (!target) {
        const idx = await fetchAvailablePackageIndex();
        setManifests(idx.packages);
        target = idx.packages.find((m) => m.trackId === trackId);
      }
      if (!target) throw new Error(`Manifest not found for ${trackId}`);
      await downloadAndInstallPackage(target);
      await refreshInstalledPackages();
    } catch (err) {
      setInstallError(err instanceof Error ? err.message : String(err));
    } finally {
      setInstallingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Sencha-Inspired Enterprise Hero Banner */}
      <section className="sencha-hero relative overflow-hidden rounded-xl border border-emerald-900/60 p-6 text-white shadow-md sm:p-8 dark:border-emerald-800/50">
        <div className="sencha-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#86bc40]/40 bg-[#86bc40]/15 px-3 py-1 text-xs font-semibold text-[#bef264]">
              <Sparkles className="h-3.5 w-3.5" />
              {lang === 'id'
                ? '100% Gratis · Offline-First · Tanpa Login'
                : '100% Free · Offline-First · No Login Required'}
            </span>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {profile
                ? lang === 'id'
                  ? `Selamat datang kembali, ${profile.displayName}`
                  : `Welcome back, ${profile.displayName}`
                : 'Competency Desk — Free Web Edition'}
            </h1>
            <p data-testid="home-hero-subtitle" className="max-w-2xl text-sm leading-relaxed text-slate-300">
              {lang === 'id'
                ? 'Pelajari konsep lintas disiplin secara lokal, berlatih soal terstruktur & kalibrasi keyakinan, serta raih sertifikat pencapaian internal setelah jalur lulus tinjauan pakar.'
                : 'Learn cross-disciplinary concepts locally, practice structured questions with confidence calibration, and earn internal achievement certificates once tracks pass independent SME review.'}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {installedPackIds.length === 0 ? (
                <>
                  <button
                    type="button"
                    data-testid="home-hero-primary-cta"
                    onClick={() => navigate('/downloads')}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#86bc40]/50 bg-[#15803d] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#166534]"
                  >
                    <Download className="h-4 w-4" />
                    {lang === 'id' ? 'Pilih & Unduh Paket' : 'Browse & Download Packs'}
                  </button>
                  <button
                    type="button"
                    data-testid="home-hero-secondary-cta"
                    onClick={() => navigate('/knowledge-library?tab=guides')}
                    className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
                  >
                    <BookOpen className="h-4 w-4" />
                    {lang === 'id' ? 'Jelajahi Materi' : 'Explore Guides'}
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    data-testid="home-hero-primary-cta"
                    onClick={() =>
                      navigate(`/exam-simulator?track=${encodeURIComponent(installedPackIds[0]!)}`)
                    }
                    className="inline-flex items-center gap-2 rounded-lg border border-[#86bc40]/50 bg-[#15803d] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#166534]"
                  >
                    <Play className="h-4 w-4" />
                    {lang === 'id' ? 'Mulai Latihan' : 'Start Practice'}
                  </button>
                  <button
                    type="button"
                    data-testid="home-hero-secondary-cta"
                    onClick={() => navigate('/downloads')}
                    className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
                  >
                    <Download className="h-4 w-4" />
                    {lang === 'id' ? 'Pusat Unduhan' : 'Download Center'}
                  </button>
                  <span
                    data-testid="home-hero-offline-ready"
                    className="text-xs font-medium text-emerald-200"
                  >
                    {lang === 'id'
                      ? `${installedPackIds.length} paket siap digunakan secara offline`
                      : `${installedPackIds.length} pack${installedPackIds.length === 1 ? '' : 's'} ready offline`}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="grid shrink-0 grid-cols-2 gap-2.5 rounded-xl border border-emerald-700/40 bg-black/30 p-3.5 backdrop-blur-xs sm:w-80">
            <div className="rounded-lg border border-white/10 bg-white/5 p-2.5">
              <div className="text-[11px] font-medium text-emerald-300/80 uppercase">
                {lang === 'id' ? 'Katalog Resmi' : 'Master Tracks'}
              </div>
              <div className="tnum mt-0.5 text-lg font-bold text-white">{MASTER_CATALOG.length}</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-2.5">
              <div className="text-[11px] font-medium text-emerald-300/80 uppercase">
                {lang === 'id' ? 'Tingkat Uji' : 'Mastery Tiers'}
              </div>
              <div className="tnum mt-0.5 text-lg font-bold text-[#a3e635]">L1 – L5</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-2.5">
              <div className="text-[11px] font-medium text-emerald-300/80 uppercase">
                {lang === 'id' ? 'Arsitektur' : 'Runtime'}
              </div>
              <div className="mt-0.5 text-xs font-bold text-white">Local IndexedDB</div>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-2.5">
              <div className="text-[11px] font-medium text-emerald-300/80 uppercase">
                {lang === 'id' ? 'Biaya Operasi' : 'Publisher OpEx'}
              </div>
              <div className="tnum mt-0.5 text-xs font-bold text-[#a3e635]">IDR 0 / USD 0</div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Session Recovery Banner */}
      {activeSessions.length > 0 && (
        <section className="rounded-2xl border-2 border-amber-400 bg-amber-50 p-5 dark:border-amber-600 dark:bg-amber-950/40">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400" />
              <div>
                <h2 className="text-sm font-bold text-amber-950 dark:text-amber-100">
                  {lang === 'id' ? 'Sesi Ujian Tersimpan Ditemukan' : 'Saved Exam Session Ready to Resume'}
                </h2>
                <p className="text-xs text-amber-900 dark:text-amber-200">
                  {activeSessions[0]!.trackName[lang]} ·{' '}
                  {Object.keys(activeSessions[0]!.answers).length}/{activeSessions[0]!.questionIds.length}{' '}
                  {lang === 'id' ? 'soal terjawab' : 'answered'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate(`/exam-simulator?resume=${encodeURIComponent(activeSessions[0]!.sessionId)}`)}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-700 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-800"
            >
              {lang === 'id' ? 'Lanjutkan Sesi' : 'Resume Assessment'}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </section>
      )}

      {/* KPI Metrics Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sencha-panel rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#0f1715]">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Paket Terpasang' : 'Installed Learning Packs'}
          </p>
          <p className="tnum mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            {installedPackIds.length} / {MASTER_CATALOG.length}{' '}
            <span className="text-xs font-normal text-slate-500">
              {lang === 'id' ? 'paket' : 'packs'}
            </span>
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 border-t-[3px] border-t-[#78be20] bg-white p-4 shadow-xs dark:border-slate-800 dark:border-t-[#86bc40] dark:bg-[#0f1715]">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Sesi Selesai' : 'Completed Assessments'}
          </p>
          <p className="tnum mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            {recentResults.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 border-t-[3px] border-t-emerald-700 bg-white p-4 shadow-xs dark:border-slate-800 dark:border-t-emerald-500 dark:bg-[#0f1715]">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {lang === 'id' ? 'Sertifikat Lokal' : 'Issued Certificates'}
          </p>
          <p className="tnum mt-1 text-2xl font-bold text-emerald-700 dark:text-emerald-400">
            {certs.length}
          </p>
        </div>

        <div
          className="rounded-xl border border-slate-200 border-t-[3px] border-t-slate-600 bg-white p-4 shadow-xs dark:border-slate-800 dark:border-t-slate-500 dark:bg-[#0f1715]"
          title={
            lang === 'id'
              ? 'Estimasi browser (navigator.storage.estimate) mencakup cache PWA, indeks IndexedDB, dan overhead browser di luar ukuran mentah paket soal.'
              : 'Browser storage estimate (navigator.storage.estimate) includes PWA cache, IndexedDB indexes, and browser overhead beyond raw pack payload bytes.'
          }
        >
          <p className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            <HardDrive className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
            {lang === 'id' ? 'Penyimpanan Lokal' : 'IndexedDB Storage'}
          </p>
          <p className="tnum mt-1 text-lg font-bold text-slate-900 dark:text-white">
            {storage ? `${(storage.usageBytes / (1024 * 1024)).toFixed(2)} MB` : '—'}
          </p>
          <p className="text-[11px] text-slate-500">
            {lang === 'id'
              ? storage?.persisted
                ? 'Penyimpanan persisten aktif'
                : 'Penyimpanan lokal browser'
              : storage?.persisted
                ? 'Persistent granted'
                : 'Standard browser storage'}
          </p>
        </div>
      </div>

      {installError && (
        <div role="alert" className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs text-red-800 dark:border-red-800 dark:bg-red-950/50 dark:text-red-200">
          {installError}
        </div>
      )}

      {/* 5 Pilot Tracks Action Grid */}
      {/* New Dedicated Modules Spotlight: Basic Chip, Blockchain, Kripto & Antivirus */}
      <section className="rounded-xl border border-slate-200 border-t-[3px] border-t-[#78be20] bg-white p-5 shadow-xs dark:border-slate-800 dark:border-t-[#86bc40] dark:bg-[#0f1715]">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {lang === 'id'
                ? 'Materi & Paket Baru: Basic Chip, Blockchain, Kripto & Antivirus'
                : 'New Modules & Packs: Basic Chip, Blockchain, Crypto & Antivirus'}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {lang === 'id'
                ? 'Baca ringkasan materi terstruktur dengan referensi resmi atau langsung pasang paket 50 soal per topik.'
                : 'Read structured study guides with verified official citations or install the 50-question pack per topic.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/knowledge-library?tab=guides')}
            className="rounded-lg bg-emerald-700 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-800"
          >
            {lang === 'id' ? 'Buka Semua Materi Belajar' : 'Open Study Guides'}
          </button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { tid: 'BASIC-CHIP', mat: 'MAT-BASIC-CHIP', titleEn: 'Basic Chip & Semiconductors', titleId: 'Dasar Chip & Semikonduktor' },
            { tid: 'BLOCKCHAIN', mat: 'MAT-BLOCKCHAIN', titleEn: 'Blockchain & Ledgers', titleId: 'Blockchain & Distributed Ledger' },
            { tid: 'CRYPTOGRAPHY', mat: 'MAT-CRYPTO', titleEn: 'Kripto & Cryptography', titleId: 'Kripto & Kriptografi Terapan' },
            { tid: 'ANTIVIRUS-EDR', mat: 'MAT-ANTIVIRUS', titleEn: 'Antivirus & EDR Defense', titleId: 'Antivirus & Pertahanan EDR' },
          ].map((item) => {
            const installed = installedPackIds.includes(item.tid);
            return (
              <div
                key={item.tid}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/70 p-3.5 text-xs transition hover:border-emerald-500 dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div>
                  <span className="font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-400">{item.tid}</span>
                  <div className="mt-0.5 font-bold text-slate-900 dark:text-white">
                    {lang === 'id' ? item.titleId : item.titleEn}
                  </div>
                </div>
                <div className="mt-3 flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => navigate(`/knowledge-library?tab=guides&topic=${item.mat}`)}
                    className="flex-1 rounded-lg border border-slate-300 bg-white px-2 py-1 font-semibold hover:bg-emerald-50 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
                  >
                    {lang === 'id' ? 'Materi' : 'Guide'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      installed
                        ? navigate(`/exam-simulator?track=${item.tid}`)
                        : void handleQuickInstall(item.tid)
                    }
                    className="flex-1 rounded-lg bg-emerald-700 px-2 py-1 font-semibold text-white hover:bg-emerald-800"
                  >
                    {installed ? (lang === 'id' ? 'Ujian' : 'Exam') : lang === 'id' ? 'Unduh' : 'Install'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-3 text-[11px] dark:border-slate-800">
          <span className="font-bold text-slate-700 dark:text-slate-200">
            {lang === 'id' ? 'Regulasi & Standar Nasional RI:' : 'Indonesian National Tracks:'}
          </span>
          {[
            ['PBJ-LKPP-L1', 'PBJ LKPP L1', 'MAT-PBJ-LKPP'],
            ['UU-PDP-DPO', 'UU PDP / DPO', 'MAT-UU-PDP'],
            ['BNSP-PM', 'BNSP Proyek (SKKNI)', 'MAT-BNSP-PM'],
            ['BSMR-BANK-RISK', 'Risiko Bank (POJK)', 'MAT-BSMR-RISK'],
            ['TAX-BREVET-AB', 'Pajak Brevet A/B', 'MAT-TAX-BREVET'],
            ['BNSP-K3-HSE', 'Ahli K3 / SMK3', 'MAT-BNSP-K3'],
          ].map(([tid, label, mat]) => (
            <button
              key={tid}
              type="button"
              onClick={() => navigate(`/knowledge-library?tab=guides&topic=${mat}`)}
              className="rounded-full border border-emerald-300 bg-emerald-50/70 px-2.5 py-1 font-semibold text-emerald-900 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200 dark:hover:bg-emerald-900/60"
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-2.5 text-[11px] dark:border-slate-800">
          <span className="font-bold text-slate-700 dark:text-slate-200">
            {lang === 'id' ? 'Kanban Pro & Keterampilan Global:' : 'Kanban Pro & Global Market Tracks:'}
          </span>
          {[
            ['PMP', 'PMP (PMBOK 8th Ed.)', 'MAT-PMBOK8-PMP'],
            ['KANBAN-PRO-PK1', 'Kanban Pro (PK I)', 'MAT-KANBAN-PK1'],
            ['AWS-SAA-C03', 'AWS SAA-C03', 'MAT-AWS-SAA'],
            ['AZURE-AZ-104', 'Azure AZ-104', 'MAT-AZURE-AZ104'],
            ['K8S-TERRAFORM-DEVOPS', 'Kubernetes & Terraform', 'MAT-K8S-TF'],
            ['EXCEL-SQL-MODELING', 'Excel & SQL Modeling', 'MAT-EXCEL-SQL'],
            ['PROMPT-AI-WORKPLACE', 'Prompt AI & Copilot', 'MAT-PROMPT-COPILOT'],
            ['UIUX-PRODUCT-DESIGN', 'UI/UX & WCAG 2.2', 'MAT-UIUX-WCAG'],
            ['DIGITAL-MKT-ANALYTICS', 'Digital Mkt, SEO & GA4', 'MAT-DIGITAL-MKT'],
          ].map(([tid, label, mat]) => (
            <button
              key={tid}
              type="button"
              onClick={() => navigate(`/knowledge-library?tab=guides&topic=${mat}`)}
              className="rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-900 hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200 dark:hover:bg-emerald-900/60"
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* Pilot Packages Quick Launcher */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {lang === 'id' ? '5 Jalur Pilot Tersedia Saat Ini' : '5 Live Pilot Assessment Tracks'}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              {lang === 'id'
                ? `284 soal bilingual pilot + ${MASTER_CATALOG.length - 5} paket domain siap unduh tersedia pada katalog ${MASTER_CATALOG.length} jalur.`
                : `284 pilot bilingual items plus ${MASTER_CATALOG.length - 5} downloadable packs ready across all ${MASTER_CATALOG.length} tracks.`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/certifications')}
            className="text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
          >
            {lang === 'id'
              ? `Lihat Seluruh ${MASTER_CATALOG.length} Jalur →`
              : `Browse All ${MASTER_CATALOG.length} Tracks →`}
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {pilotTracks.map((tr) => {
            const isInstalled = installedPackIds.includes(tr.trackId);
            return (
              <div
                key={tr.trackId}
                className="flex flex-col justify-between rounded-xl border border-slate-200 border-t-2 border-t-emerald-600/70 bg-white p-5 shadow-xs transition hover:border-emerald-500 dark:border-slate-800 dark:bg-[#0f1715]"
              >
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-xs font-bold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                      {tr.trackId}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        isInstalled
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {isInstalled && <CheckCircle2 className="h-3 w-3" />}
                      {isInstalled
                        ? lang === 'id'
                          ? 'Terpasang'
                          : 'Installed Offline'
                        : lang === 'id'
                          ? 'Siap Unduh'
                          : 'Ready to Install'}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {tr.name[lang]}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {tr.provider} · {tr.questionCountAvailable} Qs (L1 Ready) · {tr.blueprint.blueprintVersion}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {isInstalled ? (
                    <>
                      <button
                        type="button"
                        onClick={() => navigate(`/exam-simulator?track=${encodeURIComponent(tr.trackId)}`)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                      >
                        <Play className="h-3.5 w-3.5" />
                        {lang === 'id' ? 'Mulai Ujian' : 'Launch Exam'}
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate(`/question-bank?track=${encodeURIComponent(tr.trackId)}`)}
                        className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-emerald-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        {lang === 'id' ? 'Bank Soal' : 'Explore'}
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      disabled={installingId === tr.trackId}
                      onClick={() => void handleQuickInstall(tr.trackId)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-600 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 disabled:opacity-60 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200"
                    >
                      <Download className="h-3.5 w-3.5" />
                      {installingId === tr.trackId
                        ? 'Installing...'
                        : lang === 'id'
                          ? `Pasang Paket (${tr.questionCountAvailable} Soal)`
                          : `Install Package (${tr.questionCountAvailable} Qs)`}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Insights Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Weakest Competency / Priority */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0f1715]">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            {lang === 'id' ? 'Prioritas Belajar Hari Ini' : "Today's Learning Priority"}
          </h2>
          {weakestDomain ? (
            <div className="space-y-3">
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950/30">
                <div className="text-xs font-semibold text-amber-800 uppercase dark:text-amber-300">
                  {weakestDomain.trackId}
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {weakestDomain.domainLabel[lang]}
                </div>
                <div className="tnum mt-1 text-xs text-slate-700 dark:text-slate-300">
                  Accuracy: {weakestDomain.accuracyPct.toFixed(1)}% ({weakestDomain.correctItems}/{weakestDomain.totalItems})
                </div>
              </div>
              <button
                type="button"
                onClick={() => navigate(`/exam-simulator?track=${encodeURIComponent(weakestDomain.trackId)}&mode=weak_domain_training`)}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white dark:bg-slate-700"
              >
                {lang === 'id' ? 'Latih Domain Lemah' : 'Practice Weak Domain'}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'id'
                ? 'Pasang salah satu paket pilot lalu selesaikan satu sesi asesmen untuk mengaktifkan deteksi kelemahan domain dan pengulangan terjadwal SM-2.'
                : 'Install a pilot package and complete an assessment session to unlock domain gap detection and SM-2 spaced repetition priorities.'}
            </p>
          )}
        </section>

        {/* Recent Results */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#0f1715]">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <Award className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
              {lang === 'id' ? 'Hasil Asesmen Terbaru' : 'Recent Assessment Results'}
            </h2>
            {recentResults.length > 0 && (
              <button
                type="button"
                onClick={() => navigate('/analytics')}
                className="text-xs font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
              >
                {lang === 'id' ? 'Analitik Lengkap' : 'Full Analytics'}
              </button>
            )}
          </div>
          {recentResults.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'id'
                ? 'Belum ada riwayat ujian pada perangkat ini.'
                : 'No completed assessments yet on this device.'}
            </p>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {recentResults.slice(0, 4).map((r) => (
                <li key={r.resultId} className="flex items-center justify-between py-2.5 text-xs">
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">
                      {r.trackId} · {r.mode.replace(/_/g, ' ')}
                    </div>
                    <div className="text-slate-500">{r.completedAt.slice(0, 10)}</div>
                  </div>
                  <div className="text-right">
                    <div className={`tnum font-bold ${r.passed ? 'text-emerald-600' : 'text-slate-800 dark:text-slate-200'}`}>
                      {r.scoredPct.toFixed(1)}%
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {r.scoredCorrect}/{r.scoredQuestions}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Opt-In Community Hub (Scoreboard + Reviews) */}
      <CommunityHubSection />
    </div>
  );
};
