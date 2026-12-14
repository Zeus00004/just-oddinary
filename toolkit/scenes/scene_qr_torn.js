// Scene module: "How a QR code still works when it's torn" — sets: night market stall → code close-up → sudoku card → factory line → market again.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Torn, still works', 'Built in on purpose', 'A grid of bits', 'Three corner eyes', 'Message + spare', 'Error correction',
    'Like a sudoku', 'Lose about 30%', 'Room for a logo', 'Born in 1994', 'A quiet puzzle'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }

  // ---------- the code itself ----------
  const N = 25;
  const M = [], KIND = [];   // KIND: 'f' finder, 't' timing, 'm' message, 's' spare
  (() => {
    const r = mulberry(1994);
    const blk = {}; const bh = (a, b) => { const k = a + ',' + b; if (!(k in blk)) blk[k] = r(); return blk[k]; };
    for (let i = 0; i < N; i++) { M.push([]); KIND.push([]); for (let j = 0; j < N; j++) { M[i].push(r() < 0.5 ? 1 : 0); KIND[i].push(bh(i >> 1, j >> 2) < 0.58 ? 'm' : 's'); } }
    const fin = (oi, oj) => { for (let i = -1; i < 8; i++) for (let j = -1; j < 8; j++) { const a = oi + i, b = oj + j; if (a < 0 || b < 0 || a >= N || b >= N) continue;
      const ring = Math.max(Math.abs(i - 3), Math.abs(j - 3)); M[a][b] = (i < 0 || j < 0 || i > 6 || j > 6) ? 0 : (ring === 2 ? 0 : 1); KIND[a][b] = 'f'; } };
    fin(0, 0); fin(0, N - 7); fin(N - 7, 0);
    for (let k = 8; k < N - 8; k++) { M[6][k] = M[k][6] = (k + 1) % 2; KIND[6][k] = KIND[k][6] = 't'; }
  })();
  // modules missing for a tear of size m (bottom-right triangle)
  const torn = (i, j, m) => (N - 1 - i) + (N - 1 - j) < m;
  // o: {tear, rebuild, fin, tint, grid, logo, pick, plate}
  function qr(c, cx, cy, size, t, o = {}) {
    const u = size / N, x0 = cx - size / 2, y0 = cy - size / 2, pad = u * 1.6;
    const tear = o.tear || 0, rb = o.rebuild || 0;
    bloom(c, cx, cy, size * 1.05, '#CFE0F5', 0.22 * (o.glow ?? 1));
    // plate with a jagged torn corner
    c.save();
    c.beginPath();
    c.moveTo(x0 - pad, y0 - pad); c.lineTo(x0 + size + pad, y0 - pad);
    if (tear > 0) {
      const m = tear, ex = x0 + size + pad, ey = y0 + size + pad;
      const ax = [ex, y0 + size - (m - 1) * u], bx = [x0 + size - (m - 1) * u, ey];
      c.lineTo(ax[0], ax[1]);
      const n = 9; for (let k = 1; k < n; k++) { const f = k / n; const jx = ((k * 37) % 11 - 5) * u * 0.22; c.lineTo(lerp(ax[0], bx[0], f) + jx, lerp(ax[1], bx[1], f) + jx); }
      c.lineTo(bx[0], bx[1]);
    } else c.lineTo(x0 + size + pad, y0 + size + pad);
    c.lineTo(x0 - pad, y0 + size + pad); c.closePath();
    c.fillStyle = o.plate || '#DCE5F1'; c.shadowColor = 'rgba(200,220,245,0.5)'; c.shadowBlur = 30; c.fill(); c.shadowBlur = 0;
    c.clip();
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const k = KIND[i][j];
      const gone = torn(i, j, tear);
      if (o.logo > 0 && Math.abs(i - 12) <= 3 && Math.abs(j - 12) <= 3) continue;
      if (gone) continue;
      if (M[i][j]) {
        let col = '#0E1622';
        if (o.fin > 0 && k === 'f') col = mix('#0E1622', '#1B6F86', o.fin * (0.7 + 0.3 * Math.sin(t * 6)));
        c.fillStyle = col; c.fillRect(x0 + j * u, y0 + i * u, u + 0.6, u + 0.6);
      }
      if (o.tint > 0 && (k === 'm' || k === 's')) {
        const a = k === 'm' ? o.tint * (o.mA ?? 1) : o.tint * (o.sA ?? 1);
        if (a > 0) { c.fillStyle = hexA(k === 'm' ? C.amber : C.teal, 0.55 * a); c.fillRect(x0 + j * u, y0 + i * u, u + 0.6, u + 0.6); }
      }
    }
    c.restore();
    // rebuilt modules (teal) filling the tear, nearest the edge first
    if (o.ghostTear > 0 && rb > 0) {
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        if (!torn(i, j, o.ghostTear)) continue;
        const d = (N - 1 - i) + (N - 1 - j), f = 1 - d / o.ghostTear;   // 0 at the edge → 1 at the corner
        const a = seg(rb, f * 0.75, f * 0.75 + 0.25); if (a <= 0) continue;
        c.fillStyle = hexA('#BFEFE8', 0.9 * a); c.fillRect(x0 + j * u, y0 + i * u, u + 0.6, u + 0.6);
        if (M[i][j]) { c.fillStyle = hexA('#0F6E66', a); c.fillRect(x0 + j * u + 1, y0 + i * u + 1, u - 1.4, u - 1.4); }
      }
      bloom(c, x0 + size - o.ghostTear * u * 0.3, y0 + size - o.ghostTear * u * 0.3, size * 0.4, C.teal, 0.35 * Math.sin(Math.PI * clamp(rb)));
    }
    if (o.grid > 0) {
      c.save(); c.globalAlpha = 0.5 * o.grid; c.strokeStyle = C.cyan; c.lineWidth = 1.5;
      for (let k = 0; k <= N; k++) { c.beginPath(); c.moveTo(x0 + k * u, y0); c.lineTo(x0 + k * u, y0 + size); c.moveTo(x0, y0 + k * u); c.lineTo(x0 + size, y0 + k * u); c.stroke(); }
      c.restore();
    }
    if (o.fin > 0) {
      for (const [fi, fj] of [[0, 0], [0, N - 7], [N - 7, 0]]) {
        c.save(); c.globalAlpha = o.fin; c.strokeStyle = C.cyan; c.lineWidth = 6; c.shadowColor = C.cyan; c.shadowBlur = 22;
        c.strokeRect(x0 + fj * u - 8, y0 + fi * u - 8, 7 * u + 16, 7 * u + 16); c.restore();
      }
    }
    if (o.logo > 0) {
      const s = 7 * u * settle(o.logo), lx = x0 + 12.5 * u, ly = y0 + 12.5 * u;
      c.save(); c.globalAlpha = clamp(o.logo * 2);
      rr(c, lx - s / 2, ly - s / 2, s, s, s * 0.22); c.fillStyle = C.coral; c.shadowColor = C.coral; c.shadowBlur = 24; c.fill(); c.shadowBlur = 0;
      // an invented mark: a little smiling moon
      c.beginPath(); c.arc(lx, ly, s * 0.28, 0, 7); c.fillStyle = C.white; c.fill();
      c.beginPath(); c.arc(lx + s * 0.11, ly - s * 0.06, s * 0.24, 0, 7); c.fillStyle = C.coral; c.fill();
      c.restore();
    }
    if (o.pick > 0) {
      // highlight one dark and one light module
      for (const [i, j, col] of [[10, 9, C.amber], [10, 11, C.cyan]]) {
        c.save(); c.globalAlpha = o.pick; c.strokeStyle = col; c.lineWidth = 5; c.shadowColor = col; c.shadowBlur = 16;
        c.strokeRect(x0 + j * u - 3, y0 + i * u - 3, u + 6, u + 6); c.restore();
      }
    }
    return { x0, y0, u };
  }

  // ---------- set A: night market stall ----------
  const SIGN = [640, 640], SIGN_S = 330;
  function market(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 560, 900, s.px || 0, s.py || 0);
    const g = ctx.createLinearGradient(0, 100, 0, 1200); g.addColorStop(0, '#08111F'); g.addColorStop(1, C.bg1);
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, 3200);
    // distant stalls and lights
    const r = mulberry(31);
    for (let k = 0; k < 9; k++) { const x = -200 + k * 170, h = 180 + r() * 120; ctx.fillStyle = '#121E30'; ctx.fillRect(x, 1000 - h, 150, h); bloom(ctx, x + 75, 1000 - h + 30, 120, C.amber, 0.12); }
    // string lights
    for (let row = 0; row < 2; row++) {
      ctx.strokeStyle = '#2A3A50'; ctx.lineWidth = 3; ctx.beginPath();
      for (let x = -100; x <= 1180; x += 20) { const y = 300 + row * 70 + Math.pow((x - 540) / 640, 2) * -60 + 60; x > -100 ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
      for (let x = -60; x <= 1140; x += 90) { const y = 300 + row * 70 + Math.pow((x - 540) / 640, 2) * -60 + 66; const f = 0.7 + 0.3 * Math.sin(t * 2 + x); bloom(ctx, x, y, 40, C.amber, 0.45 * f); ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill(); }
    }
    // stall: awning + counter
    for (let k = 0; k < 8; k++) { ctx.fillStyle = k % 2 ? '#3A2E44' : '#7A3B2E'; ctx.beginPath(); ctx.moveTo(380 + k * 80, 420); ctx.lineTo(460 + k * 80, 420); ctx.lineTo(470 + k * 80, 470); ctx.lineTo(370 + k * 80, 470); ctx.fill(); }
    ctx.fillStyle = '#1C2A3E'; ctx.fillRect(380, 470, 12, 560); ctx.fillRect(1000, 470, 12, 560);
    ctx.fillStyle = '#22324A'; ctx.fillRect(360, 900, 680, 140); ctx.fillStyle = hexA(C.amber, 0.35); ctx.fillRect(360, 900, 680, 5);
    // hanging sign (sways a little in the wind)
    const sw = Math.sin(t * 1.4) * 0.02 + (s.gust || 0) * 0.08 * Math.sin(t * 9);
    ctx.save(); ctx.translate(SIGN[0], 470); ctx.rotate(sw);
    ctx.strokeStyle = '#5A6B85'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-120, 0); ctx.lineTo(-120, 0 + SIGN[1] - 470 - SIGN_S / 2 - 6); ctx.moveTo(120, 0); ctx.lineTo(120, SIGN[1] - 470 - SIGN_S / 2 - 6); ctx.stroke();
    qr(ctx, 0, SIGN[1] - 470, SIGN_S, t, { tear: s.tear, ghostTear: s.ghostTear, rebuild: s.rebuild });
    ctx.restore();
    // the torn piece flying away
    if (s.fly > 0 && s.fly < 1) {
      const p = s.fly, px = SIGN[0] + 120 + p * 700, py = SIGN[1] + 120 - Math.sin(p * Math.PI) * 260 + p * 200;
      ctx.save(); ctx.translate(px, py); ctx.rotate(p * 7); ctx.globalAlpha = 1 - p;
      ctx.fillStyle = '#DCE5F1'; ctx.beginPath(); ctx.moveTo(0, -50); ctx.lineTo(50, 40); ctx.lineTo(-45, 30); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#0E1622'; ctx.fillRect(-10, 0, 14, 14); ctx.fillRect(10, 14, 14, 14); ctx.restore();
    }
    // wind streaks
    if (s.gust > 0) for (let k = 0; k < 7; k++) { const p = ((t * 1.6 + k / 7) % 1); ctx.strokeStyle = hexA(C.white, 0.25 * s.gust * Math.sin(p * Math.PI)); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-100 + p * 1300, 380 + k * 90); ctx.lineTo(-100 + p * 1300 + 160, 380 + k * 90 - 10); ctx.stroke(); }
    // scan beam from phone
    const f = figure(ctx, 250, 1150, { s: 1.1, body: C.teal, rim: C.amber, rimSide: 1, t, look: 0.6, headTilt: 6, mood: s.mood, holdPhone: true, phoneGlow: s.ok > 0.5 ? '#9FF2C8' : C.cyan, armL: [110, 95], armR: [-35, -40] });
    if (s.beam > 0) {
      const [hx, hy] = f.hand;
      ctx.save(); ctx.globalAlpha = 0.22 * s.beam; ctx.fillStyle = C.cyan;
      ctx.beginPath(); ctx.moveTo(hx, hy - 20); ctx.lineTo(SIGN[0] - SIGN_S / 2, SIGN[1] - SIGN_S / 2); ctx.lineTo(SIGN[0] - SIGN_S / 2, SIGN[1] + SIGN_S / 2); ctx.closePath(); ctx.fill(); ctx.restore();
      const sy = SIGN[1] - SIGN_S / 2 + ((t * 0.8) % 1) * SIGN_S;
      ctx.save(); ctx.globalAlpha = 0.8 * s.beam; ctx.strokeStyle = C.cyan; ctx.lineWidth = 4; ctx.shadowColor = C.cyan; ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.moveTo(SIGN[0] - SIGN_S / 2 - 10, sy); ctx.lineTo(SIGN[0] + SIGN_S / 2 + 10, sy); ctx.stroke(); ctx.restore();
    }
    if (s.ok > 0) bloom(ctx, f.hand[0], f.hand[1] - 14, 170, '#9FF2C8', 0.5 * s.ok);
    ctx.restore();
  }

  // ---------- set B: close-up of the code ----------
  const QC = [540, 700], QS = 620;
  function closeup(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 700, s.px || 0, 700 - 960);
    const g = ctx.createRadialGradient(540, 700, 100, 540, 800, 1100); g.addColorStop(0, '#1A2C46'); g.addColorStop(1, '#070D18');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, 2600);
    // floating math glyphs (error-correction mood)
    if (s.math > 0) {
      ctx.save(); ctx.font = `700 44px ${FONT}`; ctx.textAlign = 'center';
      const gl = ['x', '+', '=', '2', '7', '?', 'x', '+', '3', '='];
      gl.forEach((ch, k) => { const a = s.math * (0.25 + 0.2 * Math.sin(t * 1.3 + k)); const x = 120 + (k * 97) % 860, y = 380 + ((k * 173 + t * 30) % 800);
        ctx.globalAlpha = a; ctx.fillStyle = k % 2 ? C.teal : C.cyan; ctx.fillText(ch, x, y); });
      ctx.restore();
    }
    const q = qr(ctx, QC[0], QC[1], QS, t, s);
    // camera lock brackets
    if (s.lock > 0) {
      const p = out(s.lock), m = lerp(140, 26, p), x0 = QC[0] - QS / 2 - m, y0 = QC[1] - QS / 2 - m, w = QS + 2 * m, L = 70;
      ctx.save(); ctx.globalAlpha = clamp(s.lock * 2); ctx.strokeStyle = C.white; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.shadowColor = C.cyan; ctx.shadowBlur = 16;
      for (const [cx, cy, dx, dy] of [[x0, y0, 1, 1], [x0 + w, y0, -1, 1], [x0, y0 + w, 1, -1], [x0 + w, y0 + w, -1, -1]]) {
        ctx.beginPath(); ctx.moveTo(cx, cy + dy * L); ctx.lineTo(cx, cy); ctx.lineTo(cx + dx * L, cy); ctx.stroke();
      }
      ctx.restore();
    }
    if (s.up > 0) arrow(ctx, QC[0], QC[1] + 120, QC[0], QC[1] - 160, s.up, C.amber);
    // magnified bits
    if (s.bits > 0) {
      for (const [k, i, j, val, col] of [[0, 10, 9, '1', C.amber], [1, 10, 11, '0', C.cyan]]) {
        const a = k === 0 ? s.bit1 : s.bit0; if (a <= 0) continue;
        const sx = q.x0 + j * q.u + q.u / 2, sy = q.y0 + i * q.u + q.u / 2, bx = k === 0 ? 330 : 750, by = 1070;
        ctx.save(); ctx.globalAlpha = clamp(a * 2); ctx.strokeStyle = hexA(col, 0.7); ctx.lineWidth = 3; ctx.setLineDash([8, 8]);
        ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(bx, by - 60); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
      }
    }
    ctx.restore();
  }

  // ---------- set C: sudoku card ----------
  const SUD = [[5, 3, 9], [6, 0, 1], [0, 8, 7]], SOL = { '1,1': 4, '2,0': 2 };
  function sudoku(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860, 0, 0);
    const g = ctx.createRadialGradient(560, 650, 80, 540, 800, 1100); g.addColorStop(0, '#2A2230'); g.addColorStop(1, '#080C16');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, 2600);
    // desk lamp glow
    bloom(ctx, 760, 330, 520, C.amber, 0.35);
    ctx.fillStyle = '#1B2436'; ctx.fillRect(-200, 1000, W + 400, 600); ctx.fillStyle = hexA(C.amber, 0.25); ctx.fillRect(-200, 1000, W + 400, 4);
    // paper
    ctx.save(); ctx.translate(600, 690); ctx.rotate(-0.04);
    rr(ctx, -230, -230, 460, 460, 18); ctx.fillStyle = '#E8E2D4'; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 40; ctx.fill(); ctx.shadowBlur = 0;
    ctx.strokeStyle = '#2A2A33'; ctx.lineWidth = 5; ctx.strokeRect(-195, -195, 390, 390);
    ctx.lineWidth = 3; for (let k = 1; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-195 + k * 130, -195); ctx.lineTo(-195 + k * 130, 195); ctx.moveTo(-195, -195 + k * 130); ctx.lineTo(195, -195 + k * 130); ctx.stroke(); }
    ctx.font = `700 76px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const x = -130 + j * 130, y = -130 + i * 130, v = SUD[i][j];
      if (v) { ctx.fillStyle = '#1A1F2B'; ctx.fillText(v, x, y + 4); continue; }
      const sol = SOL[i + ',' + j], a = i === 1 ? s.fill1 : s.fill2;
      // empty cell pulses until filled
      ctx.fillStyle = hexA(C.coral, 0.25 * s.miss * (1 - a) * (0.6 + 0.4 * Math.sin(t * 6))); ctx.fillRect(x - 60, y - 60, 120, 120);
      if (a > 0) { ctx.save(); ctx.globalAlpha = clamp(a * 2); ctx.translate(x, y); ctx.scale(settle(a), settle(a)); ctx.fillStyle = '#0F7A70'; ctx.fillText(sol, 0, 4); ctx.restore(); }
    }
    ctx.restore();
    figure(ctx, 210, 1150, { s: 1.0, body: C.mustard, rim: C.amber, rimSide: 1, t, look: 0.6, headTilt: 4, mood: s.fill2 > 0.5 ? 'smile' : 'flat', armL: [110, 95], armR: s.point ? [-25, -15] : [70, 85] });
    ctx.restore();
  }

  // ---------- set D: factory line ----------
  function factory(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900, s.px || 0, 0);
    const g = ctx.createLinearGradient(0, 100, 0, 1300); g.addColorStop(0, '#0A1220'); g.addColorStop(1, '#1A2A40');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, 2600);
    // high windows + hanging lamps
    for (let k = 0; k < 5; k++) { ctx.fillStyle = '#16243A'; ctx.fillRect(-60 + k * 260, 340, 170, 220); ctx.strokeStyle = '#2A3A50'; ctx.lineWidth = 4; ctx.strokeRect(-60 + k * 260, 340, 170, 220); }
    for (let k = 0; k < 3; k++) { const x = 200 + k * 340; ctx.strokeStyle = '#2A3A50'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, 150); ctx.lineTo(x, 610); ctx.stroke();
      ctx.fillStyle = '#33465F'; ctx.beginPath(); ctx.moveTo(x - 50, 650); ctx.lineTo(x + 50, 650); ctx.lineTo(x + 20, 610); ctx.lineTo(x - 20, 610); ctx.fill(); bloom(ctx, x, 680, 300, C.amber, 0.3); }
    // conveyor
    ctx.fillStyle = '#22324A'; ctx.fillRect(-200, 960, W + 400, 50); ctx.fillStyle = '#121C2C'; ctx.fillRect(-200, 1010, W + 400, 200);
    for (let k = 0; k < 16; k++) { const x = ((k * 90 - t * 160) % 1440 + 1440) % 1440 - 200; ctx.fillStyle = '#33465F'; ctx.beginPath(); ctx.arc(x, 1035, 16, 0, 7); ctx.fill(); }
    // boxes with tiny codes
    for (let k = 0; k < 6; k++) {
      const x = ((k * 280 + t * 160) % 1680) - 300;
      ctx.fillStyle = '#7A5A3A'; rr(ctx, x, 800, 190, 160, 8); ctx.fill(); ctx.fillStyle = '#5E4430'; ctx.fillRect(x, 800, 190, 22);
      ctx.save(); ctx.globalAlpha = s.codes; qr(ctx, x + 95, 890, 80, t, { glow: 0.3 }); ctx.restore();
    }
    // scanner gate
    ctx.fillStyle = '#2A3A50'; ctx.fillRect(500, 620, 24, 340); ctx.fillRect(720, 620, 24, 340); ctx.fillRect(500, 610, 244, 30);
    const sc = 0.6 + 0.4 * Math.sin(t * 8);
    ctx.save(); ctx.strokeStyle = hexA(C.coral, 0.8 * sc); ctx.lineWidth = 4; ctx.shadowColor = C.coral; ctx.shadowBlur = 18; ctx.beginPath(); ctx.moveTo(524, 700 + ((t * 120) % 240)); ctx.lineTo(720, 700 + ((t * 120) % 240)); ctx.stroke(); ctx.restore();
    figure(ctx, 880, 1150, { s: 0.95, body: C.violet, rim: C.amber, rimSide: -1, t, look: -0.6, mood: 'flat', armL: [110, 95], armR: [70, 85] });
    ctx.restore();
  }

  function draw(ctx, t) {
    // set weights
    const aB = seg(t, L(2) - 0.45, L(2) + 0.1);
    const aSud = seg(t, L(6) - 0.4, L(6) + 0.1) * (1 - seg(t, L(7) - 0.4, L(7) + 0.1));
    const aFac = seg(t, L(9) - 0.45, L(9) + 0.1) * (1 - seg(t, L(10) - 0.45, L(10) + 0.1));
    const marketEnd = seg(t, L(10) - 0.45, L(10) + 0.1);
    const tearA = 7 * out(seg(t, E('rip') - 0.1, E('rip') + 0.35));
    const mkt = (c, late) => market(c, t, late ? {
      z: lerp(1.04, 1.16, ease(seg(t, L(10), TL.duration))), px: 0, py: 0, tear: 7, ghostTear: 7, rebuild: seg(t, E('torn') + 0.2, E('puzzle') + 0.3),
      gust: 0, fly: 0, beam: 1, ok: seg(t, E('puzzle') - 0.1, E('puzzle') + 0.3), mood: t > E('puzzle') ? 'smile' : 'flat'
    } : {
      z: lerp(1.0, 1.1, ease(seg(t, 0, L(2)))), px: Math.sin(t * 0.3) * 10, tear: tearA, gust: seg(t, E('rip') - 0.8, E('rip')) * (1 - seg(t, E('rip') + 0.6, E('rip') + 1.4)),
      fly: seg(t, E('rip'), E('rip') + 1.4), beam: seg(t, E('reads') - 0.6, E('reads') - 0.1), ok: seg(t, E('reads') - 0.05, E('reads') + 0.25), mood: t < E('rip') ? 'flat' : (t < E('reads') ? 'o' : 'smile')
    });
    if (aB < 1) mkt(ctx, false);
    // close-up state
    const strong = seg(t, E('strongest') - 0.2, E('strongest') + 0.5);
    const tear30 = 19 * out(strong) * (1 - seg(t, L(8) - 0.3, L(8) + 0.1));
    const sB = {
      z: lerp(1.0, 1.06, ease(seg(t, L(2), L(9)))) * (t > L(7) - 0.3 && t < L(8) ? lerp(1, 1.04, ease(seg(t, L(7), L(8)))) : 1), px: 0,
      grid: seg(t, E('grid') - 0.2, E('grid') + 0.3) * (1 - seg(t, L(3) - 0.3, L(3))),
      pick: seg(t, E('bit') - 0.2, E('bit') + 0.2) * (1 - seg(t, L(3) - 0.3, L(3))),
      bits: 1, bit1: seg(t, E('one') - 0.25, E('one') + 0.1) * (1 - seg(t, L(3) - 0.3, L(3))), bit0: seg(t, E('zero') - 0.25, E('zero') + 0.1) * (1 - seg(t, L(3) - 0.3, L(3))),
      fin: seg(t, E('corners') - 0.25, E('corners') + 0.2) * (1 - seg(t, L(4) - 0.3, L(4))),
      lock: seg(t, E('camera') - 0.2, E('camera') + 0.4) * (1 - seg(t, L(4) - 0.3, L(4))),
      up: seg(t, E('up') - 0.25, E('up') + 0.3) * (1 - seg(t, L(4) - 0.3, L(4))),
      tint: seg(t, E('message') - 0.2, E('message') + 0.2) * (1 - seg(t, L(7) - 0.4, L(7))),
      mA: 1 - 0.75 * seg(t, E('spare') - 0.2, E('spare') + 0.2) * (1 - seg(t, L(5) - 0.3, L(5)) * 0) , sA: seg(t, E('spare') - 0.2, E('spare') + 0.2) * (0.75 + 0.25 * Math.sin(t * 5)),
      math: seg(t, E('math') - 0.3, E('math') + 0.4) * (1 - seg(t, L(6) - 0.4, L(6))),
      tear: tear30, ghostTear: tear30, rebuild: seg(t, E('scan') - 0.6, E('scan') + 1.2),
      logo: seg(t, E('logo') - 0.25, E('logo') + 0.25)
    };
    if (aB > 0 && marketEnd < 1) layer(ctx, aB * (1 - marketEnd), c => closeup(c, t, sB));
    if (aSud > 0) layer(ctx, aSud, c => sudoku(c, t, {
      z: lerp(1.0, 1.08, ease(seg(t, L(6), L(7)))), miss: seg(t, E('missing') - 0.2, E('missing') + 0.2),
      fill1: seg(t, E('rules') - 0.1, E('rules') + 0.3), fill2: seg(t, E('rules') + 0.5, E('rules') + 0.9), point: t > E('missing') - 0.2
    }));
    if (aFac > 0) layer(ctx, aFac, c => factory(c, t, { z: lerp(1.0, 1.08, ease(seg(t, L(9), L(10)))), px: 0, codes: 1 }));
    if (marketEnd > 0) layer(ctx, marketEnd, c => mkt(c, true));

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    badge(ctx, 780, 1000, 'TORN', C.coral, off(1, on('rip')), 48);
    badge(ctx, 300, 560, 'STILL READS', C.cyan, off(1, on('reads')), 44);
    badge(ctx, 540, 1050, 'BUILT IN', C.amber, off(2, on('built')), 48);
    badge(ctx, 330, 1080, '1', C.amber, off(3, on('one', 0.25)), 52);
    badge(ctx, 750, 1080, '0', C.cyan, off(3, on('zero', 0.25)), 52);
    badge(ctx, 540, 1090, 'CORNER EYES', C.cyan, off(4, on('corners')) * (1 - seg(t, E('up') - 0.4, E('up') - 0.2)), 44);
    badge(ctx, 540, 1090, 'WHICH WAY IS UP', C.amber, off(4, on('up')), 42);
    badge(ctx, 330, 1090, 'MESSAGE', C.amber, off(5, on('message')), 44);
    badge(ctx, 760, 1090, 'SPARE DATA', C.teal, off(5, on('spare')), 44);
    badge(ctx, 540, 1090, 'ERROR CORRECTION', C.cyan, off(6, on('error')), 42);
    badge(ctx, 780, 420, 'SUDOKU', C.amber, off(7, on('sudoku')), 46);
    badge(ctx, 540, 1090, 'ABOUT 30%', C.coral, off(8, on('thirty')), 50);
    badge(ctx, 760, 420, 'STILL SCANS', C.teal, off(8, on('scan')), 42);
    badge(ctx, 540, 1090, 'LOGO', C.coral, off(9, on('logo')), 48);
    badge(ctx, 300, 470, 'JAPAN', C.coral, off(10, on('japan')), 44);
    badge(ctx, 760, 470, '1994', C.amber, off(10, on('y1994')), 52);
    badge(ctx, 540, 1100, 'CAR PARTS', C.cyan, off(10, on('car')), 44);
    badge(ctx, 640, 1060, 'SOLVING A PUZZLE', C.teal, on('puzzle'), 40);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
