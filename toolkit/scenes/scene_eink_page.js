// Scene module: "How an e-reader holds a page with no power" — sets: a bedroom at night by a bedside lamp (reader in hand)
// → split: phone vs e-reader, power meters drop, the phone goes black, the page stays → zoom: a honeycomb of capsules forming
// a letter, a hair laid across for scale → one capsule cut open: white (+) and black (-) specks in clear liquid → three capsules
// between electrodes: specks sort, "what you see" strip; power off, specks freeze, energy trace spikes only at page turns
// → big reader: ghosted page, black-and-back flash → back in the bedroom: lamp light bouncing off the page to the eye.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Weeks on one page', 'Screens that redraw', 'More like paper', 'Millions of capsules', 'Black and white specks', 'Opposite charges',
    'A pull and a push', 'Paper or ink', 'Power off', 'Free to just sit', 'The page-turn flash', 'No light of its own'];
  const offs = [];
  function layerN(ctx, a, fn, n) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!offs[n]) { const c = document.createElement('canvas'); c.width = W; c.height = H; offs[n] = [c, c.getContext('2d')]; }
    const [c, oc] = offs[n]; oc.setTransform(1, 0, 0, 1, 0, 0); oc.clearRect(0, 0, W, H); fn(oc);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(c, 0, 0); ctx.restore();
  }
  function txt(ctx, s, x, y, size, col, align = 'center', a = 1) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = `700 ${size}px ${FONT}`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore();
  }
  const PAPER = '#D8D3C4', INK = '#1A1E26', BEZEL = '#1C2433';

  // page of "text": grey bars
  function page(ctx, x, y, w, h, seed, col = '#3A3F4A', a = 1) {
    if (a <= 0) return; const r = mulberry(seed), lh = h / 13; ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = col;
    for (let i = 0; i < 12; i++) { let xx = x; const end = x + w * (i === 11 || i === 5 ? 0.55 : 1);
      while (xx < end - 20) { const ww = Math.min(end - xx, 20 + r() * 70); rr(ctx, xx, y + i * lh + lh * 0.3, ww, lh * 0.42, lh * 0.2); ctx.fill(); xx += ww + lh * 0.35; } }
    ctx.restore();
  }
  function reader(ctx, cx, cy, w, h, o = {}) {
    ctx.save(); ctx.translate(cx, cy); if (o.rot) ctx.rotate(o.rot);
    rr(ctx, -w / 2, -h / 2, w, h, w * 0.08); ctx.fillStyle = BEZEL; ctx.fill();
    ctx.strokeStyle = '#3A4A62'; ctx.lineWidth = Math.max(2, w * 0.01); ctx.stroke();
    const m = w * 0.08, sw = w - 2 * m, sh = h - 2.4 * m, sy = -h / 2 + m;
    const scr = o.screen || PAPER;
    ctx.fillStyle = scr; ctx.fillRect(-sw / 2, sy, sw, sh);
    if (o.lit) { const g = ctx.createLinearGradient(-sw / 2, sy, sw / 2, sy + sh); g.addColorStop(0, hexA(C.amber, 0.18 * o.lit)); g.addColorStop(1, 'rgba(0,0,0,0.12)'); ctx.fillStyle = g; ctx.fillRect(-sw / 2, sy, sw, sh); }
    if (o.ghost) page(ctx, -sw / 2 + sw * 0.1, sy + sh * 0.06, sw * 0.8, sh * 0.88, o.ghostSeed || 7, '#8E8B82', o.ghost);
    if (o.text !== 0) page(ctx, -sw / 2 + sw * 0.1, sy + sh * 0.06, sw * 0.8, sh * 0.88, o.seed || 3, '#3A3F4A', o.text ?? 1);
    ctx.restore();
  }

  // ---------- bedroom ----------
  function bedroom(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx || 540, s.cy || 960);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#16263B'); g.addColorStop(1, '#0F1B2D'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    // window + moon
    rr(ctx, 700, 420, 220, 300, 12); ctx.fillStyle = '#1A3150'; ctx.fill(); bloom(ctx, 830, 500, 260, C.cyan, 0.12);
    ctx.fillStyle = '#DCE6F2'; ctx.beginPath(); ctx.arc(850, 500, 34, 0, 7); ctx.fill();
    ctx.strokeStyle = '#0A1220'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(810, 420); ctx.lineTo(810, 720); ctx.moveTo(700, 570); ctx.lineTo(920, 570); ctx.stroke();
    ctx.translate(0, -190);
    // floor
    ctx.fillStyle = '#0B1422'; ctx.fillRect(-800, 1300, W + 1600, 1400);
    // bed
    rr(ctx, 330, 900, 720, 290, 30); ctx.fillStyle = '#22324A'; ctx.fill();
    rr(ctx, 300, 1150, 800, 150, 34); ctx.fillStyle = '#33465F'; ctx.fill();
    rr(ctx, 560, 1185, 540, 170, 30); ctx.fillStyle = '#2A3A50'; ctx.fill();
    rr(ctx, 820, 1090, 220, 80, 36); ctx.fillStyle = '#46597A'; ctx.fill();
    // nightstand + lamp
    rr(ctx, 40, 1110, 230, 250, 14); ctx.fillStyle = '#1B2A40'; ctx.fill();
    ctx.strokeStyle = '#4A5A72'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(155, 1110); ctx.lineTo(155, 960); ctx.stroke();
    rr(ctx, 110, 1095, 90, 18, 8); ctx.fillStyle = '#4A5A72'; ctx.fill();
    bloom(ctx, 155, 930, 760, C.amber, 0.38);
    ctx.fillStyle = C.amber; ctx.beginPath(); ctx.moveTo(95, 975); ctx.lineTo(215, 975); ctx.lineTo(190, 875); ctx.lineTo(120, 875); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FFE3B0'; ctx.beginPath(); ctx.ellipse(155, 975, 60, 10, 0, 0, 7); ctx.fill();
    const fig = figure(ctx, 500, 1300, { s: 1.1, pose: 'sit', face: 1, body: C.violet, rim: C.amber, rimSide: -1, t, look: 0.7, mood: s.mood || 'smile', armR: [10, -80], armL: [60, -40] });
    const h = fig.hand; const rx = h[0] + 20, ry = h[1] - 50;
    reader(ctx, rx, ry, 110, 150, { rot: 0.12, lit: 1, seed: 3 });
    if (s.rays > 0) {
      const head = fig.head, dash = (t * 160) % 60;
      ctx.save(); ctx.globalAlpha = s.rays; ctx.setLineDash([30, 30]); ctx.lineDashOffset = -dash; ctx.lineWidth = 9; ctx.lineCap = 'round';
      ctx.strokeStyle = C.amber; ctx.shadowColor = C.amber; ctx.shadowBlur = 18;
      for (const k of [-1, 0, 1]) { ctx.beginPath(); ctx.moveTo(200, 960 + k * 18); ctx.lineTo(rx - 10, ry + k * 25); ctx.stroke(); }
      ctx.globalAlpha = s.rays * seg(t, E('lamp') - 0.6, E('lamp')); ctx.strokeStyle = '#FFE3B0';
      ctx.beginPath(); ctx.moveTo(rx - 20, ry - 20); ctx.lineTo(head[0] + 30, head[1] - 5); ctx.stroke();
      ctx.restore();
      bloom(ctx, rx, ry, 160, C.amber, 0.35 * s.rays);
      // the reader itself: no glow of its own
      if (s.cross > 0) { ctx.save(); ctx.globalAlpha = s.cross; ctx.strokeStyle = C.coral; ctx.lineWidth = 8; ctx.shadowColor = C.coral; ctx.shadowBlur = 14;
        ctx.beginPath(); ctx.arc(rx, ry, 110, 0, 7); ctx.moveTo(rx - 78, ry - 78); ctx.lineTo(rx + 78, ry + 78); ctx.stroke(); ctx.restore(); }
    }
    ctx.restore();
  }

  // ---------- split: phone vs e-reader ----------
  function split(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#142236'); g.addColorStop(1, '#0B1422'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    ctx.fillStyle = '#111D30'; ctx.fillRect(-800, 1090, W + 1600, 1000);
    bloom(ctx, 120, 500, 700, C.amber, 0.16);
    const off = seg(t, E('cut'), E('cut') + 0.35), pw = 1 - seg(t, E('cut') - 0.1, E('cut') + 0.25);
    const solo = s.solo || 0;
    // phone
    ctx.save(); ctx.globalAlpha = 1 - solo;
    const px = 290, py = 640, w = 280, h = 520;
    rr(ctx, px - w / 2, py - h / 2, w, h, 44); ctx.fillStyle = '#1C2A3E'; ctx.fill(); ctx.strokeStyle = '#3A4A62'; ctx.lineWidth = 4; ctx.stroke();
    const sx = px - w / 2 + 16, sy = py - h / 2 + 16, sw = w - 32, sh = h - 32;
    ctx.save(); rr(ctx, sx, sy, sw, sh, 30); ctx.clip();
    ctx.fillStyle = '#04070C'; ctx.fillRect(sx, sy, sw, sh);
    const on = 1 - off;
    if (on > 0) {
      const collapse = off > 0 ? 1 - off : 1;
      ctx.save(); ctx.globalAlpha = on; ctx.translate(px, py); ctx.scale(1, Math.max(0.02, collapse)); ctx.translate(-px, -py);
      const ig = ctx.createLinearGradient(0, sy, 0, sy + sh); ig.addColorStop(0, '#2B5D9A'); ig.addColorStop(0.6, '#8B6CF0'); ig.addColorStop(1, '#E8603C');
      ctx.fillStyle = ig; ctx.fillRect(sx, sy, sw, sh);
      tkSunMini(ctx, px + 40, sy + sh * 0.55, 46);
      ctx.fillStyle = '#1E5E66'; ctx.beginPath(); ctx.moveTo(sx, sy + sh); ctx.quadraticCurveTo(px - 40, sy + sh * 0.55, sx + sw, sy + sh * 0.8); ctx.lineTo(sx + sw, sy + sh); ctx.fill();
      const refresh = seg(t, E('dozens') - 0.4, E('dozens'));
      for (let k = 0; k < 2; k++) { const ly = sy + ((t * 3.2 + k * 0.5) % 1) * sh; ctx.fillStyle = hexA(C.white, 0.5 * refresh); ctx.fillRect(sx, ly, sw, 10); ctx.fillStyle = hexA(C.cyan, 0.25 * refresh); ctx.fillRect(sx, ly - 30, sw, 30); }
      ctx.restore();
    }
    ctx.restore();
    if (on > 0) bloom(ctx, px, py, 380, C.violet, 0.22 * on);
    txt(ctx, 'PHONE POWER', px, 945, 28, '#AFC0D6');
    meter(ctx, px - 130, 975, 260, pw, pw > 0.3 ? C.cyan : C.coral, 1);
    ctx.restore();
    // e-reader
    const rx = lerp(790, 540, ease(solo)), rs = lerp(1, 1.55, ease(solo));
    reader(ctx, rx, 640 + 60 * solo, 300 * rs, 430 * rs, { lit: 0.6, seed: 3 });
    ctx.save(); ctx.globalAlpha = 1 - solo;
    txt(ctx, 'E-READER POWER', 790, 945, 28, '#AFC0D6');
    meter(ctx, 790 - 130, 975, 260, pw, pw > 0.3 ? C.cyan : C.coral, 1);
    ctx.restore();
    if (s.cutFlash > 0) bloom(ctx, 540, 990, 300, C.coral, 0.5 * s.cutFlash);
    ctx.restore();
  }
  function tkSunMini(ctx, x, y, r) { bloom(ctx, x, y, r * 3, C.amber, 0.5); ctx.fillStyle = '#FFE3B0'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }

  // ---------- top view: honeycomb of capsules forming an "e" ----------
  const HEX = (() => { const out = [], r = mulberry(3); for (let row = 0; row < 36; row++) for (let col = 0; col < 19; col++) {
    const x = -60 + col * 66 + (row % 2) * 33, y = 40 + row * 57; const dx = x - 540, dy = y - 800, d = Math.hypot(dx, dy), an = Math.atan2(dy, dx);
    let ink = (d > 150 && d < 285) && !(an > 0.15 && an < 0.95); if (Math.abs(dy) < 34 && Math.abs(dx) < 270) ink = true;
    out.push({ x, y, ink, d, j: r() }); } return out; })();
  function topview(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 800);
    ctx.fillStyle = '#0D1626'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    for (const c of HEX) {
      const a = out(seg(t, E('zoom') - 0.5 + c.d / 1800, E('zoom') + 0.1 + c.d / 1800)); if (a <= 0) continue;
      const rad = 29 * (0.6 + 0.4 * a);
      ctx.save(); ctx.globalAlpha = a;
      const col = c.ink ? INK : PAPER;
      const gg = ctx.createRadialGradient(c.x - 8, c.y - 10, 2, c.x, c.y, rad); gg.addColorStop(0, c.ink ? '#3A404C' : '#F4F1E8'); gg.addColorStop(1, col);
      ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(c.x, c.y, rad, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(160,190,220,0.35)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
    }
    if (s.hair > 0) {
      ctx.save(); ctx.globalAlpha = s.hair; const p = out(s.hair);
      ctx.lineCap = 'round'; ctx.shadowColor = C.amber; ctx.shadowBlur = 20;
      const hg = ctx.createLinearGradient(0, 1400, 0, 1460); hg.addColorStop(0, '#9C7448'); hg.addColorStop(1, '#5E4126');
      ctx.strokeStyle = '#7A5634'; ctx.lineWidth = 62; ctx.beginPath(); ctx.moveTo(-200, 1420); ctx.bezierCurveTo(300, 1300, 700, 1080, lerp(-200, 1300, p), lerp(1420, 760, p)); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,220,170,0.35)'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-200, 1404); ctx.bezierCurveTo(300, 1284, 700, 1064, lerp(-200, 1300, p), lerp(1404, 744, p)); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const tg = ctx.createLinearGradient(0, 120, 0, 420); tg.addColorStop(0, 'rgba(8,14,24,0.92)'); tg.addColorStop(1, 'rgba(8,14,24,0)'); ctx.fillStyle = tg; ctx.fillRect(0, 0, W, 420); ctx.restore();
  }

  // ---------- one capsule cut open ----------
  const SPK = (() => { const r = mulberry(17); return Array.from({ length: 44 }, (_, i) => { const a = r() * 7, d = Math.sqrt(r()) * 255; return { x: Math.cos(a) * d, y: Math.sin(a) * d, w: i % 2 === 0, p: r() * 7 }; }); })();
  function capsule(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 790);
    ctx.fillStyle = '#0D1626'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    bloom(ctx, 540, 790, 600, C.cyan, 0.1);
    const cx = 540, cy = 790, R = 320;
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fillStyle = 'rgba(110,160,205,0.16)'; ctx.fill();
    ctx.lineWidth = 10; ctx.strokeStyle = '#9FB8D0'; ctx.shadowColor = C.cyan; ctx.shadowBlur = 18; ctx.stroke(); ctx.restore();
    const liq = s.liquid;
    if (liq > 0) { ctx.save(); ctx.globalAlpha = liq; ctx.beginPath(); ctx.arc(cx, cy, R - 8, 0, 7); ctx.clip();
      for (let k = 0; k < 4; k++) { ctx.strokeStyle = 'rgba(200,230,255,0.10)'; ctx.lineWidth = 3; ctx.beginPath();
        for (let x = cx - R; x <= cx + R; x += 20) { const y = cy - 220 + k * 140 + Math.sin(x * 0.02 + t * 1.5 + k) * 10; x === cx - R ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); }
      ctx.restore(); }
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(cx, cy, R - 30, 3.6, 4.5); ctx.stroke(); ctx.restore();
    for (const p of SPK) {
      const a = p.w ? s.white : s.black; if (a <= 0) continue;
      const x = cx + p.x + Math.sin(t * 0.9 + p.p) * 14, y = cy + p.y + Math.cos(t * 0.7 + p.p) * 14;
      const sc = settle(a), r = 20 * sc;
      ctx.save(); ctx.globalAlpha = clamp(a * 2);
      if (p.w) { if (s.plus > 0) bloom(ctx, x, y, 60, C.amber, 0.45 * s.plus); ctx.fillStyle = '#F4F1E8'; }
      else { if (s.minus > 0) bloom(ctx, x, y, 60, C.cyan, 0.5 * s.minus); ctx.fillStyle = '#20252F'; }
      ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
      if (!p.w) { ctx.strokeStyle = 'rgba(200,215,235,0.55)'; ctx.lineWidth = 2.5; ctx.stroke(); }
      ctx.restore();
      if (p.w) txt(ctx, '+', x, y + 1, 30, '#B0601A', 'center', s.plus);
      else txt(ctx, '-', x, y - 2, 34, C.cyan, 'center', s.minus);
    }
    ctx.restore();
  }

  // ---------- three capsules between electrodes ----------
  const CX = [270, 540, 810], CYY = 790, CR = 125;
  const CAPS = CX.map((x, ci) => { const r = mulberry(40 + ci); return Array.from({ length: 16 }, (_, i) => { const a = r() * 7, d = Math.sqrt(r()) * 95;
    const w = i % 2 === 0, k = Math.floor(i / 2), up = (ci === 1) ? !w : w; // which colour goes to the top
    const tx = (k % 4 - 1.5) * 42 + (r() - 0.5) * 8, ty = (up ? -1 : 1) * (40 + Math.floor(k / 4) * 34) + (r() - 0.5) * 8;
    return { x: Math.cos(a) * d, y: Math.sin(a) * d, tx, ty, w, p: r() * 7 }; }); });
  function cross3(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 800);
    ctx.fillStyle = '#0D1626'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    const pw = s.power;
    // top electrode (clear)
    rr(ctx, 110, 640, 860, 16, 8); ctx.fillStyle = hexA(C.cyan, 0.22 + 0.2 * pw * s.charge); ctx.fill();
    txt(ctx, 'CLEAR TOP LAYER', 540, 612, 24, '#7F93AE', 'center', 0.9);
    CX.forEach((x, ci) => {
      const sign = ci === 1 ? '-' : '+';
      const col = ci === 1 ? C.cyan : C.amber;
      rr(ctx, x - 110, 930, 220, 26, 8); ctx.fillStyle = '#5A6678'; ctx.fill();
      const glow = s.charge * pw;
      if (glow > 0) { ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 22 * glow; ctx.strokeStyle = hexA(col, 0.8 * glow); ctx.lineWidth = 5; rr(ctx, x - 110, 930, 220, 26, 8); ctx.stroke(); ctx.restore(); }
      txt(ctx, sign, x, 995, 46, col, 'center', s.charge * (0.35 + 0.65 * pw));
      ctx.save(); ctx.beginPath(); ctx.arc(x, CYY, CR, 0, 7); ctx.fillStyle = 'rgba(110,160,205,0.14)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#9FB8D0'; ctx.stroke(); ctx.restore();
      const hi = ci === 1 ? s.hiB : (s.hiW * (ci === 0 ? 1 : 0.6));
      if (hi > 0) { const ph = (t * 1.4) % 1; ctx.save(); ctx.globalAlpha = hi * (1 - ph); ctx.strokeStyle = ci === 1 ? C.cyan : C.amber; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, CYY, CR + 10 + ph * 50, 0, 7); ctx.stroke(); ctx.restore(); }
      const jig = 1 - s.freeze;
      for (const p of CAPS[ci]) {
        const k = ease(s.sort);
        const x0 = lerp(p.x, p.tx, k) + Math.sin(t * 1.1 + p.p) * 9 * jig * (1 - 0.6 * k), y0 = lerp(p.y, p.ty, k) + Math.cos(t * 0.9 + p.p) * 9 * jig * (1 - 0.6 * k);
        ctx.fillStyle = p.w ? '#F4F1E8' : '#20252F'; ctx.beginPath(); ctx.arc(x + x0, CYY + y0, 16, 0, 7); ctx.fill();
        if (!p.w) { ctx.strokeStyle = 'rgba(200,215,235,0.5)'; ctx.lineWidth = 2; ctx.stroke(); }
      }
    });
    // what you see
    if (s.view > 0) {
      ctx.save(); ctx.globalAlpha = s.view;
      txt(ctx, 'WHAT YOU SEE', 540, 380, 30, '#AFC0D6');
      CX.forEach((x, ci) => { const k = ease(s.sort); const target = ci === 1 ? INK : PAPER; const col = mix('#7C7A74', target, k);
        rr(ctx, x - 100, 420, 200, 120, 16); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = '#3A4A62'; ctx.lineWidth = 3; ctx.stroke();
        arrow(ctx, x, 630, x, 560, s.view, hexA(C.white, 0.5)); });
      ctx.restore();
    }
    // energy trace
    if (s.graph > 0) {
      ctx.save(); ctx.globalAlpha = s.graph;
      txt(ctx, 'ENERGY USED', 130, 360, 30, '#AFC0D6', 'left');
      ctx.strokeStyle = '#3A4A62'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(130, 540); ctx.lineTo(950, 540); ctx.stroke();
      const head = lerp(130, 950, s.play), spikes = [430, 720];
      ctx.strokeStyle = C.amber; ctx.lineWidth = 7; ctx.shadowColor = C.amber; ctx.shadowBlur = 16; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(130, 540);
      for (let x = 130; x <= head; x += 4) { let y = 540; for (const sp of spikes) { const d = Math.abs(x - sp); if (d < 22) y = 540 - 120 * (1 - d / 22); } ctx.lineTo(x, y); }
      ctx.stroke(); ctx.shadowBlur = 0;
      ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(head, 540, 9, 0, 7); ctx.fill();
      for (const sp of spikes) txt(ctx, 'PAGE TURN', sp, 395, 24, C.amber, 'center', clamp((head - sp) / 40));
      ctx.restore();
    }
    // power meter
    if (s.meterA > 0) { ctx.save(); ctx.globalAlpha = s.meterA; txt(ctx, 'POWER', 180, 1080, 28, '#AFC0D6', 'left'); meter(ctx, 300, 1067, 600, pw, pw > 0.3 ? C.cyan : C.coral, 1); ctx.restore(); }
    ctx.restore();
  }

  // ---------- big reader: ghost + flash ----------
  function bigReader(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 800);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#142236'); g.addColorStop(1, '#0B1422'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    bloom(ctx, 140, 520, 700, C.amber, 0.2);
    const t1 = E('flashes') - 0.05, t2 = E('flips') - 0.1;
    let screen = PAPER, seedA = 3, text = 1, ghost = 0, seed = 3;
    if (t >= t1 && t < t1 + 0.18) { screen = INK; text = 0; }
    else if (t >= t1 + 0.18 && t < t1 + 0.3) { screen = '#EFEBE0'; text = 0; }
    else if (t >= t1 + 0.3) { seed = 11; ghost = t < t2 ? 0.55 : 0; }
    if (t >= t2 && t < t2 + 0.45) { screen = INK; text = 0; ghost = 0; }
    else if (t >= t2 + 0.45 && t < t2 + 0.8) { screen = '#EFEBE0'; text = 0; ghost = 0; }
    else if (t >= t2 + 0.8) { seed = 11; ghost = 0; text = out(seg(t, t2 + 0.8, t2 + 1.0)); }
    if (t >= t1 + 0.3 && t < t2) ghost = 0.55 * (1 - 0.0 * seg(t, E('wiping'), E('wiping') + 0.4));
    reader(ctx, 540, 790, 560, 800, { screen, text, ghost, ghostSeed: seedA, seed, lit: 0.5 });
    if (screen === INK) bloom(ctx, 540, 790, 500, C.cyan, 0.08);
    ctx.restore();
  }

  function draw(ctx, t) {
    const aB = seg(t, L(1) - 0.4, L(1)), aC = seg(t, E('zoom') - 0.5, E('zoom') + 0.1), aC2 = seg(t, L(4) - 0.4, L(4)), aD = seg(t, L(6) - 0.4, L(6)),
      aF = seg(t, L(10) - 0.4, L(10)), aG = seg(t, L(11) - 0.4, L(11));
    if (aB < 1) bedroom(ctx, t, { z: lerp(1.0, 1.28, ease(seg(t, 0, L(1)))), cx: lerp(540, 560, seg(t, 0, L(1))), cy: lerp(960, 1000, seg(t, 0, L(1))), mood: 'smile' });
    layerN(ctx, aB * (1 - aC), c => split(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(1) - 0.4, L(1) + 1.5))) + 0.5 * ease(seg(t, E('zoom') - 0.6, E('zoom') + 0.1)), solo: seg(t, L(2) - 0.3, L(2) + 0.8), cutFlash: seg(t, E('cut') - 0.05, E('cut') + 0.05) * (1 - seg(t, E('cut') + 0.1, E('cut') + 0.6)) }), 0);
    layerN(ctx, aC * (1 - aC2), c => topview(c, t, { z: lerp(1.7, 1.0, out(seg(t, E('zoom') - 0.5, E('zoom') + 1.4))) + 0.06 * seg(t, E('zoom') + 1.4, L(4)), hair: seg(t, E('hair') - 0.5, E('hair') + 0.3) }), 1);
    layerN(ctx, aC2 * (1 - aD), c => capsule(c, t, { z: lerp(1.12, 1.0, out(seg(t, L(4) - 0.4, L(4) + 1.2))), liquid: seg(t, E('liquid') - 0.4, E('liquid')),
      white: seg(t, E('white') - 0.3, E('white') + 0.4), black: seg(t, E('black') - 0.3, E('black') + 0.4), plus: seg(t, E('positive') - 0.3, E('positive')), minus: seg(t, E('negative') - 0.3, E('negative')) }), 2);
    layerN(ctx, aD * (1 - aF), c => cross3(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(6) - 0.4, L(6) + 1.2))),
      charge: seg(t, E('charge') - 0.2, E('charge') + 0.3), sort: seg(t, E('pulled') - 0.6, E('rises') + 0.5),
      view: seg(t, L(7) - 0.4, L(7)) * (1 - seg(t, L(9) - 0.4, L(9) - 0.1)), hiW: seg(t, E('wtop') - 0.2, E('wtop')) * (1 - seg(t, E('btop') - 0.3, E('btop'))), hiB: seg(t, E('btop') - 0.2, E('btop')) * (1 - seg(t, L(8) - 0.3, L(8))),
      power: 1 - seg(t, E('stops') - 0.1, E('stops') + 0.5), freeze: seg(t, E('stops'), E('stops') + 0.6), meterA: seg(t, L(8) - 0.3, L(8) + 0.1),
      graph: seg(t, L(9) - 0.2, L(9) + 0.2), play: seg(t, L(9), L(10) - 0.4) }), 3);
    layerN(ctx, aF * (1 - aG), c => bigReader(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(10) - 0.4, L(10) + 1.2))) }), 4);
    layerN(ctx, aG, c => bedroom(c, t, { z: lerp(1.45, 1.3, out(seg(t, L(11) - 0.4, L(11) + 2))), cx: 470, cy: 1000, rays: seg(t, E('lamp') - 1.0, E('lamp') - 0.3), cross: seg(t, E('nolight') - 0.3, E('nolight')) * (1 - seg(t, E('lamp') - 0.5, E('lamp') - 0.2)), mood: 'smile' }), 5);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = (e) => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'WEEKS ON ONE PAGE', C.amber, on('weeks') * till('nopower'), 48);
    badge(ctx, 540, 1460, 'NO POWER', C.cyan, off(1, on('nopower')), 54);
    badge(ctx, 540, 1460, 'REDRAWS NONSTOP', C.violet, on('dozens') * till('cut'), 48);
    badge(ctx, 540, 1460, 'POWER CUT', C.coral, on('cut') * till('gone'), 52);
    badge(ctx, 540, 1460, 'PHONE: PICTURE GONE', C.coral, off(2, on('gone')), 44);
    badge(ctx, 540, 1460, 'MORE LIKE PAPER', C.amber, off(3, on('paper')), 48);
    badge(ctx, 540, 1460, 'MILLIONS OF CAPSULES', C.cyan, on('millions') * till('hair'), 44);
    badge(ctx, 540, 1460, 'AS WIDE AS A HAIR', C.amber, off(4, on('hair')), 48);
    badge(ctx, 540, 1460, 'CLEAR LIQUID', C.cyan, on('liquid') * till('white'), 48);
    badge(ctx, 540, 1460, 'WHITE + BLACK SPECKS', C.white, off(5, on('white')), 44);
    badge(ctx, 540, 1460, 'WHITE: POSITIVE', C.amber, on('positive') * till('negative'), 48);
    badge(ctx, 540, 1460, 'BLACK: NEGATIVE', C.cyan, off(6, on('negative')), 48);
    badge(ctx, 540, 1460, 'A CHARGE BELOW', C.amber, on('charge') * till('pulled'), 48);
    badge(ctx, 540, 1460, 'ONE DOWN, ONE UP', C.cyan, off(7, on('pulled')), 48);
    badge(ctx, 540, 1460, 'WHITE ON TOP: PAPER', C.amber, on('wtop') * till('btop'), 44);
    badge(ctx, 540, 1460, 'BLACK ON TOP: INK', C.cyan, off(8, on('btop')), 46);
    badge(ctx, 540, 1460, 'POWER OFF', C.coral, on('stops') * till('stay'), 52);
    badge(ctx, 540, 1460, 'THEY STAY PUT', C.cyan, off(9, on('stay')), 50);
    badge(ctx, 540, 1460, 'ENERGY ONLY TO CHANGE', C.amber, on('changes') * till('nothing'), 42);
    badge(ctx, 540, 1460, 'SITTING STILL: ZERO', C.cyan, off(10, on('nothing')), 44);
    badge(ctx, 540, 1460, 'GHOST OF THE LAST PAGE', C.violet, on('flashes', 0.0) * till('flips'), 40);
    badge(ctx, 540, 1460, 'BLACK, THEN BACK', C.amber, on('flips') * till('wiping'), 48);
    badge(ctx, 540, 1460, 'GHOST WIPED', C.cyan, off(11, on('wiping')), 50);
    badge(ctx, 540, 1460, 'NO LIGHT OF ITS OWN', C.coral, on('nolight') * till('lamp'), 46);
    badge(ctx, 540, 1460, 'REFLECTS YOUR LAMP', C.amber, on('lamp') * till('printed'), 46);
    badge(ctx, 540, 1460, 'LIKE A PRINTED PAGE', C.cyan, on('printed'), 46);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
