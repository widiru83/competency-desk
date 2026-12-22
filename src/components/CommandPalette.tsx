import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Compass, BookOpen, Calculator, X, BookMarked, FileText } from 'lucide-react';
import { MASTER_CATALOG } from '../data/masterCatalog';
import { FORMULA_LAB_ITEMS } from '../data/formulaLabData';
import { REFERENCE_CATALOG } from '../data/referenceCatalog';
import { STUDY_MATERIALS } from '../data/studyMaterials';
import { useAppStore } from '../stores/appStore';

interface NavCommand {
  id: string;
  label: string;
  sublabel: string;
  searchBlob: string;
  route: string;
  kind: 'route' | 'track' | 'formula' | 'guide' | 'reference';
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
      { id: 'r-home', label: lang === 'id' ? 'Beranda' : 'Home Dashboard', sublabel: '/home', searchBlob: 'home beranda dashboard', route: '/', kind: 'route' },
      { id: 'r-cert', label: lang === 'id' ? 'Akademi Sertifikasi' : 'Certification Academy', sublabel: '/certifications', searchBlob: 'certification sertifikasi pmp scrum prince2 pmo bnsp', route: '/certifications', kind: 'route' },
      { id: 'r-prof', label: lang === 'id' ? 'Kompetensi Profesional' : 'Professional Competency', sublabel: '/professional', searchBlob: 'professional kompetensi security ba comm risk procurement lkpp uu pdp', route: '/professional', kind: 'route' },
      { id: 'r-acad', label: lang === 'id' ? 'Akademi Akademik' : 'Academic Academy', sublabel: '/academic', searchBlob: 'academic it business bachelor master doctoral chip pajak akuntansi', route: '/academic', kind: 'route' },
      { id: 'r-exec', label: lang === 'id' ? 'Akademi Eksekutif' : 'Executive Academy', sublabel: '/executive', searchBlob: 'executive ceo cio cto ciso cfo', route: '/executive', kind: 'route' },
      { id: 'r-exam', label: lang === 'id' ? 'Simulator Ujian' : 'Exam Simulator', sublabel: '/exam-simulator', searchBlob: 'exam simulator ujian latihan study mode', route: '/exam-simulator', kind: 'route' },
      { id: 'r-qb', label: lang === 'id' ? 'Bank Soal' : 'Question Bank', sublabel: '/question-bank', searchBlob: 'question bank soal referensi', route: '/question-bank', kind: 'route' },
      { id: 'r-kl', label: lang === 'id' ? 'Perpustakaan Pengetahuan & Materi Belajar' : 'Knowledge Library & Study Guides', sublabel: '/knowledge-library?tab=guides', searchBlob: 'knowledge library materi belajar study guides reference chip blockchain kripto antivirus bnsp lkpp pajak k3 uu pdp bsmr ojk', route: '/knowledge-library?tab=guides', kind: 'route' },
      { id: 'r-case', label: 'Case Study Lab', sublabel: '/case-studies', searchBlob: 'case study kasus lab', route: '/case-studies', kind: 'route' },
      { id: 'r-form', label: 'Formula Lab', sublabel: '/formula-lab', searchBlob: 'formula lab kalkulator perhitungan car npv eoq ppn pph k3 pbj', route: '/formula-lab', kind: 'route' },
      { id: 'r-road', label: lang === 'id' ? 'Peta Belajar' : 'Learning Roadmap', sublabel: '/learning-roadmap', searchBlob: 'roadmap peta belajar', route: '/learning-roadmap', kind: 'route' },
      { id: 'r-mat', label: lang === 'id' ? 'Matriks Kompetensi' : 'Competency Matrix', sublabel: '/competency-matrix', searchBlob: 'competency matrix radar gap', route: '/competency-matrix', kind: 'route' },
      { id: 'r-anl', label: lang === 'id' ? 'Analitik Performa' : 'Performance Analytics', sublabel: '/analytics', searchBlob: 'analytics performa skor', route: '/analytics', kind: 'route' },
      { id: 'r-hist', label: lang === 'id' ? 'Riwayat Belajar' : 'Learning History', sublabel: '/history', searchBlob: 'history riwayat', route: '/history', kind: 'route' },
      { id: 'r-mycert', label: lang === 'id' ? 'Sertifikat Saya' : 'My Certificates', sublabel: '/certificates', searchBlob: 'certificates sertifikat pdf', route: '/certificates', kind: 'route' },
      { id: 'r-dl', label: lang === 'id' ? 'Pusat Unduhan' : 'Download Center', sublabel: '/downloads', searchBlob: 'download center pusat unduhan paket offline', route: '/downloads', kind: 'route' },
      { id: 'r-ref', label: lang === 'id' ? 'Referensi Akademik' : 'Academic References', sublabel: '/references', searchBlob: 'academic references referensi sumber resmi', route: '/references', kind: 'route' },
      { id: 'r-qa', label: lang === 'id' ? 'QA & Audit Akademik' : 'Academic QA & Audit', sublabel: '/academic-audit', searchBlob: 'qa audit academic', route: '/academic-audit', kind: 'route' },
      { id: 'r-set', label: lang === 'id' ? 'Pengaturan' : 'Settings & Backup', sublabel: '/settings', searchBlob: 'settings backup restore theme language', route: '/settings', kind: 'route' },
      { id: 'r-guide', label: lang === 'id' ? 'Panduan Pengguna' : 'User Guide', sublabel: '/user-guide', searchBlob: 'user guide panduan', route: '/user-guide', kind: 'route' },
    ];
    const tracks: NavCommand[] = MASTER_CATALOG.map((tr) => ({
      id: `tr-${tr.trackId}`,
      label: `${tr.trackId} · ${tr.name[lang]}`,
      sublabel: `${tr.provider} · ${tr.questionCountAvailable} Qs · ${tr.status}`,
      searchBlob: `${tr.trackId} ${tr.name.en} ${tr.name.id} ${tr.provider} ${tr.groupName.en} ${tr.groupName.id} ${tr.blueprint.sourceTitle} ${tr.blueprint.domains.map((d) => `${d.label.en} ${d.label.id}`).join(' ')}`.toLowerCase(),
      route: `/exam-simulator?track=${encodeURIComponent(tr.trackId)}`,
      kind: 'track',
    }));
    const guides: NavCommand[] = STUDY_MATERIALS.map((mat) => ({
      id: `gd-${mat.id}`,
      label: `${lang === 'id' ? 'Materi' : 'Guide'} · ${mat.title[lang]}`,
      sublabel: `${mat.trackId} · ${mat.subtitle[lang]}`,
      searchBlob: `${mat.id} ${mat.trackId} ${mat.title.en} ${mat.title.id} ${mat.subtitle.en} ${mat.subtitle.id} ${mat.overview.en} ${mat.overview.id}`.toLowerCase(),
      route: `/knowledge-library?tab=guides&topic=${encodeURIComponent(mat.id)}`,
      kind: 'guide',
    }));
    const refs: NavCommand[] = REFERENCE_CATALOG.map((r) => ({
      id: `rf-${r.referenceId}`,
      label: `${lang === 'id' ? 'Referensi' : 'Ref'} · ${r.exactTitle}`,
      sublabel: `${r.authorOrOrg} (${r.publicationYear}) · ${r.framework}`,
      searchBlob: `${r.referenceId} ${r.exactTitle} ${r.authorOrOrg} ${r.framework} ${r.competencies.join(' ')} ${r.relatedTrackIds.join(' ')}`.toLowerCase(),
      route: `/knowledge-library?ref=${encodeURIComponent(r.referenceId)}`,
      kind: 'reference',
    }));
    const formulas: NavCommand[] = FORMULA_LAB_ITEMS.map((f) => ({
      id: `fm-${f.id}`,
      label: f.name[lang],
      sublabel: f.equation,
      searchBlob: `${f.id} ${f.name.en} ${f.name.id} ${f.equation} ${f.definition.en} ${f.definition.id}`.toLowerCase(),
      route: `/formula-lab?formula=${encodeURIComponent(f.id)}`,
      kind: 'formula',
    }));
    return [...routes, ...guides, ...tracks, ...formulas, ...refs];
  }, [lang]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 14);
    const terms = q.split(/\s+/).filter(Boolean);
    return items
      .filter((it) => terms.every((t) => it.label.toLowerCase().includes(t) || it.sublabel.toLowerCase().includes(t) || it.searchBlob.includes(t)))
      .slice(0, 24);
  }, [items, query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto overscroll-contain bg-slate-950/60 p-3 pt-[calc(1rem+env(safe-area-inset-top))] backdrop-blur-xs sm:p-4 sm:pt-20"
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
                ? `Cari ${MASTER_CATALOG.length} jalur, halaman, atau rumus...`
                : `Search ${MASTER_CATALOG.length} tracks, pages, or formulas...`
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

        <ul className="max-h-[min(24rem,60dvh)] divide-y divide-slate-100 overflow-y-auto dark:divide-slate-800">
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
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition hover:bg-emerald-50 dark:hover:bg-slate-800"
                >
                  {item.kind === 'route' && <Compass className="h-4 w-4 shrink-0 text-emerald-600" />}
                  {item.kind === 'guide' && <BookMarked className="h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />}
                  {item.kind === 'track' && <BookOpen className="h-4 w-4 shrink-0 text-emerald-600" />}
                  {item.kind === 'formula' && <Calculator className="h-4 w-4 shrink-0 text-amber-600" />}
                  {item.kind === 'reference' && <FileText className="h-4 w-4 shrink-0 text-slate-500" />}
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
