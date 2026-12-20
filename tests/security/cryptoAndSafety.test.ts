import { beforeEach, describe, expect, it } from 'vitest';
import { db } from '../../src/database/db';
import {
  decryptBackupEnvelope,
  encryptBackupJson,
  safeJsonParse,
} from '../../src/security/crypto';
import { evaluateArithmeticExpression } from '../../src/security/safeArithmetic';
import { exportLocalBackup, importLocalBackup } from '../../src/services/backupService';
import {
  DEFAULT_SOCIAL_PRIVACY,
  generateSocialCaption,
  toNameInitials,
} from '../../src/services/socialCardService';
import type { CertificateRecord } from '../../src/types/domain';

describe('Security, Crypto & Privacy Guarantees', () => {
  beforeEach(async () => {
    await db.delete();
    await db.open();
  });

  it('evaluates valid math safely and rejects script/prototype injection in calculator', () => {
    expect(evaluateArithmeticExpression('(180000 / 200000) * 100')).toBeCloseTo(90);
    expect(evaluateArithmeticExpression('2^3 + 4 * 5')).toBe(28);
    expect(evaluateArithmeticExpression('-5 + 12')).toBe(7);
    expect(() => evaluateArithmeticExpression('alert(1)')).toThrow();
    expect(() => evaluateArithmeticExpression('window.location')).toThrow();
    expect(() => evaluateArithmeticExpression('1/0')).toThrow(/Division by zero/);
  });

  it('strips prototype pollution keys via safeJsonParse', () => {
    const malicious = '{"name":"ok","__proto__":{"polluted":true},"nested":{"constructor":"bad"}}';
    const parsed = safeJsonParse<Record<string, unknown>>(malicious);
    expect(parsed['name']).toBe('ok');
    expect(({} as Record<string, unknown>)['polluted']).toBeUndefined();
    expect(Object.hasOwn(parsed['nested'] as object, 'constructor')).toBe(false);
  });

  it('encrypts and restores AES-256-GCM password-protected backups without plaintext storage', async () => {
    await db.userProfile.put({
      profileId: 'local-1',
      displayName: 'Widi Raspito Utomo',
      currentRole: 'Product Owner',
      targetRole: 'Executive',
      preferredLanguage: 'en',
      learningInterests: [],
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    });

    const pass = 'Strong-Offline-Key-2026';
    const { filename, content } = await exportLocalBackup(pass);
    expect(filename.endsWith('.enc.cdbackup')).toBe(true);
    expect(content).not.toContain('Widi Raspito Utomo');
    expect(content).not.toContain(pass);

    await expect(decryptBackupEnvelope(JSON.parse(content), 'WrongPass123')).rejects.toThrow();

    await db.userProfile.clear();
    const restored = await importLocalBackup(content, pass, 'replace');
    expect(restored.importedResults).toBe(0);
    const loadedProfile = await db.userProfile.get('local-1');
    expect(loadedProfile?.displayName).toBe('Widi Raspito Utomo');

    // Direct crypto helper sanity check
    const enc = await encryptBackupJson('{"secret":123}', pass);
    expect(await decryptBackupEnvelope(enc, pass)).toBe('{"secret":123}');
  });

  it('protects privacy defaults in social cards and keeps offline captions free of false accreditation', () => {
    expect(DEFAULT_SOCIAL_PRIVACY.showFullName).toBe(false);
    expect(DEFAULT_SOCIAL_PRIVACY.showScore).toBe(false);
    expect(DEFAULT_SOCIAL_PRIVACY.showCertificateId).toBe(false);
    expect(toNameInitials('Widi Raspito Utomo')).toBe('W. R. U.');

    const mockCert: CertificateRecord = {
      certificateId: 'CD-2026-PMP-L1-ABC123456789',
      resultId: 'RES-1',
      trackId: 'PMP',
      trackCategory: 'Official Certification Preparation',
      assessmentTitle: { en: 'PMP Preparation Assessment', id: 'Asesmen Persiapan PMP' },
      competencyDomain: 'PMI Core',
      recipientName: 'Widi Raspito Utomo',
      level: 1,
      scorePct: 88,
      correctAnswers: 44,
      totalQuestions: 50,
      examDate: '2026-12-20T00:00:00.000Z',
      achievementDate: '2026-12-20T00:00:00.000Z',
      durationSeconds: 1800,
      assessmentVersion: 'ECO-2026-07',
      packageVersion: '1.0.0',
      issuerName: 'Widiru Studio',
      productName: 'Competency Desk',
      localIntegrityHash: '0'.repeat(64),
      theme: 'executive-classic',
      createdAt: '2026-12-20T00:00:00.000Z',
    };

    const enCap = generateSocialCaption(mockCert, {
      lang: 'en',
      tone: 'professional',
      length: 'detailed',
      includeScore: false,
    });
    expect(enCap).toContain('independent');
    expect(enCap).not.toContain('88.0%');

    const idCap = generateSocialCaption(mockCert, {
      lang: 'id',
      tone: 'personal',
      length: 'short',
      includeScore: true,
    });
    expect(idCap).toContain('88.0%');
    expect(idCap).toContain('independen');
  });
});
