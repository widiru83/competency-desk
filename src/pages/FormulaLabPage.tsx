import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calculator, AlertTriangle, Search } from 'lucide-react';
import {
  FORMULA_DOMAIN_LABELS,
  FORMULA_LAB_ITEMS,
  type FormulaDomain,
} from '../data/formulaLabData';
import { useAppStore } from '../stores/appStore';

export const FormulaLabPage: React.FC = () => {
  const { settings } = useAppStore();
  const lang = settings.language;
  const [searchParams] = useSearchParams();

  const initialId = searchParams.get('formula') || FORMULA_LAB_ITEMS[0]!.id;
  const initialItem = FORMULA_LAB_ITEMS.find((f) => f.id === initialId) ?? FORMULA_LAB_ITEMS[0]!;

  const [domain, setDomain] = useState<FormulaDomain | 'ALL'>('ALL');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(initialItem.id);
  const formulaBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [inputs, setInputs] = useState<Record<string, number>>(() => {
    const init: Record<string, number> = {};
    FORMULA_LAB_ITEMS.forEach((f) => {
      f.variables.forEach((v) => {
        init[`${f.id}:${v.key}`] = v.defaultValue;
      });
    });
    return init;
  });

  const visibleFormulas = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FORMULA_LAB_ITEMS.filter((f) => {
      if (domain !== 'ALL' && f.domain !== domain) return false;
      if (!q) return true;
      return (
        f.name.en.toLowerCase().includes(q) ||
        f.name.id.toLowerCase().includes(q) ||
        f.equation.toLowerCase().includes(q) ||
        f.definition[lang].toLowerCase().includes(q)
      );
    });
  }, [domain, query, lang]);

  const active = FORMULA_LAB_ITEMS.find((f) => f.id === selectedId) ?? FORMULA_LAB_ITEMS[0]!;

  const currentVarMap = useMemo(() => {
    const m: Record<string, number> = {};
    active.variables.forEach((v) => {
      m[v.key] = inputs[`${active.id}:${v.key}`] ?? v.defaultValue;
    });
    return m;
  }, [active, inputs]);

  const computed = useMemo(() => active.compute(currentVarMap), [active, currentVarMap]);

  useEffect(() => {
    const el = formulaBtnRefs.current[active.id];
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [active.id]);

  const localizePeriods = (text: string) => (lang === 'id' ? text.replace(/\bperiods\b/g, 'periode') : text);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white">
          <Calculator className="h-6 w-6 text-emerald-700" />
          Formula Lab
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          {lang === 'id'
            ? 'Kalkulator interaktif terverifikasi, definisi variabel, langkah perhitungan, dan jebakan umum ujian.'
            : 'Verified interactive calculators, variable assumptions, step-by-step solutions, and common exam pitfalls.'}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <div className="relative min-w-0 w-full sm:flex-1 sm:min-w-[220px]">
            <Search className="absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === 'id' ? 'Cari rumus (CPI, CAR, PPN, PPh, K3, PBJ, NPV, F1)...' : 'Search formula (CPI, CAR, PPN, K3, PBJ, NPV, F1)...'}
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pr-3 pl-9 text-xs dark:border-slate-700 dark:bg-slate-950"
            />
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setDomain('ALL')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${domain === 'ALL' ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}
          >
            {lang === 'id' ? `Semua (${FORMULA_LAB_ITEMS.length})` : `All (${FORMULA_LAB_ITEMS.length})`}
          </button>
          {(Object.keys(FORMULA_DOMAIN_LABELS) as FormulaDomain[]).map((dk) => (
            <button
              key={dk}
              type="button"
              onClick={() => setDomain(dk)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                domain === dk ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {FORMULA_DOMAIN_LABELS[dk][lang]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Formula Sidebar List */}
        <div className="max-h-[70vh] space-y-2 overflow-y-auto pr-1">
          {visibleFormulas.map((f) => (
            <button
              key={f.id}
              ref={(el) => {
                formulaBtnRefs.current[f.id] = el;
              }}
              data-testid={`formula-item-${f.id}`}
              type="button"
              onClick={() => setSelectedId(f.id)}
              className={`block w-full rounded-xl border p-3.5 text-left transition ${
                f.id === active.id
                  ? 'border-emerald-700 bg-emerald-50 ring-2 ring-emerald-500/40 dark:border-emerald-500 dark:bg-emerald-950/60'
                  : 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800'
              }`}
            >
              <div className="text-[11px] font-semibold text-emerald-700 uppercase dark:text-emerald-400">
                {FORMULA_DOMAIN_LABELS[f.domain][lang]}
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white">{f.name[lang]}</div>
              <div className="mt-1 font-mono text-xs text-slate-500">{f.equation}</div>
            </button>
          ))}
        </div>

        {/* Interactive Formula Workspace */}
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-2 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">{active.name[lang]}</h2>
            <div className="mt-2 rounded-xl bg-slate-900 px-4 py-3 font-mono text-sm font-bold text-emerald-300">
              {active.equation}
            </div>
            <p className="mt-3 text-sm text-slate-700 dark:text-slate-300">{active.definition[lang]}</p>
          </div>

          {/* Interactive Inputs */}
          <div className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2 dark:border-slate-700 dark:bg-slate-800/60">
            {active.variables.map((v) => (
              <div key={v.key}>
                <label className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {v.symbol} — {v.label[lang]}
                </label>
                <input
                  type="number"
                  step={v.step ?? 1}
                  min={v.min}
                  max={v.max}
                  value={currentVarMap[v.key] ?? v.defaultValue}
                  onChange={(e) => {
                    const raw = e.target.value;
                    const parsed = raw === '' ? 0 : Number(raw);
                    if (!Number.isFinite(parsed)) return;
                    setInputs((prev) => ({
                      ...prev,
                      [`${active.id}:${v.key}`]: parsed,
                    }));
                  }}
                  className="tnum w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-semibold dark:border-slate-700 dark:bg-slate-950"
                />
              </div>
            ))}

            <div className="flex flex-col justify-center rounded-xl bg-white p-4 sm:col-span-2 dark:bg-slate-900">
              <div className="text-xs font-semibold text-slate-500 uppercase">
                {lang === 'id' ? 'HASIL PERHITUNGAN' : 'Computed Result'}
              </div>
              <div className="tnum mt-1 text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                {localizePeriods(computed.formatted)}
              </div>
              <div className="mt-1 font-mono text-xs text-slate-500">{computed.steps[lang]}</div>
              <div className="mt-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                {computed.interpretation[lang]}
              </div>
            </div>
          </div>

          <div className="grid gap-3 text-xs sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800">
              <div className="font-bold text-slate-900 dark:text-white">
                {lang === 'id' ? 'Keterpakaian & Asumsi' : 'Applicability & Assumptions'}
              </div>
              <p className="mt-1 text-slate-600 dark:text-slate-300">{active.applicability[lang]}</p>
              <p className="mt-1 text-slate-500">{active.assumptions[lang]}</p>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 dark:border-amber-800 dark:bg-amber-950/30">
              <div className="flex items-center gap-1.5 font-bold text-amber-900 dark:text-amber-200">
                <AlertTriangle className="h-3.5 w-3.5" />
                {lang === 'id' ? 'Kesalahan Umum' : 'Common Mistakes'}
              </div>
              <p className="mt-1 text-amber-900 dark:text-amber-300">{active.commonMistakes[lang]}</p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 p-3.5 text-xs dark:border-slate-800">
            <span className="font-bold">{lang === 'id' ? 'Contoh Teruji: ' : 'Worked Baseline Example: '}</span>
            {active.workedExample.scenario[lang]} →{' '}
            <span className="tnum font-mono font-bold text-emerald-700 dark:text-emerald-400">
              {localizePeriods(active.workedExample.expectedOutput)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
