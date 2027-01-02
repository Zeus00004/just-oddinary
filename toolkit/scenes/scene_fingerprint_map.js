// Scene module: "How a fingerprint sensor reads your finger" — sets: bedroom at night, the stickman thumbs his phone and a
// magnifier shows the ridges as a tiny mountain range → a giant glowing fingerprint (ridge / valley labels, two prints that
// don't match) → cross-section: the finger presses on glass over a row of tiny metal plates; ridges light the plates, valleys
// leave air gaps → top-down grid lighting plate by plate into a pixel map → the picture fades, only key points stay (ridge
// endings and splits) → a new touch's points slide onto the stored ones, line up, and the padlock opens.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Tiny mountains', 'Ridges and valleys', 'A grid of plates', 'Ridge vs valley', 'Plate by plate',
    'Only key points', 'Do they line up?'];
  const offs = [];
  function layerN(ctx, a, fn, n) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!offs[n]) { const c = document.createElement('canvas'); c.width = W; c.height = H; offs[n] = [c, c.getContext('2d')]; }
    const [c, oc] = offs[n]; oc.setTransform(1, 0, 0, 1, 0, 0); oc.clearRect(0, 0, W, H); fn(oc);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(c, 0, 0); ctx.restore();
  }
  function txt(ctx, s, x, y, size, col, align = 'center', a = 1) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = `700 ${size}px ${FONT}`; ctx.textAlign = align; ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 10; ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore();
  }

  // ---------- the fingerprint field (texture space 600 x 760, centre 300,400) ----------
  const TW = 600, TH = 760, SP = 26;
  function rhoAt(x, y) {
    const dx = x - 300, dy = y - 400, a = Math.atan2(dy, dx);
    return Math.hypot(dx, dy * 0.82) * (1 + 0.06 * Math.sin(2 * a + 0.5)) + 14 * Math.sin(dx * 0.012) + 8 * Math.sin(dy * 0.01 + 1);
  }
  function findR(a, target) { let lo = 0, hi = 420; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; (rhoAt(300 + Math.cos(a) * m, 400 + Math.sin(a) * m) < target ? lo = m : hi = m); } return [300 + Math.cos(a) * lo, 400 + Math.sin(a) * lo]; }
  const ENDS = [[0.3, 4], [2.2, 6], [3.9, 3], [5.1, 7], [1.2, 8], [4.6, 5]].map(([a, k]) => findR(a, SP * k));
  const SPLITS = [[0.9, 5], [2.8, 4], [4.2, 7], [5.7, 3], [1.7, 6]].map(([a, k]) => ({ p: findR(a, SP * k + SP / 2), a }));
  const inOval = (x, y) => ((x - 300) / 270) ** 2 + ((y - 400) / 350) ** 2;
  function ridge(x, y) {
    let v = Math.cos(2 * Math.PI * rhoAt(x, y) / SP);
    for (const [ex, ey] of ENDS) if (Math.hypot(x - ex, y - ey) < 11) v = -1;
    for (const s of SPLITS) { const rx = Math.cos(s.a), ry = Math.sin(s.a), qx = x - s.p[0], qy = y - s.p[1];
      const tt = qx * rx + qy * ry, nn = -qx * ry + qy * rx; if (Math.abs(tt) < 15 && Math.abs(nn) < 5) v = 1; }
    return v;
  }
  let TEX = null;
  function tex() {
    if (TEX) return TEX;
    TEX = document.createElement('canvas'); TEX.width = TW; TEX.height = TH;
    const c = TEX.getContext('2d'), im = c.createImageData(TW, TH), d = im.data;
    for (let y = 0; y < TH; y++) for (let x = 0; x < TW; x++) {
      const o = inOval(x, y); if (o > 1) continue;
      const m = clamp((ridge(x, y) - 0.05) / 0.5), edge = clamp((1 - o) / 0.08), i = (y * TW + x) * 4;
      d[i] = lerp(70, 255, m); d[i + 1] = lerp(40, 196, m); d[i + 2] = lerp(40, 120, m); d[i + 3] = 255 * edge * lerp(0.35, 1, m);
    }
    c.putImageData(im, 0, 0); return TEX;
  }
  const GC = 20, GX = TW / GC, GY = TH / GC;
  const CELLS = (() => { const a = []; for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) { const x = i * GC + GC / 2, y = j * GC + GC / 2; if (inOval(x, y) < 1) a.push({ i, j, on: ridge(x, y) > 0.1 }); } return a; })();
  function print(ctx, cx, cy, s, a = 1) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a;
    bloom(ctx, cx, cy, 380 * s, C.amber, 0.25);
    ctx.drawImage(tex(), cx - TW / 2 * s, cy - 400 * s, TW * s, TH * s); ctx.restore();
  }
  const T2S = (cx, cy, s, p) => [cx + (p[0] - 300) * s, cy + (p[1] - 400) * s];
  function lock(ctx, x, y, s, open, col) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = col; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.shadowColor = col; ctx.shadowBlur = 20;
    ctx.beginPath(); ctx.arc(0, -40 - open * 30, 38, Math.PI, 0); ctx.lineTo(38, -40 - open * 30 + (open > 0.5 ? -10 : 0)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-38, -40 - open * 30); ctx.lineTo(-38, -30); ctx.stroke();
    rr(ctx, -60, -40, 120, 100, 18); ctx.fillStyle = col; ctx.fill(); ctx.shadowBlur = 0;
    ctx.fillStyle = C.badge; ctx.beginPath(); ctx.arc(0, 0, 12, 0, 7); ctx.fill(); ctx.fillRect(-5, 0, 10, 28); ctx.restore();
  }

  // ---------- 1: bedroom ----------
  function bedroom(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, s.cy);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg0); g.addColorStop(1, C.bg1); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    // window with moon
    rr(ctx, 620, 330, 300, 380, 16); ctx.fillStyle = '#0A1426'; ctx.fill(); ctx.strokeStyle = C.slate2; ctx.lineWidth = 10; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(770, 330); ctx.lineTo(770, 710); ctx.moveTo(620, 520); ctx.lineTo(920, 520); ctx.stroke();
    bloom(ctx, 850, 420, 120, '#CFE3FF', 0.35); ctx.fillStyle = '#E4EEFF'; ctx.beginPath(); ctx.arc(850, 420, 30, 0, 7); ctx.fill();
    // lamp
    ctx.fillStyle = C.slate; ctx.fillRect(120, 860, 150, 250); bloom(ctx, 195, 780, 360, C.amber, 0.55);
    ctx.fillStyle = '#F6C77A'; ctx.beginPath(); ctx.moveTo(140, 820); ctx.lineTo(250, 820); ctx.lineTo(225, 730); ctx.lineTo(165, 730); ctx.fill();
    // bed
    rr(ctx, 280, 960, 820, 160, 30); ctx.fillStyle = C.slate; ctx.fill(); rr(ctx, 280, 930, 820, 60, 26); ctx.fillStyle = '#3A4E6A'; ctx.fill();
    ctx.fillStyle = '#0A1220'; ctx.fillRect(-600, 1120, W + 1200, 900);
    const f = figure(ctx, 520, 1120, { pose: 'sit', s: 1, body: C.teal, rim: C.amber, rimSide: -1, t, look: 0.5, mood: s.mood || 'flat', holdPhone: true, phoneGlow: s.glow || C.cyan, armR: [20, -70] });
    if (s.scan > 0 && s.scan < 1) { const h = f.hand; ctx.save(); ctx.translate(h[0], h[1]); ctx.rotate(-0.2); ctx.fillStyle = hexA('#FFFFFF', 0.9); ctx.fillRect(-12, -36 + 46 * s.scan, 24, 4); ctx.restore(); }
    ctx.restore();
    return f;
  }
  function magnifier(ctx, t, a, mtn) {
    if (a <= 0) return;
    const x = 540, y = 640, r = 270;
    ctx.save(); ctx.globalAlpha = clamp(a * 2); const sc = settle(a); ctx.translate(x, y); ctx.scale(sc, sc); ctx.translate(-x, -y);
    ctx.shadowColor = C.cyan; ctx.shadowBlur = 40; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = '#0B1322'; ctx.fill(); ctx.shadowBlur = 0;
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 8, 0, 7); ctx.clip();
    if (mtn < 1) ctx.drawImage(tex(), 300 - 180, 400 - 180, 360, 360, x - r, y - r, 2 * r, 2 * r);
    if (mtn > 0) { // ridges seen side-on as a mountain range
      ctx.globalAlpha = mtn; ctx.fillStyle = '#0B1322'; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
      const sky = ctx.createLinearGradient(0, y - r, 0, y + r); sky.addColorStop(0, '#0C1830'); sky.addColorStop(1, '#2A2030'); ctx.fillStyle = sky; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
      for (const [yy, col, amp] of [[y + 20, '#5A3A3A', 70], [y + 90, '#C9714F', 90]]) {
        ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x - r, y + r);
        for (let xx = -r; xx <= r; xx += 8) ctx.lineTo(x + xx, yy - amp * Math.pow(Math.abs(Math.sin((xx + t * 20) * 0.028)), 0.7));
        ctx.lineTo(x + r, y + r); ctx.fill();
      }
      bloom(ctx, x - 120, y - 120, 140, C.amber, 0.3);
    }
    ctx.restore();
    ctx.strokeStyle = C.cyan; ctx.lineWidth = 12; ctx.shadowColor = C.cyan; ctx.shadowBlur = 24; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
    ctx.restore();
  }

  // ---------- 2: the big print ----------
  function bigPrint(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    ctx.fillStyle = '#081020'; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    const sx = lerp(540, 300, s.pair), sc = lerp(0.98, 0.6, s.pair);
    print(ctx, sx, 770, sc);
    if (s.pair > 0) {
      ctx.save(); ctx.translate(780, 740); ctx.rotate(0.35); ctx.scale(-1, 1); ctx.globalAlpha = s.pair; ctx.filter = 'hue-rotate(160deg)';
      ctx.drawImage(tex(), -TW / 2 * 0.6, -400 * 0.6, TW * 0.6, TH * 0.6); ctx.restore();
      if (s.x > 0) { ctx.save(); ctx.globalAlpha = s.x; ctx.strokeStyle = C.coral; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.shadowColor = C.coral; ctx.shadowBlur = 20;
        ctx.beginPath(); ctx.moveTo(505, 690); ctx.lineTo(575, 760); ctx.moveTo(575, 690); ctx.lineTo(505, 760); ctx.stroke(); ctx.restore(); }
    }
    const lab = (p, text, col, a, dx) => { if (a <= 0) return; const [x, y] = T2S(sx, 770, sc, p);
      ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.beginPath(); ctx.arc(x, y, 16, 0, 7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + Math.sign(dx) * 18, y); ctx.lineTo(x + dx, y - 60); ctx.stroke(); ctx.restore(); txt(ctx, text, x + dx, y - 92, 48, col, 'center', a); };
    const rp = findR(-1.9, SP * 7), vp = findR(-0.9, SP * 5 + SP / 2);
    lab(rp, 'RIDGE', C.amber, s.r * (1 - s.pair), -110); lab(vp, 'VALLEY', C.cyan, s.v * (1 - s.pair), 120);
    ctx.restore();
  }

  // ---------- 3: cross-section ----------
  const NP = 13;
  function section(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0B1526'); g.addColorStop(1, '#101D31'); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    const gy = 860, press = s.press, fy = lerp(560, gy - 8, press);
    // finger (side view, ridged underside)
    const bx0 = 60, bx1 = 1020, per = (bx1 - bx0) / NP;
    ctx.save(); ctx.beginPath(); ctx.moveTo(bx0 - 200, fy - 520);
    ctx.lineTo(bx0 - 200, fy - 40);
    for (let x = bx0 - 200; x <= bx1 + 200; x += 6) { const ph = (x - bx0) / per; ctx.lineTo(x, fy - 34 + 34 * (0.5 + 0.5 * Math.cos(Math.PI * (ph - 0.5)))); }
    ctx.lineTo(bx1 + 200, fy - 520); ctx.closePath();
    const fg = ctx.createLinearGradient(0, fy - 500, 0, fy); fg.addColorStop(0, '#7A3524'); fg.addColorStop(1, C.coral); ctx.fillStyle = fg; ctx.fill();
    ctx.restore();
    txt(ctx, 'YOUR FINGER', 540, fy - 330, 48, hexA(C.white, 0.85));
    // glass
    ctx.fillStyle = hexA('#9FD8FF', 0.18); ctx.fillRect(-100, gy, W + 200, 60); ctx.fillStyle = hexA('#CFEFFF', 0.5); ctx.fillRect(-100, gy, W + 200, 4);
    txt(ctx, 'GLASS', 960, gy + 32, 30, hexA(C.white, 0.6));
    // plates
    for (let i = 0; i < NP; i++) {
      const a = seg(s.grid, i / NP * 0.7, i / NP * 0.7 + 0.3); if (a <= 0) continue;
      const x = bx0 + i * per + per * 0.12, w = per * 0.76, y = gy + 90;
      const crest = i % 2 === 0;
      const lit = crest ? s.charge : 0;
      ctx.save(); ctx.globalAlpha = a;
      rr(ctx, x, y, w, 46, 8); ctx.fillStyle = mix('#5A6B82', C.amber, lit); ctx.shadowColor = C.amber; ctx.shadowBlur = 30 * lit; ctx.fill(); ctx.restore();
      if (lit > 0) bloom(ctx, x + w / 2, y + 23, 90, C.amber, 0.4 * lit);
    }
    ctx.restore();
    return { gy, per, bx0, fy };
  }
  // crests sit over even plates, valleys (air gaps) over odd ones
  function sectionOverlay(ctx, t, s, geo) {
    if (s.air <= 0) return;
    ctx.save(); camera(ctx, s.z, 540, 960);
    for (let i = 1; i < NP; i += 2) { const x = geo.bx0 + (i + 0.5) * geo.per; bloom(ctx, x, geo.gy - 16, 70, C.cyan, 0.5 * s.air); }
    const x = geo.bx0 + 5.5 * geo.per; ctx.save(); ctx.globalAlpha = s.air; ctx.strokeStyle = C.cyan; ctx.lineWidth = 5; ctx.shadowColor = C.cyan; ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.moveTo(x, geo.gy - 20); ctx.lineTo(x + 40, geo.gy - 120); ctx.stroke(); ctx.restore();
    txt(ctx, 'AIR GAP', x + 60, geo.gy - 150, 46, C.cyan, 'center', s.air);
    ctx.restore();
  }

  // ---------- 4: the pixel map ----------
  function pixmap(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    ctx.fillStyle = '#081020'; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    const sc = 1.0, ox = 540 - TW / 2 * sc, oy = 740 - 400 * sc, cs = GC * sc;
    const n = CELLS.length;
    CELLS.forEach((c, k) => {
      const x = ox + c.i * cs, y = oy + c.j * cs;
      const on = seg(s.fill, k / n - 0.01, k / n + 0.02);
      ctx.fillStyle = hexA('#5A6B82', 0.25); ctx.fillRect(x + 2, y + 2, cs - 4, cs - 4);
      if (on > 0 && c.on) { ctx.fillStyle = hexA(C.amber, on * (1 - 0.75 * s.dim)); ctx.fillRect(x + 2, y + 2, cs - 4, cs - 4); }
    });
    // scan bar
    if (s.fill > 0 && s.fill < 1) { const last = CELLS[Math.min(n - 1, Math.floor(s.fill * n))]; const y = oy + last.j * cs; ctx.fillStyle = hexA(C.cyan, 0.5); ctx.fillRect(ox - 30, y, TW * sc + 60, 6); bloom(ctx, ox + last.i * cs, y, 90, C.cyan, 0.6); }
    // key points
    const pt = (p) => [ox + (p[0]) * sc, oy + (p[1]) * sc];
    if (s.lines > 0) { ctx.save(); ctx.globalAlpha = s.lines * 0.7; ctx.strokeStyle = hexA(C.white, 0.5); ctx.lineWidth = 3;
      const all = [...ENDS, ...SPLITS.map(q => q.p)].sort((a, b) => Math.atan2(a[1] - 400, a[0] - 300) - Math.atan2(b[1] - 400, b[0] - 300));
      ctx.beginPath(); all.forEach((p, i) => { const [x, y] = pt(p); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath(); ctx.stroke(); ctx.restore(); }
    ENDS.forEach((p, i) => { const a = seg(s.ends, i * 0.1, i * 0.1 + 0.3); if (a <= 0) return; const [x, y] = pt(p); bloom(ctx, x, y, 60, C.cyan, 0.6 * a);
      ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = C.cyan; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(x, y, 18 * settle(a), 0, 7); ctx.stroke(); ctx.restore(); });
    SPLITS.forEach((q, i) => { const a = seg(s.splits, i * 0.1, i * 0.1 + 0.3); if (a <= 0) return; const [x, y] = pt(q.p); bloom(ctx, x, y, 60, C.amber, 0.6 * a);
      ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(settle(a), settle(a)); ctx.fillStyle = C.amber; ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(18, 14); ctx.lineTo(-18, 14); ctx.closePath(); ctx.fill(); ctx.restore(); });
    if (s.legend > 0) { ctx.save(); ctx.globalAlpha = s.legend; ctx.strokeStyle = C.cyan; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(230, 1125, 14, 0, 7); ctx.stroke(); ctx.restore(); txt(ctx, 'RIDGE ENDS', 260, 1125, 38, C.cyan, 'left', s.legend);
      ctx.save(); ctx.globalAlpha = s.legend2; ctx.fillStyle = C.amber; ctx.beginPath(); ctx.moveTo(620, 1110); ctx.lineTo(636, 1138); ctx.lineTo(604, 1138); ctx.fill(); ctx.restore(); txt(ctx, 'SPLITS', 655, 1125, 38, C.amber, 'left', s.legend2); }
    ctx.restore();
  }

  // ---------- 6: unlock ----------
  function unlock(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg0); g.addColorStop(1, C.bg1); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    bloom(ctx, 540, 720, 600, s.open > 0 ? C.teal : C.cyan, 0.25 + 0.3 * s.open);
    // phone
    rr(ctx, 290, 340, 500, 800, 60); ctx.fillStyle = '#1C2A3E'; ctx.fill();
    rr(ctx, 310, 360, 460, 760, 46); const sg = ctx.createLinearGradient(0, 360, 0, 1120); sg.addColorStop(0, mix('#0E1A2E', '#1D5A66', s.open)); sg.addColorStop(1, mix('#0A1322', '#2FB7A8', s.open * 0.7)); ctx.fillStyle = sg; ctx.fill();
    lock(ctx, 540, 520, 0.9, s.open, s.open > 0.5 ? C.teal : C.white);
    // stored points (faint white) and incoming (cyan) that slide in
    const sc = 0.55, ox = 540 - 300 * sc, oy = 880 - 400 * sc;
    const pts = [...ENDS, ...SPLITS.map(q => q.p)];
    pts.forEach((p, i) => {
      const x = ox + p[0] * sc, y = oy + p[1] * sc;
      ctx.save(); ctx.strokeStyle = hexA(C.white, 0.6); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, 14, 0, 7); ctx.stroke(); ctx.restore();
      const k = s.slide, dx = (1 - ease(k)) * (i % 2 ? 160 : -160) + (1 - ease(k)) * 40, dy = (1 - ease(k)) * (i % 3 - 1) * 90;
      if (s.inA > 0) { ctx.save(); ctx.globalAlpha = s.inA; ctx.fillStyle = s.ok > 0 ? mix(C.cyan, C.teal, s.ok) : C.cyan; ctx.shadowColor = C.cyan; ctx.shadowBlur = 16; ctx.beginPath(); ctx.arc(x + dx, y + dy, 9, 0, 7); ctx.fill(); ctx.restore(); }
    });
    if (s.ok > 0) txt(ctx, 'MATCH', 540, 1060, 48, C.teal, 'center', s.ok);
    ctx.restore();
  }

  function draw(ctx, t) {
    const fade = (a, b) => seg(t, a - 0.4, a + 0.1) * (1 - seg(t, b - 0.4, b + 0.1));
    const s1 = L(1), s2 = L(2), s3 = L(4), s4 = L(6);
    if (t < s1 + 0.1) {
      const z = lerp(1.0, 1.25, ease(seg(t, 0, E('mountain'))));
      bedroom(ctx, t, { z, cx: 560, cy: 960, scan: seg(t, E('maps'), E('maps') + 0.9), glow: t > E('blink') ? C.teal : C.cyan, mood: t > E('blink') ? 'smile' : 'flat' });
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      magnifier(ctx, t, seg(t, E('mountain') - 0.9, E('mountain') - 0.2) * (1 - seg(t, E('maps') - 0.3, E('maps'))), seg(t, E('mountain') - 0.2, E('mountain') + 0.4));
    }
    layerN(ctx, fade(s1, s2), c => bigPrint(c, t, { z: lerp(0.95, 1.05, seg(t, s1, s2)), r: seg(t, E('ridges') - 0.3, E('ridges')), v: seg(t, E('valleys') - 0.3, E('valleys')), pair: ease(seg(t, E('match') - 1.0, E('match') - 0.2)), x: seg(t, E('match') - 0.2, E('match') + 0.1) }), 0);
    layerN(ctx, fade(s2, s3), c => {
      const st = { z: lerp(1.0, 1.08, seg(t, s2, s3)), grid: seg(t, E('grid') - 0.3, E('plates') + 0.2), press: ease(seg(t, E('ridge') - 0.2, E('ridge') + 0.5)), charge: seg(t, E('charge') - 0.2, E('charge') + 0.3), air: seg(t, E('air') - 0.5, E('air')) };
      const geo = section(c, t, st); sectionOverlay(c, t, st, geo);
    }, 1);
    layerN(ctx, fade(s3, s4), c => pixmap(c, t, { z: lerp(1.0, 1.06, seg(t, s3, s4)), fill: seg(t, E('plate') - 0.1, E('map') + 0.4), dim: seg(t, E('picture') - 0.2, E('picture') + 0.5), ends: seg(t, E('keypoints') - 0.2, E('end') + 0.3), splits: seg(t, E('split') - 0.3, E('split') + 0.6), lines: seg(t, E('split') + 0.5, E('split') + 1.2), legend: seg(t, E('end') - 0.3, E('end')), legend2: seg(t, E('split') - 0.3, E('split')) }), 2);
    layerN(ctx, seg(t, s4 - 0.4, s4 + 0.1), c => unlock(c, t, { z: lerp(1.04, 1.0, out(seg(t, s4 - 0.4, TL.duration))), inA: seg(t, E('checks') - 0.4, E('checks')), slide: seg(t, E('checks'), E('line') + 0.3), ok: seg(t, E('line') + 0.3, E('line') + 0.6), open: ease(seg(t, E('in') - 0.15, E('in') + 0.3)) }), 3);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (kk, a) => a * (1 - seg(t, L(kk) - 0.25, L(kk)));
    const onE = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = e => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'TINY MOUNTAINS', C.amber, onE('mountain') * till('maps'), 50);
    badge(ctx, 540, 1460, 'MAPPED IN A BLINK', C.cyan, off(1, onE('maps')), 48);
    badge(ctx, 540, 1460, 'NO TWO MATCH', C.coral, off(2, onE('match', 0.25)), 52);
    badge(ctx, 540, 1460, 'THOUSANDS OF PLATES', C.cyan, off(3, onE('thousands')), 46);
    badge(ctx, 540, 1460, 'MORE CHARGE', C.amber, onE('charge') * till('air'), 52);
    badge(ctx, 540, 1460, 'AIR GAP', C.cyan, off(4, onE('air')), 54);
    badge(ctx, 540, 1460, 'A MAP', C.amber, off(5, onE('map')), 56);
    badge(ctx, 540, 1460, 'PICTURE NOT KEPT', C.coral, onE('picture') * till('keypoints'), 48);
    badge(ctx, 540, 1460, 'KEY POINTS', C.cyan, off(6, onE('keypoints')), 54);
    badge(ctx, 540, 1460, 'LINE UP?', C.cyan, onE('line') * till('in'), 54);
    badge(ctx, 540, 1460, 'UNLOCKED', C.teal, onE('in'), 56);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
