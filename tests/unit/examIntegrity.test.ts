import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import {
  buildExamWatermarkText,
  classifyBlockedExamShortcut,
  createEmptyIntegrityTelemetry,
  getIntegrityWarningMessage,
  incrementIntegrityTelemetry,
  isEditableElement,
  summarizeIntegrityStatus,
} from '../../src/security/examIntegrity';

const ROOT = path.resolve(__dirname, '../..');

describe('v1.3.1 Anti-Copy, Anti-AI-Scraper & Exam Integrity Shield', () => {
  it('detects copy, cut, save, print, and DevTools shortcuts while leaving normal keys unblocked', () => {
    expect(classifyBlockedExamShortcut({ key: 'c', ctrlKey: true })).toBe('copy_attempt');
    expect(classifyBlockedExamShortcut({ key: 'c', metaKey: true })).toBe('copy_attempt');
    expect(classifyBlockedExamShortcut({ key: 'x', ctrlKey: true })).toBe('copy_attempt');
    expect(classifyBlockedExamShortcut({ key: 'a', metaKey: true })).toBe('copy_attempt');
    expect(classifyBlockedExamShortcut({ key: 'u', ctrlKey: true })).toBe('copy_attempt');
    expect(classifyBlockedExamShortcut({ key: 'p', ctrlKey: true })).toBe('print_attempt');
    expect(classifyBlockedExamShortcut({ key: 'F12' })).toBe('devtools_shortcut');
    expect(classifyBlockedExamShortcut({ key: 'I', ctrlKey: true, shiftKey: true })).toBe('devtools_shortcut');
    expect(classifyBlockedExamShortcut({ key: 'i', metaKey: true, altKey: true })).toBe('devtools_shortcut');

    expect(classifyBlockedExamShortcut({ key: 'a' })).toBeNull();
    expect(classifyBlockedExamShortcut({ key: 'n' })).toBeNull();
    expect(classifyBlockedExamShortcut({ key: 'ArrowRight' })).toBeNull();
  });

  it('allows clipboard and typing shortcuts inside editable inputs (Calculator / Notes)', () => {
    expect(isEditableElement({ tagName: 'INPUT' } as unknown as EventTarget)).toBe(true);
    expect(isEditableElement({ tagName: 'TEXTAREA' } as unknown as EventTarget)).toBe(true);
    expect(isEditableElement({ tagName: 'DIV', isContentEditable: false } as unknown as EventTarget)).toBe(false);
    expect(isEditableElement(null)).toBe(false);
  });

  it('tracks focus/copy telemetry accurately and builds bilingual integrity summaries & watermarks', () => {
    let t = createEmptyIntegrityTelemetry();
    expect(summarizeIntegrityStatus(t, 'en').clean).toBe(true);
    expect(summarizeIntegrityStatus(t, 'id').label).toBe('Fokus Bersih');

    t = incrementIntegrityTelemetry(t, 'tab_switch', '2026-12-27T09:00:00Z');
    t = incrementIntegrityTelemetry(t, 'copy_attempt', '2026-12-27T09:01:00Z');
    t = incrementIntegrityTelemetry(t, 'devtools_shortcut', '2026-12-27T09:02:00Z');

    const summaryId = summarizeIntegrityStatus(t, 'id');
    expect(summaryId.clean).toBe(false);
    expect(summaryId.totalAlerts).toBe(3);
    expect(summaryId.label).toContain('3');
    expect(getIntegrityWarningMessage('tab_switch', 'id')).toMatch(/AI|eksternal/i);

    const wm = buildExamWatermarkText('Widi Raspito Utomo', 'EXM-1234567890abcdef', '2026-12-27T09:00:00Z');
    expect(wm).toContain('Widi Raspito Utomo');
    expect(wm).toContain('EXM-12345678');
    expect(wm).toContain('2026-12-27');
  });

  it('ships public/robots.txt disallowing AI crawlers and /question-packs/ scraping', () => {
    const robots = fs.readFileSync(path.join(ROOT, 'public/robots.txt'), 'utf8');
    expect(robots).toContain('User-agent: GPTBot');
    expect(robots).toContain('User-agent: ClaudeBot');
    expect(robots).toContain('User-agent: CCBot');
    expect(robots).toContain('User-agent: Google-Extended');
    expect(robots).toContain('Disallow: /question-packs/');
  });
});
