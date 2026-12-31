import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SplashScreen } from '../components/SplashScreen';
import { AppShell } from '../layouts/AppShell';
import { useAppStore } from '../stores/appStore';

const HomePage = lazy(() => import('../pages/HomePage').then((m) => ({ default: m.HomePage })));
const CatalogPage = lazy(() => import('../pages/CatalogPage').then((m) => ({ default: m.CatalogPage })));
const ExamSimulatorPage = lazy(() =>
  import('../pages/ExamSimulatorPage').then((m) => ({ default: m.ExamSimulatorPage }))
);
const QuestionBankPage = lazy(() =>
  import('../pages/QuestionBankPage').then((m) => ({ default: m.QuestionBankPage }))
);
const KnowledgeLibraryPage = lazy(() =>
  import('../pages/KnowledgeLibraryPage').then((m) => ({ default: m.KnowledgeLibraryPage }))
);
const CaseStudyLabPage = lazy(() =>
  import('../pages/CaseStudyLabPage').then((m) => ({ default: m.CaseStudyLabPage }))
);
const FormulaLabPage = lazy(() =>
  import('../pages/FormulaLabPage').then((m) => ({ default: m.FormulaLabPage }))
);
const RoadmapMatrixPage = lazy(() =>
  import('../pages/RoadmapMatrixPage').then((m) => ({ default: m.RoadmapMatrixPage }))
);
const AnalyticsHistoryPage = lazy(() =>
  import('../pages/AnalyticsHistoryPage').then((m) => ({ default: m.AnalyticsHistoryPage }))
);
const CertificatesPage = lazy(() =>
  import('../pages/CertificatesPage').then((m) => ({ default: m.CertificatesPage }))
);
const DownloadCenterPage = lazy(() =>
  import('../pages/DownloadCenterPage').then((m) => ({ default: m.DownloadCenterPage }))
);
const AcademicToolsPage = lazy(() =>
  import('../pages/AcademicToolsPage').then((m) => ({ default: m.AcademicToolsPage }))
);
const SettingsGuidePage = lazy(() =>
  import('../pages/SettingsGuidePage').then((m) => ({ default: m.SettingsGuidePage }))
);

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-slate-950 p-6 text-center text-white">
          <h1 className="text-xl font-bold">Competency Desk Recovery Mode</h1>
          <p className="mt-2 max-w-md text-xs text-slate-300">{this.state.message}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold"
          >
            Reload Application
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const PageLoader: React.FC = () => (
  <div className="flex items-center justify-center py-20 text-xs font-semibold text-slate-500">
    Loading Competency Desk module...
  </div>
);

export const App: React.FC = () => {
  const { bootstrap, setOnline, setCrossTabWarning } = useAppStore();
  const [showSplash, setShowSplash] = useState(true);
  const handleSplashFinish = useCallback(() => setShowSplash(false), []);

  useEffect(() => {
    void bootstrap();

    const onOnline = () => setOnline(true);
    const onOffline = () => setOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    let channel: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== 'undefined') {
      channel = new BroadcastChannel('competency-desk-tab-sync');
      channel.postMessage({ type: 'TAB_HELLO' });
      channel.onmessage = (ev) => {
        if (ev.data?.type === 'TAB_HELLO') {
          setCrossTabWarning(true);
        }
      };
    }

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      channel?.close();
    };
  }, [bootstrap, setOnline, setCrossTabWarning]);

  return (
    <AppErrorBoundary>
      {showSplash && <SplashScreen onFinish={handleSplashFinish} />}
      <HashRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<AppShell />}>
              <Route index element={<HomePage />} />
              <Route path="certifications" element={<CatalogPage scope="certifications" />} />
              <Route path="professional" element={<CatalogPage scope="professional" />} />
              <Route path="academic" element={<CatalogPage scope="academic" />} />
              <Route path="executive" element={<CatalogPage scope="executive" />} />
              <Route path="exam-simulator" element={<ExamSimulatorPage />} />
              <Route path="question-bank" element={<QuestionBankPage />} />
              <Route path="knowledge-library" element={<KnowledgeLibraryPage />} />
              <Route path="case-studies" element={<CaseStudyLabPage />} />
              <Route path="formula-lab" element={<FormulaLabPage />} />
              <Route path="learning-roadmap" element={<RoadmapMatrixPage view="roadmap" />} />
              <Route path="competency-matrix" element={<RoadmapMatrixPage view="matrix" />} />
              <Route path="analytics" element={<AnalyticsHistoryPage view="analytics" />} />
              <Route path="history" element={<AnalyticsHistoryPage view="history" />} />
              <Route path="certificates" element={<CertificatesPage />} />
              <Route path="downloads" element={<DownloadCenterPage />} />
              <Route path="references" element={<AcademicToolsPage view="references" />} />
              <Route path="academic-audit" element={<AcademicToolsPage view="audit" />} />
              <Route path="settings" element={<SettingsGuidePage view="settings" />} />
              <Route path="user-guide" element={<SettingsGuidePage view="guide" />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </Suspense>
      </HashRouter>
    </AppErrorBoundary>
  );
};
