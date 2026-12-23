import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  BookmarkPlus,
  Check,
  ExternalLink,
  Lightbulb,
  AlertTriangle,
  Compass,
  StickyNote,
  Calculator,
  Play,
  Radar,
  Star,
} from 'lucide-react';
import { db } from '../database/db';
import { formatReferenceLabel, getReferenceEntry } from '../data/referenceCatalog';
import { TrackReviewModal } from './TrackReviewModal';
import { generateUuid } from '../security/crypto';
import { useAppStore } from '../stores/appStore';
import type { QuestionItem } from '../types/domain';

interface Props {
  question: QuestionItem;
  onPracticeRelated?: (questionIds: string[]) => void;
}

export const QuestionLearningPanel: React.FC<Props> = ({ question, onPracticeRelated }) => {
  const { settings } = useAppStore();
  const lang = settings.language;
  const navigate = useNavigate();

  const [savedPrimary, setSavedPrimary] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);

  const primaryMapping = question.referenceMappings?.find((m) => m.classification === 'primary') ?? question.referenceMappings?.[0];
  const primaryRef = primaryMapping ? getReferenceEntry(primaryMapping.referenceId) : undefined;

  useEffect(() => {
    void (async () => {
      const [existingNote, existingRead] = await Promise.all([
        db.personalNotes.get(`q:${question.id}`),
        primaryRef ? db.readingList.get(primaryRef.referenceId) : Promise.resolve(undefined),
      ]);
      setNoteText(existingNote?.content ?? '');
      setSavedPrimary(Boolean(existingRead));
      setNoteSaved(false);
    })();
  }, [question.id, primaryRef?.referenceId]);

  const handleSaveToReadingList = async () => {
    if (!primaryRef) return;
    const now = new Date().toISOString();
    await db.readingList.put({
      id: primaryRef.referenceId,
      referenceId: primaryRef.referenceId,
      trackId: question.trackId,
      sourceQuestionId: question.id,
      status: 'unread',
      savedAt: now,
    });
    await db.readingHistory.put({
      eventId: `RH-${generateUuid()}`,
      referenceId: primaryRef.referenceId,
      action: 'SAVED',
      timestamp: now,
    });
    setSavedPrimary(true);
  };

  const handleSaveNote = async () => {
    await db.personalNotes.put({
      noteId: `q:${question.id}`,
      targetType: 'question',
      targetId: question.id,
      trackId: question.trackId,
      content: noteText.trim(),
      updatedAt: new Date().toISOString(),
    });
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 2000);
  };

  const relatedIds = question.relatedQuestionIds ?? [];
  const relatedLos = question.relatedLearningObjectives ?? [question.learningObjective];
  const furtherRefs = (question.furtherReadingIds ?? [])
    .map((id) => getReferenceEntry(id))
    .filter((r): r is NonNullable<typeof r> => Boolean(r));

  return (
    <div className="mt-4 space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-700 dark:bg-slate-800/60">
      {/* 1 & 2: Detailed Explanation */}
      <div>
        <div className="mb-1 flex flex-wrap items-center justify-between gap-2 font-bold text-slate-900 dark:text-white">
          <span className="inline-flex items-center gap-1.5">
            <Lightbulb className="h-4 w-4 text-amber-600" />
            {lang === 'id' ? 'Penjelasan Mendalam & Kunci Jawaban' : 'Detailed Answer Explanation'}
          </span>
          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-900 dark:bg-amber-950 dark:text-amber-200">
            {question.independentReviewStatus === 'INDEPENDENTLY_REVIEWED'
              ? 'Independently Reviewed'
              : 'Preview Practice · Pending Independent SME Review'}
          </span>
        </div>
        <p className="leading-relaxed text-slate-800 dark:text-slate-100">{question.explanation[lang]}</p>
      </div>

      {/* 3: Individual Option Rationales */}
      <div className="space-y-1.5 rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
        <div className="font-bold text-slate-700 uppercase dark:text-slate-300">
          {lang === 'id' ? 'Analisis Setiap Opsi Jawaban' : 'Option-by-Option Rationale'}
        </div>
        {question.options.map((opt) => {
          const isKey = question.correctOptionIds.includes(opt.id);
          const cleanRationale = opt.distractorRationale[lang].replace(
            /^(?:(?:✓|✗)?\s*(?:Correct|Benar|Incorrect|Salah)\s*:\s*)+/i,
            ''
          );
          return (
            <div
              key={opt.id}
              className={`rounded-md px-2.5 py-1.5 ${
                isKey
                  ? 'bg-emerald-50 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-200'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              <span className="font-semibold">
                {isKey ? (lang === 'id' ? '✓ Benar: ' : '✓ Correct: ') : lang === 'id' ? '✗ Salah: ' : '✗ Incorrect: '}
              </span>
              <span>{cleanRationale}</span>
            </div>
          );
        })}
      </div>

      {/* 4–7: Concept, Principle, Application, Misconceptions */}
      <div className="grid gap-3 md:grid-cols-2">
        {question.underlyingConcept && (
          <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
            <div className="font-bold text-emerald-800 dark:text-emerald-300">
              {lang === 'id' ? 'Konsep Dasar' : 'Underlying Concept'}
            </div>
            <p className="mt-1 text-slate-700 dark:text-slate-300">{question.underlyingConcept[lang]}</p>
          </div>
        )}
        {question.professionalPrinciple && (
          <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
            <div className="font-bold text-emerald-800 dark:text-emerald-300">
              {lang === 'id' ? 'Prinsip Profesional' : 'Relevant Professional Principle'}
            </div>
            <p className="mt-1 text-slate-700 dark:text-slate-300">{question.professionalPrinciple[lang]}</p>
          </div>
        )}
        {question.realWorldApplication && (
          <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
            <div className="font-bold text-slate-800 dark:text-slate-200">
              {lang === 'id' ? 'Penerapan Dunia Nyata' : 'Real-World Application'}
            </div>
            <p className="mt-1 text-slate-700 dark:text-slate-300">{question.realWorldApplication[lang]}</p>
          </div>
        )}
        {question.commonMisconceptions && (
          <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 dark:border-amber-800 dark:bg-amber-950/30">
            <div className="flex items-center gap-1 font-bold text-amber-900 dark:text-amber-200">
              <AlertTriangle className="h-3.5 w-3.5" />
              {lang === 'id' ? 'Miskonsepsi Umum' : 'Common Misconceptions'}
            </div>
            <p className="mt-1 text-amber-950 dark:text-amber-200">{question.commonMisconceptions[lang]}</p>
          </div>
        )}
      </div>

      {/* Mathematical 10-Field Breakdown when applicable */}
      {question.isMath && question.mathBreakdown && (
        <div className="space-y-2 rounded-lg border border-emerald-200 bg-emerald-50/60 p-3 dark:border-emerald-900 dark:bg-emerald-950/30">
          <div className="flex items-center gap-1.5 font-bold text-emerald-950 dark:text-emerald-200">
            <Calculator className="h-4 w-4" />
            {lang === 'id' ? 'Rincian Penyelesaian Kuantitatif' : 'Structured Quantitative Breakdown'}
          </div>
          <div className="rounded bg-slate-900 px-3 py-1.5 font-mono text-xs font-bold text-emerald-300">
            {question.mathBreakdown.formula}
          </div>
          <div className="grid gap-2 text-[11px] sm:grid-cols-2">
            <div><strong>Known:</strong> {question.mathBreakdown.knownVariables[lang]}</div>
            <div><strong>Required:</strong> {question.mathBreakdown.requiredResult[lang]}</div>
            <div><strong>Variables:</strong> {question.mathBreakdown.variableDefinitions[lang]}</div>
            <div><strong>Units:</strong> {question.mathBreakdown.unitConversions[lang]}</div>
            <div className="sm:col-span-2"><strong>Steps:</strong> {question.mathBreakdown.calculationSteps[lang]}</div>
            <div className="sm:col-span-2"><strong>Assumptions:</strong> {question.mathBreakdown.assumptions[lang]}</div>
            <div><strong>Result:</strong> <span className="font-bold text-emerald-700 dark:text-emerald-300">{question.mathBreakdown.finalResult[lang]}</span></div>
            <div><strong>Formula Ref:</strong> {question.mathBreakdown.formulaReferenceId}</div>
          </div>
        </div>
      )}

      {/* 8 & 9: Traceable Official References & Further Reading */}
      <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
        <div className="font-bold text-slate-800 uppercase dark:text-slate-200">
          {lang === 'id' ? 'Referensi Resmi & Sumber Terpisah' : 'Verified Official & Substantive References'}
        </div>
        {question.referenceMappings && question.referenceMappings.length > 0 ? (
          <ul className="space-y-2.5">
            {question.referenceMappings.map((rm, idx) => {
              const entry = getReferenceEntry(rm.referenceId);
              const refHref = entry?.freeAlternativeUrl || entry?.officialUrl || question.referenceUrl;
              return (
                <li key={`${rm.referenceId}-${idx}`} className="border-b border-slate-100 pb-2.5 last:border-b-0 last:pb-0 dark:border-slate-800">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {entry?.exactTitle ?? rm.referenceId}
                      </span>
                      <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        {rm.classification.toUpperCase()}
                      </span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {rm.sourceRole.replace(/_/g, ' ')}
                      </span>
                      {entry && (
                        <span
                          className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                            entry.accessClassification === 'PUBLIC_FREE'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                              : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          }`}
                        >
                          {entry.accessClassification === 'PUBLIC_FREE' ? 'Free Official Resource' : 'Restricted Access'}
                        </span>
                      )}
                    </div>
                    {refHref && (
                      <a
                        href={refHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 hover:bg-emerald-50 dark:bg-slate-800 dark:text-emerald-300"
                      >
                        <ExternalLink className="h-3 w-3" />
                        {lang === 'id' ? 'Buka Sumber' : 'Open Link'}
                      </a>
                    )}
                  </div>
                  <div className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                    {entry ? `${entry.authorOrOrg} · ${entry.frameworkEdition} (${entry.publicationYear}) · ` : ''}
                    Chapter/Domain: {formatReferenceLabel(rm.relevantChapter)} · Section: {formatReferenceLabel(rm.relevantSection)}
                    {rm.verifiedClause ? ` · Clause/Concept: ${rm.verifiedClause}` : ' · Page/Clause: Verified metadata only'}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">{rm.relevanceExplanation[lang]}</div>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="text-slate-600 dark:text-slate-400">
            {question.referenceTitle} ({question.referenceVersion}) — {question.referenceSection}
          </div>
        )}

        {furtherRefs.length > 0 && (
          <div className="pt-1 text-[11px] text-slate-500">
            <strong>{lang === 'id' ? 'Bacaan Lanjutan: ' : 'Further Reading: '}</strong>
            {furtherRefs.map((r) => r.exactTitle).join(' · ')}
          </div>
        )}
      </div>

      {/* 10 & 11: Learning Objectives & Related Practice */}
      <div className="flex flex-wrap gap-2 text-[11px] text-slate-600 dark:text-slate-300">
        <span><strong>LOs:</strong> {relatedLos.join(' | ')}</span>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2 pt-1">
        {(primaryRef?.officialUrl || primaryRef?.freeAlternativeUrl || question.referenceUrl) && (
          <a
            href={primaryRef?.freeAlternativeUrl || primaryRef?.officialUrl || question.referenceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Open Official Source
          </a>
        )}

        <button
          type="button"
          onClick={() =>
            navigate(
              `/knowledge-library?track=${encodeURIComponent(question.trackId)}${primaryRef ? `&ref=${encodeURIComponent(primaryRef.referenceId)}` : ''}`
            )
          }
          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <BookOpen className="h-3.5 w-3.5" />
          Explore References
        </button>

        {primaryRef && (
          <button
            type="button"
            onClick={() => void handleSaveToReadingList()}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {savedPrimary ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <BookmarkPlus className="h-3.5 w-3.5" />}
            {savedPrimary ? 'Saved to Reading List' : 'Save to Reading List'}
          </button>
        )}

        <button
          type="button"
          onClick={() => setNoteOpen(!noteOpen)}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <StickyNote className="h-3.5 w-3.5" />
          Add Personal Note
        </button>

        {relatedIds.length > 0 && (
          <button
            type="button"
            onClick={() => {
              if (onPracticeRelated) onPracticeRelated(relatedIds);
              else navigate(`/exam-simulator?track=${encodeURIComponent(question.trackId)}&specific=${encodeURIComponent(relatedIds.join(','))}`);
            }}
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-1.5 font-semibold text-white hover:bg-emerald-800"
          >
            <Play className="h-3.5 w-3.5" />
            Practice Related ({relatedIds.length})
          </button>
        )}

        <button
          type="button"
          onClick={() => navigate('/competency-matrix')}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <Radar className="h-3.5 w-3.5" />
          Review Competencies
        </button>

        <button
          type="button"
          onClick={() => navigate('/learning-roadmap')}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <Compass className="h-3.5 w-3.5" />
          Roadmap
        </button>

        <button
          type="button"
          data-testid={`rate-question-${question.id}`}
          onClick={() => setReviewModalOpen(true)}
          className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-2.5 py-1.5 font-semibold text-amber-900 hover:bg-amber-100 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-200"
        >
          <Star className="h-3.5 w-3.5" />
          {lang === 'id' ? 'Nilai Soal Ini' : 'Rate Question'}
        </button>
      </div>

      <TrackReviewModal
        open={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        target={{
          trackId: question.trackId,
          trackTitle: question.trackId,
          questionId: question.id,
        }}
      />

      {noteOpen && (
        <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-900">
          <textarea
            rows={3}
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Write your personal study note (stored locally in IndexedDB)..."
            className="w-full rounded-lg border border-slate-300 bg-white p-2 text-xs dark:border-slate-700 dark:bg-slate-950"
          />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void handleSaveNote()}
              className="rounded-lg bg-emerald-700 px-3 py-1.5 font-semibold text-white"
            >
              Save Note
            </button>
            {noteSaved && <span className="text-emerald-700 dark:text-emerald-400">Saved locally</span>}
          </div>
        </div>
      )}
    </div>
  );
};
