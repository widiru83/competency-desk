import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Compass, BookOpen, Calculator, X } from 'lucide-react';
import { MASTER_CATALOG } from '../data/masterCatalog';
import { FORMULA_LAB_ITEMS } from '../data/formulaLabData';
import { useAppStore } from '../stores/appStore';

interface NavCommand {
  id: string;
  label: string;
  sublabel: string;
  route: string;
  kind: 'route' | 'track' | 'formula';
}

export const CommandPalette: React.FC = () => {
  const open = useAppStore((s) => s.commandPaletteOpen);
  const setOpen = useAppStore((s) => s.setCommandPaletteOpen);
  const lang = useAppStore((s) => s.settings.language);
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(!open);
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, setOpen]);

  const items = useMemo<NavCommand[]>(() => {
    const routes: NavCommand[] = [
      { id: 'r-home', label: lang === 'id' ? 'Beranda' : 'Home Dashboard', sublabel: '/home', route: '/', kind: 'route' },
      { id: 'r-cert', label: lang === 'id' ? 'Akademi Sertifikasi' : 'Certification Academy', sublabel: '/certifications', route: '/certifications', kind: 'route' },
      { id: 'r-prof', label: lang === 'id' ? 'Kompetensi Profesional' : 'Professional Competency', sublabel: '/professional', route: '/professional', kind: 'route' },
      { id: 'r-acad', label: lang === 'id' ? 'Akademi Akademik' : 'Academic Academy', sublabel: '/academic', route: '/academic', kind: 'route' },
      { id: 'r-exec', label: lang === 'id' ? 'Akademi Eksekutif' : 'Executive Academy', sublabel: '/executive', route: '/executive', kind: 'route' },
      { id: 'r-exam', label: lang === 'id' ? 'Simulator Ujian' : 'Exam Simulator', sublabel: '/exam-simulator', route: '/exam-simulator', kind: 'route' },
      { id: 'r-qb', label: lang === 'id' ? 'Bank Soal' : 'Question Bank', sublabel: '/question-bank', route: '/question-bank', kind: 'route' },
      { id: 'r-kl', label: lang === 'id' ? 'Perpustakaan Pengetahuan' : 'Knowledge Library', sublabel: '/knowledge-library', route: '/knowledge-library', kind: 'route' },
      { id: 'r-case', label: 'Case Study Lab', sublabel: '/case-studies', route: '/case-studies', kind: 'route' },
      { id: 'r-form', label: 'Formula Lab', sublabel: '/formula-lab', route: '/formula-lab', kind: 'route' },
      { id: 'r-road', label: lang === 'id' ? 'Peta Belajar' : 'Learning Roadmap', sublabel: '/learning-roadmap', route: '/learning-roadmap', kind: 'route' },
      { id: 'r-mat', label: lang === 'id' ? 'Matriks Kompetensi' : 'Competency Matrix', sublabel: '/competency-matrix', route: '/competency-matrix', kind: 'route' },
      { id: 'r-anl', label: lang === 'id' ? 'Analitik Performa' : 'Performance Analytics', sublabel: '/analytics', route: '/analytics', kind: 'route' },
      { id: 'r-hist', label: lang === 'id' ? 'Riwayat Belajar' : 'Learning History', sublabel: '/history', route: '/history', kind: 'route' },
      { id: 'r-mycert', label: lang === 'id' ? 'Sertifikat Saya' : 'My Certificates', sublabel: '/certificates', route: '/certificates', kind: 'route' },
      { id: 'r-dl', label: lang === 'id' ? 'Pusat Unduhan' : 'Download Center', sublabel: '/downloads', route: '/downloads', kind: 'route' },
      { id: 'r-ref', label: lang === 'id' ? 'Referensi Akademik' : 'Academic References', sublabel: '/references', route: '/references', kind: 'route' },
      { id: 'r-qa', label: lang === 'id' ? 'QA & Audit Akademik' : 'Academic QA & Audit', sublabel: '/academic-audit', route: '/academic-audit', kind: 'route' },
      { id: 'r-set', label: lang === 'id' ? 'Pengaturan' : 'Settings & Backup', sublabel: '/settings', route: '/settings', kind: 'route' },
      { id: 'r-guide', label: lang === 'id' ? 'Panduan Pengguna' : 'User Guide', sublabel: '/user-guide', route: '/user-guide', kind: 'route' },
    ];
    const tracks: NavCommand[] = MASTER_CATALOG.map((tr) => ({
      id: `tr-${tr.trackId}`,
      label: `${tr.trackId} · ${tr.name[lang]}`,
      sublabel: `${tr.provider} · ${tr.isPilot ? `${tr.questionCountAvailable} Qs Pilot` : tr.status}`,
      route: tr.isPilot ? `/exam-simulator?track=${encodeURIComponent(tr.trackId)}` : `/certifications?track=${encodeURIComponent(tr.trackId)}`,
      kind: 'track',
    }));
    const formulas: NavCommand[] = FORMULA_LAB_ITEMS.map((f) => ({
      id: `fm-${f.id}`,
      label: f.name[lang],
      sublabel: f.equation,
      route: `/formula-lab?formula=${encodeURIComponent(f.id)}`,
      kind: 'formula',
    }));
    return [...routes, ...tracks, ...formulas];
  }, [lang]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 14);
    return items
      .filter((it) => it.label.toLowerCase().includes(q) || it.sublabel.toLowerCase().includes(q))
      .slice(0, 18);
  }, [items, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-4 pt-20 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'id'
                ? 'Cari 200 jalur, halaman, atau rumus...'
                : 'Search 200 tracks, pages, or formulas...'
            }
            className="w-full bg-transparent text-sm text-slate-900 outline-none dark:text-slate-100"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close palette"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ul className="max-h-96 divide-y divide-slate-100 overflow-y-auto dark:divide-slate-800">
          {filtered.length === 0 ? (
            <li className="px-4 py-6 text-center text-sm text-slate-500">
              {lang === 'id' ? 'Tidak ada hasil yang cocok.' : 'No matching destinations.'}
            </li>
          ) : (
            filtered.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    navigate(item.route);
                    setOpen(false);
                    setQuery('');
                  }}
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition hover:bg-blue-50 dark:hover:bg-slate-800"
                >
                  {item.kind === 'route' && <Compass className="h-4 w-4 shrink-0 text-blue-600" />}
                  {item.kind === 'track' && <BookOpen className="h-4 w-4 shrink-0 text-emerald-600" />}
                  {item.kind === 'formula' && <Calculator className="h-4 w-4 shrink-0 text-amber-600" />}
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                      {item.label}
                    </div>
                    <div className="truncate text-xs text-slate-500 dark:text-slate-400">
                      {item.sublabel}
                    </div>
                  </div>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
};
