import QRCode from 'qrcode';
import {
  APP_PUBLIC_URL,
  CERTIFICATE_LEVEL_NAMES,
  formatCertificateDate,
} from './certificateService';
import type { CertificateRecord, Language } from '../types/domain';

export type SocialCardPreset = 'square' | 'portrait' | 'story' | 'landscape';

export const SOCIAL_PRESET_SPECS: Record<
  SocialCardPreset,
  { width: number; height: number; label: { en: string; id: string }; platforms: string }
> = {
  square: {
    width: 1080,
    height: 1080,
    label: { en: 'Square (1080 × 1080)', id: 'Persegi (1080 × 1080)' },
    platforms: 'Instagram Feed · LinkedIn · Facebook',
  },
  portrait: {
    width: 1080,
    height: 1350,
    label: { en: 'Portrait Feed (1080 × 1350)', id: 'Potret Feed (1080 × 1350)' },
    platforms: 'Instagram Portrait · Threads',
  },
  story: {
    width: 1080,
    height: 1920,
    label: { en: 'Vertical Story (1080 × 1920)', id: 'Story Vertikal (1080 × 1920)' },
    platforms: 'Instagram Stories · WhatsApp Status',
  },
  landscape: {
    width: 1200,
    height: 627,
    label: { en: 'Landscape Link (1200 × 627)', id: 'Lanskap (1200 × 627)' },
    platforms: 'LinkedIn · X · Facebook',
  },
};

export interface SocialPrivacyConfig {
  showFullName: boolean;
  showInitialsOnly: boolean;
  showScore: boolean;
  showDate: boolean;
  showCertificateId: boolean;
  includeQr: boolean;
}

export const DEFAULT_SOCIAL_PRIVACY: SocialPrivacyConfig = {
  showFullName: false,
  showInitialsOnly: true,
  showScore: false,
  showDate: true,
  showCertificateId: false,
  includeQr: true,
};

export function toNameInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'Learner';
  return parts.map((p) => `${p[0]!.toUpperCase()}.`).join(' ');
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const out: string[] = [];
  let line = '';
  for (const w of words) {
    const t = line ? `${line} ${w}` : w;
    if (ctx.measureText(t).width > maxW && line) {
      out.push(line);
      line = w;
    } else {
      line = t;
    }
  }
  if (line) out.push(line);
  return out;
}

export async function renderSocialCardBlob(
  cert: CertificateRecord,
  options: {
    lang: Language;
    preset: SocialCardPreset;
    privacy: SocialPrivacyConfig;
    format?: 'png' | 'jpeg';
  }
): Promise<Blob> {
  const spec = SOCIAL_PRESET_SPECS[options.preset];
  const { width, height } = spec;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D unavailable.');

  // Executive deep navy gradient backdrop
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, '#070f1d');
  grad.addColorStop(0.55, '#0f2342');
  grad.addColorStop(1, '#102d4f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Accent grid glow arcs
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.22)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(width * 0.88, height * 0.14, Math.min(width, height) * 0.28, 0, Math.PI * 2);
  ctx.stroke();

  const pad = options.preset === 'landscape' ? 56 : 82;
  ctx.strokeStyle = 'rgba(197, 155, 71, 0.65)';
  ctx.lineWidth = 2;
  ctx.strokeRect(pad, pad, width - pad * 2, height - pad * 2);

  const isWide = options.preset === 'landscape';
  const maxTextW = isWide ? width - pad * 2 - 220 : width - pad * 2 - 90;
  const leftX = pad + 48;
  let y = pad + (isWide ? 70 : 110);

  // Brand tag
  ctx.fillStyle = '#e5c158';
  ctx.font = `700 ${isWide ? 22 : 28}px system-ui, -apple-system, sans-serif`;
  ctx.textAlign = 'left';
  ctx.fillText(
    options.lang === 'id' ? 'PENCAPAIAN ASESMEN INDEPENDEN' : 'ACHIEVEMENT UNLOCKED · INDEPENDENT ASSESSMENT',
    leftX,
    y
  );
  y += isWide ? 48 : 68;

  // Recipient identity per privacy selection
  let displayPerson = '';
  if (options.privacy.showFullName) {
    displayPerson = cert.recipientName;
  } else if (options.privacy.showInitialsOnly) {
    displayPerson = toNameInitials(cert.recipientName);
  }
  if (displayPerson) {
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 ${isWide ? 36 : 48}px Georgia, serif`;
    for (const ln of wrapLines(ctx, displayPerson, maxTextW).slice(0, 2)) {
      ctx.fillText(ln, leftX, y);
      y += isWide ? 42 : 56;
    }
    y += 10;
  }

  // Assessment Name
  const titleText = cert.assessmentTitle[options.lang];
  ctx.fillStyle = '#e2e8f0';
  ctx.font = `600 ${isWide ? 30 : 42}px system-ui, -apple-system, sans-serif`;
  for (const ln of wrapLines(ctx, titleText, maxTextW).slice(0, 3)) {
    ctx.fillText(ln, leftX, y);
    y += isWide ? 38 : 54;
  }
  y += isWide ? 18 : 34;

  // Level badge
  const lvlLabel = CERTIFICATE_LEVEL_NAMES[cert.level][options.lang].toUpperCase();
  ctx.font = `700 ${isWide ? 24 : 30}px system-ui, sans-serif`;
  const badgeW = Math.min(maxTextW, ctx.measureText(lvlLabel).width + 52);
  ctx.fillStyle = '#1d4ed8';
  ctx.fillRect(leftX, y - (isWide ? 26 : 32), badgeW, isWide ? 44 : 54);
  ctx.fillStyle = '#ffffff';
  ctx.fillText(lvlLabel, leftX + 26, y + (isWide ? 4 : 6));
  y += isWide ? 60 : 96;

  // Score (only when explicitly enabled)
  if (options.privacy.showScore) {
    ctx.fillStyle = '#34d399';
    ctx.font = `800 ${isWide ? 56 : 86}px system-ui, sans-serif`;
    ctx.fillText(`${cert.scorePct.toFixed(1)}%`, leftX, y);
    y += isWide ? 46 : 74;
  }

  // Optional Date / Cert ID
  const metaParts: string[] = [];
  if (options.privacy.showDate) metaParts.push(formatCertificateDate(cert.achievementDate, options.lang));
  if (options.privacy.showCertificateId) metaParts.push(cert.certificateId);
  if (metaParts.length > 0) {
    ctx.fillStyle = '#94a3b8';
    ctx.font = `500 ${isWide ? 20 : 25}px system-ui, sans-serif`;
    ctx.fillText(metaParts.join('  ·  '), leftX, y);
  }

  // Footer
  const footerY = height - pad - 44;
  ctx.fillStyle = '#f8fafc';
  ctx.font = `700 ${isWide ? 24 : 30}px system-ui, sans-serif`;
  ctx.fillText('Competency Desk  ·  Widiru Studio', leftX, footerY - 30);
  ctx.fillStyle = '#94a3b8';
  ctx.font = `400 ${isWide ? 18 : 22}px system-ui, sans-serif`;
  ctx.fillText(
    options.lang === 'id' ? 'Belajar. Berlatih. Menguasai. · Bukan sertifikasi resmi eksternal' : 'Learn. Practice. Master. · Independent practice assessment',
    leftX,
    footerY
  );

  // Optional non-PII QR code
  if (options.privacy.includeQr) {
    try {
      const qrSize = isWide ? 120 : 148;
      const qrDataUrl = await QRCode.toDataURL(APP_PUBLIC_URL, {
        width: qrSize,
        margin: 1,
        color: { dark: '#0f172a', light: '#ffffff' },
      });
      await new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => {
          const qx = width - pad - qrSize - 32;
          const qy = height - pad - qrSize - 32;
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(qx - 4, qy - 4, qrSize + 8, qrSize + 8);
          ctx.drawImage(img, qx, qy, qrSize, qrSize);
          resolve();
        };
        img.onerror = () => resolve();
        img.src = qrDataUrl;
      });
    } catch {
      // ignore offline
    }
  }

  const mime = options.format === 'jpeg' ? 'image/jpeg' : 'image/png';
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('Failed to render social card'))),
      mime,
      0.94
    );
  });
}

export function generateSocialCaption(
  cert: CertificateRecord,
  options: {
    lang: Language;
    tone: 'professional' | 'personal';
    length: 'short' | 'detailed';
    includeScore: boolean;
  }
): string {
  const title = cert.assessmentTitle[options.lang];
  const levelName = CERTIFICATE_LEVEL_NAMES[cert.level][options.lang];
  const scoreClause = options.includeScore
    ? options.lang === 'id'
      ? ` dengan skor ${cert.scorePct.toFixed(1)}%`
      : ` with a score of ${cert.scorePct.toFixed(1)}%`
    : '';
  const tagSlug = cert.trackId.replace(/[^A-Za-z0-9]/g, '');

  if (options.lang === 'id') {
    if (options.length === 'short') {
      return `Saya telah menyelesaikan asesmen latihan independen ${title} (${levelName})${scoreClause} melalui Competency Desk by Widiru Studio.\n\nBelajar. Berlatih. Menguasai.\n${APP_PUBLIC_URL}\n\n#CompetencyDesk #WidiruStudio #${tagSlug}`;
    }
    return options.tone === 'professional'
      ? `Dengan senang hati saya membagikan penyelesaian asesmen latihan independen ${title} (${levelName})${scoreClause} di Competency Desk by Widiru Studio.\n\nAsesmen terstruktur ini menjadi bagian dari pembelajaran berkelanjutan untuk memperkuat penguasaan konsep, pengambilan keputusan berbasis bukti, dan kesiapan profesional.\n\nBelajar. Berlatih. Menguasai.\n${APP_PUBLIC_URL}\n\n#CompetencyDesk #WidiruStudio #PengembanganKompetensi #ContinuousLearning #${tagSlug}`
      : `Satu langkah maju dalam perjalanan belajar saya: menyelesaikan ${title} (${levelName})${scoreClause} di Competency Desk by Widiru Studio.\n\nTerima kasih telah terus bertumbuh—semua materi latihan dan asesmen tersedia gratis secara offline tanpa login.\n\nBelajar. Berlatih. Menguasai.\n${APP_PUBLIC_URL}\n\n#CompetencyDesk #WidiruStudio #BelajarTerus #${tagSlug}`;
  }

  if (options.length === 'short') {
    return `Completed the independent ${title} (${levelName})${scoreClause} on Competency Desk by Widiru Studio.\n\nLearn. Practice. Master.\n${APP_PUBLIC_URL}\n\n#CompetencyDesk #WidiruStudio #${tagSlug}`;
  }
  return options.tone === 'professional'
    ? `I'm pleased to share that I have completed the independent ${title} (${levelName})${scoreClause} through Competency Desk by Widiru Studio.\n\nThis structured practice assessment supports continuous learning in domain judgment, evidence-based decision-making, and professional capability building.\n\nLearn. Practice. Master.\n${APP_PUBLIC_URL}\n\n#CompetencyDesk #WidiruStudio #ContinuousLearning #ProfessionalDevelopment #${tagSlug}`
    : `Happy to share a personal learning milestone: completed ${title} (${levelName})${scoreClause} on Competency Desk by Widiru Studio!\n\nKeeping skills sharp with free, offline-first practice assessments and competency tracking.\n\nLearn. Practice. Master.\n${APP_PUBLIC_URL}\n\n#CompetencyDesk #WidiruStudio #LifelongLearning #${tagSlug}`;
}

export function canNativeShareFiles(blob: Blob, filename: string): boolean {
  if (typeof navigator === 'undefined' || !navigator.share || !navigator.canShare) return false;
  try {
    const file = new File([blob], filename, { type: blob.type });
    return navigator.canShare({ files: [file] });
  } catch {
    return false;
  }
}

export async function nativeShareCardFile(
  blob: Blob,
  filename: string,
  title: string,
  text: string
): Promise<boolean> {
  if (!canNativeShareFiles(blob, filename)) return false;
  const file = new File([blob], filename, { type: blob.type });
  await navigator.share({ title, text, files: [file] });
  return true;
}
