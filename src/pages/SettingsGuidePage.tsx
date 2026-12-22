import React, { useState } from 'react';
import { Settings as SettingsIcon, HelpCircle, Download, Upload, Shield, Trash2 } from 'lucide-react';
import { exportLocalBackup, importLocalBackup } from '../services/backupService';
import { triggerBlobDownload } from '../services/certificateService';
import { requestPersistentStorage } from '../database/db';
import { useAppStore } from '../stores/appStore';

export const SettingsGuidePage: React.FC<{ view: 'settings' | 'guide' }> = ({ view }) => {
  const {
    profile,
    settings,
    saveProfile,
    setLanguage,
    setTheme,
    setQuestionFontSize,
    setReduceMotion,
    clearLocalData,
  } = useAppStore();
  const lang = settings.language;

  const [displayName, setDisplayName] = useState(profile?.displayName ?? '');
  const [currentRole, setCurrentRole] = useState(profile?.currentRole ?? '');
  const [targetRole, setTargetRole] = useState(profile?.targetRole ?? '');
  const [backupPass, setBackupPass] = useState('');
  const [restorePass, setRestorePass] = useState('');
  const [msg, setMsg] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  if (view === 'guide') {
    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white">
            <HelpCircle className="h-6 w-6 text-emerald-700" />
            {lang === 'id' ? 'Panduan Pengguna Competency Desk' : 'Competency Desk User Guide'}
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            {lang === 'id'
              ? 'Competency Desk (Edisi Web Gratis) oleh Widiru Studio dirancang offline-first dan privacy-first tanpa akun maupun server eksternal.'
              : 'Competency Desk (Free Web Edition) by Widiru Studio operates offline-first and privacy-first using IndexedDB without logins or servers.'}
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 text-xs leading-relaxed dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-2 text-sm font-bold">1. Installing & Offline Usage (PWA)</h2>
            <p className="text-slate-600 dark:text-slate-300">
              Install Competency Desk via your browser&apos;s Install App icon, then visit Download Center to store any pilot package (.json.gz) into IndexedDB. Once installed, you can launch exams, view explanations, compute formulas, and export PDF/PNG certificates completely offline.
            </p>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 text-xs leading-relaxed dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-2 text-sm font-bold">2. Level Assessments vs. Official Simulations</h2>
            <p className="text-slate-600 dark:text-slate-300">
              Competency Desk Level Assessments evaluate Level 1 (50 Qs, ≥70%) through Level 5 (150 Qs, ≥90%) and issue independent Certificates of Achievement upon passing. Official Simulations mirror published duration and blueprint domain proportions when verified weights exist. Neither replaces official accredited external exams.
            </p>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 text-xs leading-relaxed dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-2 text-sm font-bold">3. Keyboard Shortcuts</h2>
            <ul className="space-y-1 font-mono text-slate-600 dark:text-slate-300">
              <li>Ctrl/⌘ + K — Global Command Palette</li>
              <li>A–D or 1–4 — Select answer option</li>
              <li>N / Right Arrow — Next question</li>
              <li>P / Left Arrow — Previous question</li>
              <li>F — Flag question for review</li>
            </ul>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 text-xs leading-relaxed dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-2 text-sm font-bold">4. Data Ownership & Encrypted Backups</h2>
            <p className="text-slate-600 dark:text-slate-300">
              All scores, profile data, SM-2 intervals, and certificates live exclusively on your device. You may export encrypted AES-256-GCM `.enc.cdbackup` snapshots at any time under Settings. Changing your profile name never alters past immutable certificate records.
            </p>
          </section>
        </div>
      </div>
    );
  }

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (displayName.trim().replace(/\s+/g, '').length < 2) {
      setMsg('Display name requires at least 2 characters.');
      return;
    }
    await saveProfile({
      displayName: displayName.trim(),
      currentRole: currentRole.trim(),
      targetRole: targetRole.trim(),
      preferredLanguage: settings.language,
      learningInterests: profile?.learningInterests ?? [],
    });
    setMsg('Profile updated locally. Existing certificate snapshots remain unchanged.');
  };

  const handleExport = async (encrypted: boolean) => {
    try {
      const { filename, content } = await exportLocalBackup(encrypted ? backupPass : undefined);
      triggerBlobDownload(new Blob([content], { type: 'application/json' }), filename);
      setMsg(`Backup exported: ${filename}`);
    } catch (err) {
      setMsg(err instanceof Error ? err.message : String(err));
    }
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const raw = await file.text();
      const summary = await importLocalBackup(raw, restorePass || undefined, 'merge');
      setMsg(`Backup restored (${summary.importedResults} results, ${summary.importedCertificates} certificates).`);
      window.location.reload();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : String(err));
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white">
          <SettingsIcon className="h-6 w-6 text-emerald-700" />
          {lang === 'id' ? 'Pengaturan & Pencadangan Lokal' : 'Settings, Accessibility & Backup'}
        </h1>
        {msg && (
          <p role="status" className="mt-3 rounded-xl bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200">
            {msg}
          </p>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Local Profile Form */}
        <form
          onSubmit={handleSaveProfile}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <h2 className="text-base font-bold">Local Profile</h2>
          <div>
            <label className="mb-1 block text-xs font-semibold">Display Name</label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold">Current Role</label>
              <input
                type="text"
                value={currentRole}
                onChange={(e) => setCurrentRole(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Target Role</label>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              />
            </div>
          </div>
          <button
            type="submit"
            className="rounded-xl bg-emerald-700 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
          >
            Save Profile Locally
          </button>
        </form>

        {/* Display & Accessibility */}
        <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-bold">Preferences & Accessibility</h2>
          <div className="grid gap-3 text-xs sm:grid-cols-3">
            <div>
              <label className="mb-1 block font-semibold">Language</label>
              <select
                value={settings.language}
                onChange={(e) => void setLanguage(e.target.value as 'en' | 'id')}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="en">English</option>
                <option value="id">Bahasa Indonesia</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block font-semibold">Theme</label>
              <select
                value={settings.theme}
                onChange={(e) => void setTheme(e.target.value as 'light' | 'dark' | 'system')}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="system">System</option>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block font-semibold">Question Font Size</label>
              <select
                value={settings.questionFontSize}
                onChange={(e) => void setQuestionFontSize(e.target.value as 'sm' | 'md' | 'lg')}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="sm">Compact (92%)</option>
                <option value="md">Normal (100%)</option>
                <option value="lg">Large (118%)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
            <label className="inline-flex items-center gap-2 font-medium">
              <input
                type="checkbox"
                checked={settings.reduceMotion}
                onChange={(e) => void setReduceMotion(e.target.checked)}
                className="h-4 w-4 rounded"
              />
              Reduce Motion
            </label>
            <button
              type="button"
              onClick={async () => {
                const granted = await requestPersistentStorage();
                setMsg(granted ? 'Persistent local storage granted by browser.' : 'Standard storage persistence active.');
              }}
              className="rounded-xl border border-slate-300 px-3 py-1.5 font-semibold dark:border-slate-700"
            >
              Request Persistent Storage
            </button>
          </div>
        </section>

        {/* Encrypted Backup & Restore */}
        <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-2 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="flex items-center gap-2 text-base font-bold">
            <Shield className="h-4 w-4 text-emerald-600" />
            Export & Restore Local Data (AES-256-GCM Encrypted Option)
          </h2>
          <div
            data-testid="privacy-backup-safeguards"
            className="grid gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-950 md:grid-cols-3 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200"
          >
            <div>
              <div className="font-bold">
                {lang === 'id' ? 'Peringatan Kata Sandi Backup' : 'Passphrase Loss Warning'}
              </div>
              <p className="mt-0.5 text-[11px] leading-relaxed">
                {lang === 'id'
                  ? 'Kata sandi AES-256-GCM tidak pernah disimpan atau dikirim ke server. Jika kata sandi hilang, backup terenkripsi tidak dapat dipulihkan selamanya.'
                  : 'AES-256-GCM passphrases are never stored or escrowed. Forgotten passphrases result in irreversible data loss for that backup file.'}
              </p>
            </div>
            <div>
              <div className="font-bold">
                {lang === 'id' ? 'Penyimpanan Tunggal Perangkat' : 'Single-Device Local Storage'}
              </div>
              <p className="mt-0.5 text-[11px] leading-relaxed">
                {lang === 'id'
                  ? 'Seluruh riwayat belajar tersimpan secara lokal di IndexedDB browser ini tanpa sinkronisasi cloud otomatis. Ekspor backup sebelum berpindah perangkat.'
                  : 'Progress is stored locally in this browser’s IndexedDB with zero automatic cloud sync. Export a backup before switching devices or clearing browser storage.'}
              </p>
            </div>
            <div>
              <div className="font-bold">
                {lang === 'id' ? 'Status Sertifikat Internal' : 'Internal Certificate Disclaimer'}
              </div>
              <p className="mt-0.5 text-[11px] leading-relaxed">
                {lang === 'id'
                  ? 'Sertifikat Competency Desk bersifat internal (Widiru Studio Certificate of Achievement) dan bukan kredensial resmi lembaga eksternal.'
                  : 'Competency Desk certificates are internal Widiru Studio Certificates of Achievement and do not represent official third-party accreditation.'}
              </p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2 rounded-xl border border-slate-200 p-4 text-xs dark:border-slate-800">
              <div className="font-bold">Export Backup</div>
              <input
                type="password"
                value={backupPass}
                onChange={(e) => setBackupPass(e.target.value)}
                placeholder="Optional passphrase (min 8 chars for AES-256-GCM)"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
              />
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => void handleExport(false)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 font-semibold dark:border-slate-700"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export JSON
                </button>
                <button
                  type="button"
                  onClick={() => void handleExport(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 font-semibold text-white"
                >
                  <Shield className="h-3.5 w-3.5" />
                  Export Encrypted (.enc.cdbackup)
                </button>
              </div>
            </div>

            <div className="space-y-2 rounded-xl border border-slate-200 p-4 text-xs dark:border-slate-800">
              <div className="font-bold">Restore Backup</div>
              <input
                type="password"
                value={restorePass}
                onChange={(e) => setRestorePass(e.target.value)}
                placeholder="Passphrase if restoring .enc.cdbackup"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
              />
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 font-semibold text-white">
                <Upload className="h-3.5 w-3.5" />
                Select Backup File
                <input
                  type="file"
                  accept=".json,.cdbackup,.enc.cdbackup"
                  onChange={(e) => void handleImport(e)}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 text-xs dark:border-slate-800">
            <span className="text-slate-500">Danger zone: delete all IndexedDB history, packages, and certificates on this device.</span>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-red-300 px-3 py-1.5 font-semibold text-red-700 dark:border-red-800 dark:text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete All Local Data
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => void clearLocalData().then(() => setConfirmReset(false))}
                  className="rounded-xl bg-red-700 px-3 py-1.5 font-semibold text-white"
                >
                  Confirm Wipe All Data
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-xl border border-slate-300 px-3 py-1.5 font-semibold"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
