import Dexie, { type Table } from 'dexie';
import type {
  CertificateRecord,
  DomainResultRecord,
  ExamResultRecord,
  ExamSessionRecord,
  InstalledPackageRecord,
  LearningHistoryEvent,
  PersonalNoteRecord,
  QuestionExposureRecord,
  QuestionItem,
  ReadingHistoryRecord,
  ReadingListRecord,
  ReferenceCatalogEntry,
  SpacedRepetitionRecord,
  UserProfile,
} from '../types/domain';

export interface AppSettingRecord {
  key: string;
  value: unknown;
  updatedAt: string;
}

export interface PackageVersionRecord {
  id: string;
  packageId: string;
  trackId: string;
  version: string;
  sha256: string;
  installedAt: string;
}

export interface BookmarkRecord {
  questionId: string;
  trackId: string;
  note?: string;
  createdAt: string;
}

export interface StudyPlanRecord {
  planId: string;
  currentRole: string;
  targetRole: string;
  dailyGoalMinutes: number;
  favoriteTrackIds: string[];
  updatedAt: string;
}

export interface AcademicAuditRecord {
  auditId: string;
  trackId: string;
  packageVersion: string;
  totalItems: number;
  uniqueNormalizedStems: number;
  structuralErrors: number;
  duplicateCount: number;
  maxBiasAccuracyPct: number;
  passedGates: boolean;
  auditedAt: string;
  summary: string;
}

export class CompetencyDeskDB extends Dexie {
  userProfile!: Table<UserProfile, string>;
  applicationSettings!: Table<AppSettingRecord, string>;
  installedPackages!: Table<InstalledPackageRecord, string>;
  packageVersions!: Table<PackageVersionRecord, string>;
  questionBank!: Table<QuestionItem, string>;
  examSessions!: Table<ExamSessionRecord, string>;
  examResults!: Table<ExamResultRecord, string>;
  domainResults!: Table<DomainResultRecord, string>;
  questionExposure!: Table<QuestionExposureRecord, string>;
  spacedRepetition!: Table<SpacedRepetitionRecord, string>;
  bookmarks!: Table<BookmarkRecord, string>;
  learningHistory!: Table<LearningHistoryEvent, string>;
  certificates!: Table<CertificateRecord, string>;
  studyPlans!: Table<StudyPlanRecord, string>;
  academicAudit!: Table<AcademicAuditRecord, string>;
  referenceCatalog!: Table<ReferenceCatalogEntry, string>;
  readingList!: Table<ReadingListRecord, string>;
  readingHistory!: Table<ReadingHistoryRecord, string>;
  personalNotes!: Table<PersonalNoteRecord, string>;

  constructor(dbName = 'competency_desk_db') {
    super(dbName);
    this.version(1).stores({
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

    this.version(2)
      .stores({
        userProfile: 'profileId, updatedAt',
        applicationSettings: 'key, updatedAt',
        installedPackages: 'packageId, trackId, version, status',
        packageVersions: 'id, packageId, trackId, version',
        questionBank:
          'id, trackId, domainKey, level, difficulty, questionType, scenarioFamily, publicationState, [trackId+domainKey], [trackId+level]',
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
        referenceCatalog:
          'referenceId, framework, authorOrOrg, publicationYear, accessClassification, sourceClassification, academicLevel',
        readingList: 'id, referenceId, trackId, status, savedAt',
        readingHistory: 'eventId, referenceId, timestamp',
        personalNotes: 'noteId, targetType, targetId, trackId, updatedAt',
      })
      .upgrade(async (tx) => {
        // Non-destructive upgrade: label pre-remediation v1 certificates while keeping all snapshots immutable.
        await tx
          .table('certificates')
          .toCollection()
          .modify((cert: CertificateRecord) => {
            if (!cert.validationPolicyVersion) {
              cert.validationPolicyVersion = '1.0.0-rc.1-legacy';
              cert.legacyNote =
                cert.legacyNote ??
                'Issued under v1.0.0-rc.1 baseline validation prior to rc.2 academic remediation.';
            }
          });
      });
  }
}

export const db = new CompetencyDeskDB();

export async function getStorageStats(): Promise<{
  usageBytes: number;
  quotaBytes: number;
  persisted: boolean;
}> {
  let usageBytes = 0;
  let quotaBytes = 0;
  let persisted = false;
  try {
    if (navigator.storage?.estimate) {
      const est = await navigator.storage.estimate();
      usageBytes = est.usage ?? 0;
      quotaBytes = est.quota ?? 0;
    }
    if (navigator.storage?.persisted) {
      persisted = await navigator.storage.persisted();
    }
  } catch {
    // Graceful fallback when storage manager is restricted
  }
  return { usageBytes, quotaBytes, persisted };
}

export async function requestPersistentStorage(): Promise<boolean> {
  try {
    if (navigator.storage?.persist) {
      return await navigator.storage.persist();
    }
  } catch {
    // Ignore
  }
  return false;
}
