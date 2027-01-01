import React from 'react';
import { STUDY_MATERIALS } from '../data/studyMaterials';
import type { Language } from '../types/domain';

export const DEEP_CURATED_TRACK_IDS = new Set<string>([
  'PMP',
  'PSM-II',
  'CISSP',
  'SENIOR-BA',
  'STRATEGIC-COMM',
  'PBJ-LKPP-L1',
  'UU-PDP-DPO',
  'TAX-BREVET-AB',
  'KANBAN-PRO-PK1',
  'PSM-I',
  'CAPM',
  'PMI-ACP',
  'BNSP-PM',
  'BSMR-BANK-RISK',
  'BNSP-K3-HSE',
  'PROMPT-AI-WORKPLACE',
  'AWS-SAA-C03',
  'K8S-TERRAFORM-DEVOPS',
  'COMPTIA-SEC-PLUS',
  'MS-PL-300',
  'AZURE-AZ-104',
  'EXCEL-SQL-MODELING',
  'PSPO-I',
  'PRINCE2-FOUNDATION',
  'ISACA-CISM',
  'ISC2-CC',
  'IIBA-CBAP',
  'GOOGLE-DA',
  'UIUX-PRODUCT-DESIGN',
  'DIGITAL-MKT-ANALYTICS',
  'BASIC-CHIP',
  'ANTIVIRUS-EDR',
  'BLOCKCHAIN',
  'CRYPTOGRAPHY',
  'AI-ENG',
  'AGENTIC-AI',
  'ISACA-CISA',
  'ISO-27001-LA',
  'PSPO-II',
  'PSM-III',
  'PMI-RMP',
  'PRINCE2-PRACTITIONER',
  'DAMA-CDMP',
  'ISC2-CCSP',
  'PgMP',
  'PfMP',
  'PMI-SP',
  'PMI-PBA',
  'ISACA-CRISC',
  'COMPTIA-CYSA-PLUS',
  'GOOGLE-CYBERSEC',
  'MS-SC-900',
  'DATA-ENG',
  'MLOPS-LLMOPS',
  'SCM',
  'ORG-CHANGE-MGMT',
  'PMI-CP',
  'PMI-PMOCP',
  'PMI-CPMAI',
  'ISC2-SSCP',
  'ISO-27001-FOUND',
  'ISO-27001-LI',
  'CYBERSEC-MGR',
  'IIBA-ECBA',
  'IIBA-CCBA',
  'PMO-PRACTITIONER',
  'ERM',
  'GRC',
  'PROC-FUND',
  'STRAT-PROC',
  'CONTRACT-MGMT',
  'ENT-INFOSEC',
  'IIBA-AAC',
  'MS-BA-CERT',
]);

export function isDeepCuratedTrack(trackId: string): boolean {
  return DEEP_CURATED_TRACK_IDS.has(trackId);
}

const GUIDE_ID_BY_TRACK = new Map<string, string>(
  STUDY_MATERIALS.map((mat) => [mat.trackId, mat.id])
);

export function getStudyGuideIdForTrack(trackId: string): string | undefined {
  return GUIDE_ID_BY_TRACK.get(trackId);
}

interface TrackMaturityBadgeProps {
  trackId: string;
  lang: Language;
}

export const TrackMaturityBadge: React.FC<TrackMaturityBadgeProps> = ({ trackId, lang }) => {
  const curated = isDeepCuratedTrack(trackId);
  return (
    <span
      data-testid={`maturity-badge-${trackId}`}
      title={
        curated
          ? lang === 'id'
            ? '74 jalur terkurasi mendalam tanpa duplikasi template atau referensi berlebih; tetap menunggu tinjauan SME independen.'
            : 'Deep-curated track with zero template repetition or copied section labels; pending independent human SME review.'
          : lang === 'id'
            ? 'Paket disusun dari draf template terstruktur; variasi pengecoh dan kedalaman soal disempurnakan bertahap.'
            : 'Built from structured template draft; distractor variety and depth are refined progressively.'
      }
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
        curated
          ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200'
          : 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200'
      }`}
    >
      {curated
        ? lang === 'id'
          ? 'Kurasi Mendalam — Practice Preview'
          : 'Deep-Curated — Practice Preview'
        : lang === 'id'
          ? 'Draft Template — penyempurnaan bertahap'
          : 'Template Draft — refinement in progress'}
    </span>
  );
};
