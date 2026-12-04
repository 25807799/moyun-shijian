/* ---------- poster ---------- */
const POSTER_THEMES = {
  ink:       { paper: '#f5efe6', ink: '#26231d', muted: '#7c7364', wash: ['rgba(122,112,94,.16)', 'rgba(70,62,50,.05)'], top: 'clouds', bottom: 'water', back: 'ridge' },
  moon:      { paper: '#eef1f4', ink: '#20262e', muted: '#6b7480', wash: ['rgba(118,144,176,.30)', 'rgba(70,90,116,.07)'], top: 'moon', bottom: 'water', back: 'ridge' },
  mountain:  { paper: '#eff2e9', ink: '#1e2822', muted: '#6b7568', wash: ['rgba(108,134,106,.28)', 'rgba(64,84,66,.06)'], top: 'clouds', bottom: 'mist', back: 'ridge' },
  water:     { paper: '#eef2f0', ink: '#1f2a28', muted: '#6c7a74', wash: ['rgba(104,140,138,.30)', 'rgba(60,84,84,.06)'], top: 'geese', bottom: 'reeds', back: 'waves' },
  sea:       { paper: '#e9eef0', ink: '#1c2428', muted: '#657375', wash: ['rgba(88,120,132,.34)', 'rgba(50,70,80,.09)'], top: 'moon', bottom: 'waves', back: 'waves' },
  frontier:  { paper: '#f5edda', ink: '#3a2f21', muted: '#857557', wash: ['rgba(190,150,88,.32)', 'rgba(120,90,48,.09)'], top: 'geese', bottom: 'dunes', back: 'dunes' },
  farewell:  { paper: '#f1efe9', ink: '#2c3034', muted: '#77807f', wash: ['rgba(122,134,132,.26)', 'rgba(70,80,82,.07)'], top: 'willow', bottom: 'water', back: 'rain' },
  spring:    { paper: '#f8f1e9', ink: '#3a2c2c', muted: '#8a7671', wash: ['rgba(206,150,150,.26)', 'rgba(140,96,96,.06)'], top: 'peach', bottom: 'petals', back: 'ridge' },
  plum:      { paper: '#f6f3ec', ink: '#24272a', muted: '#77786f', wash: ['rgba(130,140,130,.18)', 'rgba(70,78,70,.05)'], top: 'plum', bottom: 'snow', back: 'ridge' },
  autumn:    { paper: '#f4ecdf', ink: '#32281e', muted: '#847357', wash: ['rgba(184,146,92,.28)', 'rgba(110,80,44,.07)'], top: 'maple', bottom: 'water', back: 'ridge' },
  heroic:    { paper: '#f0ebe0', ink: '#1f1d1a', muted: '#7a7163', wash: ['rgba(96,88,78,.30)', 'rgba(150,120,70,.12)'], top: 'clouds', bottom: 'waves', back: 'cliff' },
  warm:      { paper: '#f6f1e2', ink: '#2c281f', muted: '#847a63', wash: ['rgba(178,164,110,.24)', 'rgba(110,100,60,.06)'], top: 'clouds', bottom: 'mist', back: 'hill' }
};

const POSTER_MAP = {
  jingyesi: 'moon', fengqiaoyebo: 'moon', shuidiaogetou: 'moon', jiangchengzi: 'moon', changxiangsi: 'moon',
  wanglushanpubu: 'mountain', wangyue: 'mountain', shanjuqiuming: 'mountain', dengguanquelou: 'mountain',
  zaofabaidicheng: 'mountain', luzhai: 'mountain', dingfengbo: 'mountain', xijiangyue: 'mountain',
  tianjingsha_chun: 'spring', yinjiu: 'mountain',
  guanju: 'water', jianjia: 'water',
  liangzhouci_wangzhihuan: 'frontier', chusai: 'frontier', manjianghong: 'frontier', pozhenzi: 'frontier', sumuzhe: 'frontier',
  guancanghai: 'sea',
  yulinling: 'farewell', songyuaner: 'farewell', huanghelousong: 'farewell', yeyujibei: 'farewell',
  qingming: 'farewell', sikuaiyu: 'farewell', yijianmei: 'farewell', shengshengman: 'farewell',
  chunxiao: 'spring', rumengling: 'spring', qingyuan: 'spring', queqiaoxian: 'spring',
  busuanzi_yongmei: 'plum', xiangsi: 'plum', jihaizashi: 'plum',
  denggao: 'autumn', jinse: 'autumn', tianjingsha_qiusi: 'autumn', chunwang: 'autumn', changgexing: 'autumn',
  youzhiyin: 'warm',
  niannujiaochibi: 'heroic', shanpoyang_tongguan: 'heroic'
};

function posterTheme(p) {
  const key = POSTER_MAP[p.id] || 'ink';
  return Object.assign({ key: key }, POSTER_THEMES[key] || POSTER_THEMES.ink);
}

/* ---------- ink primitives ---------- */
function pRidge(c, x0, x1, baseY, amp, color, alpha, phase) {
  c.save(); c.globalAlpha = alpha; c.fillStyle = color; c.beginPath();
  c.moveTo(x0, baseY + amp * 2.6);
  const n = 10;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = x0 + (x1 - x0) * t;
    const peak = Math.sin(t * 3.4 + phase) * .5 + Math.sin(t * 7.8 + phase * 1.7) * .3 + Math.sin(t * 14.5 + phase) * .12;
    c.lineTo(x, baseY - amp * (.72 + peak * .5));
  }
  c.lineTo(x1, baseY + amp * 2.6); c.closePath(); c.fill(); c.restore();
}

function pHill(c, x0, x1, baseY, h, color, alpha) {
  c.save(); c.globalAlpha = alpha; c.fillStyle = color; c.beginPath();
  c.moveTo(x0, baseY);
  c.bezierCurveTo(x0 + (x1 - x0) * .28, baseY - h, x0 + (x1 - x0) * .6, baseY - h * .82, x1, baseY);
  c.closePath(); c.fill(); c.restore();
}

function pMoon(c, x, y, r) {
  c.save();
  let g = c.createRadialGradient(x, y, r * .5, x, y, r * 4.8);
  g.addColorStop(0, 'rgba(255,251,234,.55)');
  g.addColorStop(.45, 'rgba(255,250,230,.15)');
  g.addColorStop(1, 'rgba(255,250,230,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 4.8, 0, Math.PI * 2); c.fill();
  g = c.createRadialGradient(x - r * .34, y - r * .34, r * .08, x, y, r);
  g.addColorStop(0, '#fffef9');
  g.addColorStop(.72, '#fdf8e8');
  g.addColorStop(1, 'rgba(250,244,226,.62)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  c.restore();
}

function pClouds(c, x, y, w, color, alpha) {
  c.save();
  const soft = [[.2, 0, .3, .10], [.5, -6, .36, .12], [.78, 4, .26, .08]];
  soft.forEach(function (p) {
    const rg = c.createRadialGradient(x + w * p[0], y + p[1], 2, x + w * p[0], y + p[1], w * p[2]);
    rg.addColorStop(0, 'rgba(255,255,255,.55)');
    rg.addColorStop(.7, 'rgba(255,255,255,.16)');
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = rg;
    c.beginPath();
    c.ellipse(x + w * p[0], y + p[1], w * p[2], w * p[3] * 1.9, 0, 0, Math.PI * 2);
    c.fill();
  });
  c.globalAlpha = alpha * .75;
  c.strokeStyle = color;
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(x + w * .04, y + w * .05);
  c.bezierCurveTo(x + w * .2, y - w * .04, x + w * .36, y + w * .08, x + w * .54, y + w * .03);
  c.stroke();
  c.beginPath();
  c.moveTo(x + w * .12, y + w * .09);
  c.bezierCurveTo(x + w * .24, y + w * .03, x + w * .3, y + w * .12, x + w * .42, y + w * .09);
  c.stroke();
  c.restore();
}

function pWater(c, x0, x1, y, color, alpha) {
  c.save(); c.strokeStyle = color; c.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const yy = y + i * 13;
    c.globalAlpha = alpha * (.85 - i * .09);
    c.lineWidth = 2.2 - i * .18;
    c.beginPath();
    for (let x = x0; x <= x1; x += 16) {
      const py = yy + Math.sin((x - x0) / 42 + i * .9) * 2.4;
      if (x === x0) c.moveTo(x, py); else c.lineTo(x, py);
    }
    c.stroke();
  }
  c.restore();
}

function pWaves(c, x0, x1, y, color, alpha) {
  c.save(); c.strokeStyle = color; c.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    c.globalAlpha = alpha * (.8 - i * .12);
    c.lineWidth = 3.4 - i * .5;
    c.beginPath();
    for (let x = x0; x <= x1; x += 14) {
      const py = y + i * 16 + Math.sin((x - x0) / 30 + i) * 5.5;
      if (x === x0) c.moveTo(x, py); else c.lineTo(x, py);
    }
    c.stroke();
  }
  c.restore();
}

function pWillow(c, x, y, h, color, alpha) {
  c.save(); c.strokeStyle = color; c.fillStyle = color; c.lineCap = 'round';
  c.globalAlpha = alpha * .85;
  c.lineWidth = 6;
  c.beginPath();
  c.moveTo(x - 20, y + h * .12);
  c.bezierCurveTo(x + 18, y + h * .02, x + 36, y - h * .12, x + 92, y - h * .18);
  c.stroke();
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(x + 58, y - h * .12);
  c.quadraticCurveTo(x + 108, y - h * .06, x + 148, y - h * .1);
  c.stroke();
  for (let i = 0; i < 12; i++) {
    const bx = x + 4 + i * 15;
    const by = y - h * .15 + Math.abs(Math.sin(i * .7)) * 7;
    const len = h * (.48 + ((i * 17) % 40) / 100);
    const sway = (i % 2 ? 1 : -1) * (5 + (i % 3) * 8);
    c.globalAlpha = alpha * (.55 + (i % 4) * .1);
    c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(bx, by);
    c.bezierCurveTo(bx + sway * .3, by + len * .35, bx + sway * .8, by + len * .7, bx + sway * 1.15, by + len);
    c.stroke();
    for (let k = 0; k < 7; k++) {
      const t = (k + 1) / 8;
      const lx = bx + sway * t * 1.05;
      const ly = by + len * t;
      c.save();
      c.translate(lx, ly);
      c.rotate((k % 2 ? .55 : -.55) + sway * .004);
      c.globalAlpha = alpha * .5;
      c.beginPath(); c.ellipse(0, 6, 2.1, 6.4, 0, 0, Math.PI * 2); c.fill();
      c.restore();
    }
  }
  c.restore();
}

function pPlum(c, x, y, color, flower, alpha) {
  c.save(); c.globalAlpha = alpha; c.strokeStyle = color; c.lineCap = 'round';
  c.lineWidth = 9;
  c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 40, y - 26, x + 54, y - 78, x + 128, y - 96); c.stroke();
  c.lineWidth = 5;
  c.beginPath(); c.moveTo(x + 52, y - 62); c.quadraticCurveTo(x + 96, y - 96, x + 122, y - 148); c.stroke();
  c.beginPath(); c.moveTo(x + 96, y - 88); c.quadraticCurveTo(x + 132, y - 104, x + 150, y - 142); c.stroke();
  const spots = [[x + 128, y - 96], [x + 122, y - 148], [x + 150, y - 142], [x + 84, y - 108], [x + 40, y - 40]];
  spots.forEach(function (s, i) {
    const r = 7.5 - i * .5;
    c.globalAlpha = alpha * 1.15;
    c.fillStyle = flower;
    for (let k = 0; k < 5; k++) {
      const a = Math.PI * 2 * k / 5 + i;
      c.beginPath(); c.arc(s[0] + Math.cos(a) * r, s[1] + Math.sin(a) * r, r * .72, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = 'rgba(255,248,236,.9)';
    c.beginPath(); c.arc(s[0], s[1], r * .3, 0, Math.PI * 2); c.fill();
  });
  c.restore();
}

function pPeach(c, x, y, color, flower, alpha) {
  c.save(); c.globalAlpha = alpha; c.strokeStyle = color; c.lineCap = 'round';
  c.lineWidth = 6;
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 40, y - 60, x + 120, y - 74); c.stroke();
  c.lineWidth = 3.5;
  c.beginPath(); c.moveTo(x + 60, y - 52); c.quadraticCurveTo(x + 76, y - 96, x + 104, y - 116); c.stroke();
  for (let i = 0; i < 8; i++) {
    const px = x + 26 + i * 15 + (i % 3) * 6;
    const py = y - 46 - (i % 4) * 18;
    c.globalAlpha = alpha * 1.1;
    c.fillStyle = flower;
    c.beginPath(); c.arc(px, py, 6.5, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(255,250,240,.85)';
    c.beginPath(); c.arc(px, py, 2.4, 0, Math.PI * 2); c.fill();
  }
  c.restore();
}

function pMaple(c, x, y, color, alpha) {
  c.save(); c.strokeStyle = color; c.globalAlpha = alpha;
  c.lineWidth = 5;
  c.beginPath(); c.moveTo(x, y + 46); c.quadraticCurveTo(x + 32, y - 40, x + 92, y - 54); c.stroke();
  c.lineWidth = 3;
  c.beginPath(); c.moveTo(x + 44, y - 22); c.quadraticCurveTo(x + 66, y - 60, x + 74, y - 96); c.stroke();
  const leaves = [[x + 92, y - 54, 1.25], [x + 74, y - 100, 1], [x + 120, y - 78, .9], [x + 38, y - 2, .78]];
  leaves.forEach(function (l, i) {
    c.save(); c.translate(l[0], l[1]); c.rotate(-.6 + i * .5);
    const s = 26 * l[2];
    c.globalAlpha = alpha * (i === 3 ? .55 : .9);
    c.fillStyle = i === 3 ? 'rgba(150,96,62,.55)' : 'rgba(148,90,56,.88)';
    c.beginPath();
    const P = [[0, -1], [.26, -.46], [.6, -.58], [.44, -.22], [.88, -.14], [.48, .06], [.6, .46], [.16, .32], [0, .62], [-.16, .32], [-.6, .46], [-.48, .06], [-.88, -.14], [-.44, -.22], [-.6, -.58], [-.26, -.46]];
    P.forEach(function (p, k) {
      const px = p[0] * s, py = p[1] * s;
      if (k) c.lineTo(px, py); else c.moveTo(px, py);
    });
    c.closePath(); c.fill();
    c.restore();
  });
  c.restore();
}

function pGeese(c, x, y, color, alpha) {
  c.save(); c.globalAlpha = alpha; c.strokeStyle = color; c.lineWidth = 3.2; c.lineCap = 'round';
  const pos = [[0, 0], [70, -26], [140, -46], [206, -20], [272, -52], [330, -14]];
  pos.forEach(function (q, i) {
    const s = 24 - i * 2.2;
    const gx = x + q[0], gy = y + q[1];
    c.lineWidth = 3.4 - i * .3;
    c.beginPath(); c.moveTo(gx - s, gy + s * .34); c.quadraticCurveTo(gx - s * .42, gy - s * .38, gx, gy); c.stroke();
    c.beginPath(); c.moveTo(gx + s, gy + s * .34); c.quadraticCurveTo(gx + s * .42, gy - s * .38, gx, gy); c.stroke();
  });
  c.restore();
}

function pReeds(c, x0, x1, y, color, alpha) {
  c.save(); c.globalAlpha = alpha; c.strokeStyle = color; c.lineCap = 'round';
  const n = 14;
  for (let i = 0; i < n; i++) {
    const x = x0 + (x1 - x0) * i / (n - 1);
    const h = 90 + ((i * 37) % 70);
    c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + (i % 2 ? 14 : -12), y - h * .6, x + (i % 2 ? 20 : -18), y - h);
    c.stroke();
    c.lineWidth = 1.6;
    for (let k = 1; k < 4; k++) {
      const t = k / 4;
      c.beginPath();
      c.moveTo(x + (i % 2 ? 4 : -3) * t, y - h * t);
      c.lineTo(x + (i % 2 ? 22 : -20) * t, y - h * t - 12);
      c.stroke();
    }
    c.beginPath(); c.ellipse(x + (i % 2 ? 20 : -18), y - h - 3, 4, 9, i % 2 ? .3 : -.3, 0, Math.PI * 2);
    c.fillStyle = color; c.fill();
  }
  c.restore();
}

function pDunes(c, x0, x1, y, color, alpha) {
  c.save(); c.strokeStyle = color; c.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    c.globalAlpha = alpha * (.8 - i * .13);
    c.lineWidth = 3.4 - i * .55;
    c.beginPath();
    for (let x = x0; x <= x1; x += 14) {
      const py = y + i * 30 + Math.sin((x - x0) / 165 + i * 1.7) * (18 + i * 3);
      if (x === x0) c.moveTo(x, py); else c.lineTo(x, py);
    }
    c.stroke();
  }
  c.restore();
}

function pMist(c, x0, x1, y, color, alpha) {
  c.save();
  const g = c.createLinearGradient(0, y - 110, 0, y + 130);
  g.addColorStop(0, 'rgba(255,255,255,0)');
  g.addColorStop(.45, 'rgba(255,255,255,.55)');
  g.addColorStop(.7, 'rgba(255,255,255,.25)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g;
  c.fillRect(x0, y - 110, x1 - x0, 240);
  c.restore();
}

function pSnow(c, x0, x1, y0, y1, color, alpha) {
  c.save();
  for (let i = 0; i < 110; i++) {
    const x = x0 + ((i * 137) % (x1 - x0));
    const y = y0 + ((i * 89) % (y1 - y0));
    c.globalAlpha = alpha * (.3 + (i % 6) * .1);
    c.fillStyle = 'rgba(255,255,255,.92)';
    c.beginPath(); c.arc(x, y, 1.8 + (i % 3) * 1.1, 0, Math.PI * 2); c.fill();
    c.globalAlpha = alpha * .09;
    c.fillStyle = color;
    c.beginPath(); c.arc(x, y, 2.4 + (i % 3), 0, Math.PI * 2); c.fill();
  }
  c.restore();
}

function pPetals(c, x0, x1, y0, y1, color, alpha) {
  c.save(); c.fillStyle = color;
  for (let i = 0; i < 26; i++) {
    const x = x0 + ((i * 211) % (x1 - x0));
    const y = y0 + ((i * 97) % (y1 - y0));
    c.globalAlpha = alpha * (.35 + (i % 4) * .12);
    c.save(); c.translate(x, y); c.rotate((i % 7) * .5);
    c.beginPath(); c.ellipse(0, 0, 4.6, 2.6, 0, 0, Math.PI * 2); c.fill();
    c.restore();
  }
  c.restore();
}

function pGrass(c, x0, x1, y, color, alpha) {
  c.save();
  c.globalAlpha = alpha * .45;
  c.fillStyle = color;
  c.beginPath();
  c.moveTo(x0, y + 120);
  c.bezierCurveTo(x0 + (x1 - x0) * .28, y + 26, x0 + (x1 - x0) * .56, y + 52, x1, y - 4);
  c.lineTo(x1, y + 140); c.lineTo(x0, y + 140);
  c.closePath(); c.fill();
  const tufts = [.16, .36, .55, .72, .88];
  tufts.forEach(function (t, ti) {
    const bx = x0 + (x1 - x0) * t;
    const by = y + 18 + (ti % 2) * 10;
    for (let k = 0; k < 7; k++) {
      const a = -Math.PI / 2 + (k - 3) * .17;
      const len = 24 + ((k * 13 + ti * 7) % 26);
      c.globalAlpha = alpha * (.3 + (k % 3) * .12);
      c.lineWidth = 2.4 - (k % 2) * .7;
      c.strokeStyle = color; c.lineCap = 'round';
      const sx = bx + (k - 3) * 4;
      c.beginPath(); c.moveTo(sx, by);
      c.quadraticCurveTo(sx + Math.cos(a) * len * .5 + (k - 3) * 2, by + Math.sin(a) * len * .6, sx + Math.cos(a) * len + (k - 3) * 3, by + Math.sin(a) * len);
      c.stroke();
    }
  });
  c.restore();
}

function pCliff(c, x, y, h, color, alpha) {
  c.save(); c.globalAlpha = alpha; c.fillStyle = color;
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(x + 40, y - h * .22); c.lineTo(x + 52, y - h * .5);
  c.lineTo(x + 84, y - h * .58); c.lineTo(x + 96, y - h * .86);
  c.lineTo(x + 132, y - h); c.lineTo(x + 150, y);
  c.closePath(); c.fill();
  c.strokeStyle = color; c.globalAlpha = alpha * 1.5; c.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    c.beginPath();
    c.moveTo(x + 22 + i * 18, y - h * .06);
    c.quadraticCurveTo(x + 30 + i * 18, y - h * .42, x + 26 + i * 18, y - h * .74);
    c.stroke();
  }
  c.restore();
}

function pRain(c, x0, x1, y0, y1, color, alpha) {
  c.save(); c.strokeStyle = color; c.lineWidth = 1.6; c.globalAlpha = alpha;
  for (let i = 0; i < 34; i++) {
    const x = x0 + ((i * 173) % (x1 - x0));
    const y = y0 + ((i * 121) % (y1 - y0));
    c.beginPath(); c.moveTo(x, y); c.lineTo(x - 7, y + 26); c.stroke();
  }
  c.restore();
}

function drawPosterMotif(c, th, layer) {
  const W = 1080, H = 1440, ink = th.ink, muted = th.muted;
  if (layer === 'back') {
    if (th.back === 'ridge') {
      pRidge(c, 60, 1020, 1130, 150, ink, .085, 1.2);
      pRidge(c, 60, 1020, 1180, 96, ink, .07, 3.4);
    } else if (th.back === 'hill') {
      pHill(c, 40, 1040, 1140, 120, ink, .07);
    } else if (th.back === 'waves') {
      pWaves(c, 80, 1000, 1120, ink, .09);
      pWaves(c, 80, 1000, 1176, ink, .07);
    } else if (th.back === 'dunes') {
      pDunes(c, 40, 1040, 1120, ink, .09);
    } else if (th.back === 'cliff') {
      pCliff(c, 760, 1130, 300, ink, .07);
      pCliff(c, 60, 1150, 220, ink, .06);
    } else if (th.back === 'rain') {
      pRain(c, 40, 1040, 820, 1240, ink, .17);
    }
  } else if (layer === 'top') {
    if (th.top === 'moon') pMoon(c, 196, 268, 92);
    else if (th.top === 'clouds') pClouds(c, 96, 226, 300, ink, .30);
    else if (th.top === 'geese') pGeese(c, 120, 250, ink, .34);
    else if (th.top === 'willow') pWillow(c, 92, 176, 190, ink, .30);
    else if (th.top === 'plum') pPlum(c, 92, 400, ink, '#a63f32', .42);
    else if (th.top === 'peach') pPeach(c, 88, 402, ink, 'rgba(196,116,116,.85)', .40);
    else if (th.top === 'maple') pMaple(c, 96, 396, ink, .38);
  } else {
    if (th.bottom === 'water') pWater(c, 96, 984, 1316, ink, .26);
    else if (th.bottom === 'waves') pWaves(c, 96, 984, 1314, ink, .30);
    else if (th.bottom === 'grass') pGrass(c, 96, 984, 1344, ink, .30);
    else if (th.bottom === 'mist') pMist(c, 60, 1020, 1300, ink, .5);
    else if (th.bottom === 'reeds') pReeds(c, 96, 984, 1352, ink, .32);
    else if (th.bottom === 'dunes') pDunes(c, 96, 984, 1300, ink, .30);
    else if (th.bottom === 'snow') pSnow(c, 96, 984, 1080, 1350, ink, .55);
    else if (th.bottom === 'petals') pPetals(c, 96, 984, 1000, 1340, 'rgba(190,110,110,.9)', .55);
  }
}

function makePoster(p) {
  const W = 1080, H = 1440;
  const th = posterTheme(p);
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const c = cv.getContext('2d');
  const KAI = '"Kaiti SC","STKaiti","KaiTi",serif';
  const INK = th.ink, MUTED = th.muted;

  c.fillStyle = th.paper;
  c.fillRect(0, 0, W, H);

  let g = c.createRadialGradient(W * .18, H * .08, 40, W * .18, H * .08, W * 1.05);
  g.addColorStop(0, 'rgba(255,255,255,.92)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);

  g = c.createRadialGradient(W * .88, H * .94, 60, W * .88, H * .94, W * .82);
  g.addColorStop(0, th.wash[0]);
  g.addColorStop(1, th.wash[1]);
  c.fillStyle = g; c.fillRect(0, 0, W, H);

  g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(255,255,255,.30)');
  g.addColorStop(.55, 'rgba(255,255,255,0)');
  g.addColorStop(1, th.wash[1]);
  c.fillStyle = g; c.fillRect(0, 0, W, H);

  drawPosterMotif(c, th, 'back');

  for (let i = 0; i < 2200; i++) {
    c.fillStyle = 'rgba(92,74,44,' + (Math.random() * .05).toFixed(3) + ')';
    c.fillRect(Math.random() * W, Math.random() * H, 1.6, 1.6);
  }

  c.strokeStyle = 'rgba(58,48,34,.48)'; c.lineWidth = 2;
  c.strokeRect(52, 52, W - 104, H - 104);
  c.strokeStyle = 'rgba(58,48,34,.18)'; c.lineWidth = 1;
  c.strokeRect(72, 72, W - 144, H - 144);

  drawPosterMotif(c, th, 'top');
  drawPosterMotif(c, th, 'bottom');

  c.textAlign = 'center';
  c.textBaseline = 'middle';

  const tx = W - 158;
  let ty = 186;
  c.fillStyle = INK;
  c.font = '46px ' + KAI;
  [...p.title].forEach((ch, i) => c.fillText(ch, tx, ty + i * 58));

  ty = ty + p.title.length * 58 + 44;
  c.fillStyle = MUTED;
  c.font = '26px ' + KAI;
  [...(p.dynasty + ' · ' + p.author)].forEach((ch, i) => c.fillText(ch, tx, ty + i * 36));

  const lines = p.lines.filter(Boolean);
  const n = lines.length;
  const areaL = 126, areaR = W - 250;
  const extraGap = p.split ? 0.6 : 0;
  let gap = Math.min(74, (areaR - areaL) / (n + extraGap));
  const maxLen = Math.max(...lines.map(l => l.length));
  const big = n <= 4 ? 74 : (n <= 6 ? 64 : (n <= 9 ? 56 : 46));
  const charH = Math.min(gap * .8, (H - 470) / maxLen, big);
  const step = charH * 1.38;
  gap = Math.max(gap, charH * 1.22);
  const blockW = (n - 1 + extraGap) * gap;
  const startX = (areaL + areaR) / 2 + blockW / 2;
  const blockH = maxLen * step;
  const topY = Math.max(206, (H - blockH) / 2 - 34);

  c.fillStyle = INK;
  c.font = charH + 'px ' + KAI;
  lines.forEach((line, i) => {
    const shift = (p.split && i >= p.split) ? gap * extraGap : 0;
    const x = startX - i * gap - shift;
    [...line].forEach((ch, k) => c.fillText(ch, x, topY + k * step));
  });

  const sx = 152, sy = H - 176, s = 104;
  c.save();
  c.translate(sx, sy);
  c.rotate(-0.04);
  c.fillStyle = '#a63f32';
  c.fillRect(-s / 2, -s / 2, s, s);
  c.strokeStyle = 'rgba(255,255,255,.42)';
  c.lineWidth = 2;
  c.strokeRect(-s / 2 + 7, -s / 2 + 7, s - 14, s - 14);
  c.fillStyle = '#fdf7ea';
  c.font = '38px ' + KAI;
  c.fillText('墨', 0, -24);
  c.fillText('韵', 0, 26);
  c.restore();

  c.fillStyle = 'rgba(90,78,56,.55)';
  c.font = '22px ' + KAI;
  c.fillText('墨 韵 诗 笺 · 一 日 一 读', W / 2, H - 172);

  return cv.toDataURL('image/png');
}

