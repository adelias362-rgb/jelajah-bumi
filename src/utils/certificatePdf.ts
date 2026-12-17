import { jsPDF } from 'jspdf';
import type { ExplorerCategoryInfo } from '../types/game';

export interface CertificateData {
  studentName: string;
  category: ExplorerCategoryInfo;
  evaluationScore: number;
  badgeCount: number;
  totalBadges: number;
  completedDateText: string;
}

function wrapCenteredText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  startY: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ');
  let line = '';
  let y = startY;

  for (let i = 0; i < words.length; i += 1) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && line) {
      ctx.fillText(line, centerX, y);
      line = words[i];
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, centerX, y);
  }
  return y;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export function formatIndonesianDate(isoString?: string): string {
  const date = isoString ? new Date(isoString) : new Date();
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(date);
  } catch {
    return date.toLocaleDateString('id-ID');
  }
}

export function downloadCertificatePdf(data: CertificateData): void {
  const width = 2480;
  const height = 1754;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Warm Cream-Sky Adventure Backdrop
  const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
  bgGrad.addColorStop(0, '#ecfeff');
  bgGrad.addColorStop(0.45, '#fffbeb');
  bgGrad.addColorStop(1, '#ecfdf5');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle decorative clouds
  const drawCloud = (cx: number, cy: number, scale: number) => {
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
    ctx.beginPath();
    ctx.arc(cx, cy, 48 * scale, 0, Math.PI * 2);
    ctx.arc(cx + 46 * scale, cy - 16 * scale, 56 * scale, 0, Math.PI * 2);
    ctx.arc(cx + 98 * scale, cy, 44 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  drawCloud(280, 270, 1.3);
  drawCloud(2040, 260, 1.25);

  // Soft Nature Silhouette (Mountains, Forest, River) along bottom inside border
  ctx.save();
  ctx.beginPath();
  ctx.rect(86, 86, width - 172, height - 172);
  ctx.clip();

  // Distant Mountains
  ctx.fillStyle = 'rgba(16, 185, 129, 0.12)';
  ctx.beginPath();
  ctx.moveTo(86, height - 120);
  ctx.lineTo(360, height - 420);
  ctx.lineTo(660, height - 190);
  ctx.lineTo(940, height - 380);
  ctx.lineTo(1260, height - 180);
  ctx.lineTo(1640, height - 410);
  ctx.lineTo(1980, height - 200);
  ctx.lineTo(2260, height - 390);
  ctx.lineTo(width - 86, height - 150);
  ctx.lineTo(width - 86, height - 86);
  ctx.lineTo(86, height - 86);
  ctx.closePath();
  ctx.fill();

  // Winding River ribbon
  ctx.strokeStyle = 'rgba(14, 165, 233, 0.22)';
  ctx.lineWidth = 42;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(140, height - 130);
  ctx.bezierCurveTo(680, height - 250, 1180, height - 90, 1780, height - 220);
  ctx.bezierCurveTo(2050, height - 280, 2240, height - 170, 2390, height - 140);
  ctx.stroke();

  // Stylized Trees left & right
  const drawTree = (tx: number, ty: number, s: number) => {
    ctx.fillStyle = 'rgba(120, 53, 15, 0.25)';
    ctx.fillRect(tx - 8 * s, ty, 16 * s, 44 * s);
    ctx.fillStyle = 'rgba(5, 150, 105, 0.24)';
    ctx.beginPath();
    ctx.arc(tx, ty - 14 * s, 34 * s, 0, Math.PI * 2);
    ctx.fill();
  };
  drawTree(200, height - 220, 1.3);
  drawTree(280, height - 200, 1.0);
  drawTree(width - 210, height - 225, 1.3);
  drawTree(width - 295, height - 205, 1.0);
  ctx.restore();

  // 2. Emerald & Golden Frame Borders
  ctx.strokeStyle = '#065f46';
  ctx.lineWidth = 18;
  drawRoundedRect(ctx, 54, 54, width - 108, height - 108, 44);
  ctx.stroke();

  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 8;
  drawRoundedRect(ctx, 84, 84, width - 168, height - 168, 34);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(5, 150, 105, 0.32)';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 106, 106, width - 212, height - 212, 26);
  ctx.stroke();

  // 3. Top Header Banner & App Brand
  drawRoundedRect(ctx, width / 2 - 420, 134, 840, 74, 37);
  ctx.fillStyle = '#065f46';
  ctx.fill();
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = '#fef3c7';
  ctx.font = '800 30px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('JELAJAH BUMI · PETUALANGAN MENGENAL BUMI', width / 2, 172);

  // Left Ornament: Globe Illustration
  const globeX = 270;
  const globeY = 300;
  ctx.save();
  ctx.beginPath();
  ctx.arc(globeX, globeY, 92, 0, Math.PI * 2);
  ctx.fillStyle = '#0284c7';
  ctx.fill();
  ctx.lineWidth = 7;
  ctx.strokeStyle = '#f59e0b';
  ctx.stroke();
  ctx.clip();
  ctx.fillStyle = '#22c55e';
  ctx.beginPath();
  ctx.ellipse(globeX - 28, globeY - 18, 38, 48, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(globeX + 36, globeY + 18, 34, 42, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Right Ornament: Compass Rose Illustration
  const compX = width - 270;
  const compY = 300;
  ctx.save();
  ctx.beginPath();
  ctx.arc(compX, compY, 92, 0, Math.PI * 2);
  ctx.fillStyle = '#fffbeb';
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#d97706';
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(compX, compY - 64);
  ctx.lineTo(compX + 20, compY);
  ctx.lineTo(compX, compY - 12);
  ctx.lineTo(compX - 20, compY);
  ctx.closePath();
  ctx.fillStyle = '#dc2626';
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(compX, compY + 64);
  ctx.lineTo(compX + 20, compY);
  ctx.lineTo(compX, compY + 12);
  ctx.lineTo(compX - 20, compY);
  ctx.closePath();
  ctx.fillStyle = '#0284c7';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(compX, compY, 13, 0, Math.PI * 2);
  ctx.fillStyle = '#f59e0b';
  ctx.fill();
  ctx.restore();

  // 4. Certificate Title
  ctx.fillStyle = '#064e3b';
  ctx.font = '900 72px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SERTIFIKAT PENGHARGAAN', width / 2, 290);

  ctx.fillStyle = '#b45309';
  ctx.font = '900 48px sans-serif';
  ctx.fillText('PENJELAJAH AGUNG BUMI', width / 2, 365);

  // Decorative Gold Divider
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 420, 415);
  ctx.lineTo(width / 2 + 420, 415);
  ctx.stroke();

  // 5. Recipient Block
  ctx.fillStyle = '#475569';
  ctx.font = '700 32px sans-serif';
  ctx.fillText('Diberikan dengan bangga kepada:', width / 2, 485);

  const displayName = data.studentName.trim() || 'Penjelajah Hebat';
  ctx.fillStyle = '#0f172a';
  ctx.font = '900 84px sans-serif';
  ctx.fillText(displayName, width / 2, 588);

  // Name Underline
  ctx.strokeStyle = '#10b981';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 520, 646);
  ctx.lineTo(width / 2 + 520, 646);
  ctx.stroke();

  // 6. Earned Category Pill
  drawRoundedRect(ctx, width / 2 - 430, 686, 860, 86, 26);
  ctx.fillStyle = '#fef3c7';
  ctx.fill();
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 5;
  ctx.stroke();

  ctx.fillStyle = '#92400e';
  ctx.font = '900 36px sans-serif';
  ctx.fillText(`GELAR PENJELAJAH: ${data.category.title}`, width / 2, 730);

  // 7. Completion Description
  ctx.fillStyle = '#334155';
  ctx.font = '600 33px sans-serif';
  wrapCenteredText(
    ctx,
    'Telah berhasil menyelesaikan seluruh lima misi pembelajaran IPAS (Mengenal Wajah Bumi, Perubahan Wajah Bumi, Rahasia di Dalam Bumi, Petualangan Siklus Air, dan Arsitek Bentang Alam) serta menuntaskan Evaluasi Akhir di Puncak Petualangan.',
    width / 2,
    845,
    1820,
    50
  );

  // 8. 3 Metric Cards
  const cardW = 540;
  const cardH = 190;
  const cardY = 1045;
  const gap = 70;
  const startX = (width - (cardW * 3 + gap * 2)) / 2;

  const metrics = [
    {
      label: 'NILAI EVALUASI AKHIR',
      value: `${data.evaluationScore} / 100`,
      bg: '#ecfdf5',
      border: '#34d399',
      valColor: '#065f46',
    },
    {
      label: 'KOLEKSI LENCANA',
      value: `${data.badgeCount} / ${data.totalBadges} Lencana`,
      bg: '#fffbeb',
      border: '#fbbf24',
      valColor: '#92400e',
    },
    {
      label: 'TANGGAL PENYELESAIAN',
      value: data.completedDateText,
      bg: '#f0f9ff',
      border: '#38bdf8',
      valColor: '#075985',
    },
  ];

  metrics.forEach((m, idx) => {
    const cx = startX + idx * (cardW + gap);
    drawRoundedRect(ctx, cx, cardY, cardW, cardH, 28);
    ctx.fillStyle = m.bg;
    ctx.fill();
    ctx.strokeStyle = m.border;
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.fillStyle = '#475569';
    ctx.font = '800 24px sans-serif';
    ctx.fillText(m.label, cx + cardW / 2, cardY + 62);

    ctx.fillStyle = m.valColor;
    ctx.font = idx === 2 ? '900 36px sans-serif' : '900 48px sans-serif';
    ctx.fillText(m.value, cx + cardW / 2, cardY + 126);
  });

  // 9. Laurel Medal Seal (Center Bottom) + Signatures
  const sealX = width / 2;
  const sealY = 1455;
  ctx.save();
  // Laurel Arc
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(sealX, sealY, 108, 0.25 * Math.PI, 0.75 * Math.PI);
  ctx.stroke();
  // Medal circle
  ctx.beginPath();
  ctx.arc(sealX, sealY, 82, 0, Math.PI * 2);
  ctx.fillStyle = '#fbbf24';
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = '#b45309';
  ctx.stroke();
  ctx.fillStyle = '#78350f';
  ctx.font = '900 24px sans-serif';
  ctx.fillText('JELAJAH', sealX, sealY - 14);
  ctx.fillText('BUMI', sealX, sealY + 18);
  ctx.restore();

  // Left & Right Sign-off Blocks
  ctx.textAlign = 'center';
  ctx.fillStyle = '#065f46';
  ctx.font = '800 28px sans-serif';
  ctx.fillText('Media Pembelajaran IPAS Kelas V SD', 540, 1435);
  ctx.fillStyle = '#475569';
  ctx.font = '600 24px sans-serif';
  ctx.fillText('Kurikulum Petualangan Mengenal Bumi', 540, 1480);

  ctx.fillStyle = '#065f46';
  ctx.font = '800 28px sans-serif';
  ctx.fillText('Pemandu Petualangan', width - 540, 1435);
  ctx.fillStyle = '#475569';
  ctx.font = '600 24px sans-serif';
  ctx.fillText('Arka, Luna, dan Bumi', width - 540, 1480);

  // Convert canvas to A4 Landscape PDF
  const imgData = canvas.toDataURL('image/png', 1.0);
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });
  doc.addImage(imgData, 'PNG', 0, 0, 297, 210);

  const safeSlug = displayName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'penjelajah';
  doc.save(`sertifikat-jelajah-bumi-${safeSlug}.pdf`);
}
