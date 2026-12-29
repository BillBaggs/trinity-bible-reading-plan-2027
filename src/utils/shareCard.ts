export interface ShareCardStats {
  totalRead: number;
  totalChapters: number;
  totalPercent: number;
  booksCompleted: number;
  totalBooks: number;
  daysCompleted: number;
  totalDays: number;
  weeksCompleted: number;
  totalWeeks: number;
  currentStreak: number;
  bestStreak: number;
}

export function buildProgressTextSummary(stats: ShareCardStats): string {
  const pct =
    stats.totalPercent < 10 && stats.totalPercent > 0
      ? stats.totalPercent.toFixed(1)
      : Math.round(stats.totalPercent);
  const streakLine =
    stats.currentStreak > 0
      ? `\nStreak: ${stats.currentStreak} day${stats.currentStreak === 1 ? '' : 's'} (best: ${stats.bestStreak})`
      : '';
  return [
    'Trinity Cambridge Church — 2027 Bible Reading Plan',
    `Progress: ${pct}% (${stats.totalRead.toLocaleString()} / ${stats.totalChapters.toLocaleString()} chapters)`,
    `Books completed: ${stats.booksCompleted} / ${stats.totalBooks}`,
    `Weeks completed: ${stats.weeksCompleted} / ${stats.totalWeeks}${streakLine}`,
    '"Open my eyes, that I may behold wondrous things out of your law." — Psalm 119:18 (ESV)',
  ].join('\n');
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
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

export async function renderShareCardBlob(stats: ShareCardStats): Promise<Blob | null> {
  try {
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }
  } catch {
    // ignore
  }

  const size = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Brand blue gradient background
  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#125F89');
  grad.addColorStop(1, '#0C4361');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle decorative arcs
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.04)';
  ctx.beginPath();
  ctx.arc(960, 120, 290, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(110, 960, 260, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Subtle outer gold frame inset
  ctx.strokeStyle = 'rgba(198,175,125,0.38)';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 44, 44, size - 88, size - 88, 36);
  ctx.stroke();

  // Top Trinity mark + header
  const markImg = await loadImage(`${import.meta.env.BASE_URL}icon-maskable-512.png`);
  if (markImg) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(136, 134, 44, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(markImg, 84, 82, 104, 104);
    ctx.restore();
  }

  ctx.textAlign = 'left';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 38px "Montserrat", sans-serif';
  ctx.fillText('Trinity Bible Reading Plan', 202, 128);

  ctx.fillStyle = 'rgba(255,255,255,0.84)';
  ctx.font = 'italic 500 26px "Source Serif 4", Georgia, serif';
  ctx.fillText('The whole Bible through the church year · 2027', 202, 166);

  // Progress Ring
  const cx = size / 2;
  const cy = 415;
  const r = 152;

  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 26;
  ctx.stroke();

  const fraction = Math.max(0, Math.min(1, stats.totalPercent / 100));
  if (fraction > 0) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + fraction * Math.PI * 2);
    ctx.strokeStyle = '#C6AF7D';
    ctx.lineWidth = 26;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  const pctStr =
    stats.totalPercent < 10 && stats.totalPercent > 0
      ? `${stats.totalPercent.toFixed(1)}%`
      : `${Math.round(stats.totalPercent)}%`;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 84px "Montserrat", sans-serif';
  ctx.fillText(pctStr, cx, cy + 20);
  ctx.fillStyle = '#C6AF7D';
  ctx.font = '700 22px "Montserrat", sans-serif';
  ctx.fillText('COMPLETE', cx, cy + 62);

  // 4 Stat Tiles
  const tiles = [
    { value: stats.totalRead.toLocaleString(), label: `of ${stats.totalChapters.toLocaleString()} chapters` },
    { value: `${stats.booksCompleted}`, label: `of ${stats.totalBooks} books` },
    { value: `${stats.weeksCompleted}`, label: `of ${stats.totalWeeks} weeks` },
    {
      value: `${stats.currentStreak}`,
      label: stats.currentStreak === 1 ? 'day streak' : 'day streak',
    },
  ];
  const tileW = 212;
  const tileH = 128;
  const gap = 22;
  const totalW = tileW * 4 + gap * 3;
  const startX = (size - totalW) / 2;
  const tileY = 632;

  tiles.forEach((tile, idx) => {
    const x = startX + idx * (tileW + gap);
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    drawRoundedRect(ctx, x, tileY, tileW, tileH, 22);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.fillStyle = idx === 1 ? '#C6AF7D' : '#FFFFFF';
    ctx.font = '900 46px "Montserrat", sans-serif';
    ctx.fillText(tile.value, x + tileW / 2, tileY + 62);

    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    ctx.font = '600 18px "Montserrat", sans-serif';
    ctx.fillText(tile.label, x + tileW / 2, tileY + 98);
  });

  // Gold divider
  ctx.fillStyle = '#C6AF7D';
  drawRoundedRect(ctx, cx - 90, 822, 180, 5, 2.5);
  ctx.fill();

  // Scripture quote
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(255,255,255,0.95)';
  ctx.font = 'italic 500 32px "Source Serif 4", Georgia, serif';
  ctx.fillText('“Open my eyes, that I may behold', cx, 892);
  ctx.fillText('wondrous things out of your law.”', cx, 934);
  ctx.fillStyle = '#C6AF7D';
  ctx.font = '600 21px "Montserrat", sans-serif';
  ctx.fillText('PSALM 119:18 (ESV)', cx, 982);

  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
}
