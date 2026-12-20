import { db } from '../database/db';
import {
  decryptBackupEnvelope,
  encryptBackupJson,
  safeJsonParse,
  type EncryptedBackupEnvelope,
} from '../security/crypto';

export interface PlainBackupPayload {
  format: 'competency-desk-backup-v1';
  encrypted: false;
  appVersion: string;
  schemaVersion: number;
  exportedAt: string;
  data: {
    userProfile: unknown[];
    applicationSettings: unknown[];
    examSessions: unknown[];
    examResults: unknown[];
    domainResults: unknown[];
    questionExposure: unknown[];
    spacedRepetition: unknown[];
    bookmarks: unknown[];
    learningHistory: unknown[];
    certificates: unknown[];
    studyPlans: unknown[];
    academicAudit: unknown[];
    readingList?: unknown[];
    readingHistory?: unknown[];
    personalNotes?: unknown[];
  };
}

export async function exportLocalBackup(passphrase?: string): Promise<{
  filename: string;
  content: string;
  encrypted: boolean;
}> {
  const payload: PlainBackupPayload = {
    format: 'competency-desk-backup-v1',
    encrypted: false,
    appVersion: '1.0.0-rc.2',
    schemaVersion: 2,
    exportedAt: new Date().toISOString(),
    data: {
      userProfile: await db.userProfile.toArray(),
      applicationSettings: await db.applicationSettings.toArray(),
      examSessions: await db.examSessions.toArray(),
      examResults: await db.examResults.toArray(),
      domainResults: await db.domainResults.toArray(),
      questionExposure: await db.questionExposure.toArray(),
      spacedRepetition: await db.spacedRepetition.toArray(),
      bookmarks: await db.bookmarks.toArray(),
      learningHistory: await db.learningHistory.toArray(),
      certificates: await db.certificates.toArray(),
      studyPlans: await db.studyPlans.toArray(),
      academicAudit: await db.academicAudit.toArray(),
      readingList: await db.readingList.toArray(),
      readingHistory: await db.readingHistory.toArray(),
      personalNotes: await db.personalNotes.toArray(),
    },
  };

  const jsonStr = JSON.stringify(payload, null, 2);
  const dateSlug = new Date().toISOString().slice(0, 10);

  if (passphrase && passphrase.trim().length > 0) {
    const encryptedEnvelope = await encryptBackupJson(jsonStr, passphrase);
    return {
      filename: `competency-desk-backup-${dateSlug}.enc.cdbackup`,
      content: JSON.stringify(encryptedEnvelope, null, 2),
      encrypted: true,
    };
  }

  return {
    filename: `competency-desk-backup-${dateSlug}.json`,
    content: jsonStr,
    encrypted: false,
  };
}

export async function importLocalBackup(
  rawText: string,
  passphrase?: string,
  mode: 'merge' | 'replace' = 'merge'
): Promise<{
  importedResults: number;
  importedCertificates: number;
  importedHistory: number;
}> {
  const parsed = safeJsonParse<PlainBackupPayload | EncryptedBackupEnvelope>(rawText);

  if (!parsed || typeof parsed !== 'object' || parsed.format !== 'competency-desk-backup-v1') {
    throw new Error('Unrecognized backup format. Expected competency-desk-backup-v1.');
  }

  let plainPayload: PlainBackupPayload;
  if (parsed.encrypted) {
    if (!passphrase || passphrase.trim().length === 0) {
      throw new Error('PASSPHRASE_REQUIRED');
    }
    const decryptedText = await decryptBackupEnvelope(parsed, passphrase);
    plainPayload = safeJsonParse<PlainBackupPayload>(decryptedText);
  } else {
    plainPayload = parsed;
  }

  if (!plainPayload.data || typeof plainPayload.data !== 'object') {
    throw new Error('Corrupted backup payload: missing data section.');
  }

  const d = plainPayload.data;

  await db.transaction(
    'rw',
    [
      db.userProfile,
      db.applicationSettings,
      db.examSessions,
      db.examResults,
      db.domainResults,
      db.questionExposure,
      db.spacedRepetition,
      db.bookmarks,
      db.learningHistory,
      db.certificates,
      db.studyPlans,
      db.academicAudit,
      db.readingList,
      db.readingHistory,
      db.personalNotes,
    ],
    async () => {
      if (mode === 'replace') {
        await Promise.all([
          db.userProfile.clear(),
          db.applicationSettings.clear(),
          db.examSessions.clear(),
          db.examResults.clear(),
          db.domainResults.clear(),
          db.questionExposure.clear(),
          db.spacedRepetition.clear(),
          db.bookmarks.clear(),
          db.learningHistory.clear(),
          db.certificates.clear(),
          db.studyPlans.clear(),
          db.academicAudit.clear(),
          db.readingList.clear(),
          db.readingHistory.clear(),
          db.personalNotes.clear(),
        ]);
      }

      if (Array.isArray(d.userProfile) && d.userProfile.length > 0) {
        await db.userProfile.bulkPut(d.userProfile as never[]);
      }
      if (Array.isArray(d.applicationSettings)) {
        await db.applicationSettings.bulkPut(d.applicationSettings as never[]);
      }
      if (Array.isArray(d.examSessions)) {
        await db.examSessions.bulkPut(d.examSessions as never[]);
      }
      if (Array.isArray(d.examResults)) {
        await db.examResults.bulkPut(d.examResults as never[]);
      }
      if (Array.isArray(d.domainResults)) {
        await db.domainResults.bulkPut(d.domainResults as never[]);
      }
      if (Array.isArray(d.questionExposure)) {
        await db.questionExposure.bulkPut(d.questionExposure as never[]);
      }
      if (Array.isArray(d.spacedRepetition)) {
        await db.spacedRepetition.bulkPut(d.spacedRepetition as never[]);
      }
      if (Array.isArray(d.bookmarks)) {
        await db.bookmarks.bulkPut(d.bookmarks as never[]);
      }
      if (Array.isArray(d.learningHistory)) {
        await db.learningHistory.bulkPut(d.learningHistory as never[]);
      }
      if (Array.isArray(d.certificates)) {
        await db.certificates.bulkPut(d.certificates as never[]);
      }
      if (Array.isArray(d.studyPlans)) {
        await db.studyPlans.bulkPut(d.studyPlans as never[]);
      }
      if (Array.isArray(d.academicAudit)) {
        await db.academicAudit.bulkPut(d.academicAudit as never[]);
      }
      if (Array.isArray(d.readingList)) {
        await db.readingList.bulkPut(d.readingList as never[]);
      }
      if (Array.isArray(d.readingHistory)) {
        await db.readingHistory.bulkPut(d.readingHistory as never[]);
      }
      if (Array.isArray(d.personalNotes)) {
        await db.personalNotes.bulkPut(d.personalNotes as never[]);
      }
    }
  );

  return {
    importedResults: Array.isArray(d.examResults) ? d.examResults.length : 0,
    importedCertificates: Array.isArray(d.certificates) ? d.certificates.length : 0,
    importedHistory: Array.isArray(d.learningHistory) ? d.learningHistory.length : 0,
  };
}
