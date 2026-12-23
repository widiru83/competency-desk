import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Bookmark, ExternalLink, BookOpen } from 'lucide-react';
import { db } from '../database/db';
import { formatReferenceLabel, getReferenceEntry } from '../data/referenceCatalog';
import { PaginationControls } from '../components/PaginationControls';
import { QuestionLearningPanel } from '../components/QuestionLearningPanel';
import { ReportQuestionButton } from '../components/ReportQuestionButton';
import { useAppStore } from '../stores/appStore';
import type { QuestionItem } from '../types/domain';

export const QuestionBankPage: React.FC = () => {
  const { settings, installedPackIds } = useAppStore();
  const lang = settings.language;
  const [searchParams] = useSearchParams();

  const [trackId, setTrackId] = useState(searchParams.get('track') || installedPackIds[0] || 'PMP');
  const [items, setItems] = useState<QuestionItem[]>([]);
  const [bookmarked, setBookmarked] = useState<Set<string>>(new Set());
  const [query, setQuery] = useState('');
  const [domainFilter, setDomainFilter] = useState('ALL');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  useEffect(() => {
    setPage(1);
  }, [trackId, domainFilter, onlyBookmarked, query]);

  useEffect(() => {
    void (async () => {
      const [qs, bms] = await Promise.all([
        db.questionBank.where('trackId').equals(trackId).toArray(),
        db.bookmarks.toArray(),
      ]);
      setItems(qs);
      setBookmarked(new Set(bms.map((b) => b.questionId)));
    })();
  }, [trackId, installedPackIds.length]);

  const domains = useMemo(() => Array.from(new Set(items.map((q) => q.domainKey))), [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (domainFilter !== 'ALL' && it.domainKey !== domainFilter) return false;
      if (onlyBookmarked && !bookmarked.has(it.id)) return false;
      if (!q) return true;
      const hay = [
        it.id,
        it.stem.en,
        it.stem.id,
        it.competency,
        it.subdomain,
        it.referenceTitle,
        it.explanation[lang],
      ]
        .join(' ')
        .toLowerCase();
      return q.split(/\s+/).every((term) => hay.includes(term));
    });
  }, [items, domainFilter, onlyBookmarked, bookmarked, query, lang]);

  const pagedItems = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page, pageSize]);

  const toggleBookmark = async (q: QuestionItem) => {
    if (bookmarked.has(q.id)) {
      await db.bookmarks.delete(q.id);
      setBookmarked((prev) => {
        const next = new Set(prev);
        next.delete(q.id);
        return next;
      });
    } else {
      await db.bookmarks.put({ questionId: q.id, trackId: q.trackId, createdAt: new Date().toISOString() });
      setBookmarked((prev) => new Set(prev).add(q.id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          {lang === 'id' ? 'Eksplorasi Bank Soal Lokal' : 'Local Question Bank Explorer'}
        </h1>
        <p className="mt-1 text-xs text-slate-500">
          IndexedDB indexed lookup · Showing {filtered.length} of {items.length} loaded items
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          <select
            value={trackId}
            onChange={(e) => {
              setTrackId(e.target.value);
              setDomainFilter('ALL');
            }}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold dark:border-slate-700 dark:bg-slate-950"
          >
            {(installedPackIds.length > 0 ? installedPackIds : ['PMP', 'PSM-II', 'CISSP', 'SENIOR-BA', 'STRATEGIC-COMM']).map((tid) => (
              <option key={tid} value={tid}>
                {tid}
              </option>
            ))}
          </select>

          <select
            value={domainFilter}
            onChange={(e) => setDomainFilter(e.target.value)}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-950"
          >
            <option value="ALL">All Domains</option>
            {domains.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>

          <div className="relative min-w-0 basis-full sm:basis-auto sm:flex-1 sm:min-w-[200px]">
            <Search className="absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search question ID, keyword, or competency..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pr-3 pl-9 text-xs dark:border-slate-700 dark:bg-slate-950"
            />
          </div>

          <button
            type="button"
            onClick={() => setOnlyBookmarked(!onlyBookmarked)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold ${
              onlyBookmarked ? 'border-amber-500 bg-amber-50 text-amber-900 dark:bg-amber-950 dark:text-amber-200' : 'border-slate-300 dark:border-slate-700'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            Bookmarks ({bookmarked.size})
          </button>
        </div>
      </div>

      <PaginationControls
        totalItems={filtered.length}
        page={page}
        pageSize={pageSize}
        pageSizeOptions={[10, 20, 50, 100]}
        onPageChange={setPage}
        onPageSizeChange={(sz) => {
          setPageSize(sz);
          setPage(1);
        }}
        lang={lang}
        itemLabel={{ en: 'questions', id: 'soal' }}
      />

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900">
            No matching questions found. Install packages from the Download Center if this track is empty.
          </div>
        ) : (
          pagedItems.map((q) => {
            const open = expandedId === q.id;
            const isBm = bookmarked.has(q.id);
            const primaryMap = q.referenceMappings?.find((m) => m.classification === 'primary') ?? q.referenceMappings?.[0];
            const primaryRef = primaryMap ? getReferenceEntry(primaryMap.referenceId) : undefined;
            const sourceUrl = primaryRef?.freeAlternativeUrl || primaryRef?.officialUrl || q.referenceUrl;
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setExpandedId(open ? null : q.id)}
                    className="flex-1 text-left"
                  >
                    <div className="mb-1 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                      <span className="font-mono">{q.id}</span>
                      <span>· {q.domainKey}</span>
                      <span>· {q.bloomLevel}</span>
                      <span>· {q.difficulty}</span>
                    </div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{q.stem[lang]}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-slate-600 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 font-medium dark:bg-slate-800">
                        <BookOpen className="h-3 w-3 text-emerald-600" />
                        {primaryRef ? `${primaryRef.authorOrOrg} — ${primaryRef.exactTitle} (${primaryRef.publicationYear})` : `${q.referenceTitle} (${q.referenceVersion})`}
                      </span>
                      {primaryMap?.relevantSection && (
                        <span className="text-slate-500">§ {formatReferenceLabel(primaryMap.relevantSection)}</span>
                      )}
                      {sourceUrl && (
                        <a
                          href={sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
                        >
                          <ExternalLink className="h-3 w-3" />
                          {lang === 'id' ? 'Sumber Resmi' : 'Official Source'}
                        </a>
                      )}
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => void toggleBookmark(q)}
                    aria-label={`Bookmark ${q.id}`}
                    className={`rounded-lg p-1.5 ${isBm ? 'text-amber-500' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    <Bookmark className="h-4 w-4" fill={isBm ? 'currentColor' : 'none'} />
                  </button>
                </div>

                {open && (
                  <div>
                    <QuestionLearningPanel question={q} />
                    <ReportQuestionButton question={q} language={lang} />
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      <PaginationControls
        totalItems={filtered.length}
        page={page}
        pageSize={pageSize}
        pageSizeOptions={[10, 20, 50, 100]}
        onPageChange={setPage}
        onPageSizeChange={(sz) => {
          setPageSize(sz);
          setPage(1);
        }}
        lang={lang}
        itemLabel={{ en: 'questions', id: 'soal' }}
      />
    </div>
  );
};
