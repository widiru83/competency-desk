import { useEffect } from 'react';
import type { ExamIntegrityTelemetry, Language } from '../types/domain';

export type IntegrityEventType =
  | 'tab_switch'
  | 'window_blur'
  | 'copy_attempt'
  | 'print_attempt'
  | 'devtools_shortcut'
  | 'context_menu';

export function createEmptyIntegrityTelemetry(): ExamIntegrityTelemetry {
  return {
    tabSwitches: 0,
    windowBlurs: 0,
    copyAttempts: 0,
    printAttempts: 0,
    devtoolsShortcuts: 0,
    contextMenuBlocks: 0,
  };
}

export function incrementIntegrityTelemetry(
  prev: ExamIntegrityTelemetry | undefined,
  event: IntegrityEventType,
  nowIso = new Date().toISOString()
): ExamIntegrityTelemetry {
  const base = prev ? { ...prev } : createEmptyIntegrityTelemetry();
  switch (event) {
    case 'tab_switch':
      base.tabSwitches += 1;
      break;
    case 'window_blur':
      base.windowBlurs += 1;
      break;
    case 'copy_attempt':
      base.copyAttempts += 1;
      break;
    case 'print_attempt':
      base.printAttempts += 1;
      break;
    case 'devtools_shortcut':
      base.devtoolsShortcuts += 1;
      break;
    case 'context_menu':
      base.contextMenuBlocks += 1;
      break;
  }
  base.lastAlertAt = nowIso;
  return base;
}

export function isEditableElement(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null;
  if (!el || typeof el.tagName !== 'string') return false;
  const tag = el.tagName.toUpperCase();
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  return Boolean(el.isContentEditable);
}

/**
 * Classifies keyboard shortcuts commonly used to copy, print, save, view source,
 * or open browser DevTools during an active assessment.
 */
export function classifyBlockedExamShortcut(e: {
  key: string;
  ctrlKey?: boolean;
  metaKey?: boolean;
  shiftKey?: boolean;
  altKey?: boolean;
}): IntegrityEventType | null {
  const key = String(e.key || '').toLowerCase();
  const mod = Boolean(e.ctrlKey || e.metaKey);

  if (key === 'f12') return 'devtools_shortcut';
  if (mod && e.shiftKey && (key === 'i' || key === 'j' || key === 'c' || key === 'k')) {
    return 'devtools_shortcut';
  }
  if (e.metaKey && e.altKey && (key === 'i' || key === 'j' || key === 'c' || key === 'u')) {
    return 'devtools_shortcut';
  }
  if (mod && (key === 'p')) return 'print_attempt';
  if (mod && (key === 'c' || key === 'x' || key === 'a' || key === 's' || key === 'u')) {
    return 'copy_attempt';
  }
  return null;
}

export function summarizeIntegrityStatus(
  telemetry: ExamIntegrityTelemetry | undefined,
  lang: Language
): { clean: boolean; totalAlerts: number; label: string; detail: string } {
  const t = telemetry ?? createEmptyIntegrityTelemetry();
  const totalAlerts =
    t.tabSwitches +
    t.windowBlurs +
    t.copyAttempts +
    t.printAttempts +
    t.devtoolsShortcuts +
    t.contextMenuBlocks;

  if (totalAlerts === 0) {
    return {
      clean: true,
      totalAlerts: 0,
      label: lang === 'id' ? 'Fokus Bersih' : 'Clean Focus',
      detail:
        lang === 'id'
          ? 'Tidak ada perpindahan tab, upaya salin, atau pintasan DevTools terdeteksi.'
          : 'No tab switches, copy attempts, or DevTools shortcuts detected.',
    };
  }

  return {
    clean: false,
    totalAlerts,
    label: lang === 'id' ? `Peringatan Integritas: ${totalAlerts}` : `Integrity Alerts: ${totalAlerts}`,
    detail:
      lang === 'id'
        ? `Pindah tab: ${t.tabSwitches} · Keluar jendela: ${t.windowBlurs} · Salin/cetak/pintasan: ${t.copyAttempts + t.printAttempts + t.devtoolsShortcuts + t.contextMenuBlocks}`
        : `Tab switches: ${t.tabSwitches} · Window blurs: ${t.windowBlurs} · Copy/print/shortcuts: ${t.copyAttempts + t.printAttempts + t.devtoolsShortcuts + t.contextMenuBlocks}`,
  };
}

export function buildExamWatermarkText(
  displayName: string,
  sessionId: string,
  startedAtIso: string
): string {
  const cleanName = (displayName || 'Learner').replace(/\s+/g, ' ').trim().slice(0, 28);
  const shortSession = sessionId.slice(0, 12);
  const datePart = startedAtIso.slice(0, 10);
  return `${cleanName} · ${shortSession} · ${datePart} · Competency Desk`;
}

export function getIntegrityWarningMessage(event: IntegrityEventType, lang: Language): string {
  if (lang === 'id') {
    switch (event) {
      case 'tab_switch':
      case 'window_blur':
        return 'Peringatan Integritas: Anda meninggalkan jendela/tab ujian. Tetap fokus di layar ujian tanpa membuka bantuan eksternal atau AI.';
      case 'copy_attempt':
      case 'context_menu':
        return 'Proteksi Konten: Menyalin teks soal, klik kanan, atau menyimpan halaman ujian dinonaktifkan selama sesi aktif.';
      case 'print_attempt':
        return 'Proteksi Konten: Mencetak soal ujian dinonaktifkan selama sesi aktif.';
      case 'devtools_shortcut':
        return 'Proteksi Integritas: Pintasan inspeksi/DevTools diblokir dan dicatat pada sesi ujian aktif.';
    }
  }
  switch (event) {
    case 'tab_switch':
    case 'window_blur':
      return 'Integrity Warning: Focus left the exam tab/window. Stay on the assessment screen without external search or AI assistance.';
    case 'copy_attempt':
    case 'context_menu':
      return 'Content Protection: Copying exam questions, right-clicking, or saving the page is disabled during an active session.';
    case 'print_attempt':
      return 'Content Protection: Printing exam items is disabled during an active session.';
    case 'devtools_shortcut':
      return 'Integrity Protection: Browser inspection/DevTools shortcuts are blocked and logged during this active session.';
  }
}

export function useExamIntegrityGuard(options: {
  active: boolean;
  onViolation: (event: IntegrityEventType) => void;
}): void {
  const { active, onViolation } = options;

  useEffect(() => {
    if (!active) return;

    const onCopyOrCut = (e: ClipboardEvent) => {
      if (isEditableElement(e.target)) return;
      e.preventDefault();
      onViolation('copy_attempt');
    };

    const onContextMenu = (e: MouseEvent) => {
      if (isEditableElement(e.target)) return;
      e.preventDefault();
      onViolation('context_menu');
    };

    const onDragStart = (e: DragEvent) => {
      if (isEditableElement(e.target)) return;
      e.preventDefault();
    };

    const onBeforePrint = () => {
      onViolation('print_attempt');
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (isEditableElement(e.target)) return;
      const blocked = classifyBlockedExamShortcut(e);
      if (!blocked) return;
      e.preventDefault();
      e.stopPropagation();
      onViolation(blocked);
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        onViolation('tab_switch');
      }
    };

    const onWindowBlur = () => {
      onViolation('window_blur');
    };

    document.addEventListener('copy', onCopyOrCut);
    document.addEventListener('cut', onCopyOrCut);
    document.addEventListener('contextmenu', onContextMenu);
    document.addEventListener('dragstart', onDragStart);
    window.addEventListener('beforeprint', onBeforePrint);
    window.addEventListener('keydown', onKeyDown, true);
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('blur', onWindowBlur);

    return () => {
      document.removeEventListener('copy', onCopyOrCut);
      document.removeEventListener('cut', onCopyOrCut);
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('dragstart', onDragStart);
      window.removeEventListener('beforeprint', onBeforePrint);
      window.removeEventListener('keydown', onKeyDown, true);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('blur', onWindowBlur);
    };
  }, [active, onViolation]);
}
