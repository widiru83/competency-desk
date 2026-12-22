import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Radar as RadarIcon, Map as MapIcon, ArrowRight, Info } from 'lucide-react';
import { db } from '../database/db';
import {
  CAREER_ROLES,
  COMPETENCY_DIMENSIONS,
  PROFICIENCY_LEVEL_LABELS,
} from '../data/competencyMatrixData';
import { useAppStore } from '../stores/appStore';
import type { ExamResultRecord } from '../types/domain';

export const RoadmapMatrixPage: React.FC<{ view: 'roadmap' | 'matrix' }> = ({ view }) => {
  const { profile, settings } = useAppStore();
  const lang = settings.language;
  const navigate = useNavigate();

  const [results, setResults] = useState<ExamResultRecord[]>([]);
  const [targetRoleId, setTargetRoleId] = useState<string>(() => {
    if (profile?.targetRole) {
      const match = CAREER_ROLES.find((r) =>
        r.title.en.toLowerCase().includes(profile.targetRole.toLowerCase())
      );
      if (match) return match.id;
    }
    return 'project-manager';
  });

  useEffect(() => {
    void db.examResults.toArray().then(setResults);
  }, []);

  const targetRole = CAREER_ROLES.find((r) => r.id === targetRoleId) ?? CAREER_ROLES[1]!;

  // Derive evidence-based level (0..5) transparently from assessed track scores
  const dimensionAssessments = useMemo(() => {
    return COMPETENCY_DIMENSIONS.map((dim) => {
      const matching = results.filter((r) => dim.linkedTracks.includes(r.trackId));
      if (matching.length === 0) {
        return {
          dim,
          currentLevel: 0,
          bestPct: 0,
          attempts: 0,
          requiredLevel: targetRole.requiredProficiency[dim.id] ?? 2,
        };
      }
      const bestPct = Math.max(...matching.map((m) => m.scoredPct));
      const maxPassedLvl = Math.max(
        0,
        ...matching.filter((m) => m.passed && m.level).map((m) => m.level ?? 0)
      );
      const inferred =
        maxPassedLvl > 0
          ? maxPassedLvl
          : bestPct >= 90
            ? 4
            : bestPct >= 75
              ? 3
              : bestPct >= 60
                ? 2
                : 1;
      return {
        dim,
        currentLevel: inferred,
        bestPct,
        attempts: matching.length,
        requiredLevel: targetRole.requiredProficiency[dim.id] ?? 2,
      };
    });
  }, [results, targetRole]);

  // SVG Radar geometry
  const size = 320;
  const center = size / 2;
  const maxR = 115;
  const count = dimensionAssessments.length;

  const polyPoints = (vals: number[]) =>
    vals
      .map((v, idx) => {
        const angle = (Math.PI * 2 * idx) / count - Math.PI / 2;
        const r = (v / 5) * maxR;
        return `${(center + Math.cos(angle) * r).toFixed(1)},${(center + Math.sin(angle) * r).toFixed(1)}`;
      })
      .join(' ');

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900 dark:text-white">
              {view === 'roadmap' ? <MapIcon className="h-6 w-6 text-emerald-700" /> : <RadarIcon className="h-6 w-6 text-emerald-700" />}
              {view === 'roadmap'
                ? lang === 'id'
                  ? 'Peta Jalan Pengembangan Kompetensi & Karier'
                  : 'Career Competency Development Roadmap'
                : lang === 'id'
                  ? 'Matriks Kompetensi Lintas Domain'
                  : 'Cross-Domain Competency Matrix'}
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {targetRole.summary[lang]}
            </p>
          </div>

          <div className="w-full sm:w-auto sm:min-w-[240px]">
            <label htmlFor="target-role-select" className="mb-1 block text-xs font-semibold text-slate-500">
              Target Career Role
            </label>
            <select
              id="target-role-select"
              value={targetRoleId}
              onChange={(e) => setTargetRoleId(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold dark:border-slate-700 dark:bg-slate-950"
            >
              {CAREER_ROLES.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title[lang]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-600 dark:bg-slate-800/70 dark:text-slate-300">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          <span>
            {lang === 'id'
              ? 'Tingkat profisiensi berbasis bukti di sini mengukur kinerja asesmen pengetahuan lokal, bukan pengganti pengalaman kerja praktis.'
              : 'Evidence-based proficiency levels reflect local knowledge assessment performance and must not be equated with workplace experience.'}
          </span>
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* SVG Radar Chart */}
        <section className="flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-3 self-start text-sm font-bold text-slate-900 dark:text-white">
            Competency Radar: Target vs Assessed
          </h2>
          <svg
            viewBox={`0 0 ${size} ${size}`}
            className="h-72 w-72 overflow-visible"
            role="img"
            aria-label="Competency radar comparing target role proficiency vs assessed levels"
          >
            {[1, 2, 3, 4, 5].map((ring) => (
              <polygon
                key={ring}
                points={polyPoints(Array(count).fill(ring))}
                fill="none"
                stroke="currentColor"
                className="text-slate-200 dark:text-slate-700"
                strokeWidth={1}
              />
            ))}
            {dimensionAssessments.map((da, idx) => {
              const angle = (Math.PI * 2 * idx) / count - Math.PI / 2;
              const lx = center + Math.cos(angle) * (maxR + 24);
              const ly = center + Math.sin(angle) * (maxR + 18);
              return (
                <g key={da.dim.id}>
                  <line
                    x1={center}
                    y1={center}
                    x2={center + Math.cos(angle) * maxR}
                    y2={center + Math.sin(angle) * maxR}
                    stroke="currentColor"
                    className="text-slate-200 dark:text-slate-700"
                  />
                  <text
                    x={lx}
                    y={ly}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-slate-600 text-[9px] font-semibold dark:fill-slate-300"
                  >
                    {da.dim.label[lang].split(' ')[0]}
                  </text>
                </g>
              );
            })}
            <polygon
              points={polyPoints(dimensionAssessments.map((d) => d.requiredLevel))}
              fill="rgba(37, 99, 235, 0.14)"
              stroke="#2563eb"
              strokeWidth={2}
              strokeDasharray="4 3"
            />
            <polygon
              points={polyPoints(dimensionAssessments.map((d) => d.currentLevel))}
              fill="rgba(16, 185, 129, 0.28)"
              stroke="#059669"
              strokeWidth={2.5}
            />
          </svg>
          <div className="mt-2 flex gap-4 text-xs">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-emerald-600" />
              Role Target
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-emerald-600" />
              Assessed Level
            </span>
          </div>
        </section>

        {/* Skill Gap & Priority Heatmap Table */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-3 text-sm font-bold text-slate-900 dark:text-white">
            Skill Gap & Recommended Actions
          </h2>
          <div className="space-y-3">
            {dimensionAssessments.map((d) => {
              const gap = Math.max(0, d.requiredLevel - d.currentLevel);
              return (
                <div
                  key={d.dim.id}
                  className="rounded-xl border border-slate-200 p-3 text-xs dark:border-slate-800"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-900 dark:text-white">{d.dim.label[lang]}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                        gap === 0
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : gap >= 3
                            ? 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {gap === 0 ? 'Target Met' : `Gap: -${gap} Lvl`}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap justify-between text-[11px] text-slate-500">
                    <span>Current: {PROFICIENCY_LEVEL_LABELS[d.currentLevel]?.[lang]}</span>
                    <span>Target: Level {d.requiredLevel}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-slate-400">
                      Tracks: {d.dim.linkedTracks.join(', ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate(`/exam-simulator?track=${encodeURIComponent(d.dim.linkedTracks[0]!)}`)}
                      className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
                    >
                      Train <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
