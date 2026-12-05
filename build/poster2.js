/* ============================================================
   墨韵诗笺 · 诗笺引擎 v2（纯 Canvas 水墨，无外部依赖）
   PosterV2.draw(canvas, poem)  -> 1080x1440
   ============================================================ */
(function () {
  'use strict';

  const W = 1080, H = 1440;      // 逻辑坐标（版式按 1080x1440 设计）
  const SCALE = 4 / 3;           // 实际输出 1440x1920，整体放大，线条与字更细腻
  const F_KAI = '"KaiTi","STKaiti","Kaiti SC","楷体","Songti SC",serif';
  const F_SONG = '"Songti SC","SimSun","宋体","Source Han Serif SC",serif';

  /* ---------- 基础工具 ---------- */
  function A(hex, a) {
    const h = hex.replace('#', '');
    const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }
  function rngOf(seedStr) {
    let s = 2166136261;
    for (let i = 0; i < seedStr.length; i++) { s ^= seedStr.charCodeAt(i); s = Math.imul(s, 16777619); }
    s = s >>> 0 || 7;
    return function () { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  }
  function vtext(c, text, x, y, size, color, opt) {
    opt = opt || {};
    const sp = opt.spacing || size * 1.16;
    c.font = (opt.weight || '') + ' ' + size + 'px ' + (opt.font || F_KAI);
    c.fillStyle = color;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    for (let i = 0; i < text.length; i++) c.fillText(text[i], x, y + i * sp);
    return y + text.length * sp;
  }
  function htext(c, text, x, y, size, color, opt) {
    opt = opt || {};
    c.font = (opt.weight || '') + ' ' + size + 'px ' + (opt.font || F_KAI);
    c.fillStyle = color;
    c.textAlign = opt.align || 'left';
    c.textBaseline = 'alphabetic';
    c.fillText(text, x, y, opt.max || 4000);
  }

  /* ---------- 纸 ---------- */
  const PAPER = {
    page:     { top: '#f7f2e6', mid: '#f4efe3', bot: '#ece5d5', fiber: '#8a7d66', edge: '#8a7a5e', ink: '#26241f', soft: '#5c5344', muted: '#8a8172', seal: '#a63f32' },
    moon:     { top: '#eef3f4', mid: '#f2f6f6', bot: '#e6eeef', fiber: '#8b9aa0', edge: '#8a7a5e', ink: '#1b2733', soft: '#4d6270', muted: '#6d7d86', seal: '#a5382b' },
    heroic:   { top: '#f6f0e0', mid: '#f4eeda', bot: '#eee4cb', fiber: '#9a8763', edge: '#8b6f45', ink: '#241f17', soft: '#5c503a', muted: '#7c6a4c', seal: '#a83a28' },
    farewell: { top: '#edf1f0', mid: '#f0f3f1', bot: '#e3eae7', fiber: '#8a9a94', edge: '#7f7a62', ink: '#1f2b2c', soft: '#4b5f5f', muted: '#6d7f7c', seal: '#a63c2c' }
  };

  function paper(c, th, rnd) {
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, th.top); g.addColorStop(.52, th.mid); g.addColorStop(1, th.bot);
    c.fillStyle = g; c.fillRect(0, 0, W, H);

    const rg = c.createRadialGradient(W * .46, H * .30, 60, W * .46, H * .34, W * .95);
    rg.addColorStop(0, 'rgba(255,255,255,.50)');
    rg.addColorStop(.55, 'rgba(255,255,255,.16)');
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = rg; c.fillRect(0, 0, W, H);

    // 纤维
    c.lineCap = 'round';
    for (let i = 0; i < 4600; i++) {
      const x = rnd() * W, y = rnd() * H;
      const len = 2 + rnd() * 12, ang = (rnd() - .5) * .5;
      c.strokeStyle = th.fiber;
      c.globalAlpha = .016 + rnd() * .038;
      c.lineWidth = .5 + rnd() * .8;
      c.beginPath(); c.moveTo(x, y);
      c.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len * .35);
      c.stroke();
    }
    // 帘纹
    c.globalAlpha = .018; c.strokeStyle = th.fiber; c.lineWidth = .9;
    for (let x = 8; x < W; x += 7) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
    // 云斑
    for (let i = 0; i < 24; i++) {
      const x = rnd() * W, y = rnd() * H, r = 70 + rnd() * 200;
      const rg2 = c.createRadialGradient(x, y, 0, x, y, r);
      rg2.addColorStop(0, 'rgba(146,116,74,' + (0.012 + rnd() * .026).toFixed(3) + ')');
      rg2.addColorStop(1, 'rgba(146,116,74,0)');
      c.fillStyle = rg2; c.fillRect(x - r, y - r, r * 2, r * 2);
    }
    c.globalAlpha = 1;

    // 做旧边：四边内渐深
    const band = 46;
    ['top', 'bottom', 'left', 'right'].forEach(function (side) {
      let g2;
      if (side === 'top') { g2 = c.createLinearGradient(0, 0, 0, band); g2.addColorStop(0, A(th.edge, .16)); g2.addColorStop(1, A(th.edge, 0)); }
      if (side === 'bottom') { g2 = c.createLinearGradient(0, H, 0, H - band); g2.addColorStop(0, A(th.edge, .18)); g2.addColorStop(1, A(th.edge, 0)); }
      if (side === 'left') { g2 = c.createLinearGradient(0, 0, band, 0); g2.addColorStop(0, A(th.edge, .14)); g2.addColorStop(1, A(th.edge, 0)); }
      if (side === 'right') { g2 = c.createLinearGradient(W, 0, W - band, 0); g2.addColorStop(0, A(th.edge, .14)); g2.addColorStop(1, A(th.edge, 0)); }
      c.fillStyle = g2;
      c.fillRect(side === 'top' ? 0 : side === 'bottom' ? 0 : side === 'left' ? 0 : W - band,
        side === 'top' ? 0 : side === 'bottom' ? H - band : 0,
        side === 'left' || side === 'right' ? band : W,
        side === 'top' || side === 'bottom' ? band : H);
    });
    // 毛边纤维
    c.strokeStyle = th.edge;
    for (let i = 0; i < 240; i++) {
      const t = rnd();
      let x, y, dx, dy;
      if (t < .25) { x = rnd() * W; y = 0; dx = (rnd() - .5) * 3; dy = 3 + rnd() * 7; }
      else if (t < .5) { x = rnd() * W; y = H; dx = (rnd() - .5) * 3; dy = -(3 + rnd() * 7); }
      else if (t < .75) { x = 0; y = rnd() * H; dx = 3 + rnd() * 7; dy = (rnd() - .5) * 3; }
      else { x = W; y = rnd() * H; dx = -(3 + rnd() * 7); dy = (rnd() - .5) * 3; }
      c.globalAlpha = .05 + rnd() * .10;
      c.lineWidth = .6 + rnd() * .6;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + dx, y + dy); c.stroke();
    }
    c.globalAlpha = 1;
  }

  function frame(c, th) {
    c.save();
    c.strokeStyle = A(th.ink, .62); c.lineWidth = 1.7;
    c.strokeRect(52, 52, W - 104, H - 104);
    c.strokeStyle = A(th.ink, .34); c.lineWidth = .9;
    c.strokeRect(66, 66, W - 132, H - 132);
    c.restore();
  }

  function grain(c, rnd) {
    const img = c.getImageData(0, 0, c.canvas.width, c.canvas.height);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const n = (rnd() - .5) * 9;
      d[i] += n; d[i + 1] += n; d[i + 2] += n;
    }
    c.putImageData(img, 0, 0);
  }

  /* ---------- 水墨图元 ---------- */
  function mist(c, x0, y, h, a, tone) {
    const g = c.createLinearGradient(0, y - h / 2, 0, y + h / 2);
    g.addColorStop(0, 'rgba(255,255,255,0)');
    g.addColorStop(.42, 'rgba(255,255,255,' + a + ')');
    g.addColorStop(.62, (tone || 'rgba(255,255,255,') + (a * .55) + ')');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; c.fillRect(0, y - h / 2, W, h);
  }

  function ridge(c, th, rnd, baseY, amp, alpha, segs, x0, x1) {
    segs = segs || 9; x0 = x0 || -30; x1 = x1 || W + 30;
    const step = (x1 - x0) / segs;
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      pts.push([x0 + i * step, baseY - Math.abs(Math.sin(i * 1.9 + rnd() * 1.4)) * amp - rnd() * amp * .3]);
    }
    c.save();
    c.beginPath();
    c.moveTo(x0, H + 20);
    c.lineTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) {
      const p = pts[i - 1], q = pts[i];
      c.quadraticCurveTo(p[0] + step * .55, Math.min(p[1], q[1]) - amp * .10, q[0], q[1]);
    }
    c.lineTo(x1, H + 20); c.closePath();
    const g = c.createLinearGradient(0, baseY - amp * 1.2, 0, H);
    g.addColorStop(0, A(th.soft, alpha));
    g.addColorStop(.45, A(th.soft, alpha * .55));
    g.addColorStop(1, A(th.soft, 0));
    c.fillStyle = g; c.fill();
    c.clip();
    // 皴擦（只在高山上用，矮坡不用，避免变成草刺）
    for (let i = 0; amp >= 90 && i < 90; i++) {
      const x = x0 + rnd() * (x1 - x0);
      const y = baseY - rnd() * amp * .9 + 10;
      c.strokeStyle = A(th.ink, .05 + rnd() * .07);
      c.lineWidth = .7 + rnd() * 1.4;
      c.beginPath(); c.moveTo(x, y);
      c.lineTo(x + (rnd() - .5) * 26, y + 10 + rnd() * 40);
      c.stroke();
    }
    c.restore();
  }

  function moon(c, x, y, r) {
    const glow = c.createRadialGradient(x, y, r * .7, x, y, r * 4.6);
    glow.addColorStop(0, 'rgba(255,253,241,.55)');
    glow.addColorStop(.30, 'rgba(255,251,233,.20)');
    glow.addColorStop(1, 'rgba(255,251,233,0)');
    c.fillStyle = glow; c.fillRect(x - r * 4.6, y - r * 4.6, r * 9.2, r * 9.2);
    const d = c.createRadialGradient(x - r * .34, y - r * .36, r * .12, x, y, r * 1.05);
    d.addColorStop(0, 'rgba(255,254,248,.99)');
    d.addColorStop(.7, 'rgba(253,248,232,.97)');
    d.addColorStop(1, 'rgba(248,242,220,.90)');
    c.fillStyle = d; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 1.6; c.stroke();
  }

  function water(c, th, rnd, y0, y1, alpha, waves) {
    const g = c.createLinearGradient(0, y0, 0, y1);
    g.addColorStop(0, A(th.soft, alpha * .8));
    g.addColorStop(.35, A(th.soft, alpha * .30));
    g.addColorStop(1, A(th.soft, alpha * .10));
    c.fillStyle = g; c.fillRect(70, y0, W - 140, y1 - y0);
    for (let i = 0; i < (waves || 90); i++) {
      const y = y0 + Math.pow(rnd(), .7) * (y1 - y0);
      const len = 20 + rnd() * 120;
      const x = 70 + rnd() * (W - 140 - len);
      c.strokeStyle = A(th.ink, .05 + rnd() * .09);
      c.lineWidth = .8 + rnd() * 1.2;
      c.beginPath(); c.moveTo(x, y);
      c.quadraticCurveTo(x + len * .5, y - 3 - rnd() * 4, x + len, y + (rnd() - .5) * 3);
      c.stroke();
    }
  }

  function cliff(c, th, rnd, x, w, topY, alpha) {
    c.save();
    c.beginPath();
    c.moveTo(x - 40, H);
    c.lineTo(x - 40, topY + 120);
    let cx = x, cy = topY;
    for (let i = 0; i < 7; i++) {
      const nx = x + w * (i + 1) / 7;
      const ny = topY + (rnd() - .5) * 54 + i * 10;
      c.quadraticCurveTo((cx + nx) / 2 + (rnd() - .5) * 30, Math.min(cy, ny) - 26, nx, ny);
      cx = nx; cy = ny;
    }
    c.lineTo(x + w + 40, H + 10);
    c.closePath();
    const g = c.createLinearGradient(0, topY, 0, H);
    g.addColorStop(0, A(th.ink, alpha * 1.1));
    g.addColorStop(.5, A(th.ink, alpha * .55));
    g.addColorStop(1, A(th.ink, alpha * .25));
    c.fillStyle = g; c.fill();
    c.clip();
    // 斧劈皴
    for (let i = 0; i < 70; i++) {
      const px = x + rnd() * w, py = topY + rnd() * (H - topY);
      c.strokeStyle = 'rgba(255,255,255,' + (.03 + rnd() * .07) + ')';
      c.lineWidth = 1 + rnd() * 2.2;
      c.beginPath(); c.moveTo(px, py); c.lineTo(px + 16 + rnd() * 30, py + 10 + rnd() * 14); c.stroke();
    }
    // 苔点
    for (let i = 0; i < 40; i++) {
      const px = x + rnd() * w, py = topY + rnd() * 60;
      c.fillStyle = A(th.ink, .10 + rnd() * .14);
      c.beginPath(); c.arc(px, py, 1.4 + rnd() * 2.6, 0, 6.3); c.fill();
    }
    c.restore();
  }

  function boat(c, th, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    c.fillStyle = A(th.ink, .42);
    c.beginPath();
    c.moveTo(-58, 0); c.quadraticCurveTo(0, 26, 58, 0);
    c.quadraticCurveTo(20, 10, -58, 0); c.fill();
    c.beginPath(); c.moveTo(-46, -2); c.quadraticCurveTo(-30, -22, -6, -20); c.lineTo(-6, -2); c.closePath(); c.fill();
    c.fillStyle = A(th.ink, .30);
    c.beginPath(); c.moveTo(-30, -18); c.lineTo(4, -18); c.lineTo(10, -6); c.lineTo(-30, -4); c.closePath(); c.fill();
    c.restore();
  }

  function willow(c, th, rnd, x, y, hgt, alpha) {
    c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
    const ink = th.soft;

    // 入画的一角老枝
    c.strokeStyle = A(ink, alpha * .40); c.lineWidth = 5.2;
    c.beginPath(); c.moveTo(x - 40, y + 8);
    c.bezierCurveTo(x + 24, y - 12, x + 92, y - 26, x + 156, y - 40); c.stroke();
    c.strokeStyle = A(ink, alpha * .26); c.lineWidth = 2.0;
    c.beginPath(); c.moveTo(x + 30, y - 4);
    c.quadraticCurveTo(x + 52, y - 18, x + 74, y - 26); c.stroke();

    // 四五根垂丝，长短错落
    const roots = [
      [x + 26, y - 6], [x + 54, y - 14], [x + 84, y - 22], [x + 118, y - 30], [x + 150, y - 38]
    ];
    for (let i = 0; i < roots.length; i++) {
      const rx = roots[i][0], ry = roots[i][1];
      const len = hgt * (.7 + .5 * (i % 3) / 2 + rnd() * .2);
      const sway = (i % 2 ? 1 : -1) * (26 + rnd() * 22);
      c.strokeStyle = A(ink, alpha * (.34 + rnd() * .16));
      c.lineWidth = 1.0;
      c.beginPath(); c.moveTo(rx, ry);
      c.bezierCurveTo(rx + sway * .2, ry + len * .34, rx + sway * .75, ry + len * .68, rx + sway, ry + len);
      c.stroke();

      let k = .12, side = 1;
      while (k < .95) {
        if (rnd() > .18) {
          const px = rx + sway * Math.pow(k, 1.15);
          const py = ry + len * k;
          const ll = 6 + rnd() * 6;
          c.strokeStyle = A(ink, alpha * (.22 + rnd() * .22));
          c.lineWidth = 1.4;
          c.beginPath();
          c.moveTo(px, py);
          c.quadraticCurveTo(px + side * ll * .4, py + ll * .3, px + side * ll * .7, py + ll * .8);
          c.stroke();
          side = -side;
        }
        k += .085 + rnd() * .06;
      }
    }
    c.restore();
  }
  function rain(c, th, rnd, n) {
    c.save(); c.lineCap = 'round';
    for (let i = 0; i < (n || 240); i++) {
      const x = rnd() * (W + 160) - 40, y = rnd() * H;
      const len = 9 + rnd() * 16;
      c.strokeStyle = A(th.ink, .04 + rnd() * .08);
      c.lineWidth = .6 + rnd() * .6;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x - 7, y + len); c.stroke();
    }
    c.restore();
  }

  function geese(c, th, rnd, x, y, n, s) {
    c.save(); c.strokeStyle = A(th.ink, .55); c.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const gx = x + i * s * 1.7 + (rnd() - .5) * 10;
      const gy = y - Math.abs(i - n / 2) * s * .75 + (rnd() - .5) * 8;
      const w = s * (.9 + rnd() * .3);
      c.lineWidth = 1.6 + rnd() * .5;
      c.beginPath();
      c.moveTo(gx - w, gy + w * .34);
      c.quadraticCurveTo(gx - w * .42, gy - w * .30, gx, gy + w * .06);
      c.quadraticCurveTo(gx + w * .42, gy - w * .30, gx + w, gy + w * .34);
      c.stroke();
    }
    c.restore();
  }

  function plum(c, th, rnd, x, y) {
    c.save(); c.lineCap = 'round';
    c.strokeStyle = A(th.ink, .55);
    c.lineWidth = 6;
    c.beginPath(); c.moveTo(x - 40, y + 60);
    c.bezierCurveTo(x + 30, y + 20, x + 30, y - 40, x + 96, y - 96); c.stroke();
    c.lineWidth = 3;
    c.beginPath(); c.moveTo(x + 30, y - 10);
    c.bezierCurveTo(x + 70, y - 30, x + 80, y - 62, x + 118, y - 74); c.stroke();
    c.lineWidth = 2;
    c.beginPath(); c.moveTo(x + 34, y - 40);
    c.quadraticCurveTo(x + 66, y - 58, x + 78, y - 96); c.stroke();
    const spots = [[96, -96], [118, -74], [78, -96], [52, -30], [30, -6], [70, -52], [8, -18]];
    for (let i = 0; i < spots.length; i++) {
      const px = x + spots[i][0] + (rnd() - .5) * 8;
      const py = y + spots[i][1] + (rnd() - .5) * 8;
      const r = 6 + rnd() * 3;
      for (let p = 0; p < 5; p++) {
        const ang = p * Math.PI * 2 / 5 + rnd() * .3;
        c.fillStyle = A(th.seal, .30 + rnd() * .18);
        c.beginPath();
        c.ellipse(px + Math.cos(ang) * r * .9, py + Math.sin(ang) * r * .9, r * .78, r * .62, ang, 0, 6.3);
        c.fill();
      }
      c.fillStyle = A(th.seal, .42);
      c.beginPath(); c.arc(px, py, r * .34, 0, 6.3); c.fill();
      c.fillStyle = A(th.ink, .35);
      c.beginPath(); c.arc(px, py, r * .16, 0, 6.3); c.fill();
    }
    c.restore();
  }


  function ting(c, th, x, y, alpha) {
    c.save(); c.translate(x, y);
    c.fillStyle = A(th.ink, alpha);
    c.beginPath();
    c.moveTo(-46, 0);
    c.quadraticCurveTo(-30, -26, 0, -30);
    c.quadraticCurveTo(30, -26, 46, 0);
    c.quadraticCurveTo(20, -8, 0, -8);
    c.quadraticCurveTo(-20, -8, -46, 0);
    c.fill();
    c.fillRect(-30, -4, 3.4, 42);
    c.fillRect(26.6, -4, 3.4, 42);
    c.fillRect(-10, -4, 2.4, 42);
    c.fillRect(7.6, -4, 2.4, 42);
    c.fillRect(-38, 38, 76, 4);
    c.restore();
  }
  function seal(c, x, y, s, chars, ink, rnd, opt) {
    opt = opt || {};
    const off = document.createElement('canvas');
    off.width = s * 2; off.height = s * 2;
    const g = off.getContext('2d');
    g.scale(2, 2);

    // 印底：略不规则的方
    g.fillStyle = ink;
    g.beginPath();
    const pad = s * .02;
    g.moveTo(pad, pad * .6);
    g.lineTo(s - pad * .5, pad);
    g.lineTo(s - pad, s - pad * .7);
    g.lineTo(pad * .6, s - pad * .2);
    g.closePath();
    g.fill();

    // 印泥斑驳（细密白点）
    g.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < s * s * .22; i++) {
      g.globalAlpha = .06 + rnd() * .18;
      g.beginPath();
      g.arc(rnd() * s, rnd() * s, .4 + rnd() * 1.1, 0, 6.3);
      g.fill();
    }
    // 边角磨损
    g.globalAlpha = .8;
    for (let i = 0; i < 10; i++) {
      g.beginPath();
      g.arc(rnd() * s, rnd() < .5 ? 0 : s, 1.2 + rnd() * 2.6, 0, 6.3);
      g.fill();
    }

    // 阴文：字留白
    g.globalAlpha = 1;
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const two = chars.length >= 2;
    const fs = two ? s * .52 : s * .58;
    g.font = 'bold ' + fs + 'px ' + F_SONG;
    if (two) {
      g.fillText(chars[0], s * .5, s * .30);
      g.fillText(chars[1], s * .5, s * .70);
      if (chars.length > 2) { g.font = 'bold ' + (fs * .8) + 'px ' + F_SONG; g.fillText(chars[2], s * .5, s * .92); }
    } else {
      g.fillText(chars, s * .5, s * .54);
    }
    g.globalCompositeOperation = 'source-over';

    c.save();
    c.translate(x, y);
    c.rotate((rnd() - .5) * .035);
    c.globalAlpha = opt.alpha || .9;
    c.drawImage(off, -s / 2, -s / 2, s, s);
    c.restore();
  }

  /* ---------- 版式 ---------- */
  function layoutText(c, p, th, rnd, conf) {
    conf = conf || {};
    const n = p.lines.length;
    const maxLen = Math.max.apply(null, p.lines.map(function (l) { return l.length; }));
    const long = n >= 14;

    const meta = (p.dynasty ? p.dynasty + ' · ' : '') + p.author;

    if (long) {
      // 长调：横幅题名，整幅宽度留给正文
      c.font = '40px ' + F_KAI;
      const tw = c.measureText(p.title).width;
      htext(c, p.title, W - 92, 178, 40, th.ink, { align: 'right', font: F_KAI });
      htext(c, meta, W - 92, 220, 21, th.muted, { align: 'right', font: F_SONG });
      seal(c, W - 92 - tw - 34, 156, 34, '韵', th.seal, rnd, { alpha: .78 });
    } else {
      const titleX = conf.titleX || W - 148;
      const titleY = conf.titleY || 196;
      const tSize = conf.titleSize || 54;
      seal(c, titleX + 32, titleY - 46, 34, '韵', th.seal, rnd, { alpha: .78 });
      const y = vtext(c, p.title, titleX, titleY, tSize, th.ink, { spacing: tSize * 1.28, font: F_KAI });
      vtext(c, meta, titleX, y + 28, 21, th.muted, { spacing: 30, font: F_SONG });
    }

    const areaL = long ? 88 : 96;
    const areaR = long ? W - 88 : W - 236;
    const topY = long ? 330 : 320;
    const botY = H - 300;
    const availW = areaR - areaL;
    const availH = botY - topY;

    let gap = Math.min(98, availW / (n + .30));
    let charH = Math.min(gap * (n > 14 ? .74 : n <= 4 ? .86 : .66), availH / (maxLen + 1), n <= 4 ? 92 : 84);
    if (n <= 4) gap = Math.max(gap, charH * 1.42);
    const blockW = (n - 1) * gap;
    let rightX = Math.min(areaR, W * .5 + blockW * .5);
    if (long) rightX = areaR;
    const blockH = maxLen * charH * 1.38;
    const poemTop = long ? topY + 16 : topY + Math.max(0, (availH - blockH) * .45);
    const lineH = charH * 1.38;

    c.textAlign = 'center'; c.textBaseline = 'middle';
    const punct = '，。、；：？！「」《》（）';

    // 乌丝栏：淡淡界格，让密排的长调有秩序
    if (long) {
      const top = poemTop - lineH * .62;
      const hgt2 = (maxLen - 1) * lineH + lineH * 1.05;
      c.save();
      c.strokeStyle = A(th.ink, .075);
      c.lineWidth = .7;
      for (let i = 0; i <= n; i++) {
        const x = rightX + gap * .5 - i * gap;
        c.beginPath(); c.moveTo(x, top); c.lineTo(x, top + hgt2); c.stroke();
      }
      c.beginPath(); c.moveTo(rightX + gap * .5, top); c.lineTo(rightX - (n - 1) * gap - gap * .5, top); c.stroke();
      c.restore();
    }
    for (let i = 0; i < n; i++) {
      const x = rightX - i * gap;
      const line = p.lines[i];
      c.font = charH + 'px ' + F_KAI;
      c.fillStyle = A(th.ink, .94);
      let cy = poemTop;
      for (let k = 0; k < line.length; k++) {
        const ch = line[k];
        if (punct.indexOf(ch) >= 0) {
          c.fillText(ch, x + charH * .34, cy - charH * .10);
          cy += lineH * .42;
        } else {
          c.fillText(ch, x, cy);
          cy += lineH;
        }
      }
    }

    // 落款：干支纪年 + 印
    const dateStr = conf.inscription || '丙午年冬';
    const insX = 146, insY = long ? H - 250 : H - 330;
    const iy = vtext(c, dateStr, insX, insY, 21, th.muted, { spacing: 28, font: F_SONG });
    seal(c, insX, Math.min(iy + 44, H - 92), 56, '墨韵', th.seal, rnd, { alpha: .90 });
  }

  /* ---------- 三首样张的专属构图 ---------- */
  // 远山 + 水岸：统一的底部景深
  function bankScene(c, th, rnd, opt) {
    opt = opt || {};
    const y0 = opt.y || 1120;
    // 远山两层
    ridge(c, th, rnd, y0 + 40, opt.amp || 56, .10, 9);
    mist(c, 0, y0 + 8, 120, .55);
    ridge(c, th, rnd, y0 + 118, 26, .16, 7);
    mist(c, 0, y0 + 96, 90, .45);
    // 水面
    const wg = c.createLinearGradient(0, y0 + 120, 0, H);
    wg.addColorStop(0, A(th.soft, .10));
    wg.addColorStop(.5, A(th.soft, .05));
    wg.addColorStop(1, A(th.soft, 0));
    c.fillStyle = wg; c.fillRect(0, y0 + 120, W, H - y0 - 120);
    // 波纹
    for (let i = 0; i < (opt.waves || 110); i++) {
      const t = Math.pow(rnd(), .75);
      const y = y0 + 130 + t * 190;
      const x = 40 + rnd() * (W - 160);
      const len = 18 + rnd() * (40 + t * 90);
      c.strokeStyle = A(th.ink, .02 + rnd() * .055);
      c.lineWidth = .7 + rnd() * .9;
      c.beginPath(); c.moveTo(x, y);
      c.quadraticCurveTo(x + len * .5, y - 2 - t * 3, x + len, y + (rnd() - .5) * 2);
      c.stroke();
    }
    // 月影（可选）
    if (opt.moonX) {
      c.save();
      c.globalAlpha = .22;
      const mg = c.createLinearGradient(0, y0 + 140, 0, H);
      mg.addColorStop(0, 'rgba(255,252,238,.9)');
      mg.addColorStop(1, 'rgba(255,252,238,0)');
      c.fillStyle = mg;
      c.beginPath();
      c.ellipse(opt.moonX, y0 + 190, 30, 96, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }
  }

  const COMPOSE = {
    /* 月夜：孤月、霜地、远山 */
    jingyesi: function (c, p, th, rnd) {
      moon(c, 246, 252, 58);
      c.save();
      const g = c.createLinearGradient(246, 300, 520, 1180);
      g.addColorStop(0, 'rgba(255,255,246,.20)');
      g.addColorStop(.55, 'rgba(255,255,246,.06)');
      g.addColorStop(1, 'rgba(255,255,246,0)');
      c.fillStyle = g;
      c.beginPath(); c.moveTo(206, 316); c.lineTo(600, 1200); c.lineTo(168, 1200); c.closePath(); c.fill();
      c.restore();
      ridge(c, th, rnd, 1262, 26, .09, 8);
      for (let i = 0; i < 240; i++) {
        const x = 80 + rnd() * (W - 160), y = 1250 + rnd() * 104;
        c.fillStyle = 'rgba(255,255,255,' + (.28 + rnd() * .45) + ')';
        c.beginPath(); c.arc(x, y, .6 + rnd() * 1.2, 0, 6.3); c.fill();
      }
      layoutText(c, p, th, rnd);
    },

    /* 赤壁：晓月、大江、远山 */
    niannujiaochibi: function (c, p, th, rnd) {
      moon(c, 288, 244, 42);
      // 江面淡墨，左下留白给落款
      const g = c.createLinearGradient(0, 1010, 0, H);
      g.addColorStop(0, A(th.soft, 0));
      g.addColorStop(.22, A(th.soft, .07));
      g.addColorStop(.55, A(th.soft, .09));
      g.addColorStop(1, A(th.soft, 0));
      c.fillStyle = g; c.fillRect(0, 1010, W, H - 1010);
      ridge(c, th, rnd, 1002, 48, .07, 9);
      mist(c, 0, 1042, 90, .30);
      for (let i = 0; i < 150; i++) {
        const t = Math.pow(rnd(), .8);
        const y = 1080 + t * 220;
        const x = 210 + rnd() * (W - 330);
        const len = 24 + rnd() * (60 + t * 90);
        c.strokeStyle = A(th.ink, .02 + rnd() * .07);
        c.lineWidth = .8 + rnd() * 1.1;
        c.beginPath(); c.moveTo(x, y);
        c.quadraticCurveTo(x + len * .45, y - 2 - t * 4, x + len, y + (rnd() - .5) * 3);
        c.stroke();
      }
      mist(c, 0, 1046, 120, .36);
      // 月影在江心
      c.save();
      c.globalAlpha = .18;
      const mg = c.createLinearGradient(0, 1100, 0, H);
      mg.addColorStop(0, 'rgba(255,252,238,.9)');
      mg.addColorStop(1, 'rgba(255,252,238,0)');
      c.fillStyle = mg;
      c.beginPath(); c.ellipse(286, 1180, 26, 84, 0, 0, Math.PI * 2); c.fill();
      c.restore();
      layoutText(c, p, th, rnd);
    },

    /* 雨霖铃：垂柳、残月、细雨、寒江 */
    yulinling: function (c, p, th, rnd) {
      moon(c, 760, 306, 32);
      willow(c, th, rnd, 36, 112, 300, .60);
      rain(c, th, rnd, 170);
      bankScene(c, th, rnd, { y: 1104, amp: 40, waves: 120 });
      layoutText(c, p, th, rnd);
    }
  };
  /* ---------- 赋 / 文：横排笺纸 ---------- */
  const PROSE_DATE = '丙午年冬';
  function layoutProse(c, p, th, rnd) {
    const x0 = 132, x1 = W - 132;
    const maxW = x1 - x0;
    const y0 = 320;
    const fs = p.lines.length > 6 ? 24.5 : 26.5;
    const lh = fs * 1.98;

    htext(c, p.title, W / 2, 196, p.title.length > 14 ? 34 : 42, th.ink, { align: 'center', weight: '600' });
    htext(c, [p.dynasty, p.author].filter(Boolean).join(' · '), W / 2, 246, 20, th.muted, { align: 'center' });

    c.save();
    c.font = fs + 'px ' + F_KAI;
    c.textAlign = 'left';
    c.textBaseline = 'alphabetic';
    c.fillStyle = th.ink;

    const lines = [];
    for (const raw of p.lines) {
      const text = String(raw || '').replace(/\s+/g, '');
      if (!text) { lines.push(''); continue; }
      let buf = '　　';
      for (const ch of text) {
        const tt = buf + ch;
        if (c.measureText(tt).width > maxW && buf !== '　　') { lines.push(buf); buf = ch; }
        else buf = tt;
      }
      lines.push(buf);
    }

    c.strokeStyle = 'rgba(150,58,44,.13)';
    c.lineWidth = .8;
    for (let i = 0; i <= Math.floor((1306 - y0) / lh) + 1; i++) {
      const y = y0 + i * lh - fs * 1.28;
      c.beginPath(); c.moveTo(x0 - 18, y); c.lineTo(x1 + 18, y); c.stroke();
    }

    let y = y0;
    for (const line of lines) {
      if (y > 1300) break;
      c.fillText(line, x0, y);
      y += lh;
    }
    c.restore();

    vtext(c, PROSE_DATE, 84, 1216, 17, th.muted, { spacing: 26 });
    seal(c, W - 128, 1264, 62, '墨韵', th.seal || th.ink, rnd, { chars: '墨韵' });
  }

  /* 按题材挑一张纸 */
  function pickTheme(p) {
    const t = (p.tags || []).join(' ') + ' ' + (p.title || '') + ' ' + (p.form || '');
    if (/豪放|怀古|壮志|英雄|战场|悲壮/.test(t)) return 'heroic';
    if (/边塞|塞外|从军|征战|关山|戍边|沙场/.test(t)) return 'frontier';
    if (/梅|雪|咏物|兰|菊/.test(t)) return 'plum';
    if (/送别|离别|别情|思乡|怀人|闺怨|悼亡/.test(t)) return 'farewell';
    if (/江|湖|浪|潮|水|海/.test(t)) return 'water';
    if (/月|夜|秋|霜/.test(t)) return 'moon';
    if (/山|田|园|村|隐居|禅|寺/.test(t)) return 'mountain';
    if (/春|花|燕|柳|新晴/.test(t)) return 'spring';
    if (/秋|枫|露|寒|暮/.test(t)) return 'autumn';
    return 'warm';
  }

  /* ---------- 入口 ---------- */
  function draw(canvas, poem, opts) {
    opts = opts || {};
    canvas.width = Math.round(W * SCALE); canvas.height = Math.round(H * SCALE);
    const c = canvas.getContext('2d');
    c.setTransform(SCALE, 0, 0, SCALE, 0, 0);
    const rnd = rngOf(poem.id || poem.title || 'seal');
    const themeName = opts.theme || poem.theme || pickTheme(poem);
    const th = PAPER[themeName] || PAPER.moon;

    c.clearRect(0, 0, W, H);
    paper(c, th, rnd);
    frame(c, th);

    if (poem.prose) {
      layoutProse(c, poem, th, rnd);
      grain(c, rnd);
      return canvas;
    }

    const compose = COMPOSE[poem.id];
    if (compose) compose(c, poem, th, rnd);
    else {
      ridge(c, th, rnd, 1180, 40, .12, 8);
      mist(c, 70, 1160, 110, .45);
      layoutText(c, poem, th, rnd);
    }

    grain(c, rnd);
    return canvas;
  }

  window.PosterV2 = { draw: draw, W: W, H: H, PAPER: PAPER };
})();
