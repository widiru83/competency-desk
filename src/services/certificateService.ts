import QRCode from 'qrcode';
import { sha256Hex } from '../security/crypto';
import type {
  BilingualText,
  CertificateRecord,
  CertificateTheme,
  CompetencyLevel,
  Language,
} from '../types/domain';

export const APP_PUBLIC_URL = 'https://widiru83.github.io/competency-desk/';

export const CERTIFICATE_LEVEL_NAMES: Record<CompetencyLevel, BilingualText> = {
  1: { en: 'Level 1 — Foundation', id: 'Level 1 — Fondasi' },
  2: { en: 'Level 2 — Practitioner', id: 'Level 2 — Praktisi' },
  3: { en: 'Level 3 — Advanced', id: 'Level 3 — Lanjut (Advanced)' },
  4: { en: 'Level 4 — Professional', id: 'Level 4 — Profesional' },
  5: { en: 'Level 5 — Mastery', id: 'Level 5 — Penguasaan Strategis' },
};

export const CERTIFICATE_THEMES: Record<
  CertificateTheme,
  {
    name: BilingualText;
    bg: string;
    cardBg: string;
    border: string;
    accent: string;
    text: string;
    muted: string;
  }
> = {
  'executive-classic': {
    name: { en: 'Executive Classic', id: 'Klasik Eksekutif' },
    bg: '#f8f6f0',
    cardBg: '#fffdf7',
    border: '#0f2744',
    accent: '#b48a3e',
    text: '#0f172a',
    muted: '#475569',
  },
  'modern-professional': {
    name: { en: 'Modern Professional', id: 'Profesional Modern' },
    bg: '#f1f5f9',
    cardBg: '#ffffff',
    border: '#1d4ed8',
    accent: '#0f2744',
    text: '#0f172a',
    muted: '#475569',
  },
  'minimal-white': {
    name: { en: 'Minimal White', id: 'Putih Minimalis' },
    bg: '#ffffff',
    cardBg: '#ffffff',
    border: '#1e293b',
    accent: '#64748b',
    text: '#0f172a',
    muted: '#475569',
  },
  'dark-prestige': {
    name: { en: 'Dark Prestige', id: 'Prestise Gelap' },
    bg: '#09111f',
    cardBg: '#0f1a2e',
    border: '#c59b47',
    accent: '#eab308',
    text: '#f8fafc',
    muted: '#cbd5e1',
  },
  'academic-heritage': {
    name: { en: 'Academic Heritage', id: 'Warisan Akademik' },
    bg: '#f5f2ea',
    cardBg: '#fbf9f3',
    border: '#1e3a5f',
    accent: '#047857',
    text: '#111827',
    muted: '#374151',
  },
};

export const CERTIFICATE_DISCLAIMER: BilingualText = {
  en: 'Independent Practice Assessment — Certificate of Achievement. This document recognizes successful completion of an independent Competency Desk assessment. It is not an official certification, academic degree, professional license, or endorsement issued by any referenced certification provider, university, or accreditation body.',
  id: 'Asesmen Latihan Independen — Sertifikat Pencapaian. Dokumen ini mengakui penyelesaian asesmen independen Competency Desk. Dokumen ini bukan sertifikasi resmi, gelar akademik, lisensi profesi, atau pengesahan dari penyedia sertifikasi, universitas, atau lembaga akreditasi mana pun yang dirujuk.',
};

export async function verifyCertificateIntegrity(cert: CertificateRecord): Promise<boolean> {
  const payload = JSON.stringify({
    certificateId: cert.certificateId,
    recipientName: cert.recipientName,
    trackId: cert.trackId,
    level: cert.level,
    scorePct: cert.scorePct,
    examDate: cert.examDate,
    packageVersion: cert.packageVersion,
    resultId: cert.resultId,
  });
  const computed = await sha256Hex(payload);
  return computed === cert.localIntegrityHash;
}

export function formatCertificateDate(iso: string, lang: Language): string {
  try {
    return new Intl.DateTimeFormat(lang === 'id' ? 'id-ID' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/**
 * Draws an original non-color-reliant geometric level emblem directly on Canvas 2D:
 * Level 1 = 1 ring + circle dot; Level 2 = 2 rings + hexagon; Level 3 = octagon + 3 stars;
 * Level 4 = 12-point seal + 4 stars; Level 5 = ornate double 16-point laurel seal + 5 stars.
 */
function drawCanvasLevelEmblem(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  level: CompetencyLevel,
  borderColor: string,
  accentColor: string,
  textColor: string
) {
  ctx.save();
  ctx.translate(cx, cy);

  // Outer polygon / rosette vertices based on level
  const points = level === 1 ? 0 : level === 2 ? 6 : level === 3 ? 8 : level === 4 ? 12 : 16;
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = Math.max(3, radius * 0.06);

  if (points === 0) {
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const r = i % 2 === 0 ? radius : radius * (level >= 4 ? 0.86 : 0.91);
      const a = (i * Math.PI) / points - Math.PI / 2;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.stroke();
  }

  ctx.strokeStyle = borderColor;
  ctx.lineWidth = Math.max(2, radius * 0.04);
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.72, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = accentColor;
  ctx.font = `700 ${Math.round(radius * 0.44)}px system-ui, -apple-system, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`L${level}`, 0, -radius * 0.08);

  // Level chevrons / pips below Lx so visual distinction works in monochrome
  ctx.fillStyle = textColor;
  const pipCount = level;
  const spacing = radius * 0.24;
  const startX = -((pipCount - 1) * spacing) / 2;
  for (let i = 0; i < pipCount; i++) {
    ctx.beginPath();
    ctx.arc(startX + i * spacing, radius * 0.34, Math.max(2.5, radius * 0.065), 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export async function renderCertificateCanvas(
  cert: CertificateRecord,
  options: {
    lang: Language;
    theme?: CertificateTheme;
    orientation?: 'landscape' | 'portrait';
    widthPx?: number;
    includeQr?: boolean;
  }
): Promise<HTMLCanvasElement> {
  const orientation = options.orientation ?? 'landscape';
  const themeKey = options.theme ?? cert.theme ?? 'executive-classic';
  const palette = CERTIFICATE_THEMES[themeKey];

  // Default full print resolution 3508x2480 at 300 DPI A4 landscape
  const width = options.widthPx ?? (orientation === 'landscape' ? 3508 : 2480);
  const height =
    orientation === 'landscape' ? Math.round((width * 2480) / 3508) : Math.round((width * 3508) / 2480);

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D unavailable.');

  const scale = width / (orientation === 'landscape' ? 1754 : 1240);

  // Background
  ctx.fillStyle = palette.bg;
  ctx.fillRect(0, 0, width, height);

  const pad = Math.round(52 * scale);
  ctx.fillStyle = palette.cardBg;
  ctx.fillRect(pad, pad, width - pad * 2, height - pad * 2);

  // Double border frame
  ctx.strokeStyle = palette.border;
  ctx.lineWidth = Math.max(3, 6 * scale);
  ctx.strokeRect(pad, pad, width - pad * 2, height - pad * 2);

  const innerPad = Math.round(74 * scale);
  ctx.strokeStyle = palette.accent;
  ctx.lineWidth = Math.max(1.5, 2.5 * scale);
  ctx.strokeRect(innerPad, innerPad, width - innerPad * 2, height - innerPad * 2);

  // Subtle geometric corner accents
  ctx.fillStyle = palette.accent;
  const corner = Math.round(20 * scale);
  const corners: Array<[number, number]> = [
    [innerPad, innerPad],
    [width - innerPad - corner, innerPad],
    [innerPad, height - innerPad - corner],
    [width - innerPad - corner, height - innerPad - corner],
  ];
  for (const [cxPos, cyPos] of corners) {
    ctx.fillRect(cxPos, cyPos, corner, corner);
  }

  // Subtle center watermark
  ctx.save();
  ctx.globalAlpha = themeKey === 'dark-prestige' ? 0.05 : 0.04;
  ctx.fillStyle = palette.border;
  ctx.font = `700 ${Math.round(92 * scale)}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.translate(width / 2, height / 2);
  ctx.rotate(-0.22);
  ctx.fillText('COMPETENCY DESK · WIDIRU STUDIO', 0, 0);
  ctx.restore();

  const cx = width / 2;
  const contentMaxW = width - Math.round(280 * scale);
  let y = Math.round(145 * scale);

  // Top Issuer Header
  ctx.fillStyle = palette.accent;
  ctx.font = `700 ${Math.round(24 * scale)}px system-ui, -apple-system, sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillText('WIDIRU STUDIO  ·  COMPETENCY DESK', cx, y);
  y += Math.round(64 * scale);

  // Title
  ctx.fillStyle = palette.border;
  ctx.font = `700 ${Math.round(56 * scale)}px Georgia, 'Times New Roman', serif`;
  ctx.fillText(
    options.lang === 'id' ? 'SERTIFIKAT PENCAPAIAN' : 'CERTIFICATE OF ACHIEVEMENT',
    cx,
    y
  );
  y += Math.round(42 * scale);

  // Decorative rule
  ctx.strokeStyle = palette.accent;
  ctx.lineWidth = Math.max(2, 3 * scale);
  ctx.beginPath();
  ctx.moveTo(cx - Math.round(220 * scale), y);
  ctx.lineTo(cx + Math.round(220 * scale), y);
  ctx.stroke();
  y += Math.round(58 * scale);

  // Subtitle
  ctx.fillStyle = palette.muted;
  ctx.font = `500 ${Math.round(22 * scale)}px system-ui, -apple-system, sans-serif`;
  ctx.fillText(
    options.lang === 'id'
      ? 'Dengan bangga diberikan kepada'
      : 'This independent assessment certificate is proudly presented to',
    cx,
    y
  );
  y += Math.round(74 * scale);

  // Recipient Name (auto-fit & multi-line safe)
  let nameSize = Math.round(64 * scale);
  ctx.font = `700 ${nameSize}px Georgia, 'Times New Roman', serif`;
  while (ctx.measureText(cert.recipientName).width > contentMaxW && nameSize > Math.round(32 * scale)) {
    nameSize -= Math.round(4 * scale);
    ctx.font = `700 ${nameSize}px Georgia, 'Times New Roman', serif`;
  }
  ctx.fillStyle = palette.text;
  const nameLines = wrapCanvasText(ctx, cert.recipientName, contentMaxW);
  for (const nLine of nameLines.slice(0, 2)) {
    ctx.fillText(nLine, cx, y);
    y += Math.round(nameSize * 1.15);
  }
  y += Math.round(14 * scale);

  // Narrative
  ctx.fillStyle = palette.muted;
  ctx.font = `400 ${Math.round(22 * scale)}px system-ui, -apple-system, sans-serif`;
  ctx.fillText(
    options.lang === 'id'
      ? 'Atas keberhasilan menyelesaikan asesmen kompetensi independen pada bidang'
      : 'For successfully demonstrating competency in the independent assessment',
    cx,
    y
  );
  y += Math.round(56 * scale);

  // Assessment Title
  const assessmentTitle = cert.assessmentTitle[options.lang];
  ctx.fillStyle = palette.text;
  ctx.font = `700 ${Math.round(34 * scale)}px system-ui, -apple-system, sans-serif`;
  for (const tLine of wrapCanvasText(ctx, assessmentTitle, contentMaxW).slice(0, 2)) {
    ctx.fillText(tLine, cx, y);
    y += Math.round(42 * scale);
  }
  y += Math.round(12 * scale);

  // Level Badge Pill
  const lvlText = CERTIFICATE_LEVEL_NAMES[cert.level][options.lang].toUpperCase();
  ctx.font = `700 ${Math.round(22 * scale)}px system-ui, -apple-system, sans-serif`;
  const pillW = Math.min(contentMaxW, ctx.measureText(lvlText).width + Math.round(72 * scale));
  const pillH = Math.round(48 * scale);
  ctx.fillStyle = palette.border;
  ctx.fillRect(cx - pillW / 2, y - Math.round(32 * scale), pillW, pillH);
  ctx.fillStyle = '#ffffff';
  ctx.fillText(lvlText, cx, y);
  y += Math.round(82 * scale);

  // Emblem + Key Metrics Grid
  const emblemR = Math.round(62 * scale);
  drawCanvasLevelEmblem(
    ctx,
    orientation === 'landscape' ? Math.round(260 * scale) : cx,
    orientation === 'landscape' ? y + Math.round(30 * scale) : y + Math.round(30 * scale),
    emblemR,
    cert.level,
    palette.border,
    palette.accent,
    palette.text
  );

  const metricsY = orientation === 'landscape' ? y + Math.round(12 * scale) : y + Math.round(145 * scale);
  const colPositions =
    orientation === 'landscape'
      ? [Math.round(560 * scale), Math.round(877 * scale), Math.round(1194 * scale), Math.round(1490 * scale)]
      : [Math.round(260 * scale), Math.round(520 * scale), Math.round(780 * scale), Math.round(1010 * scale)];

  const formattedDate = formatCertificateDate(cert.achievementDate, options.lang);
  const cols = [
    {
      label: options.lang === 'id' ? 'Skor' : 'Score',
      value: `${cert.scorePct.toFixed(1)}% (${cert.correctAnswers}/${cert.totalQuestions})`,
    },
    {
      label: options.lang === 'id' ? 'Tanggal' : 'Assessment Date',
      value: formattedDate,
    },
    {
      label: options.lang === 'id' ? 'Versi Paket' : 'Package / Blueprint',
      value: `v${cert.packageVersion} · ${cert.assessmentVersion}`,
    },
    {
      label: options.lang === 'id' ? 'ID Sertifikat Lokal' : 'Local Certificate ID',
      value: cert.certificateId,
    },
  ];

  cols.forEach((col, i) => {
    const xPos = colPositions[i]!;
    ctx.textAlign = 'center';
    ctx.fillStyle = palette.muted;
    ctx.font = `600 ${Math.round(15 * scale)}px system-ui, -apple-system, sans-serif`;
    ctx.fillText(col.label.toUpperCase(), xPos, metricsY);
    ctx.fillStyle = palette.text;
    ctx.font = `700 ${Math.round(18 * scale)}px system-ui, -apple-system, sans-serif`;
    const wrapped = wrapCanvasText(ctx, col.value, Math.round(255 * scale));
    wrapped.slice(0, 2).forEach((ln, li) => {
      ctx.fillText(ln, xPos, metricsY + Math.round((28 + li * 22) * scale));
    });
  });

  // Optional QR Code to public Competency Desk product landing URL (contains zero PII)
  if (options.includeQr !== false) {
    try {
      const qrDataUrl = await QRCode.toDataURL(APP_PUBLIC_URL, {
        width: Math.round(120 * scale),
        margin: 1,
        color: { dark: '#0f172a', light: '#ffffff' },
      });
      await new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => {
          const qrSize = Math.round(108 * scale);
          const qx = width - pad - Math.round(148 * scale);
          const qy = height - pad - Math.round(170 * scale);
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(qx - 4, qy - 4, qrSize + 8, qrSize + 8);
          ctx.drawImage(img, qx, qy, qrSize, qrSize);
          ctx.fillStyle = palette.muted;
          ctx.font = `500 ${Math.round(11 * scale)}px system-ui, sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText('Competency Desk', qx + qrSize / 2, qy + qrSize + Math.round(16 * scale));
          resolve();
        };
        img.onerror = () => resolve();
        img.src = qrDataUrl;
      });
    } catch {
      // Offline fallback cleanly skips QR if canvas image decode unavailable
    }
  }

  // Signature / Issuer block + Local Integrity Footer + Mandatory Disclaimer
  const footerY = height - pad - Math.round(125 * scale);
  ctx.textAlign = 'left';
  ctx.fillStyle = palette.text;
  ctx.font = `700 ${Math.round(20 * scale)}px Georgia, serif`;
  ctx.fillText('Widiru Studio — Competency Desk', innerPad + Math.round(48 * scale), footerY);
  ctx.fillStyle = palette.muted;
  ctx.font = `400 ${Math.round(14 * scale)}px monospace`;
  ctx.fillText(
    `Local Integrity SHA-256: ${cert.localIntegrityHash.slice(0, 24)}...`,
    innerPad + Math.round(48 * scale),
    footerY + Math.round(24 * scale)
  );

  // Disclaimer strip at bottom
  ctx.fillStyle = palette.muted;
  ctx.font = `400 ${Math.round(13.5 * scale)}px system-ui, -apple-system, sans-serif`;
  const discLines = wrapCanvasText(
    ctx,
    CERTIFICATE_DISCLAIMER[options.lang],
    width - innerPad * 2 - Math.round(220 * scale)
  );
  discLines.slice(0, 3).forEach((ln, idx) => {
    ctx.fillText(ln, innerPad + Math.round(48 * scale), footerY + Math.round((56 + idx * 17) * scale));
  });

  return canvas;
}

export async function exportCertificatePngBlob(
  cert: CertificateRecord,
  options: {
    lang: Language;
    theme?: CertificateTheme;
    orientation?: 'landscape' | 'portrait';
    widthPx?: number;
  }
): Promise<Blob> {
  const canvas = await renderCertificateCanvas(cert, options);
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Failed to encode certificate PNG blob.'));
    }, 'image/png');
  });
}

export async function exportCertificatePdfBlob(
  cert: CertificateRecord,
  options: {
    lang: Language;
    theme?: CertificateTheme;
    orientation?: 'landscape' | 'portrait';
  }
): Promise<Blob> {
  const orientation = options.orientation ?? 'landscape';
  const canvas = await renderCertificateCanvas(cert, {
    ...options,
    widthPx: orientation === 'landscape' ? 2338 : 1654,
  });
  const dataUrl = canvas.toDataURL('image/png');
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({
    orientation,
    unit: 'mm',
    format: 'a4',
    compress: true,
  });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  doc.addImage(dataUrl, 'PNG', 0, 0, pageW, pageH, undefined, 'FAST');
  return doc.output('blob');
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
