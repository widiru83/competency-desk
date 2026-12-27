export type Language = 'en' | 'id';
export type ThemeMode = 'light' | 'dark' | 'system';

export type TrackCategory =
  | 'Official Certification Preparation'
  | 'Professional Certificate Curriculum'
  | 'Independent Professional Assessment'
  | 'Academic Curriculum Assessment'
  | 'Executive Competency Assessment'
  | 'Legacy Certification Learning'
  | 'Cross-Domain Assessment';

export type TrackDevelopmentStatus =
  | 'AVAILABLE'
  | 'IN_DEVELOPMENT'
  | 'LEGACY_RETIRED';

export type VerificationStatus =
  | 'Officially Verified'
  | 'Academically Supported'
  | 'Internal Instructional Design'
  | 'Pending Verification'
  | 'Superseded'
  | 'Retired';

export type AccessClassification = 'PUBLIC_FREE' | 'MEMBER_ACCESS' | 'RESTRICTED_PURCHASE';

export type SourceClassification =
  | 'EXAM_BLUEPRINT'
  | 'BODY_OF_KNOWLEDGE'
  | 'PUBLIC_STANDARD'
  | 'PRACTICE_GUIDE'
  | 'ETHICS_CODE'
  | 'ACADEMIC_TEXT';

export type PublicationWorkflowState =
  | 'draft'
  | 'structurally_validated'
  | 'reference_verified'
  | 'content_alignment_reviewed'
  | 'independently_reviewed'
  | 'practice_preview'
  | 'assessment_eligible'
  | 'requires_revision'
  | 'quarantined'
  | 'superseded';

export interface ReferenceCatalogEntry {
  referenceId: string;
  exactTitle: string;
  authorOrOrg: string;
  publisher: string;
  publicationYear: number;
  frameworkEdition: string;
  version: string;
  officialUrl?: string;
  freeAlternativeUrl?: string;
  doi?: string | null;
  isbn?: string | null;
  sourceClassification: SourceClassification;
  accessClassification: AccessClassification;
  accessNote: BilingualText;
  jurisdiction?: string;
  effectiveDate: string;
  verificationDate: string;
  verificationStatus: VerificationStatus;
  supersessionStatus: 'CURRENT' | 'SUPERSEDED' | 'HISTORICAL';
  licenseInfo: string;
  framework: string;
  academicLevel: 'Professional' | 'Undergraduate' | 'Graduate' | 'Doctoral' | 'Cross-Domain';
  relatedTrackIds: string[];
  competencies: string[];
  educationalSummary: BilingualText;
  recommendedNextReferenceIds?: string[];
}

export interface QuestionReferenceMapping {
  referenceId: string;
  classification: 'primary' | 'supplementary';
  sourceRole: 'BLUEPRINT_COVERAGE' | 'SUBSTANTIVE_JUSTIFICATION' | 'METHODOLOGY_STANDARD';
  relevantChapter: string;
  relevantSection: string;
  verifiedClause: string | null;
  verifiedPage: string | null;
  supportedClaim: BilingualText;
  relevanceExplanation: BilingualText;
  learningObjectiveAlignment: string;
}

export interface MathBreakdown {
  knownVariables: BilingualText;
  requiredResult: BilingualText;
  formula: string;
  variableDefinitions: BilingualText;
  calculationSteps: BilingualText;
  unitConversions: BilingualText;
  assumptions: BilingualText;
  finalResult: BilingualText;
  interpretation: BilingualText;
  formulaReferenceId: string;
}

export type CompetencyLevel = 1 | 2 | 3 | 4 | 5;

export interface BilingualText {
  en: string;
  id: string;
}

export interface BlueprintDomain {
  key: string;
  label: BilingualText;
  weightPct: number; // 0 when official weights are not published
  officialWeightPublished: boolean;
  tasksCount?: number;
}

export interface ExamBlueprint {
  trackId: string;
  blueprintVersion: string;
  effectiveDate: string;
  officialQuestionCount: number;
  scoredQuestionCount: number;
  pretestQuestionCount: number;
  officialDurationMinutes: number;
  officialPassNote: BilingualText;
  passingRuleType: 'OFFICIAL_THRESHOLD' | 'SCALED_PSYCHOMETRIC_PRACTICE' | 'INTERNAL_ASSESSMENT';
  officialPassPct?: number;
  domains: BlueprintDomain[];
  sourceTitle: string;
  sourceUrl?: string;
  verificationStatus: VerificationStatus;
}

export interface CatalogTrack {
  number: number; // 1..200
  trackId: string;
  groupCode: string; // A..U
  groupName: BilingualText;
  name: BilingualText;
  provider: string;
  category: TrackCategory;
  status: TrackDevelopmentStatus;
  retirementNote?: BilingualText;
  isPilot: boolean;
  blueprint: ExamBlueprint;
  questionCountAvailable: number;
  questionCountValidated: number;
  reviewStatus: 'NOT_STARTED' | 'IN_PROGRESS' | 'STRUCTURALLY_VERIFIED' | 'ACADEMICALLY_REVIEWED';
  empiricalStatus: 'PENDING_EMPIRICAL_VALIDATION' | 'VALIDATED';
  packageId?: string;
  packageVersion?: string;
}

export type BloomLevel =
  | 'Remember'
  | 'Understand'
  | 'Apply'
  | 'Analyze'
  | 'Evaluate'
  | 'Synthesize';

export type QuestionType =
  | 'conceptual'
  | 'situational_judgment'
  | 'complex_case'
  | 'analytical'
  | 'expert_judgment'
  | 'multiple_response';

export type DifficultyTier = 'foundation' | 'practitioner' | 'advanced' | 'professional' | 'mastery';

export interface QuestionOption {
  id: string; // stable e.g. 'opt_1'
  text: BilingualText;
  distractorRationale: BilingualText;
}

export interface QuestionItem {
  id: string; // stable unique ID e.g. 'PMP-0001'
  version: string;
  trackId: string;
  domainKey: string;
  subdomain: string;
  learningObjective: string;
  competency: string;
  level: CompetencyLevel;
  difficulty: DifficultyTier;
  bloomLevel: BloomLevel;
  questionType: QuestionType;
  scenarioFamily: string;
  decisionProblem: string;
  reasoningPattern: string;
  isParameterizedVariant: boolean;
  isMath: boolean;
  stem: BilingualText;
  options: QuestionOption[];
  correctOptionIds: string[]; // 1 for single choice, 2+ for multiple_response
  explanation: BilingualText;
  formula?: string;
  calculationSteps?: BilingualText;
  assumptions?: BilingualText;
  referenceTitle: string;
  referenceVersion: string;
  referenceSection: string;
  referenceUrl?: string;
  referenceMappings?: QuestionReferenceMapping[];
  furtherReadingIds?: string[];
  relatedLearningObjectives?: string[];
  relatedQuestionIds?: string[];
  underlyingConcept?: BilingualText;
  professionalPrinciple?: BilingualText;
  realWorldApplication?: BilingualText;
  commonMisconceptions?: BilingualText;
  mathBreakdown?: MathBreakdown;
  authoringStatus: 'DRAFT' | 'AUTHORED';
  reviewStatus: 'PENDING_REVIEW' | 'INDEPENDENTLY_REVIEWED' | 'ACADEMICALLY_REVIEWED';
  validationStatus: 'STRUCTURALLY_VALIDATED' | 'EMPIRICALLY_VALIDATED';
  publicationState?: PublicationWorkflowState;
  structuralStatus?: 'PASS' | 'FAIL';
  referenceVerificationStatus?: 'VERIFIED_METADATA' | 'MISSING' | 'UNVERIFIED';
  contentAlignmentStatus?: 'REVIEWED_INTERNAL' | 'NEEDS_REVISION' | 'PENDING';
  independentReviewStatus?: 'PENDING_INDEPENDENT_REVIEW' | 'INDEPENDENTLY_REVIEWED';
  empiricalValidationStatus?: 'PENDING_EMPIRICAL_VALIDATION' | 'EMPIRICALLY_VALIDATED';
}

export type PackageStatus =
  | 'available'
  | 'downloading'
  | 'installed'
  | 'update_available'
  | 'updating'
  | 'corrupted'
  | 'incompatible'
  | 'archived'
  | 'in_development';

export interface QuestionPackageManifest {
  packageId: string;
  trackId: string;
  version: string;
  publishedAt: string;
  blueprintVersion: string;
  effectiveDate: string;
  learningObjectivesCount: number;
  domainDistribution: Record<string, number>;
  availableQuestionCount: number;
  validatedQuestionCount: number;
  countByDifficulty: Record<DifficultyTier, number>;
  countByType: Record<string, number>;
  countByLevel: Record<string, number>;
  contentReviewStatus: string;
  compressedSizeBytes: number;
  uncompressedSizeBytes: number;
  sha256: string;
  uncompressedSha256?: string;
  requiredAppVersion: string;
  languages: Language[];
  downloadPath: string;
  updateHistory: Array<{ version: string; date: string; summary: string }>;
}

export interface InstalledPackageRecord {
  packageId: string;
  trackId: string;
  version: string;
  status: PackageStatus;
  sha256: string;
  installedAt: string;
  sizeBytes: number;
  questionCount: number;
  manifest: QuestionPackageManifest;
}

export interface UserProfile {
  profileId: string;
  displayName: string;
  currentRole: string;
  targetRole: string;
  preferredLanguage: Language;
  learningInterests: string[];
  createdAt: string;
  updatedAt: string;
}

export type ConfidenceRating = 'guessing' | 'low' | 'medium' | 'high';

export type ExamMode =
  | 'quick_practice'
  | 'official_simulation'
  | 'level_assessment'
  | 'custom_exam'
  | 'full_bank'
  | 'domain_focus'
  | 'learning_objective_focus'
  | 'study_mode'
  | 'retake_incorrect'
  | 'retake_flagged'
  | 'weak_domain_training'
  | 'unseen_only'
  | 'expert_challenge'
  | 'formula_practice';

export interface ExamIntegrityTelemetry {
  tabSwitches: number;
  windowBlurs: number;
  copyAttempts: number;
  printAttempts: number;
  devtoolsShortcuts: number;
  contextMenuBlocks: number;
  lastAlertAt?: string;
}

export interface ExamSessionRecord {
  sessionId: string;
  trackId: string;
  trackName: BilingualText;
  packageVersion: string;
  mode: ExamMode;
  timed: boolean;
  level?: CompetencyLevel;
  certificateEligible: boolean;
  isStudyMode: boolean;
  includePretest: boolean;
  domainFilter: string;
  questionIds: string[];
  optionOrderMap: Record<string, string[]>;
  pretestMap: Record<string, boolean>;
  answers: Record<string, string[]>;
  confidence: Record<string, ConfidenceRating>;
  flags: Record<string, boolean>;
  strikes: Record<string, Record<string, boolean>>;
  questionTimesMs: Record<string, number>;
  currentIndex: number;
  totalMs: number;
  remainingMs: number;
  startedAt: string;
  updatedAt: string;
  paused: boolean;
  status: 'active' | 'completed' | 'abandoned';
  integrityTelemetry?: ExamIntegrityTelemetry;
}

export interface DomainResultRecord {
  id: string;
  resultId: string;
  trackId: string;
  domainKey: string;
  domainLabel: BilingualText;
  targetWeightPct: number;
  totalItems: number;
  correctItems: number;
  accuracyPct: number;
  timeSpentMs: number;
}

export interface ExamResultRecord {
  resultId: string;
  sessionId: string;
  trackId: string;
  trackTitleSnapshot: BilingualText;
  recipientNameSnapshot: string;
  packageVersion: string;
  blueprintVersion: string;
  mode: ExamMode;
  level?: CompetencyLevel;
  certificateEligible: boolean;
  passed?: boolean;
  passingThresholdPct?: number;
  totalQuestions: number;
  scoredQuestions: number;
  pretestQuestions: number;
  correctAll: number;
  scoredCorrect: number;
  wrongAll: number;
  unansweredAll: number;
  flaggedCount: number;
  scoredPct: number;
  rawPct: number;
  durationSecondsUsed: number;
  durationSecondsConfigured: number;
  timedOut: boolean;
  domainResults: DomainResultRecord[];
  answersSnapshot: Record<string, string[]>;
  confidenceSnapshot: Record<string, ConfidenceRating>;
  integrityTelemetry?: ExamIntegrityTelemetry;
  completedAt: string;
}

export interface CertificateRecord {
  certificateId: string;
  resultId: string;
  trackId: string;
  trackCategory: TrackCategory;
  assessmentTitle: BilingualText;
  competencyDomain: string;
  recipientName: string;
  level: CompetencyLevel;
  scorePct: number;
  correctAnswers: number;
  totalQuestions: number;
  examDate: string;
  achievementDate: string;
  durationSeconds: number;
  assessmentVersion: string;
  packageVersion: string;
  issuerName: string;
  productName: string;
  localIntegrityHash: string;
  theme: CertificateTheme;
  assessmentModeVersion?: string;
  validationPolicyVersion?: string;
  legacyNote?: string;
  createdAt: string;
}

export interface ReadingListRecord {
  id: string; // `${referenceId}` or `question:${questionId}`
  referenceId: string;
  trackId?: string;
  sourceQuestionId?: string;
  status: 'unread' | 'reading' | 'read';
  savedAt: string;
  readAt?: string;
}

export interface ReadingHistoryRecord {
  eventId: string;
  referenceId: string;
  action: 'VIEWED' | 'MARKED_READ' | 'SAVED';
  timestamp: string;
}

export interface PersonalNoteRecord {
  noteId: string; // `ref:${referenceId}` or `q:${questionId}`
  targetType: 'reference' | 'question';
  targetId: string;
  trackId?: string;
  content: string;
  updatedAt: string;
}

export type CertificateTheme =
  | 'executive-classic'
  | 'modern-professional'
  | 'minimal-white'
  | 'dark-prestige'
  | 'academic-heritage';

export interface QuestionExposureRecord {
  questionId: string;
  trackId: string;
  attempts: number;
  firstAttemptCorrect: boolean;
  lastAttemptCorrect: boolean;
  lastConfidence?: ConfidenceRating;
  incorrectConfidentCount: number;
  lastSeenAt: string;
}

export interface SpacedRepetitionRecord {
  questionId: string;
  trackId: string;
  repetition: number;
  intervalDays: number;
  easeFactor: number;
  nextReviewAt: string;
  lastReviewedAt: string;
}

export interface LearningHistoryEvent {
  eventId: string;
  trackId: string;
  type: 'EXAM_COMPLETED' | 'PACKAGE_INSTALLED' | 'CERTIFICATE_ISSUED' | 'CASE_COMPLETED';
  title: string;
  detail: string;
  timestamp: string;
}

export interface CompetencyMasteryLevel {
  level: 0 | 1 | 2 | 3 | 4 | 5;
  label: string;
}
