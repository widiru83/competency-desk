import React, { useState } from 'react';
import { Award, ShieldCheck, Globe } from 'lucide-react';
import { getT } from '../../i18n/translations';
import { useAppStore } from '../../stores/appStore';
import type { Language } from '../../types/domain';

const INTEREST_OPTIONS = [
  'Project Management',
  'Agile & Scrum',
  'Cybersecurity & Risk',
  'Business Analysis',
  'Strategic Communication',
  'Data & AI Governance',
  'Academic IT / Business',
];

export const OnboardingModal: React.FC = () => {
  const settings = useAppStore((s) => s.settings);
  const saveProfile = useAppStore((s) => s.saveProfile);
  const setLanguage = useAppStore((s) => s.setLanguage);

  const [displayName, setDisplayName] = useState('');
  const [currentRole, setCurrentRole] = useState('');
  const [targetRole, setTargetRole] = useState('');
  const [prefLang, setPrefLang] = useState<Language>(settings.language);
  const [interests, setInterests] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const t = getT(prefLang);

  const toggleInterest = (item: string) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = displayName.trim();
    if (cleaned.replace(/\s+/g, '').length < 2) {
      setError(t.onboarding.nameRequiredError);
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await setLanguage(prefLang);
      await saveProfile({
        displayName: cleaned,
        currentRole: currentRole.trim(),
        targetRole: targetRole.trim(),
        preferredLanguage: prefLang,
        learningInterests: interests,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-slate-950/85 px-3 py-4 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(1rem+env(safe-area-inset-bottom))] backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
    >
      <div className="mx-auto flex min-h-full w-full max-w-2xl flex-col">
        <div
          data-testid="onboarding-card"
          className="my-auto w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-8 dark:border-slate-700 dark:bg-slate-900"
        >
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3 sm:mb-6 sm:gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#0d261e] to-[#15803d] text-[#a3e635] ring-1 ring-[#86bc40]/40 shadow-sm sm:h-12 sm:w-12">
              <Award className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold tracking-wider text-emerald-700 uppercase sm:text-xs dark:text-emerald-400">
                Widiru Studio · {t.editionBadge}
              </p>
              <h1
                id="onboarding-title"
                className="text-xl font-bold text-slate-900 sm:text-2xl dark:text-white"
              >
                {t.onboarding.welcome}
              </h1>
              <p className="text-xs font-medium text-emerald-700 sm:text-sm dark:text-emerald-400">
                {t.onboarding.tagline}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 p-1 dark:border-slate-700">
            <Globe className="ml-1.5 h-4 w-4 text-slate-500" />
            {(['en', 'id'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setPrefLang(code)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                  prefLang === code
                    ? 'bg-emerald-700 text-white'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <p className="mb-4 text-sm leading-relaxed text-slate-600 sm:mb-6 dark:text-slate-300">
          {t.onboarding.subtitle}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="onboarding-name"
              className="mb-1 block text-sm font-semibold text-slate-800 dark:text-slate-100"
            >
              {t.onboarding.nameLabel}
            </label>
            <input
              id="onboarding-name"
              type="text"
              required
              value={displayName}
              onChange={(e) => {
                setDisplayName(e.target.value);
                if (error) setError('');
              }}
              placeholder={t.onboarding.namePlaceholder}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 shadow-xs focus:border-emerald-600 focus:outline-none sm:px-4 sm:text-sm dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              {t.onboarding.nameHelp}
            </p>
            {error && (
              <p role="alert" className="mt-1.5 text-xs font-semibold text-red-600 dark:text-red-400">
                {error}
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="onboarding-current-role"
                className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                {t.onboarding.currentRoleLabel}
              </label>
              <input
                id="onboarding-current-role"
                type="text"
                value={currentRole}
                onChange={(e) => setCurrentRole(e.target.value)}
                placeholder="e.g. Project Coordinator / Analyst"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            <div>
              <label
                htmlFor="onboarding-target-role"
                className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                {t.onboarding.targetRoleLabel}
              </label>
              <input
                id="onboarding-target-role"
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="e.g. Program Director / CISO"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>
          </div>

          <div>
            <span className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
              {t.onboarding.interestsLabel}
            </span>
            <div className="flex flex-wrap gap-2">
              {INTEREST_OPTIONS.map((item) => {
                const active = interests.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleInterest(item)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                      active
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-200'
                        : 'border-slate-300 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-slate-200 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              {t.onboarding.freeBadge}
            </span>

            <button
              type="submit"
              disabled={submitting}
              className="min-h-[44px] w-full rounded-lg bg-emerald-700 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 disabled:opacity-60 sm:w-auto"
            >
              {t.onboarding.startButton}
            </button>
          </div>
        </form>
        </div>
      </div>
    </div>
  );
};
