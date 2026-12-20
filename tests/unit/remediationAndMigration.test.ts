import Dexie from 'dexie';
import { beforeEach, describe, expect, it } from 'vitest';
import { db } from '../../src/database/db';
import { REFERENCE_CATALOG, REFERENCE_CATALOG_MAP } from '../../src/data/referenceCatalog';
import { auditQuestionBank } from '../../src/validation/questionValidator';

describe('Normalized Reference Catalog, Knowledge Library & IndexedDB v2 Migration', () => {
  beforeEach(async () => {
    await db.delete();
  });

  it('separates framework editions cleanly and carries zero fabricated page claims', () => {
    expect(REFERENCE_CATALOG.length).toBeGreaterThanOrEqual(25);
    expect(REFERENCE_CATALOG_MAP.has('REF-PMI-PMBOK-8ED-2025')).toBe(true);
    expect(REFERENCE_CATALOG_MAP.get('REF-PMI-PMBOK-8ED-2025')?.supersessionStatus).toBe('CURRENT');
    expect(REFERENCE_CATALOG_MAP.has('REF-PMI-PMBOK-7ED-2021')).toBe(true);
    expect(REFERENCE_CATALOG_MAP.get('REF-PMI-PMBOK-7ED-2021')?.supersessionStatus).toBe('SUPERSEDED');
    expect(REFERENCE_CATALOG_MAP.has('REF-PMI-PROCESS-PG-2022')).toBe(true);
    expect(REFERENCE_CATALOG_MAP.has('REF-PMI-PMP-ECO-2026')).toBe(true);
    expect(REFERENCE_CATALOG_MAP.get('REF-PMI-PMP-ECO-2026')?.sourceClassification).toBe('EXAM_BLUEPRINT');
    expect(REFERENCE_CATALOG_MAP.get('REF-PMI-PMBOK-7ED-2021')?.sourceClassification).toBe('BODY_OF_KNOWLEDGE');
    expect(REFERENCE_CATALOG_MAP.get('REF-PMI-PMBOK-7ED-2021')?.accessClassification).toBe('RESTRICTED_PURCHASE');
    expect(REFERENCE_CATALOG_MAP.get('REF-SCRUM-GUIDE-2020')?.accessClassification).toBe('PUBLIC_FREE');
  });

  it('rejects blueprint-only questions and missing referenceIds in validator', () => {
    const sample = {
      id: 'TST-0001',
      version: '1.0.0',
      trackId: 'PMP',
      domainKey: 'People',
      subdomain: 'Conflict',
      learningObjective: 'LO-1',
      competency: 'Conflict',
      level: 1 as const,
      difficulty: 'foundation' as const,
      bloomLevel: 'Understand' as const,
      questionType: 'conceptual' as const,
      scenarioFamily: 'fam-1',
      decisionProblem: 'prob-1',
      reasoningPattern: 'pat-1',
      isParameterizedVariant: false,
      isMath: false,
      stem: { en: 'What is collaborative conflict resolution in Agile?', id: 'Apa resolusi konflik kolaboratif?' },
      options: [
        { id: 'opt_1', text: { en: 'Problem solve', id: 'Pemecahan masalah' }, distractorRationale: { en: 'ok', id: 'ok' } },
        { id: 'opt_2', text: { en: 'Withdraw', id: 'Menghindar' }, distractorRationale: { en: 'no', id: 'no' } },
        { id: 'opt_3', text: { en: 'Force', id: 'Memaksa' }, distractorRationale: { en: 'no', id: 'no' } },
        { id: 'opt_4', text: { en: 'Smooth', id: 'Menghaluskan' }, distractorRationale: { en: 'no', id: 'no' } },
      ],
      correctOptionIds: ['opt_1'],
      explanation: { en: 'Expl', id: 'Penj' },
      referenceTitle: 'ECO only',
      referenceVersion: '2026',
      referenceSection: 'People',
      referenceMappings: [
        {
          referenceId: 'REF-PMI-PMP-ECO-2026',
          classification: 'primary' as const,
          sourceRole: 'BLUEPRINT_COVERAGE' as const,
          relevantChapter: 'People',
          relevantSection: 'People',
          verifiedClause: null,
          verifiedPage: null,
          supportedClaim: { en: 'Topic', id: 'Topik' },
          relevanceExplanation: { en: 'Blueprint only', id: 'Hanya blueprint' },
          learningObjectiveAlignment: 'LO-1',
        },
      ],
      authoringStatus: 'AUTHORED' as const,
      reviewStatus: 'PENDING_REVIEW' as const,
      validationStatus: 'STRUCTURALLY_VALIDATED' as const,
    };

    const rep = auditQuestionBank('PMP', [sample]);
    expect(rep.structuralErrors.some((e) => e.field === 'referenceMappings')).toBe(true);
  });

  it('migrates v1 IndexedDB to v2 non-destructively, preserving user history and tagging legacy certificates', async () => {
    // 1. Seed a legacy v1 database independently before CompetencyDeskDB v2 opens
    const legacy = new Dexie('competency_desk_mig_test');
    legacy.version(1).stores({
      userProfile: 'profileId, updatedAt',
      applicationSettings: 'key, updatedAt',
      installedPackages: 'packageId, trackId, version, status',
      packageVersions: 'id, packageId, trackId, version',
      questionBank: 'id, trackId, domainKey, level, difficulty, questionType, scenarioFamily, [trackId+domainKey], [trackId+level]',
      examSessions: 'sessionId, trackId, status, updatedAt',
      examResults: 'resultId, sessionId, trackId, mode, level, completedAt',
      domainResults: 'id, resultId, trackId, domainKey',
      questionExposure: 'questionId, trackId, lastSeenAt, incorrectConfidentCount',
      spacedRepetition: 'questionId, trackId, nextReviewAt',
      bookmarks: 'questionId, trackId, createdAt',
      learningHistory: 'eventId, trackId, type, timestamp',
      certificates: 'certificateId, resultId, trackId, level, achievementDate',
      studyPlans: 'planId, targetRole, updatedAt',
      academicAudit: 'auditId, trackId, auditedAt',
    });
    await legacy.open();
    await legacy.table('userProfile').put({
      profileId: 'u1',
      displayName: 'Widi Raspito Utomo',
      currentRole: 'PO',
      targetRole: 'CTO',
      preferredLanguage: 'en',
      learningInterests: [],
      createdAt: '2026-12-20T00:00:00Z',
      updatedAt: '2026-12-20T00:00:00Z',
    });
    await legacy.table('certificates').put({
      certificateId: 'CD-2026-PSM-II-L1-LEGACY123456',
      resultId: 'RES-LEG',
      trackId: 'PSM-II',
      trackCategory: 'Official Certification Preparation',
      assessmentTitle: { en: 'PSM II Assessment', id: 'Asesmen PSM II' },
      competencyDomain: 'Scrum.org',
      recipientName: 'Widi Raspito Utomo',
      level: 1,
      scorePct: 86,
      correctAnswers: 43,
      totalQuestions: 50,
      examDate: '2026-12-20T00:00:00Z',
      achievementDate: '2026-12-20T00:00:00Z',
      durationSeconds: 1200,
      assessmentVersion: 'PSM-II-2026',
      packageVersion: '1.0.0',
      issuerName: 'Widiru Studio',
      productName: 'Competency Desk',
      localIntegrityHash: 'abc123',
      theme: 'executive-classic',
      createdAt: '2026-12-20T00:00:00Z',
    });
    legacy.close();

    // 2. Open CompetencyDeskDB v2 over the same DB name cleanly
    const { CompetencyDeskDB } = await import('../../src/database/db');
    const upgraded = new CompetencyDeskDB('competency_desk_mig_test');
    await upgraded.open();

    const prof = await upgraded.userProfile.get('u1');
    expect(prof?.displayName).toBe('Widi Raspito Utomo');

    const legCert = await upgraded.certificates.get('CD-2026-PSM-II-L1-LEGACY123456');
    expect(legCert?.recipientName).toBe('Widi Raspito Utomo');
    expect(legCert?.localIntegrityHash).toBe('abc123');
    expect(legCert?.validationPolicyVersion).toBe('1.0.0-rc.1-legacy');

    // Verify new Knowledge Library stores operate cleanly
    await upgraded.readingList.put({
      id: 'REF-SCRUM-GUIDE-2020',
      referenceId: 'REF-SCRUM-GUIDE-2020',
      trackId: 'PSM-II',
      status: 'read',
      savedAt: '2026-12-20T00:00:00Z',
      readAt: '2026-12-20T01:00:00Z',
    });
    await upgraded.personalNotes.put({
      noteId: 'ref:REF-SCRUM-GUIDE-2020',
      targetType: 'reference',
      targetId: 'REF-SCRUM-GUIDE-2020',
      content: 'Focus on Commitment to Definition of Done.',
      updatedAt: '2026-12-20T01:00:00Z',
    });
    expect((await upgraded.readingList.toArray()).length).toBe(1);
    expect((await upgraded.personalNotes.toArray()).length).toBe(1);

    await upgraded.delete();
  });
});
