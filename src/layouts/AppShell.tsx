import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Home,
  Award,
  Briefcase,
  GraduationCap,
  Crown,
  ClipboardCheck,
  Database,
  FileSpreadsheet,
  Calculator,
  Map as MapIcon,
  Radar,
  BarChart3,
  History,
  Medal,
  Download,
  BookMarked,
  ShieldAlert,
  Settings,
  HelpCircle,
  Search,
  Sun,
  Moon,
  Monitor,
  Menu,
  X,
  Wifi,
  WifiOff,
  ChevronDown,
  ChevronRight,
  PanelLeftClose,
  PanelLeftOpen,
  Smartphone,
} from 'lucide-react';
import { getT } from '../i18n/translations';
import { useAppStore } from '../stores/appStore';
import { CommandPalette } from '../components/CommandPalette';
import { OnboardingModal } from '../features/onboarding/OnboardingModal';
import type { ThemeMode } from '../types/domain';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
}

export const AppShell: React.FC = () => {
  const {
    initialized,
    profile,
    settings,
    isOnline,
    crossTabWarning,
    installedPackIds,
    setLanguage,
    setTheme,
    setCommandPaletteOpen,
    setCrossTabWarning,
  } = useAppStore();

  const t = getT(settings.language);
  const navigate = useNavigate();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    learn: true,
    practice: true,
    insights: true,
    system: true,
  });

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const toggleGroup = (key: string) =>
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));

  const navSections: Array<{
    key: string;
    title: string;
    items: Array<{
      to: string;
      label: string;
      icon: React.ComponentType<{ className?: string }>;
      badge?: number;
    }>;
  }> = [
    {
      key: 'learn',
      title: t.nav.groups.learn,
      items: [
        { to: '/certifications', label: t.nav.certifications, icon: Award },
        { to: '/professional', label: t.nav.professional, icon: Briefcase },
        { to: '/academic', label: t.nav.academic, icon: GraduationCap },
        { to: '/executive', label: t.nav.executive, icon: Crown },
      ],
    },
    {
      key: 'practice',
      title: t.nav.groups.practice,
      items: [
        { to: '/exam-simulator', label: t.nav.examSimulator, icon: ClipboardCheck },
        { to: '/question-bank', label: t.nav.questionBank, icon: Database },
        { to: '/knowledge-library', label: t.nav.knowledgeLibrary, icon: BookMarked },
        { to: '/case-studies', label: t.nav.caseStudies, icon: FileSpreadsheet },
        { to: '/formula-lab', label: t.nav.formulaLab, icon: Calculator },
      ],
    },
    {
      key: 'insights',
      title: t.nav.groups.insights,
      items: [
        { to: '/learning-roadmap', label: t.nav.roadmap, icon: MapIcon },
        { to: '/competency-matrix', label: t.nav.matrix, icon: Radar },
        { to: '/analytics', label: t.nav.analytics, icon: BarChart3 },
        { to: '/history', label: t.nav.history, icon: History },
        { to: '/certificates', label: t.nav.certificates, icon: Medal },
      ],
    },
    {
      key: 'system',
      title: t.nav.groups.system,
      items: [
        { to: '/downloads', label: t.nav.downloads, icon: Download, badge: installedPackIds.length },
        { to: '/references', label: t.nav.references, icon: BookMarked },
        { to: '/academic-audit', label: t.nav.audit, icon: ShieldAlert },
        { to: '/settings', label: t.nav.settings, icon: Settings },
        { to: '/user-guide', label: t.nav.guide, icon: HelpCircle },
      ],
    },
  ];

  const cycleTheme = () => {
    const order: ThemeMode[] = ['system', 'light', 'dark'];
    const next = order[(order.indexOf(settings.theme) + 1) % order.length]!;
    void setTheme(next);
  };

  const renderSidebarLinks = (isMobile = false) => (
    <nav aria-label="Primary Navigation" className="flex-1 space-y-3 overflow-y-auto px-2.5 py-3">
      <NavLink
        to="/"
        end
        onClick={() => isMobile && setMobileOpen(false)}
        className={({ isActive }) =>
          `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
            isActive
              ? 'border-l-[3px] border-[#86bc40] bg-emerald-700 font-semibold text-white shadow-xs'
              : 'text-slate-700 hover:bg-emerald-50/70 hover:text-emerald-900 dark:text-slate-200 dark:hover:bg-emerald-950/40 dark:hover:text-emerald-200'
          }`
        }
      >
        <Home className="h-4 w-4 shrink-0" />
        {(!collapsed || isMobile) && <span className="truncate">{t.nav.home}</span>}
      </NavLink>

      {navSections.map((group) => {
        const isGroupOpen = openGroups[group.key];
        return (
          <div key={group.key} className="pt-1">
            {(!collapsed || isMobile) && (
              <button
                type="button"
                onClick={() => toggleGroup(group.key)}
                className="flex w-full items-center justify-between px-2 py-1 text-[11px] font-semibold tracking-wider text-slate-500 uppercase hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
              >
                <span>{group.title}</span>
                {isGroupOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronRight className="h-3.5 w-3.5" />}
              </button>
            )}
            {(isGroupOpen || (collapsed && !isMobile)) && (
              <div className="mt-1 space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => isMobile && setMobileOpen(false)}
                      title={collapsed && !isMobile ? item.label : undefined}
                      className={({ isActive }) =>
                        `flex items-center justify-between gap-2.5 rounded-lg px-3 py-2 text-sm transition ${
                          isActive
                            ? 'border-l-[3px] border-[#86bc40] bg-emerald-700 font-semibold text-white shadow-xs'
                            : 'text-slate-700 hover:bg-emerald-50/70 hover:text-emerald-900 dark:text-slate-300 dark:hover:bg-emerald-950/40 dark:hover:text-emerald-200'
                        }`
                      }
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <Icon className="h-4 w-4 shrink-0" />
                        {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
                      </span>
                      {(!collapsed || isMobile) && typeof item.badge === 'number' && item.badge > 0 && (
                        <span className="rounded-full bg-emerald-600/15 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-400/20 dark:text-emerald-300">
                          {item.badge}
                        </span>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );

  return (
    <div
      className="flex min-h-[100dvh] w-full overflow-x-clip bg-[#f6f9f7] text-slate-900 dark:bg-[#090f0d] dark:text-slate-100"
      style={{ ['--q-font-scale' as string]: settings.questionFontSize === 'sm' ? '0.92' : settings.questionFontSize === 'lg' ? '1.18' : '1' }}
    >
      {/* Skip link for WCAG keyboard navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-emerald-700 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>

      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden border-t-[3px] border-t-[#78be20] border-r border-slate-200 bg-white transition-all lg:flex lg:flex-col dark:border-slate-800 dark:bg-[#0f1715] ${
          collapsed ? 'w-[72px]' : 'w-64'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-3 dark:border-slate-800">
          {!collapsed && (
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex min-w-0 items-center gap-2.5 text-left"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#0d261e] to-[#15803d] text-[#a3e635] ring-1 ring-[#86bc40]/40">
                <Award className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-bold text-slate-900 dark:text-white">
                  {t.appName}
                </div>
                <div className="truncate text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                  {t.editionBadge}
                </div>
              </div>
            </button>
          )}
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>
        </div>
        {renderSidebarLinks(false)}
      </aside>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 flex bg-slate-950/60 lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="flex h-[100dvh] w-72 max-w-[85vw] flex-col overflow-y-auto bg-white pb-[env(safe-area-inset-bottom)] shadow-xl dark:bg-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4 dark:border-slate-800">
              <span className="font-bold text-slate-900 dark:text-white">{t.appName}</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-lg p-1.5 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {renderSidebarLinks(true)}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex min-h-14 items-center justify-between gap-2 border-t-[3px] border-t-[#78be20] border-b border-slate-200 bg-white/95 px-2.5 pt-[env(safe-area-inset-top)] backdrop-blur-xs sm:h-16 sm:px-4 dark:border-slate-800 dark:bg-[#0f1715]/95">
          <div className="flex min-w-0 flex-1 items-center gap-1.5 sm:flex-initial sm:gap-2">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="shrink-0 rounded-lg p-2 text-slate-600 hover:bg-emerald-50 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <Menu className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              className="flex min-w-0 flex-1 items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-500 hover:border-emerald-500 hover:text-slate-800 sm:w-80 sm:flex-initial sm:px-3 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
            >
              <span className="flex min-w-0 items-center gap-1.5 sm:gap-2">
                <Search className="h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                <span className="hidden truncate sm:inline">{t.common.searchPlaceholder}</span>
                <span className="truncate sm:hidden">Search (Ctrl+K)</span>
              </span>
              <kbd className="hidden rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-500 sm:inline dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300">
                ⌘K
              </kbd>
            </button>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {installPrompt && (
              <button
                type="button"
                onClick={async () => {
                  await installPrompt.prompt();
                  setInstallPrompt(null);
                }}
                className="hidden items-center gap-1.5 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800 sm:inline-flex"
              >
                <Smartphone className="h-3.5 w-3.5" />
                Install App
              </button>
            )}

            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                isOnline
                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
              }`}
              title={isOnline ? t.common.offlineReady : t.common.offlineMode}
            >
              {isOnline ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{isOnline ? t.common.onlineMode : t.common.offlineMode}</span>
            </span>

            <button
              type="button"
              onClick={() => void setLanguage(settings.language === 'en' ? 'id' : 'en')}
              aria-label="Switch language"
              className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {settings.language.toUpperCase()}
            </button>

            <button
              type="button"
              onClick={cycleTheme}
              aria-label={`Theme: ${settings.theme}`}
              title={`Theme: ${settings.theme}`}
              className="rounded-lg border border-slate-200 p-1.5 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {settings.theme === 'dark' ? (
                <Moon className="h-4 w-4" />
              ) : settings.theme === 'light' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Monitor className="h-4 w-4" />
              )}
            </button>

            {profile && (
              <button
                type="button"
                onClick={() => navigate('/settings')}
                className="hidden max-w-[150px] truncate rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-800 hover:bg-slate-200 sm:inline-block dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
              >
                {profile.displayName}
              </button>
            )}
          </div>
        </header>

        {crossTabWarning && (
          <div
            role="status"
            className="flex items-center justify-between gap-2 bg-amber-100 px-4 py-2 text-xs font-medium text-amber-950 dark:bg-amber-950 dark:text-amber-100"
          >
            <span>
              {settings.language === 'id'
                ? 'Tab Competency Desk lain aktif pada perangkat ini. Hindari memulai dua sesi ujian bersamaan agar penyimpanan lokal tetap konsisten.'
                : 'Another Competency Desk tab is active on this device. Avoid running concurrent exams in multiple tabs.'}
            </span>
            <button
              type="button"
              onClick={() => setCrossTabWarning(false)}
              className="rounded px-2 py-0.5 font-semibold underline"
            >
              {t.common.close}
            </button>
          </div>
        )}

        <main id="main-content" className="mx-auto w-full min-w-0 max-w-7xl flex-1 px-3 py-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>

        <footer className="border-t border-slate-200 px-4 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))] text-xs text-slate-500 sm:px-6 dark:border-slate-800 dark:text-slate-400">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
            <span>
              Competency Desk · {t.editionBadge} · {t.publisher} — Learn. Practice. Master.
            </span>
            <span>{t.common.zeroOpex} · Local-First IndexedDB</span>
          </div>
        </footer>
      </div>

      <CommandPalette />
      {initialized && !profile && <OnboardingModal />}
    </div>
  );
};
