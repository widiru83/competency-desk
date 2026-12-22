import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Medal,
  Download,
  Printer,
  Share2,
  ShieldCheck,
  Copy,
  Check,
  Image as ImageIcon,
} from 'lucide-react';
import { db } from '../database/db';
import {
  CERTIFICATE_LEVEL_NAMES,
  CERTIFICATE_THEMES,
  exportCertificatePdfBlob,
  exportCertificatePngBlob,
  renderCertificateCanvas,
  triggerBlobDownload,
  verifyCertificateIntegrity,
} from '../services/certificateService';
import {
  canNativeShareFiles,
  DEFAULT_SOCIAL_PRIVACY,
  generateSocialCaption,
  nativeShareCardFile,
  renderSocialCardBlob,
  SOCIAL_PRESET_SPECS,
  type SocialCardPreset,
  type SocialPrivacyConfig,
} from '../services/socialCardService';
import { useAppStore } from '../stores/appStore';
import type { CertificateRecord, CertificateTheme } from '../types/domain';

export const CertificatesPage: React.FC = () => {
  const { settings } = useAppStore();
  const lang = settings.language;
  const [searchParams] = useSearchParams();

  const [certs, setCerts] = useState<CertificateRecord[]>([]);
  const [selectedCertId, setSelectedCertId] = useState<string>(searchParams.get('cert') || '');
  const [theme, setTheme] = useState<CertificateTheme>('executive-classic');
  const [orientation, setOrientation] = useState<'landscape' | 'portrait'>('landscape');
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [integrityOk, setIntegrityOk] = useState<boolean | null>(null);
  const [searchQ, setSearchQ] = useState('');

  // Social studio state
  const [socialPreset, setSocialPreset] = useState<SocialCardPreset>('square');
  const [privacy, setPrivacy] = useState<SocialPrivacyConfig>(DEFAULT_SOCIAL_PRIVACY);
  const [socialPreviewUrl, setSocialPreviewUrl] = useState<string>('');
  const [tone, setTone] = useState<'professional' | 'personal'>('professional');
  const [capLen, setCapLen] = useState<'short' | 'detailed'>('detailed');
  const [caption, setCaption] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    void (async () => {
      const rows = await db.certificates.orderBy('achievementDate').reverse().toArray();
      setCerts(rows);
      if (rows.length > 0 && !rows.some((r) => r.certificateId === selectedCertId)) {
        setSelectedCertId(rows[0]!.certificateId);
      }
    })();
  }, []);

  const selectedCert = useMemo(
    () => certs.find((c) => c.certificateId === selectedCertId) ?? certs[0] ?? null,
    [certs, selectedCertId]
  );

  useEffect(() => {
    if (!selectedCert) return;
    setIntegrityOk(null);
    void verifyCertificateIntegrity(selectedCert).then(setIntegrityOk);
    void renderCertificateCanvas(selectedCert, {
      lang,
      theme,
      orientation,
      widthPx: orientation === 'landscape' ? 1200 : 880,
    }).then((canvas) => {
      setPreviewUrl(canvas.toDataURL('image/png'));
    });

    setCaption(
      generateSocialCaption(selectedCert, {
        lang,
        tone,
        length: capLen,
        includeScore: privacy.showScore,
      })
    );
  }, [selectedCert?.certificateId, lang, theme, orientation]);

  useEffect(() => {
    if (!selectedCert) return;
    setCaption(
      generateSocialCaption(selectedCert, {
        lang,
        tone,
        length: capLen,
        includeScore: privacy.showScore,
      })
    );
  }, [tone, capLen, privacy.showScore, lang, selectedCert?.certificateId]);

  useEffect(() => {
    if (!selectedCert) return;
    let revokedUrl = '';
    void renderSocialCardBlob(selectedCert, {
      lang,
      preset: socialPreset,
      privacy,
      format: 'png',
    }).then((blob) => {
      revokedUrl = URL.createObjectURL(blob);
      setSocialPreviewUrl(revokedUrl);
    });
    return () => {
      if (revokedUrl) URL.revokeObjectURL(revokedUrl);
    };
  }, [selectedCert?.certificateId, lang, socialPreset, privacy]);

  const filteredCerts = useMemo(() => {
    const q = searchQ.trim().toLowerCase();
    if (!q) return certs;
    return certs.filter(
      (c) =>
        c.certificateId.toLowerCase().includes(q) ||
        c.trackId.toLowerCase().includes(q) ||
        c.assessmentTitle.en.toLowerCase().includes(q)
    );
  }, [certs, searchQ]);

  const handleDownloadPdf = async () => {
    if (!selectedCert) return;
    const blob = await exportCertificatePdfBlob(selectedCert, { lang, theme, orientation });
    triggerBlobDownload(blob, `${selectedCert.certificateId}.pdf`);
  };

  const handleDownloadPng = async () => {
    if (!selectedCert) return;
    const blob = await exportCertificatePngBlob(selectedCert, { lang, theme, orientation });
    triggerBlobDownload(blob, `${selectedCert.certificateId}.png`);
  };

  const handleSocialDownload = async (format: 'png' | 'jpeg') => {
    if (!selectedCert) return;
    const blob = await renderSocialCardBlob(selectedCert, {
      lang,
      preset: socialPreset,
      privacy,
      format,
    });
    triggerBlobDownload(blob, `${selectedCert.certificateId}-${socialPreset}.${format === 'jpeg' ? 'jpg' : 'png'}`);
  };

  const handleNativeShare = async () => {
    if (!selectedCert) return;
    const blob = await renderSocialCardBlob(selectedCert, {
      lang,
      preset: socialPreset,
      privacy,
      format: 'png',
    });
    const filename = `${selectedCert.certificateId}-${socialPreset}.png`;
    if (canNativeShareFiles(blob, filename)) {
      await nativeShareCardFile(blob, filename, selectedCert.assessmentTitle[lang], caption);
    } else {
      triggerBlobDownload(blob, filename);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white">
          <Medal className="h-6 w-6 text-amber-600" />
          {lang === 'id' ? 'Sertifikat Saya & Kartu Pencapaian' : 'My Certificates & Achievement Cards'}
        </h1>
        <p className="mt-1 text-xs text-slate-500">
          {lang === 'id'
            ? 'Sertifikat diterbitkan gratis secara lokal saat Anda lulus asesmen level kompetensi (L1–L5) yang memenuhi syarat.'
            : 'Earned free locally upon passing eligible Competency Desk Level (L1–L5) assessments. Works 100% offline.'}
        </p>
      </div>

      {certs.length === 0 ? (
        <div
          data-testid="certificate-locked-notice"
          className="space-y-3 rounded-2xl border border-amber-300 bg-amber-50 p-6 text-left text-xs text-amber-950 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200"
        >
          <div className="text-sm font-bold">
            {lang === 'id'
              ? 'Practice Preview — Penerbitan Sertifikat Saat Ini Terkunci (Tinjauan SME Independen Tertunda)'
              : 'Practice Preview — Certificate Issuance Currently Locked (Independent SME Review Pending)'}
          </div>
          <p className="leading-relaxed">
            {lang === 'id'
              ? 'Belum ada sertifikat diterbitkan. Seluruh paket soal saat ini berstatus Practice Preview (menunggu tinjauan Subject Matter Expert independen), sehingga gerbang kelayakan sertifikat mengunci penerbitan sampai soal lulus tinjauan independen serta memenuhi syarat Level Kompetensi (L1–L5) dengan ujian berdurasi penuh dan seluruh soal terjawab.'
              : 'No certificates earned yet. All active tracks are currently in Practice Preview (awaiting independent Subject Matter Expert review), so the strict Certificate Eligibility Gate locks issuance until questions pass independent review and you pass a timed, fully answered Competency Level Assessment (L1–L5).'}
          </p>
          <p className="text-[11px] font-medium text-amber-900 dark:text-amber-300">
            {lang === 'id'
              ? 'Disclaimer: Bila terbuka, sertifikat Competency Desk adalah Widiru Studio Certificate of Achievement internal — bukan sertifikasi resmi vendor maupun akreditasi eksternal independen.'
              : 'Disclaimer: Once unlocked, Competency Desk certificates are internal Widiru Studio Certificates of Achievement — not official provider certifications or externally accredited credentials.'}
          </p>
        </div>
      ) : (
        <div className="grid gap-6 xl:grid-cols-3">
          {/* Gallery List */}
          <aside className="space-y-3">
            <input
              type="search"
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
              placeholder="Search certificate ID or track..."
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
            />
            <div className="space-y-2">
              {filteredCerts.map((c) => (
                <button
                  key={c.certificateId}
                  type="button"
                  onClick={() => setSelectedCertId(c.certificateId)}
                  className={`block w-full rounded-xl border p-3.5 text-left text-xs transition ${
                    selectedCert?.certificateId === c.certificateId
                      ? 'border-emerald-700 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-950/60'
                      : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span>{c.trackId} · L{c.level}</span>
                    <span className="tnum text-emerald-700 dark:text-emerald-400">{c.scorePct.toFixed(1)}%</span>
                  </div>
                  <div className="mt-1 truncate font-medium text-slate-800 dark:text-slate-200">
                    {c.recipientName}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-slate-400">{c.certificateId}</div>
                </button>
              ))}
            </div>
          </aside>

          {/* Formal Certificate + Social Card Designer */}
          {selectedCert && (
            <div className="space-y-6 xl:col-span-2">
              {/* Formal Certificate Card */}
              <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base font-bold">{selectedCert.assessmentTitle[lang]}</h2>
                    <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
                      <span>{CERTIFICATE_LEVEL_NAMES[selectedCert.level][lang]}</span>
                      {integrityOk !== null && (
                        <span
                          className={`inline-flex items-center gap-1 font-semibold ${
                            integrityOk ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600'
                          }`}
                          title="Verifies only local device snapshot hash integrity; not an external public verification registry."
                        >
                          <ShieldCheck className="h-3.5 w-3.5" />
                          {integrityOk ? 'Local Integrity SHA-256 Verified' : 'Integrity Hash Mismatch'}
                        </span>
                      )}
                      {selectedCert.validationPolicyVersion && (
                        <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] dark:bg-slate-800">
                          Policy: {selectedCert.validationPolicyVersion}
                        </span>
                      )}
                    </div>
                    {selectedCert.legacyNote && (
                      <p className="mt-1 text-[11px] text-amber-700 dark:text-amber-300">
                        {selectedCert.legacyNote}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label="Certificate Theme"
                      value={theme}
                      onChange={(e) => setTheme(e.target.value as CertificateTheme)}
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
                    >
                      {(Object.keys(CERTIFICATE_THEMES) as CertificateTheme[]).map((tk) => (
                        <option key={tk} value={tk}>
                          {CERTIFICATE_THEMES[tk].name[lang]}
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label="Orientation"
                      value={orientation}
                      onChange={(e) => setOrientation(e.target.value as 'landscape' | 'portrait')}
                      className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-700 dark:bg-slate-950"
                    >
                      <option value="landscape">A4 Landscape</option>
                      <option value="portrait">A4 Portrait</option>
                    </select>
                  </div>
                </div>

                {previewUrl && (
                  <img
                    src={previewUrl}
                    alt={`Certificate preview ${selectedCert.certificateId}`}
                    className="mx-auto max-h-[420px] w-auto rounded-lg border border-slate-200 shadow-sm dark:border-slate-700"
                  />
                )}

                <div className="mt-4 flex flex-wrap gap-2 print:hidden">
                  <button
                    type="button"
                    onClick={() => void handleDownloadPdf()}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download PDF (A4)
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDownloadPng()}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold dark:border-slate-700"
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    Download PNG (300 DPI)
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold dark:border-slate-700"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Print
                  </button>
                </div>
              </section>

              {/* Social Media Card Designer & Privacy Controls */}
              <section className="rounded-2xl border border-slate-200 bg-white p-5 print:hidden dark:border-slate-800 dark:bg-slate-900">
                <h2 className="mb-3 flex items-center gap-2 text-base font-bold">
                  <Share2 className="h-4 w-4 text-emerald-600" />
                  Social Media Achievement Card Studio
                </h2>

                <div className="grid gap-5 md:grid-cols-2">
                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="mb-1 block font-semibold">Dimensions / Platform Preset</span>
                      <select
                        value={socialPreset}
                        onChange={(e) => setSocialPreset(e.target.value as SocialCardPreset)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-950"
                      >
                        {(Object.keys(SOCIAL_PRESET_SPECS) as SocialCardPreset[]).map((pk) => (
                          <option key={pk} value={pk}>
                            {SOCIAL_PRESET_SPECS[pk].label[lang]} — {SOCIAL_PRESET_SPECS[pk].platforms}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1.5 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
                      <div className="font-bold">Privacy Controls (Defaults Protect Personal Data)</div>
                      {(
                        [
                          ['showFullName', 'Show Full Name'],
                          ['showInitialsOnly', 'Show Initials Instead'],
                          ['showScore', 'Show Numeric Score %'],
                          ['showDate', 'Show Achievement Date'],
                          ['showCertificateId', 'Show Certificate ID'],
                          ['includeQr', 'Include Competency Desk QR'],
                        ] as Array<[keyof SocialPrivacyConfig, string]>
                      ).map(([k, label]) => (
                        <label key={k} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={privacy[k]}
                            onChange={(e) => setPrivacy((p) => ({ ...p, [k]: e.target.checked }))}
                            className="h-3.5 w-3.5 rounded"
                          />
                          <span>{label}</span>
                        </label>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => void handleSocialDownload('png')}
                        className="rounded-xl bg-emerald-700 px-3.5 py-2 font-semibold text-white"
                      >
                        Export PNG
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleSocialDownload('jpeg')}
                        className="rounded-xl border border-slate-300 px-3.5 py-2 font-semibold dark:border-slate-700"
                      >
                        Export JPG
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleNativeShare()}
                        className="inline-flex items-center gap-1 rounded-xl border border-emerald-600 px-3.5 py-2 font-semibold text-emerald-700 dark:text-emerald-400"
                      >
                        <Share2 className="h-3.5 w-3.5" />
                        Share File
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-center rounded-xl bg-slate-950 p-3">
                    {socialPreviewUrl && (
                      <img
                        src={socialPreviewUrl}
                        alt="Social achievement card preview"
                        className="max-h-72 w-auto rounded-lg object-contain"
                      />
                    )}
                  </div>
                </div>

                {/* Offline Caption Generator */}
                <div className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-xs dark:border-slate-800">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold">Offline Caption Generator</span>
                    <div className="flex gap-2">
                      <select
                        value={tone}
                        onChange={(e) => setTone(e.target.value as 'professional' | 'personal')}
                        className="rounded-lg border border-slate-300 bg-white px-2 py-1 dark:border-slate-700 dark:bg-slate-950"
                      >
                        <option value="professional">Professional Tone</option>
                        <option value="personal">Personal Tone</option>
                      </select>
                      <select
                        value={capLen}
                        onChange={(e) => setCapLen(e.target.value as 'short' | 'detailed')}
                        className="rounded-lg border border-slate-300 bg-white px-2 py-1 dark:border-slate-700 dark:bg-slate-950"
                      >
                        <option value="detailed">Detailed</option>
                        <option value="short">Short</option>
                      </select>
                    </div>
                  </div>

                  <textarea
                    rows={4}
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white p-3 font-sans text-xs dark:border-slate-700 dark:bg-slate-950"
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      await navigator.clipboard.writeText(caption);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 font-semibold dark:border-slate-700"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? 'Caption Copied' : 'Copy Caption'}
                  </button>
                </div>
              </section>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
