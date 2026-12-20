import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Bookmark } from 'lucide-react';
import { db } from '../database/db';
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
      return (
        it.id.toLowerCase().includes(q) ||
        it.stem[lang].toLowerCase().includes(q) ||
        it.competency.toLowerCase().includes(q)
      );
    });
  }, [items, domainFilter, onlyBookmarked, bookmarked, query, lang]);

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

          <div className="relative flex-1 min-w-[200px]">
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

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900">
            No matching questions found. Install packages from the Download Center if this track is empty.
          </div>
        ) : (
          filtered.slice(0, 60).map((q) => {
            const open = expandedId === q.id;
            const isBm = bookmarked.has(q.id);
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
                    <div className="mb-1 flex flex-wrap items-center gap-2 text-[11px] font-semibold text-blue-700 dark:text-blue-400">
                      <span className="font-mono">{q.id}</span>
                      <span>· {q.domainKey}</span>
                      <span>· {q.bloomLevel}</span>
                      <span>· {q.difficulty}</span>
                    </div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{q.stem[lang]}</p>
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
                  <div className="mt-3 space-y-2 border-t border-slate-100 pt-3 text-xs dark:border-slate-800">
                    {q.options.map((opt) => {
                      const ok = q.correctOptionIds.includes(opt.id);
                      return (
                        <div
                          key={opt.id}
                          className={`rounded-lg px-3 py-2 ${
                            ok
                              ? 'bg-emerald-50 font-semibold text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200'
                              : 'bg-slate-50 text-slate-700 dark:bg-slate-800/60 dark:text-slate-300'
                          }`}
                        >
                          <div>{ok ? '✓ ' : '• '}{opt.text[lang]}</div>
                          <div className="mt-0.5 text-[11px] opacity-80">{opt.distractorRationale[lang]}</div>
                        </div>
                      );
                    })}
                    <p className="pt-1 text-slate-700 dark:text-slate-200">{q.explanation[lang]}</p>
                    <p className="text-[11px] text-slate-400">
                      Source: {q.referenceTitle} ({q.referenceVersion}) — {q.referenceSection}
                    </p>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
