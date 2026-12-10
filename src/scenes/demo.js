// ============================================================
// 《你从未离去 + 终会与你同行 + 伴你成长 + 像小时候一样 +
//   鹿 be free + 勇往直前 + 我还有点小糊涂》串烧 MV
// 全长 105.14 s，7 个镜头，全部对齐 LRC 时间轴
// ============================================================

// ---------------- 星空（固定种子，独立闪烁相位） ----------------
const STARS = (() => {
  const a = []; let s = 20241211;
  const rnd = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  for (let i = 0; i < 170; i++) {
    a.push({ x: rnd() * W, y: rnd() * 660, r: 0.7 + rnd() * 2.5,
      ph: rnd() * TAU, sp: 0.5 + rnd() * 2.1, warm: rnd() > 0.68 });
  }
  return a;
})();

// ---------------- 地形轮廓工具 ----------------
const ridgePts = (base, amp, f1, f2, step) => {
  const p = []; for (let x = -90; x <= W + 90; x += step) {
    p.push([x, base + amp * Math.sin(x / f1) + amp * 0.45 * Math.sin(x / f2 + 1.9)]);
  } return p;
};
const RIDGE_FAR = ridgePts(548, 34, 300, 108, 42);
const RIDGE_MID = ridgePts(646, 26, 214, 79, 34);
const RIDGE_NEAR = ridgePts(742, 20, 170, 63, 30);
const GROUND = 862;

// 手绘松树剪影
function pinePts(x, base, h, w) {
  const p = [[x - w * 0.10, base]];
  const tiers = 3;
  for (let i = 0; i < tiers; i++) {
    const y0 = base - h * (i / tiers), y1 = base - h * ((i + 1) / tiers);
    const w0 = w * (0.52 - 0.14 * i), w1 = w * (0.52 - 0.14 * (i + 1));
    p.push([x - w0, y0], [x - w1 * 0.42, y0 - (y0 - y1) * 0.62], [x - w1, y1]);
  }
  p.push([x, base - h]);
  for (let i = tiers - 1; i >= 0; i--) {
    const y0 = base - h * (i / tiers), y1 = base - h * ((i + 1) / tiers);
    const w0 = w * (0.52 - 0.14 * i), w1 = w * (0.52 - 0.14 * (i + 1));
    p.push([x + w1, y1], [x + w1 * 0.42, y0 - (y0 - y1) * 0.62], [x + w0, y0]);
  }
  p.push([x + w * 0.10, base]);
  return p;
}

function drawWorld(t) {
  if (t < 9.30) shot1(t, 0.00, 9.30);
  else if (t < 22.09) shot2(t, 9.30, 22.09);
  else if (t < 31.50) shot3(t, 22.09, 31.50);
  else if (t < 56.30) shot4(t, 31.50, 56.30);
  else if (t < 72.40) shot5(t, 56.30, 72.40);
  else if (t < 92.00) shot6(t, 72.40, 92.00);
  else shot7(t, 92.00, 105.14);
}

// ============================================================
// 镜头 1  0.00–9.30  「我不再迷茫 / 思念是唯一的行囊 / 有一颗是你的愿望」
// ============================================================
function shot1(t, a, b) {
  const k = seg(t, a, b);
  camBegin(W / 2, 470, 1 + 0.05 * ease(k));

  for (let i = 0; i < 18; i++) {
    const y = -40 + i * 64;
    paint([[-70, y], [W + 70, y - 16], [W + 70, y + 78], [-70, y + 70]],
      { wash: mixCol(PAL.indigo, PAL.night, i / 17), ink: null, fillOp: 148, curv: 0.1, sw: 0 });
  }
  for (let i = 0; i < 7; i++) {
    paint([[-70, -70 + i * 24], [W + 70, -82 + i * 24], [W + 70, -54 + i * 24], [-70, -46 + i * 24]],
      { wash: PAL.night, ink: null, fillOp: 88, curv: 0.1, sw: 0 });
  }

  STARS.forEach((s, i) => {
    boilSeed('s1star' + i);
    const tw = 0.55 + 0.45 * Math.sin(t * s.sp + s.ph);
    const r = s.r * (0.72 + 0.38 * tw);
    const col = s.warm ? PAL.cream : '#E9F3FF';
    paint(ellPts(s.x, s.y, r * 2.7, r * 2.7, 10), { wash: col, ink: null, fillOp: 45 * tw, sw: 0 });
    paint(ellPts(s.x, s.y, r, r, 8), { wash: col, ink: null, fillOp: 105 + 145 * tw, sw: 0 });
  });

  {
    boilSeed('s1wish');
    const cx = 1392, cy = 236;
    const popG = easeOut(seg(t, 2.7, 4.6));
    const R = 5.4 * popG * (1 + 0.09 * Math.sin(t * 1.9));
    for (let i = 5; i >= 1; i--) paint(ellPts(cx, cy, R * 3.1 * i, R * 3.1 * i, 16), { wash: PAL.ochre, ink: null, fillOp: 15, sw: 0 });
    const ray = R * (3.4 + 1.2 * Math.sin(t * 2.2));
    for (let d = 0; d < 4; d++) {
      push(); translate(cx, cy); rotate(d * Math.PI / 2 + t * 0.05);
      paint([[0, -ray], [ray * 0.12, 0], [0, ray], [-ray * 0.12, 0]], { wash: PAL.ochre, ink: null, fillOp: 185 * popG, sw: 0 });
      pop();
    }
    paint(ellPts(cx, cy, R, R, 10), { wash: PAL.ochre, fill: PAL.cream, fillOp: 242 * popG, ink: PAL.ink, sw: 0.9 * popG, curv: 0.4 });
  }

  for (let i = 0; i < 3; i++) {
    boilSeed('s1cloud' + i);
    const dx = ((t * 5 + i * 430) % (W + 720)) - 320, y = 386 + i * 54;
    paint([[dx - 215, y + 12], [dx - 62, y - 9], [dx + 112, y - 3], [dx + 240, y + 15], [dx + 112, y + 31], [dx - 72, y + 27]],
      { wash: PAL.sky, ink: null, fillOp: 24, curv: 0.6, sw: 0 });
  }

  boilSeed('s1rf'); paint([...RIDGE_FAR, [W + 90, H + 60], [-90, H + 60]], { wash: PAL.indigo, ink: null, fillOp: 90, curv: 0.5, sw: 0 });
  inkLine(RIDGE_FAR, 1.5, mixCol(PAL.indigo, PAL.ink, 0.42), 'inkfine', 0.6);
  boilSeed('s1rm'); paint([...RIDGE_MID, [W + 90, H + 60], [-90, H + 60]], { wash: PAL.indigo, ink: null, fillOp: 130, curv: 0.5, sw: 0 });
  inkLine(RIDGE_MID, 2.0, mixCol(PAL.indigo, PAL.ink, 0.6), 'inkfine', 0.6);
  boilSeed('s1rn'); paint([...RIDGE_NEAR, [W + 90, H + 60], [-90, H + 60]], { wash: PAL.night, ink: null, fillOp: 190, curv: 0.5, sw: 0 });
  inkLine(RIDGE_NEAR, 2.4, PAL.ink, 'ink', 0.6);

  {
    boilSeed('s1ground');
    const gp = ridgePts(GROUND, 13, 168, 62, 26);
    paint([...gp, [W + 90, H + 60], [-90, H + 60]], { wash: PAL.night, ink: null, fillOp: 246, curv: 0.4, sw: 0 });
    inkLine(gp, 3.0, PAL.ink, 'ink', 0.7);
  }

  for (let i = 0; i < 44; i++) {
    boilSeed('s1blade' + i);
    const bx = -30 + i * 46, by = GROUND + 16 + 12 * Math.sin(bx / 168);
    const h = 26 + (i % 5) * 9, sway = Math.sin(t * 1.5 + i * 0.68) * 7;
    inkLine([[bx, by], [bx + sway * 0.45, by - h * 0.55], [bx + sway, by - h]], 1.7, mixCol(PAL.night, PAL.ink, 0.6), 'inkfine', 0.8);
  }

  {
    const u = 7.4, px = 618, py = GROUND + 20;
    const br = Math.sin(t * 1.3) * 0.32, sw = Math.sin(t * 0.7) * 1.5;
    paint(ellPts(px, py + 2, u * 3.2, u * 0.5, 18), { wash: PAL.ink, ink: null, fillOp: 62, sw: 0 });
    clawd(px, py, u, { view: 'back', boilKey: 's1hero', dy: br, dx: sw * 0.05, tint: 'blue', tintK: 0.4, noShadow: true });
    boilSeed('s1pack');
    const by = py - u * 9.0 + br * u;
    paint([[px - u * 2.5, by], [px + u * 2.5, by - u * 0.2], [px + u * 2.7, by + u * 2.6], [px - u * 2.3, by + u * 2.8]],
      { wash: PAL.ochre, fill: PAL.clayLt, fillOp: 135, ink: PAL.ink, sw: 1.4, curv: 0.35 });
    inkLine([[px - u * 2.5, by], [px - u * 3.0, by + u * 1.3], [px - u * 2.4, by + u * 1.5]], 1.5, PAL.ink, 'ink', 0.7);
  }

  for (let i = 0; i < 13; i++) {
    boilSeed('s1spark' + i);
    const ph = ((t + i * 0.44) % 2.7) / 2.7;
    paint(ellPts(1230 + Math.sin(i * 2.1) * 150 - ph * 400, 300 + Math.cos(i * 1.7) * 88 + ph * 210, 2.0, 2.0, 8),
      { wash: PAL.ochre, ink: null, fillOp: Math.sin(ph * Math.PI) * 145, sw: 0 });
  }

  camEnd();
}

// ============================================================
// 镜头 2  9.30–22.09  「山风吹耳过 / 这条路多执着 / 头顶繁星在闪烁」
// ============================================================
function shot2(t, a, b) {
  const k = seg(t, a, b);
  camBegin(W / 2 + 60 * ease(k), 520, 1.06 - 0.05 * ease(k));

  for (let i = 0; i < 16; i++) {
    const y = -40 + i * 66;
    paint([[-70, y], [W + 70, y - 16], [W + 70, y + 80], [-70, y + 72]],
      { wash: mixCol(PAL.indigo, PAL.night, i / 15), ink: null, fillOp: 146, curv: 0.1, sw: 0 });
  }
  STARS.forEach((s, i) => {
    boilSeed('s2star' + i);
    const tw = 0.55 + 0.45 * Math.sin(t * s.sp + s.ph);
    paint(ellPts(s.x, s.y * 0.92, s.r * (0.72 + 0.38 * tw), s.r * (0.72 + 0.38 * tw), 8),
      { wash: s.warm ? PAL.cream : '#E9F3FF', ink: null, fillOp: 95 + 140 * tw, sw: 0 });
  });

  boilSeed('s2rf'); paint([...RIDGE_FAR, [W + 90, H + 60], [-90, H + 60]], { wash: PAL.indigo, ink: null, fillOp: 96, curv: 0.5, sw: 0 });
  boilSeed('s2rm'); paint([...RIDGE_MID, [W + 90, H + 60], [-90, H + 60]], { wash: PAL.indigo, ink: null, fillOp: 140, curv: 0.5, sw: 0 });
  inkLine(RIDGE_MID, 2.0, mixCol(PAL.indigo, PAL.ink, 0.6), 'inkfine', 0.6);

  for (let i = 0; i < 7; i++) {
    boilSeed('s2wind' + i);
    const ph = (t * 0.55 + i * 0.3) % 1;
    const y0 = 240 + i * 58 + Math.sin(i * 1.9) * 26;
    const pts = [];
    for (let j = 0; j <= 8; j++) {
      const x = W + 120 - (ph * 1.2 + j * 0.055) * (W + 300);
      pts.push([x, y0 + Math.sin(j * 0.7 + t * 1.4 + i) * 16]);
    }
    inkLine(pts, 1.6, mixCol(PAL.sky, PAL.cream, 0.35), 'inkfine', 0.9);
  }

  for (let layer = 0; layer < 4; layer++) {
    boilSeed('s2grass' + layer);
    const base = 700 + layer * 62;
    const p = [];
    for (let x = -90; x <= W + 90; x += 22) {
      const gust = Math.sin(t * 1.7 + x * 0.0042 + layer * 0.8);
      p.push([x, base + 22 * Math.sin(x / 150 + layer) + 16 * gust]);
    }
    paint([...p, [W + 90, H + 60], [-90, H + 60]],
      { wash: layer < 2 ? PAL.indigo : PAL.night, ink: null, fillOp: 150 + layer * 34, curv: 0.35, sw: 0 });
  }

  for (let i = 0; i < 76; i++) {
    boilSeed('s2bl' + i);
    const row = i % 4;
    const bx = -40 + (i * 29) % (W + 80);
    const by = 716 + row * 62 + 20 * Math.sin(bx / 150 + row);
    const h = 34 + (i % 7) * 11 + row * 12;
    const gust = Math.sin(t * 1.75 + bx * 0.004 + row * 0.9);
    const bent = 0.42 + 0.36 * gust;
    inkLine([[bx, by], [bx + h * 0.34 * bent, by - h * 0.55], [bx + h * 0.78 * bent, by - h * 0.94]],
      1.5 + row * 0.35, mixCol(PAL.night, PAL.ink, 0.5 + row * 0.12), 'inkfine', 0.85);
  }

  {
    const u = 8.0;
    const px = 330 + 300 * ease(k);
    const py = 806 + 14 * Math.sin(px / 150);
    const walk = (t - a) * 1.55;
    paint(ellPts(px, py + 2, u * 3.0, u * 0.48, 18), { wash: PAL.ink, ink: null, fillOp: 58, sw: 0 });
    clawd(px, py, u, {
      view: 'side', walk, boilKey: 's2hero',
      dy: Math.abs(Math.sin(walk * Math.PI)) * 0.22,
      tint: 'blue', tintK: 0.3, noShadow: true, aL: 0.1, aR: -0.25
    });
    boilSeed('s2pack');
    paint(ellPts(px - u * 2.6, py - u * 8.4, u * 1.9, u * 2.3, 14),
      { wash: PAL.ochre, fill: PAL.clayLt, fillOp: 140, ink: PAL.ink, sw: 1.3, curv: 0.4 });
  }

  camEnd();
}

// ============================================================
// 镜头 3  22.09–31.50  「前面有流星坠落 / 怀疑当初的执着」
// ============================================================
function shot3(t, a, b) {
  const k = seg(t, a, b);
  camBegin(W / 2, 430, 1.02 + 0.06 * ease(k));

  for (let i = 0; i < 16; i++) {
    const y = -40 + i * 68;
    paint([[-70, y], [W + 70, y - 14], [W + 70, y + 82], [-70, y + 74]],
      { wash: mixCol(PAL.night, PAL.ink, i / 30), ink: null, fillOp: 172, curv: 0.1, sw: 0 });
  }
  STARS.forEach((s, i) => {
    boilSeed('s3star' + i);
    const tw = 0.55 + 0.45 * Math.sin(t * s.sp + s.ph);
    paint(ellPts(s.x, s.y * 0.86, s.r * (0.7 + 0.4 * tw), s.r * (0.7 + 0.4 * tw), 8),
      { wash: s.warm ? PAL.cream : '#E9F3FF', ink: null, fillOp: 90 + 145 * tw, sw: 0 });
  });

  boilSeed('s3rf'); paint([...RIDGE_FAR, [W + 90, H + 60], [-90, H + 60]], { wash: PAL.night, ink: null, fillOp: 130, curv: 0.5, sw: 0 });
  boilSeed('s3rm'); paint([...RIDGE_MID, [W + 90, H + 60], [-90, H + 60]], { wash: PAL.night, ink: null, fillOp: 190, curv: 0.5, sw: 0 });
  inkLine(RIDGE_MID, 2.4, PAL.ink, 'ink', 0.6);

  const M0 = 22.6, M1 = 27.2;
  if (t > M0 && t < M1 + 1) {
    const g = clamp((t - M0) / (M1 - M0));
    const gx = ease(g);
    const hx = 1560 - 1180 * gx;
    const hy = 120 + 470 * gx;
    const fade = 1 - seg(t, M1 - 0.5, M1 + 0.35);
    for (let i = 0; i < 34; i++) {
      boilSeed('s3tail' + i);
      const q = i / 34;
      const tx = hx + 0.929 * (i * 15) * (0.5 + g);
      const ty = hy - 0.371 * (i * 15) * (0.5 + g);
      const al = (1 - q) * 210 * fade;
      if (al < 3) continue;
      paint(ellPts(tx, ty, 3.4 - q * 2.2, 3.4 - q * 2.2, 8),
        { wash: mixCol(PAL.ochre, PAL.cream, q * 0.7), ink: null, fillOp: al, sw: 0 });
    }
    if (fade > 0.02) {
      boilSeed('s3head');
      for (let i = 3; i >= 1; i--) paint(ellPts(hx, hy, i * 13 * fade, i * 13 * fade, 14), { wash: PAL.ochre, ink: null, fillOp: 34 * fade, sw: 0 });
      paint(ellPts(hx, hy, 6.4 * fade, 6.4 * fade, 12), { wash: PAL.cream, fill: PAL.cream, fillOp: 250 * fade, ink: PAL.ochre, sw: 1.2 * fade });
    }
    for (let i = 0; i < 18; i++) {
      boilSeed('s3debris' + i);
      const seed = Math.sin(i * 37.1) * 0.5 + 0.5;
      const t0 = M0 + seed * 3.4;
      if (t < t0) continue;
      const age = t - t0;
      const dx = 1540 - 1150 * clamp((t0 - M0) / (M1 - M0)) + (seed - 0.5) * 130;
      const dy = 140 + 440 * clamp((t0 - M0) / (M1 - M0)) + age * 62;
      const al = Math.max(0, 1 - age / 1.7) * 170;
      if (al < 4) continue;
      paint(ellPts(dx, dy, 2.2, 2.2, 8), { wash: PAL.ochre, ink: null, fillOp: al, sw: 0 });
    }
  }

  {
    boilSeed('s3ground');
    const gp = ridgePts(806, 12, 172, 66, 26);
    paint([...gp, [W + 90, H + 60], [-90, H + 60]], { wash: PAL.night, ink: null, fillOp: 250, curv: 0.4, sw: 0 });
    inkLine(gp, 3.0, PAL.ink, 'ink', 0.7);
  }
  for (let i = 0; i < 36; i++) {
    boilSeed('s3blade' + i);
    const bx = -30 + i * 56, by = 812 + 11 * Math.sin(bx / 172);
    const h = 24 + (i % 4) * 10, sway = Math.sin(t * 1.6 + i * 0.7) * 8;
    inkLine([[bx, by], [bx + sway * 0.4, by - h * 0.55], [bx + sway, by - h]], 1.6, mixCol(PAL.night, PAL.ink, 0.6), 'inkfine', 0.8);
  }

  {
    const u = 8.4, px = 1010, py = 812;
    const look = ease(seg(t, 22.5, 24.0));
    paint(ellPts(px, py + 2, u * 3.1, u * 0.5, 18), { wash: PAL.ink, ink: null, fillOp: 62, sw: 0 });
    clawd(px, py, u, {
      view: 'side', boilKey: 's3hero',
      dy: -0.15 * look, rot: -0.045 * look,
      tint: 'blue', tintK: 0.32, noShadow: true,
      aL: 0.16, aR: -0.1 + 0.5 * look
    });
  }

  camEnd();
}

// ============================================================
// 镜头 4  31.50-56.30  「穿过这森林 / 看变化的四季 / 冲上湛蓝的天际 / 随太阳升起」
// 全片最亮：夜 -> 黎明 -> 白天，森林四季
// ============================================================
function shot4(t, a, b) {
  const k = seg(t, a, b);
  const dawn = ease(seg(k, 0.08, 0.50));
  const day = ease(seg(k, 0.42, 0.80));
  camBegin(W / 2, 520 - 70 * ease(seg(k, 0.45, 1)), 1.0 + 0.06 * ease(k));

  const skyTop = mixCol(mixCol(PAL.night, PAL.rose, dawn * 0.8), PAL.sky, day);
  const skyBot = mixCol(mixCol(PAL.indigo, PAL.ochre, dawn * 0.9), PAL.cream, day * 0.85);
  for (let i = 0; i < 16; i++) {
    const y = -40 + i * 70, q = i / 15;
    paint([[-70, y], [W + 70, y - 16], [W + 70, y + 84], [-70, y + 76]],
      { wash: mixCol(skyTop, skyBot, q), ink: null, fillOp: 150 + 45 * day, curv: 0.1, sw: 0 });
  }

  const starA = 1 - day;
  if (starA > 0.04) {
    STARS.forEach((s, i) => {
      boilSeed('s4star' + i);
      const tw = 0.55 + 0.45 * Math.sin(t * s.sp + s.ph);
      paint(ellPts(s.x, s.y * 0.8, s.r * 0.9, s.r * 0.9, 8),
        { wash: PAL.cream, ink: null, fillOp: (90 + 130 * tw) * starA, sw: 0 });
    });
  }

  if (dawn > 0.02) {
    boilSeed('s4sun');
    const rise = ease(seg(k, 0.20, 0.76));
    const sx = 1310, sy = 690 - 440 * rise;
    const R = 92 * (0.6 + 0.4 * rise);
    for (let i = 6; i >= 1; i--)
      paint(ellPts(sx, sy, R * (1.5 + i * 0.55), R * (1.5 + i * 0.55), 20), { wash: PAL.ochre, ink: null, fillOp: 20 * dawn, sw: 0 });
    paint(ellPts(sx, sy, R, R, 24), { wash: PAL.ochre, fill: mixCol(PAL.ochre, PAL.cream, 0.5), fillOp: 236 * dawn, ink: null, sw: 0 });
    for (let d = 0; d < 12; d++) {
      push(); translate(sx, sy); rotate(d * TAU / 12 + t * 0.12);
      paint([[R * 1.1, -R * 0.07], [R * (1.7 + 0.22 * Math.sin(t * 2 + d)), 0], [R * 1.1, R * 0.07]],
        { wash: PAL.ochre, ink: null, fillOp: 95 * dawn, sw: 0 });
      pop();
    }
  }

  boilSeed('s4rf');
  paint([...RIDGE_FAR, [W + 90, H + 60], [-90, H + 60]],
    { wash: mixCol(PAL.indigo, PAL.teal, day * 0.75), ink: null, fillOp: 88 + 70 * day, curv: 0.5, sw: 0 });

  for (let i = 0; i < 4; i++) {
    boilSeed('s4cloud' + i);
    const dx = ((t * 8 + i * 380) % (W + 800)) - 340, y = 240 + i * 64;
    paint([[dx - 240, y + 14], [dx - 70, y - 10], [dx + 120, y - 4], [dx + 265, y + 16], [dx + 120, y + 34], [dx - 80, y + 30]],
      { wash: PAL.cream, ink: null, fillOp: 38 + 34 * day, curv: 0.6, sw: 0 });
  }

  const season = seg(k, 0.28, 1.0);
  const leafCol = season < 0.45 ? mixCol(PAL.sap, '#93C45F', season / 0.45)
    : season < 0.80 ? mixCol('#93C45F', PAL.ochre, (season - 0.45) / 0.35)
    : mixCol(PAL.ochre, '#CBB99F', (season - 0.8) / 0.2);

  if (season > 0.45) {
    for (let i = 0; i < 28; i++) {
      boilSeed('s4leaf' + i);
      const sp = 0.55 + (i % 5) * 0.16;
      const ph = (t * sp + i * 0.7) % 1;
      const lx = ((i * 137) % W) + Math.sin(t * 1.2 + i) * 36;
      const ly = -50 + ph * 920;
      const isSnow = season > 0.82;
      paint(ellPts(lx, ly, isSnow ? 3.2 : 4.8, isSnow ? 3.2 : 2.3, 8),
        { wash: isSnow ? PAL.cream : mixCol(PAL.ochre, PAL.clayDk, 0.4), ink: null, fillOp: 150 * (1 - day * 0.2), sw: 0 });
    }
  }

  const treesFar = [[120, 0.62], [300, 0.78], [470, 0.58], [640, 0.72], [820, 0.66], [980, 0.8], [1150, 0.6], [1330, 0.74], [1500, 0.64], [1690, 0.78]];
  treesFar.forEach(([x, s], i) => {
    boilSeed('s4tf' + i);
    paint(pinePts(x, 690, 250 * s, 120 * s),
      { wash: mixCol(leafCol, PAL.indigo, 0.55), ink: null, fillOp: 120 + 55 * day, curv: 0.3, sw: 0 });
  });

  const treesMid = [[60, 0.9], [250, 1.05], [430, 0.86], [590, 1.0], [760, 0.92], [930, 1.08], [1090, 0.88], [1260, 1.02], [1430, 0.9], [1610, 1.06], [1780, 0.92]];
  treesMid.forEach(([x, s], i) => {
    boilSeed('s4tm' + i);
    paint(pinePts(x, 790, 330 * s, 165 * s),
      { wash: mixCol(leafCol, PAL.sap, 0.35), ink: null, fillOp: 175 + 45 * day, curv: 0.3, sw: 0 });
    inkLine(pinePts(x, 790, 330 * s, 165 * s), 1.8 + s, mixCol(leafCol, PAL.ink, 0.62), 'inkfine', 0.5);
  });

  for (let i = 0; i < 26; i++) {
    boilSeed('s4trunk' + i);
    const tx = 30 + i * 76 + Math.sin(i * 2.3) * 22;
    paint([[tx - 10, 930], [tx - 7, 800], [tx + 7, 800], [tx + 10, 930]],
      { wash: mixCol(PAL.ink, PAL.clayDk, 0.3), ink: null, fillOp: 150, curv: 0.2, sw: 0 });
  }

  {
    boilSeed('s4ground');
    const gp = ridgePts(900, 16, 190, 70, 28);
    paint([...gp, [W + 90, H + 60], [-90, H + 60]],
      { wash: mixCol(mixCol(PAL.night, PAL.sap, day), PAL.clayDk, season * 0.25), ink: null, fillOp: 235, curv: 0.4, sw: 0 });
    inkLine(gp, 2.6, mixCol(PAL.ink, PAL.sap, 0.25), 'ink', 0.7);
  }

  {
    boilSeed('s4light');
    const lx = 1310 - 260 * (1 - ease(seg(k, 0.5, 1)));
    for (let i = 0; i < 5; i++) {
      const w = 60 + i * 55;
      paint([[lx - w, 930], [lx - w * 0.25, 330], [lx + w * 0.25, 330], [lx + w, 930]],
        { wash: PAL.cream, ink: null, fillOp: (14 - i * 2.2) * day, curv: 0.1, sw: 0 });
    }
  }

  {
    const u = 9.0;
    const walk = (t - a) * 1.45;
    const px = 250 + 640 * ease(seg(k, 0.12, 0.92));
    const py = 928 + 12 * Math.sin(px / 190);
    paint(ellPts(px, py + 2, u * 3.4, u * 0.52, 18), { wash: PAL.ink, ink: null, fillOp: 55, sw: 0 });
    clawd(px, py, u, {
      view: 'side', walk, boilKey: 's4hero',
      dy: Math.abs(Math.sin(walk * Math.PI)) * 0.24,
      tint: day > 0.4 ? 'gold' : 'blue', tintK: 0.3, noShadow: true,
      aL: 0.12 + 0.1 * Math.sin(walk * Math.PI), aR: -0.3
    });
    boilSeed('s4pack');
    paint(ellPts(px - u * 2.7, py - u * 8.5, u * 2.0, u * 2.4, 14),
      { wash: PAL.ochre, fill: PAL.clayLt, fillOp: 145, ink: PAL.ink, sw: 1.3, curv: 0.4 });
  }

  camEnd();
}

// ============================================================
// 镜头 5  56.30-72.40  「这世界再大 / 大不过牵挂 / 看得到花开的美好」
// 镜头收回来，回到人。心跳光圈 + 花开
// ============================================================
function shot5(t, a, b) {
  const k = seg(t, a, b);
  camBegin(W / 2, 560, 1.12 - 0.04 * ease(k));

  // 黄昏暖色天空
  for (let i = 0; i < 16; i++) {
    const y = -40 + i * 70, q = i / 15;
    const col = mixCol(mixCol(PAL.rose, PAL.ochre, q * 0.6), PAL.cream, q * q * 0.5);
    paint([[-70, y], [W + 70, y - 14], [W + 70, y + 86], [-70, y + 78]],
      { wash: col, ink: null, fillOp: 158, curv: 0.1, sw: 0 });
  }

  // 远处的树影（暖色剪影）
  boilSeed('s5rf');
  paint([...RIDGE_FAR, [W + 90, H + 60], [-90, H + 60]],
    { wash: mixCol(PAL.rose, PAL.indigo, 0.55), ink: null, fillOp: 105, curv: 0.5, sw: 0 });

  // 心跳光圈：从人物胸口一圈圈向外扩，每拍一次
  {
    boilSeed('s5pulse');
    const hx = 720, hy = 690;
    const beat = frac(bpOf(t));
    for (let i = 0; i < 3; i++) {
      const ph = (beat + i / 3) % 1;
      const R = 90 + ph * 340;
      paint(ellPts(hx, hy, R, R * 0.82, 30),
        { wash: PAL.clayLt, ink: null, fillOp: 34 * (1 - ph) * (1 - ph), sw: 0 });
    }
  }

  // 地面
  {
    boilSeed('s5ground');
    const gp = ridgePts(858, 14, 186, 68, 27);
    paint([...gp, [W + 90, H + 60], [-90, H + 60]],
      { wash: mixCol(PAL.sap, PAL.clayDk, 0.35), ink: null, fillOp: 230, curv: 0.4, sw: 0 });
    inkLine(gp, 2.6, mixCol(PAL.sap, PAL.ink, 0.5), 'ink', 0.7);
  }
  // 草地纹理
  for (let i = 0; i < 60; i++) {
    boilSeed('s5bl' + i);
    const bx = -30 + i * 33, by = 872 + 12 * Math.sin(bx / 186);
    const h = 22 + (i % 6) * 8, sway = Math.sin(t * 1.4 + i * 0.5) * 6;
    inkLine([[bx, by], [bx + sway * 0.4, by - h * 0.5], [bx + sway, by - h]], 1.5, mixCol(PAL.sap, PAL.ink, 0.55), 'inkfine', 0.8);
  }

  // ---------- 花开：依次绽放的小花，对应「看得到花开的美好」 ----------
  const bloomStart = 63.4;
  for (let i = 0; i < 16; i++) {
    boilSeed('s5flower' + i);
    const fx = 130 + (i * 113) % (W - 200) + Math.sin(i * 2.7) * 30;
    const fy = 828 + 26 * Math.sin(fx / 186) + (i % 3) * 18;
    const t0 = bloomStart + i * 0.24;
    const g = easeOut(seg(t, t0, t0 + 0.9));
    if (g <= 0.01) continue;
    const R = (9 + (i % 4) * 2.5) * g;
    const petal = i % 3 === 0 ? PAL.rose : i % 3 === 1 ? PAL.ochre : PAL.cream;
    // 茎
    inkLine([[fx, fy + 34], [fx + 4 * Math.sin(t * 1.1 + i), fy + 16], [fx, fy + 4]], 1.6 * g, mixCol(PAL.sap, PAL.ink, 0.45), 'inkfine', 0.8);
    // 花瓣
    for (let p = 0; p < 5; p++) {
      const ang = p * TAU / 5 + i * 0.4;
      paint(ellPts(fx + Math.cos(ang) * R * 0.95, fy + Math.sin(ang) * R * 0.95, R * 0.72, R * 0.6, 10, 0, ang),
        { wash: petal, fill: PAL.cream, fillOp: 90 * g, ink: mixCol(petal, PAL.ink, 0.5), sw: 0.8 * g });
    }
    // 花心
    paint(ellPts(fx, fy, R * 0.44, R * 0.44, 10),
      { wash: PAL.ochre, fill: PAL.ochre, fillOp: 240 * g, ink: PAL.ink, sw: 0.7 * g });
  }

  // 主角：站立，正面，一只手按在胸口
  {
    const u = 8.6, px = 720, py = 872;
    const br = Math.sin(t * 1.4) * 0.3;
    paint(ellPts(px, py + 2, u * 3.3, u * 0.5, 18), { wash: PAL.ink, ink: null, fillOp: 60, sw: 0 });
    clawd(px, py, u, {
      view: 'q', boilKey: 's5hero', dy: br,
      tint: 'rosy', tintK: 0.28, noShadow: true,
      aL: -0.15, aR: 0.75,
      face: { mouth: 'smile', blush: 0.5, lookY: -0.2 }
    });
  }

  // 漂浮的光点（呼吸感）
  for (let i = 0; i < 20; i++) {
    boilSeed('s5mote' + i);
    const ph = ((t * 0.32 + i * 0.37) % 1);
    const mx = 80 + (i * 197) % (W - 160) + Math.sin(t * 0.8 + i) * 28;
    const my = 900 - ph * 700;
    paint(ellPts(mx, my, 2.6, 2.6, 8),
      { wash: PAL.cream, ink: null, fillOp: Math.sin(ph * Math.PI) * 150, sw: 0 });
  }

  camEnd();
}

// ============================================================
// 镜头 6  72.40-92.00  「我迎着风大声唱 / 征途是星辰和海洋 / 勇往直前飞向你身旁」
// 全片情绪最高点：开阔、星辰与海洋同框、张开双臂
// ============================================================
function shot6(t, a, b) {
  const k = seg(t, a, b);
  const open = ease(seg(k, 0.0, 0.35));
  camBegin(W / 2, 500, 1.0 + 0.10 * ease(k));

  // 天空：暮色向深蓝过渡（星辰与海洋之间）
  for (let i = 0; i < 18; i++) {
    const y = -40 + i * 64, q = i / 17;
    const col = mixCol(mixCol(PAL.violet, PAL.indigo, q), PAL.rose, 0.25 * (1 - q) * (1 - open));
    paint([[-70, y], [W + 70, y - 14], [W + 70, y + 78], [-70, y + 70]],
      { wash: col, ink: null, fillOp: 165, curv: 0.1, sw: 0 });
  }

  // 星辰：这一镜星星更亮更多
  STARS.forEach((s, i) => {
    boilSeed('s6star' + i);
    const tw = 0.6 + 0.4 * Math.sin(t * s.sp * 1.3 + s.ph);
    const r = s.r * 1.05;
    paint(ellPts(s.x, s.y * 0.72, r * 2.4, r * 2.4, 10), { wash: PAL.cream, ink: null, fillOp: 40 * tw, sw: 0 });
    paint(ellPts(s.x, s.y * 0.72, r, r, 8), { wash: s.warm ? PAL.cream : '#EAF4FF', ink: null, fillOp: 110 + 145 * tw, sw: 0 });
  });

  // 「征途是星辰和海洋」——地平线上的海
  const HORIZON = 640;
  {
    // 海面：由深到亮的分层
    for (let i = 0; i < 12; i++) {
      const q = i / 11;
      const y = HORIZON + i * 42;
      paint([[-70, y - 8], [W + 70, y - 8], [W + 70, y + 48], [-70, y + 48]],
        { wash: mixCol(mixCol(PAL.indigo, PAL.teal, q * 0.8), PAL.night, 0.25),
          ink: null, fillOp: 180 + q * 40, curv: 0.1, sw: 0 });
    }
    // 月光/星光在海面的倒影带
    boilSeed('s6refl');
    for (let i = 0; i < 22; i++) {
      const q = i / 21;
      const ry = HORIZON + 8 + q * 400;
      const rw = (18 + q * 90) * (0.7 + 0.3 * Math.sin(t * 1.7 + i));
      paint(ellPts(W * 0.52 + Math.sin(t * 0.9 + i * 0.8) * (10 + q * 40), ry, rw, 3.4 + q * 4, 12),
        { wash: PAL.cream, ink: null, fillOp: (150 - q * 80) * open, sw: 0 });
    }
    // 海浪线
    for (let i = 0; i < 7; i++) {
      boilSeed('s6wave' + i);
      const y0 = HORIZON + 40 + i * 62;
      const pts = [];
      for (let x = -70; x <= W + 70; x += 34) {
        pts.push([x, y0 + 9 * Math.sin(x / (70 + i * 14) + t * (0.7 + i * 0.16))]);
      }
      inkLine(pts, 1.4 + i * 0.22, mixCol(PAL.cream, PAL.teal, 0.6), 'inkfine', 0.9);
    }
  }

  // 风的强烈笔触：向人物吹来
  for (let i = 0; i < 10; i++) {
    boilSeed('s6wind' + i);
    const ph = (t * 0.85 + i * 0.19) % 1;
    const y0 = 180 + i * 46 + Math.sin(i * 2.4) * 22;
    const pts = [];
    for (let j = 0; j <= 9; j++) {
      const x = W + 160 - (ph * 1.3 + j * 0.062) * (W + 380);
      pts.push([x, y0 + Math.sin(j * 0.62 + t * 1.9 + i) * 20]);
    }
    inkLine(pts, 2.0, mixCol(PAL.cream, PAL.sky, 0.4), 'inkfine', 0.9);
  }

  // 人物：站在高处，张开双臂迎风
  {
    const u = 10.0;
    const px = 700, py = 862;
    const armUp = ease(seg(k, 0.05, 0.30));
    const br = Math.sin(t * 1.6) * 0.32;
    const lean = -0.05 * armUp;
    paint(ellPts(px, py + 3, u * 3.8, u * 0.56, 18), { wash: PAL.ink, ink: null, fillOp: 62, sw: 0 });
    clawd(px, py, u, {
      view: 'front', boilKey: 's6hero', dy: br, rot: lean,
      tint: 'gold', tintK: 0.3, noShadow: true,
      aL: 0.2 + 1.35 * armUp, aR: 0.2 + 1.35 * armUp,
      face: { mouth: 'open', squint: 0.3, blush: 0.35, lookY: -0.3 }
    });
    boilSeed('s6pack');
    paint(ellPts(px - u * 3.4, py - u * 7.6, u * 2.0, u * 2.4, 14),
      { wash: PAL.ochre, fill: PAL.clayLt, fillOp: 150, ink: PAL.ink, sw: 1.3, curv: 0.4 });
  }

  // 迎风飞起的光带：从人物向天空射出的弧线
  for (let i = 0; i < 9; i++) {
    boilSeed('s6ray' + i);
    const pts = [];
    for (let j = 0; j <= 10; j++) {
      const q = j / 10;
      const ang = -Math.PI * 0.5 + (i - 4) * 0.17;
      const len = 340 + i * 42;
      pts.push([700 + Math.cos(ang) * len * q + Math.sin(t * 1.3 + i) * 12 * q,
        780 + Math.sin(ang) * len * q]);
    }
    inkLine(pts, 2.2, mixCol(PAL.ochre, PAL.cream, 0.5), 'inkfine', 0.85);
  }

  camEnd();
}
// ============================================================
// 镜头 7  92.00-105.14  「奶油香年糕甜 / 拍照片跷跷板 / 圣诞村里去野餐」
// 明亮暖色的童话收尾
// ============================================================
function shot7(t, a, b) {
  const k = seg(t, a, b);
  camBegin(W / 2, 540, 1.14 - 0.10 * ease(k));

  // 天：明亮的奶油色 + 天蓝
  for (let i = 0; i < 15; i++) {
    const y = -40 + i * 72, q = i / 14;
    paint([[-70, y], [W + 70, y - 14], [W + 70, y + 88], [-70, y + 80]],
      { wash: mixCol(PAL.sky, PAL.cream, q * 0.85), ink: null, fillOp: 168, curv: 0.1, sw: 0 });
  }

  // 暖阳光晕
  {
    boilSeed('s7sun');
    const sx = 1560, sy = 190;
    for (let i = 6; i >= 1; i--)
      paint(ellPts(sx, sy, 70 * (1 + i * 0.8), 70 * (1 + i * 0.8), 20),
        { wash: PAL.ochre, ink: null, fillOp: 16, sw: 0 });
    paint(ellPts(sx, sy, 66, 66, 20), { wash: PAL.ochre, fill: PAL.cream, fillOp: 230, ink: null, sw: 0 });
  }

  // 蓬松云
  for (let i = 0; i < 4; i++) {
    boilSeed('s7cloud' + i);
    const dx = ((t * 7 + i * 400) % (W + 760)) - 330, y = 200 + i * 54;
    for (let j = 0; j < 3; j++) {
      paint(ellPts(dx + j * 62 - 62, y + (j === 1 ? -16 : 4), 72 - j * 10, 46 - j * 6, 16),
        { wash: PAL.cream, ink: null, fillOp: 120, curv: 0.5, sw: 0 });
    }
  }

  // 远山（柔和青绿）
  boilSeed('s7rf');
  paint([...RIDGE_FAR, [W + 90, H + 60], [-90, H + 60]],
    { wash: mixCol(PAL.teal, PAL.sap, 0.5), ink: null, fillOp: 120, curv: 0.5, sw: 0 });

  // 几棵圆润的树（不是松树，用圆冠，更童趣）
  const trees = [[150, 1.0], [420, 0.85], [1180, 0.95], [1480, 1.05], [1720, 0.9]];
  trees.forEach(([x, s], i) => {
    boilSeed('s7tree' + i);
    const base = 800, h = 210 * s;
    // 树干
    paint([[x - 12 * s, base], [x - 9 * s, base - h * 0.55], [x + 9 * s, base - h * 0.55], [x + 12 * s, base]],
      { wash: PAL.clayDk, ink: null, fillOp: 175, curv: 0.2, sw: 0 });
    // 树冠：三团圆
    const cw = 88 * s;
    for (let j = 0; j < 3; j++) {
      const ox = (j - 1) * cw * 0.62, oy = -h * (0.62 + (j === 1 ? 0.13 : 0));
      paint(ellPts(x + ox, base + oy, cw * (j === 1 ? 0.94 : 0.76), cw * (j === 1 ? 0.86 : 0.7), 18),
        { wash: mixCol(PAL.sap, '#A8CF6E', 0.35), fill: '#A8CF6E', fillOp: 95, ink: mixCol(PAL.sap, PAL.ink, 0.55), sw: 1.6 });
    }
  });

  // 草地
  {
    boilSeed('s7ground');
    const gp = ridgePts(858, 15, 178, 66, 26);
    paint([...gp, [W + 90, H + 60], [-90, H + 60]],
      { wash: mixCol(PAL.sap, '#A8CF6E', 0.45), ink: null, fillOp: 232, curv: 0.4, sw: 0 });
    inkLine(gp, 2.6, mixCol(PAL.sap, PAL.ink, 0.5), 'ink', 0.7);
  }
  // 草叶
  for (let i = 0; i < 70; i++) {
    boilSeed('s7bl' + i);
    const bx = -30 + i * 29, by = 872 + 12 * Math.sin(bx / 178);
    const h = 20 + (i % 5) * 7, sway = Math.sin(t * 1.3 + i * 0.45) * 5;
    inkLine([[bx, by], [bx + sway * 0.4, by - h * 0.5], [bx + sway, by - h]], 1.4, mixCol(PAL.sap, PAL.ink, 0.45), 'inkfine', 0.8);
  }

  // 野餐布（格子）
  {
    const bx = 520, by = 830, bw = 560, bh = 150;
    boilSeed('s7cloth');
    paint([[bx, by], [bx + bw * 0.5, by - 16], [bx + bw, by], [bx + bw * 0.96, by + bh], [bx + bw * 0.5, by + bh + 14], [bx + bw * 0.04, by + bh]],
      { wash: PAL.rose, fill: PAL.cream, fillOp: 165, ink: PAL.ink, sw: 2.0, curv: 0.15 });
    // 格纹
    for (let i = 1; i < 6; i++) {
      const q = i / 6;
      inkLine([[bx + bw * q, by + 4], [bx + bw * (q - 0.02), by + bh * 0.96]], 1.1, mixCol(PAL.rose, PAL.cream, 0.35), 'inkfine', 0.2);
    }
    for (let i = 1; i < 3; i++) {
      const q = i / 3;
      inkLine([[bx + 14, by + bh * q], [bx + bw - 20, by + bh * q - 8]], 1.1, mixCol(PAL.rose, PAL.cream, 0.35), 'inkfine', 0.2);
    }
  }

  // 「奶油香年糕甜」——桌上的年糕与点心
  {
    // 盘子
    boilSeed('s7plate');
    paint(ellPts(700, 866, 74, 24, 20), { wash: PAL.cream, fill: PAL.cream, fillOp: 220, ink: PAL.ink, sw: 1.8, curv: 0.3 });
    // 年糕块（白色方块带阴影）
    for (let i = 0; i < 3; i++) {
      const ox = (i - 1) * 34, oy = -14 - i * 12;
      paint([[700 + ox - 20, 860 + oy], [700 + ox + 20, 860 + oy - 4], [700 + ox + 20, 860 + oy + 22], [700 + ox - 20, 860 + oy + 26]],
        { wash: PAL.cream, fill: '#FFF8EC', fillOp: 235, ink: PAL.ink, sw: 1.5, curv: 0.1 });
    }
    // 冒热气
    for (let i = 0; i < 3; i++) {
      boilSeed('s7steam' + i);
      const ph = (t * 0.5 + i * 0.33) % 1;
      inkLine([[694 + i * 12 + Math.sin(t * 2 + i) * 8, 806 - ph * 46],
        [704 + i * 12 + Math.sin(t * 2.4 + i) * 12, 786 - ph * 46]], 1.3, mixCol(PAL.cream, PAL.sky, 0.4), 'inkfine', 0.9);
    }
    // 奶油点心（贴一个心形）
    boilSeed('s7cake');
    paint(heartPts(880, 856, 26), { wash: PAL.rose, fill: PAL.clayLt, fillOp: 190, ink: PAL.ink, sw: 1.6, curv: 0.4 });
  }

  // 「跷跷板」——左侧，随节奏上下摆
  {
    const px0 = 1410, py0 = 858;
    const swing = Math.sin(t * 1.9) * 0.16;
    boilSeed('s7seesaw');
    // 支点
    paint([[px0 - 16, py0], [px0, py0 - 34], [px0 + 16, py0]], { wash: PAL.clayDk, fill: PAL.ochre, fillOp: 190, ink: PAL.ink, sw: 1.7, curv: 0.1 });
    // 板
    push(); translate(px0, py0 - 36); rotate(swing);
    paint([[-160, -9], [160, -9], [160, 9], [-160, 9]], { wash: PAL.ochre, fill: PAL.clayLt, fillOp: 210, ink: PAL.ink, sw: 1.8, curv: 0.1 });
    pop();
    // 两端的角色
    const u = 4.6;
    const lx = px0 - 130 * Math.cos(swing);
    const ly = py0 - 36 + 130 * Math.sin(swing) - u * 0.4;
    clawd(lx, ly, u, { view: 'side', boilKey: 's7a', tint: 'rosy', tintK: 0.5, noShadow: true, dy: 0, aL: 0.3, aR: 0.3, face: { mouth: 'smile', blush: 0.6 } });
    const rx = px0 + 130 * Math.cos(swing);
    const ry = py0 - 36 - 130 * Math.sin(swing) - u * 0.4;
    clawd(rx, ry, u, { view: 'side', flip: true, boilKey: 's7b', tint: 'gold', tintK: 0.5, noShadow: true, aL: 0.3, aR: 0.3, face: { mouth: 'smile', blush: 0.6 } });
  }

  // 主角：坐在野餐布旁，举起手（挥 / 比耶的姿势）
  {
    const u = 9.4, px = 380, py = 878;
    const wave = Math.sin(t * 2.3) * 0.18;
    paint(ellPts(px, py + 3, u * 3.5, u * 0.54, 18), { wash: PAL.ink, ink: null, fillOp: 56, sw: 0 });
    clawd(px, py, u, {
      view: 'front', boilKey: 's7hero',
      dy: Math.sin(t * 1.5) * 0.26,
      tint: 'gold', tintK: 0.35, noShadow: true,
      aL: -0.2, aR: 0.95 + wave,
      face: { mouth: 'smile', blush: 0.55, lookY: -0.1, squint: 0.15 }
    });
  }

  // 「拍照片」——右下角一闪一闪的相机闪光
  {
    const flash = Math.max(0, Math.sin((t - 96) * 2.4));
    if (t > 96 && flash > 0.7) {
      boilSeed('s7flash');
      paint(ellPts(1120, 800, 46 * flash, 46 * flash, 16), { wash: PAL.cream, ink: null, fillOp: 190 * flash, sw: 0 });
      for (let d = 0; d < 8; d++) {
        push(); translate(1120, 800); rotate(d * TAU / 8);
        paint([[20, -4], [66 * flash, 0], [20, 4]], { wash: PAL.cream, ink: null, fillOp: 175 * flash, sw: 0 });
        pop();
      }
    }
  }

  // 飘起的彩色纸屑（童话收尾）
  for (let i = 0; i < 30; i++) {
    boilSeed('s7conf' + i);
    const ph = (t * 0.34 + i * 0.29) % 1;
    const cx = 40 + (i * 173) % (W - 80) + Math.sin(t * 1.6 + i * 0.9) * 40;
    const cy = 980 - ph * 1000;
    const col = [PAL.rose, PAL.ochre, PAL.teal, PAL.violet][i % 4];
    const a = Math.sin(ph * Math.PI) * 210;
    if (a < 6) continue;
    push(); translate(cx, cy); rotate(t * 2 + i);
    paint([[-5, -3], [5, -3], [5, 3], [-5, 3]], { wash: col, ink: null, fillOp: a, curv: 0.1, sw: 0 });
    pop();
  }

  camEnd();
}