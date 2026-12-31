import React, { useEffect, useState } from 'react';
import { Sparkles, X } from 'lucide-react';
import { useAppStore } from '../stores/appStore';

export const SPLASH_DURATION_MS = 5000;
const FADE_OUT_MS = 300;

interface SplashScreenProps {
  durationMs?: number;
  onFinish: () => void;
}

/**
 * Full-screen 5-second launch splash screen with thematic Competency Desk artwork,
 * bilingual status messaging, countdown progress bar, and optional skip action.
 */
export const SplashScreen: React.FC<SplashScreenProps> = ({
  durationMs = SPLASH_DURATION_MS,
  onFinish,
}) => {
  const language = useAppStore((s) => s.settings.language);
  const isId = language === 'id';

  const [exiting, setExiting] = useState(false);
  const [remainingSeconds, setRemainingSeconds] = useState(() =>
    Math.max(1, Math.ceil(durationMs / 1000))
  );
  const [progressPct, setProgressPct] = useState(0);

  useEffect(() => {
    const startTime = Date.now();

    const tickTimer = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.round((elapsed / durationMs) * 100));
      const secs = Math.max(0, Math.ceil((durationMs - elapsed) / 1000));
      setProgressPct(pct);
      setRemainingSeconds(secs);
    }, 100);

    const fadeTimer = window.setTimeout(() => {
      setProgressPct(100);
      setRemainingSeconds(0);
      setExiting(true);
    }, Math.max(0, durationMs - FADE_OUT_MS));

    const doneTimer = window.setTimeout(() => {
      onFinish();
    }, durationMs);

    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        setExiting(true);
        window.setTimeout(onFinish, 150);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearInterval(tickTimer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [durationMs, onFinish]);

  const handleSkip = () => {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(onFinish, 150);
  };

  const baseUrl = import.meta.env.BASE_URL || '/';
  const splashImageSrc = `${baseUrl}assets/splash-theme.jpg`;

  return (
    <div
      data-testid="splash-screen"
      role="dialog"
      aria-modal="true"
      aria-label={isId ? 'Layar Pembuka Competency Desk' : 'Competency Desk Splash Screen'}
      className={`sencha-hero sencha-grid-bg fixed inset-0 z-[100] flex flex-col items-center justify-center px-4 py-6 text-white transition-opacity duration-300 ${
        exiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="relative flex w-full max-w-md flex-col items-center rounded-3xl border border-emerald-400/25 bg-[#071410]/80 p-6 text-center shadow-2xl shadow-emerald-950/70 backdrop-blur-md sm:p-8">
        <button
          type="button"
          data-testid="splash-skip-btn"
          onClick={handleSkip}
          className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-950/70 px-3 py-1 text-xs font-semibold text-emerald-100 transition hover:border-emerald-300/60 hover:bg-emerald-900/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          <span>{isId ? 'Lewati' : 'Skip'}</span>
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>

        <div className="mt-4 w-48 overflow-hidden rounded-2xl border border-emerald-400/35 bg-[#091814] shadow-lg shadow-emerald-950/80 sm:w-56">
          <img
            src={splashImageSrc}
            alt={
              isId
                ? 'Ilustrasi perisai keahlian, buku terbuka, dan simpul pengetahuan Competency Desk'
                : 'Competency Desk mastery shield, open book, and knowledge nodes illustration'
            }
            data-testid="splash-theme-image"
            className="aspect-square h-auto w-full object-cover"
          />
        </div>

        <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Widiru Studio • Free Offline PWA</span>
        </div>

        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          Competency Desk
        </h1>
        <p className="mt-1 text-sm font-semibold tracking-wide text-[#86bc40]">
          Learn. Practice. Master.
        </p>
        <p className="mt-2 max-w-xs text-xs text-emerald-100/80">
          {isId
            ? 'Menyiapkan ruang belajar & simulasi sertifikasi offline Anda...'
            : 'Preparing your offline certification & competency workspace...'}
        </p>

        <div className="mt-5 w-full space-y-2">
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progressPct}
            aria-label={isId ? 'Memuat aplikasi' : 'Loading application'}
            className="h-2 w-full overflow-hidden rounded-full bg-emerald-950/90 ring-1 ring-emerald-400/20"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-[#86bc40] transition-[width] duration-100 ease-linear"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] font-medium text-emerald-200/75 tnum">
            <span>{isId ? 'Edisi Web Gratis • 100% Lokal' : 'Free Web Edition • 100% Local'}</span>
            <span>{remainingSeconds}s</span>
          </div>
        </div>
      </div>
    </div>
  );
};
