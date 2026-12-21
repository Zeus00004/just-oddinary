// Scene module: "Imagine the oceans drained away" — sets: moonlit beach (whirlpool, sea drains) → side-section of an ocean
// (water level falls, camera follows the slope down) → globe (oceans cover most of it, then drain) → salt plain (salt layer vs a
// 40-storey building) → section: mid-ocean ridge → globe with the ridge seam winding around it → section: a ridge peak pokes
// above the old sea level as an island → shipwreck in the mud → section: the trench, 11 km, Everest inside with 2 km to spare →
// zoomed-out section: old beaches are cliffs → split: crisp Moon map vs blurry sea-floor map.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Pull the plug', 'Down... and down', 'The hidden floor', 'A world of salt', 'The longest mountains', 'Islands are peaks', 'Shipwrecks', 'The deepest trench', 'Everest fits inside', 'Cliffs, km high', 'Less mapped than Moon'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const SEA = '#1E5A9A', SEA2 = '#0E2E58', MUD = '#2A3446', SALT = '#C9D6E6';
  const STARS = (() => { const r = mulberry(31); return Array.from({ length: 90 }, () => [r() * W, r() * 900, 0.8 + r() * 2.2, r() * 6]); })();
  function sky(ctx, t, a = 1) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#070C18'); g.addColorStop(0.5, '#122038'); g.addColorStop(1, '#0A1220');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = C.white; for (const [x, y, s, p] of STARS) { ctx.globalAlpha = a * (0.3 + 0.3 * Math.sin(t * 1.5 + p)); ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  function moon(ctx, x, y, r) { bloom(ctx, x, y, r * 6, '#DDE8FF', 0.35); ctx.fillStyle = '#E8EEF8'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.fillStyle = hexA('#AAB6CC', 0.6); ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.2, r * 0.22, 0, 7); ctx.arc(x + r * 0.35, y + r * 0.3, r * 0.15, 0, 7); ctx.fill(); }

  // ---------- side-section world (100 px = 1 km deep; sea level y = 0) ----------
  const PROF = [[-1400, -160], [150, -40], [300, 0], [650, 35], [850, 70], [1080, 385], [1500, 392], [1780, 380], [1900, 300], [1975, 190], [2015, 215], [2060, -35], [2105, 190], [2150, 160], [2240, 300], [2420, 385], [2950, 395], [3060, 430], [3140, 1100], [3260, 1100], [3360, 445], [3550, 400], [4600, 395]];
  const fy = x => { for (let i = 1; i < PROF.length; i++) if (x <= PROF[i][0]) { const [x0, y0] = PROF[i - 1], [x1, y1] = PROF[i]; return lerp(y0, y1, (x - x0) / (x1 - x0)); } return 400; };
  const GLIT = (() => { const r = mulberry(5); return Array.from({ length: 260 }, () => { const x = -200 + r() * 4600; return [x, fy(x) - 3 - r() * 10, r() * 6]; }); })();
  function section(ctx, t, s) {
    sky(ctx, t, 0.6); if (s.moon) moon(ctx, 860, 400, 46);
    ctx.save(); camera(ctx, s.k, s.cx, s.cy, 0, s.py || 0);
    const k = s.k;
    // water
    if (s.water < 1500) {
      const g = ctx.createLinearGradient(0, s.water, 0, s.water + 1200); g.addColorStop(0, hexA(SEA, 0.9)); g.addColorStop(1, hexA(SEA2, 0.95));
      ctx.fillStyle = g; ctx.fillRect(-2000, s.water, 8000, 3000);
      ctx.strokeStyle = hexA('#9FD8FF', 0.8); ctx.lineWidth = 4 / k; ctx.beginPath(); for (let x = -2000; x < 6000; x += 30 / k) ctx.lineTo(x, s.water + Math.sin(x * 0.02 + t * 3) * 3 / k); ctx.stroke();
    }
    // ghost of the old sea
    if (s.ghost > 0) { ctx.fillStyle = hexA(SEA, 0.55 * s.ghost); ctx.fillRect(-2000, 0, 8000, 3000); }
    // floor
    const g2 = ctx.createLinearGradient(0, 0, 0, 1300); g2.addColorStop(0, '#3A4A62'); g2.addColorStop(1, '#141C2A');
    ctx.fillStyle = g2; ctx.beginPath(); ctx.moveTo(PROF[0][0], 3000); for (const p of PROF) ctx.lineTo(p[0], p[1]); ctx.lineTo(PROF[PROF.length - 1][0], 3000); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.strokeStyle = C.cyan; ctx.lineWidth = 5 / k; ctx.shadowColor = C.cyan; ctx.shadowBlur = 14; ctx.lineJoin = 'round';
    ctx.beginPath(); PROF.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); ctx.restore();
    // ridge crest glow
    if (s.crest > 0) { for (const [x, y] of [[1975, 190], [2015, 215], [2105, 190], [2150, 160]]) bloom(ctx, x, y + 10, 90, C.coral, 0.6 * s.crest); }
    // salt glitter where dry
    ctx.fillStyle = '#FFFFFF'; for (const [x, y, p] of GLIT) { if (y < s.water) { ctx.globalAlpha = 0.25 + 0.5 * Math.max(0, Math.sin(t * 3 + p)); ctx.fillRect(x, y, 3 / k, 3 / k); } } ctx.globalAlpha = 1;
    // old sea level
    if (s.old > 0) { ctx.save(); ctx.globalAlpha = s.old; ctx.strokeStyle = hexA('#9FD8FF', 0.9); ctx.lineWidth = 4 / k; ctx.setLineDash([18 / k, 14 / k]); ctx.beginPath(); ctx.moveTo(-2000, 0); ctx.lineTo(6000, 0); ctx.stroke(); ctx.restore(); }
    // Everest in the trench
    if (s.everest > 0) {
      const base = 1100, top = lerp(1100, 215, out(s.everest)), cx = 3200;
      ctx.fillStyle = '#5A6478'; ctx.beginPath(); ctx.moveTo(cx - 70, base); ctx.lineTo(cx - 30, top + 160); ctx.lineTo(cx - 10, top + 60); ctx.lineTo(cx, top); ctx.lineTo(cx + 20, top + 80); ctx.lineTo(cx + 45, top + 150); ctx.lineTo(cx + 70, base); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#E8EEF8'; ctx.beginPath(); ctx.moveTo(cx - 14, top + 70); ctx.lineTo(cx, top); ctx.lineTo(cx + 18, top + 75); ctx.lineTo(cx + 4, top + 55); ctx.closePath(); ctx.fill();
      if (s.gap > 0) { ctx.save(); ctx.globalAlpha = s.gap; ctx.strokeStyle = C.amber; ctx.lineWidth = 5 / k; ctx.shadowColor = C.amber; ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.moveTo(cx + 110, 0); ctx.lineTo(cx + 110, top); ctx.moveTo(cx + 90, 0); ctx.lineTo(cx + 130, 0); ctx.moveTo(cx + 90, top); ctx.lineTo(cx + 130, top); ctx.stroke(); ctx.restore(); }
    }
    // depth ruler for the trench
    if (s.ruler > 0) { ctx.save(); ctx.globalAlpha = s.ruler; ctx.strokeStyle = C.cyan; ctx.lineWidth = 4 / k; ctx.shadowColor = C.cyan; ctx.shadowBlur = 10;
      const yb = 1100 * out(s.ruler); ctx.beginPath(); ctx.moveTo(2980, 0); ctx.lineTo(2980, yb); for (let d = 0; d <= yb; d += 100) { ctx.moveTo(2965, d); ctx.lineTo(2995, d); } ctx.stroke(); ctx.restore(); }
    // tiny walker marker
    if (s.walker > 0) { const x = s.wx, y = fy(x); ctx.globalAlpha = s.walker; bloom(ctx, x, y - 12 / k, 60 / k, C.amber, 0.9); ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(x, y - 10 / k, 7 / k, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
      if (s.up > 0) arrow(ctx, x, y - 40 / k, x, lerp(y - 40 / k, 20, out(s.up)), 1, C.amber); }
    ctx.restore();
  }

  // ---------- beach ----------
  function beach(ctx, t, s) {
    sky(ctx, t); moon(ctx, 800, 440, 50);
    ctx.save(); camera(ctx, s.z, 540, 960, 0, 0);
    const hz = 900, shore = lerp(1180, 1010, 0) ;
    // sea band shrinking toward the horizon as it drains
    const lvl = s.drain; // 0 full .. 1 gone
    const seaTop = hz + lvl * 120, seaBot = lerp(1180, hz + 130, lvl);
    // exposed sea floor
    const fg = ctx.createLinearGradient(0, hz, 0, 1200); fg.addColorStop(0, '#1A2232'); fg.addColorStop(1, '#2A3446'); ctx.fillStyle = fg; ctx.fillRect(-400, hz, W + 800, 320);
    if (seaBot > seaTop + 4) {
      const g = ctx.createLinearGradient(0, seaTop, 0, seaBot); g.addColorStop(0, '#16304E'); g.addColorStop(1, SEA); ctx.fillStyle = g; ctx.fillRect(-400, seaTop, W + 800, seaBot - seaTop);
      // moon path
      for (let k = 0; k < 14; k++) { const y = lerp(seaTop + 6, seaBot - 6, k / 13); const w = 30 + k * 10 + 14 * Math.sin(t * 3 + k); ctx.fillStyle = hexA('#DDE8FF', 0.45 * (1 - lvl)); ctx.fillRect(800 - w / 2, y, w, 4); }
      ctx.strokeStyle = hexA('#9FD8FF', 0.7); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-400, seaBot); for (let x = -400; x < W + 400; x += 20) ctx.lineTo(x, seaBot + Math.sin(x * 0.03 + t * 2.5) * 5); ctx.stroke();
    }
    // whirlpool
    if (s.swirl > 0 && seaBot > seaTop + 20) {
      ctx.save(); ctx.beginPath(); ctx.rect(-400, seaTop, W + 800, seaBot - seaTop); ctx.clip();
      const cx = 540, cy = (seaTop + seaBot) / 2; ctx.globalAlpha = s.swirl; ctx.strokeStyle = hexA('#BFE6FF', 0.8); ctx.lineWidth = 4;
      for (let k = 0; k < 4; k++) { ctx.beginPath(); for (let a = 0; a < 12; a += 0.15) { const r = 8 + a * 14, an = a + t * 3 + k * 1.57; ctx.lineTo(cx + Math.cos(an) * r * 1.8, cy + Math.sin(an) * r * 0.35); } ctx.stroke(); }
      bloom(ctx, cx, cy, 120, '#071020', 0.8); ctx.restore();
    }
    // sand
    const sg = ctx.createLinearGradient(0, 1180, 0, 1700); sg.addColorStop(0, '#3A3A44'); sg.addColorStop(1, '#14161E'); ctx.fillStyle = sg;
    ctx.beginPath(); ctx.moveTo(-400, 1190); ctx.quadraticCurveTo(540, 1160, W + 400, 1200); ctx.lineTo(W + 400, 2200); ctx.lineTo(-400, 2200); ctx.fill();
    figure(ctx, lerp(260, 420, ease(s.walk)), 1330, { s: 0.85, body: C.teal, rim: '#DDE8FF', rimSide: 1, t, look: 0.6, mood: s.mood, step: s.walk > 0 && s.walk < 1 ? t * 7 : 0, armL: [110, 95], armR: [70, 85] });
    ctx.restore();
  }

  // ---------- globe ----------
  const BLOBS = (() => { const r = mulberry(77); return [[-0.45, -0.35, 0.32], [0.25, -0.5, 0.25], [0.45, 0.15, 0.3], [-0.2, 0.45, 0.22], [-0.65, 0.2, 0.15]].map(([u, v, s]) => ({ u, v, pts: Array.from({ length: 12 }, (_, i) => [i / 12 * Math.PI * 2, s * (0.7 + r() * 0.5)]) })); })();
  function globe(ctx, t, s) {
    sky(ctx, t); ctx.save(); camera(ctx, s.z, 540, 800, 0, 0);
    const X = 540, Y = 790, R = 330;
    bloom(ctx, X, Y, R * 1.7, '#5AA8FF', 0.25 * (1 - s.dry * 0.7));
    ctx.save(); ctx.beginPath(); ctx.arc(X, Y, R, 0, 7); ctx.clip();
    ctx.fillStyle = mix(SEA, MUD, s.dry); ctx.fillRect(X - R, Y - R, 2 * R, 2 * R);
    if (s.dry > 0) { ctx.globalAlpha = s.dry * 0.6; ctx.strokeStyle = '#4A5A72'; ctx.lineWidth = 3; for (let k = 0; k < 14; k++) { ctx.beginPath(); ctx.arc(X + (k % 4 - 1.5) * 160, Y + (Math.floor(k / 4) - 1.5) * 160, 60 + k * 7, 0.3 * k, 0.3 * k + 2); ctx.stroke(); } ctx.globalAlpha = 1; }
    const rot = t * 0.02;
    for (const b of BLOBS) { ctx.fillStyle = mix('#3D5A48', '#4A5444', s.dry); ctx.beginPath(); b.pts.forEach(([a, r], i) => { const x = X + (b.u + rot + Math.cos(a) * r) * R, y = Y + (b.v + Math.sin(a) * r) * R; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.closePath(); ctx.fill(); }
    // ridge seam
    if (s.seam > 0) {
      ctx.save(); ctx.strokeStyle = C.coral; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.shadowColor = C.coral; ctx.shadowBlur = 24;
      ctx.beginPath(); const n = Math.floor(160 * s.seam);
      for (let i = 0; i <= n; i++) { const u = i / 160; const x = X + (-0.95 + u * 1.9) * R, y = Y + (Math.sin(u * 9) * 0.22 + Math.sin(u * 3.3 + 1) * 0.3) * R; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.stroke(); ctx.restore();
    }
    // terminator shading
    const sh = ctx.createRadialGradient(X - R * 0.4, Y - R * 0.4, R * 0.2, X, Y, R * 1.1); sh.addColorStop(0, 'rgba(255,255,255,0.08)'); sh.addColorStop(1, 'rgba(0,0,0,0.55)'); ctx.fillStyle = sh; ctx.fillRect(X - R, Y - R, 2 * R, 2 * R);
    ctx.restore();
    ctx.strokeStyle = hexA(C.cyan, 0.8); ctx.lineWidth = 5; ctx.shadowColor = C.cyan; ctx.shadowBlur = 18; ctx.beginPath(); ctx.arc(X, Y, R, 0, 7); ctx.stroke(); ctx.shadowBlur = 0;
    ctx.restore();
  }

  // ---------- salt plain ----------
  const SPARK = (() => { const r = mulberry(13); return Array.from({ length: 160 }, () => [r() * W, 980 + Math.pow(r(), 1.5) * 700, r() * 6, 1 + r() * 3]); })();
  function salt(ctx, t, s) {
    sky(ctx, t); moon(ctx, 220, 430, 40);
    ctx.save(); camera(ctx, s.z, 540, 960, 0, 0);
    const g = ctx.createLinearGradient(0, 960, 0, 1700); g.addColorStop(0, '#8C98AC'); g.addColorStop(1, '#2A3242'); ctx.fillStyle = g; ctx.fillRect(-400, 960, W + 800, 1000);
    for (const [x, y, p, r] of SPARK) { const a = Math.max(0, Math.sin(t * 2.5 + p * 3)); if (a < 0.4) continue; ctx.globalAlpha = a; ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); bloom(ctx, x, y, r * 6, '#FFFFFF', 0.25 * a); }
    ctx.globalAlpha = 1;
    // salt layer vs building (cross-section on the right)
    const hgt = 520 * out(s.layer);
    if (s.layer > 0) { const sg = ctx.createLinearGradient(0, 1100 - hgt, 0, 1100); sg.addColorStop(0, '#F4F8FF'); sg.addColorStop(1, '#A8B4C8'); ctx.fillStyle = sg; rr(ctx, 560, 1100 - hgt, 220, hgt, 6); ctx.fill(); bloom(ctx, 670, 1100 - hgt, 200, '#FFFFFF', 0.3 * s.layer);
      ctx.strokeStyle = hexA('#FFFFFF', 0.4); ctx.lineWidth = 2; for (let y = 1100 - hgt + 30; y < 1100; y += 40) { ctx.beginPath(); ctx.moveTo(570, y); ctx.lineTo(770, y + 4); ctx.stroke(); } }
    if (s.bld > 0) { const bh = 520 * out(s.bld); ctx.fillStyle = '#1A2436'; rr(ctx, 810, 1100 - bh, 150, bh, 4); ctx.fill();
      for (let y = 1100 - bh + 14, i = 0; y < 1088; y += 13, i++) for (let c = 0; c < 5; c++) { ctx.fillStyle = ((i * 7 + c * 3) % 5) ? hexA(C.amber, 0.55) : '#2A3448'; ctx.fillRect(822 + c * 27, y, 16, 7); } }
    figure(ctx, lerp(160, 360, seg(t, L(3), L(4))), 1180, { s: 0.75, body: C.teal, rim: '#DDE8FF', rimSide: -1, t, look: 0.7, mood: s.mood, step: t * 7, armL: [110, 95], armR: [70, 85] });
    ctx.restore();
  }

  // ---------- shipwreck ----------
  function wreck(ctx, t, s) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#060A14'); g.addColorStop(1, '#141C2A'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.save(); camera(ctx, s.z, 540, 960, 0, 0);
    const mg = ctx.createLinearGradient(0, 1050, 0, 1700); mg.addColorStop(0, '#2E3646'); mg.addColorStop(1, '#10141E'); ctx.fillStyle = mg; ctx.fillRect(-400, 1050, W + 800, 900);
    // hull, tilted, half sunk in mud
    ctx.save(); ctx.translate(640, 1060); ctx.rotate(-0.12);
    ctx.fillStyle = '#3A2E2A'; ctx.beginPath(); ctx.moveTo(-330, -40); ctx.lineTo(300, -60); ctx.quadraticCurveTo(380, -50, 360, 40); ctx.lineTo(-300, 80); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2A221F'; ctx.fillRect(-310, -110, 120, 70); ctx.fillRect(-20, -130, 160, 80);
    ctx.fillStyle = '#4A3A32'; ctx.fillRect(40, -420, 14, 300); ctx.fillRect(-250, -340, 12, 240); ctx.save(); ctx.translate(47, -330); ctx.rotate(0.5); ctx.fillRect(-90, -5, 180, 9); ctx.restore();
    ctx.fillStyle = '#0A0D12'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(-220 + i * 90, -10, 12, 0, 7); ctx.fill(); }
    ctx.strokeStyle = hexA(C.cyan, 0.5); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-330, -40); ctx.lineTo(300, -60); ctx.stroke();
    ctx.restore();
    // mud in front of the hull
    ctx.fillStyle = '#262D3A'; ctx.beginPath(); ctx.moveTo(-400, 1120); ctx.quadraticCurveTo(540, 1070, W + 400, 1110); ctx.lineTo(W + 400, 1400); ctx.lineTo(-400, 1400); ctx.fill();
    // walker with a torch
    const wx = lerp(80, 300, seg(t, L(6), L(7)));
    ctx.save(); ctx.globalAlpha = 0.25; const bg = ctx.createRadialGradient(wx + 60, 1000, 10, wx + 300, 1000, 420); bg.addColorStop(0, '#FFE2A8'); bg.addColorStop(1, 'rgba(255,226,168,0)');
    ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(wx + 60, 990); ctx.lineTo(wx + 560, 820); ctx.lineTo(wx + 560, 1160); ctx.closePath(); ctx.fill(); ctx.restore();
    figure(ctx, wx, 1240, { s: 0.7, body: C.teal, rim: C.amber, rimSide: 1, t, look: 0.8, mood: 'o', step: t * 6, armL: [110, 95], armR: [-5, -5] });
    ctx.restore();
  }

  // ---------- Moon vs sea floor ----------
  const CRATERS = (() => { const r = mulberry(3); return Array.from({ length: 26 }, () => [r() * 2 - 1, r() * 2 - 1, 0.04 + r() * 0.13]); })();
  function compare(ctx, t, s) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#070C18'); g.addColorStop(1, '#121E32'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const panel = (x, label, col, fn) => { rr(ctx, x, 400, 440, 720, 26); ctx.fillStyle = hexA(C.badge, 0.9); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.shadowColor = col; ctx.shadowBlur = 18; ctx.stroke(); ctx.shadowBlur = 0;
      ctx.save(); rr(ctx, x + 20, 470, 400, 630, 18); ctx.clip(); fn(x + 220, 785); ctx.restore();
      ctx.font = `700 34px ${FONT}`; ctx.fillStyle = col; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(label, x + 26, 436); };
    const ma = s.moonA, fa = s.floorA;
    ctx.globalAlpha = ma; panel(60, 'THE MOON', C.cyan, (cx, cy) => {
      ctx.fillStyle = '#9AA4B4'; ctx.fillRect(cx - 220, cy - 330, 440, 660);
      for (const [u, v, r] of CRATERS) { const x = cx + u * 200, y = cy + v * 310, rr2 = r * 300; ctx.fillStyle = '#6E7888'; ctx.beginPath(); ctx.arc(x, y, rr2, 0, 7); ctx.fill(); ctx.strokeStyle = '#D4DCE8'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, rr2, 3.6, 5.6); ctx.stroke(); ctx.fillStyle = '#58606E'; ctx.beginPath(); ctx.arc(x + rr2 * 0.15, y + rr2 * 0.15, rr2 * 0.7, 0, 7); ctx.fill(); }
      ctx.strokeStyle = hexA(C.cyan, 0.25); ctx.lineWidth = 1; for (let k = -220; k < 220; k += 22) { ctx.beginPath(); ctx.moveTo(cx + k, cy - 330); ctx.lineTo(cx + k, cy + 330); ctx.stroke(); }
    });
    ctx.globalAlpha = fa; panel(580, 'SEA FLOOR', C.coral, (cx, cy) => {
      const r = mulberry(8), B = 74;
      for (let y = cy - 330; y < cy + 330; y += B) for (let x = cx - 220; x < cx + 220; x += B) { ctx.fillStyle = mix('#2A3446', '#4A5872', r()); ctx.fillRect(x, y, B, B); }
      ctx.fillStyle = hexA(C.coral, 0.9); ctx.font = `700 160px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = fa * s.q; ctx.fillText('?', cx, cy + 10);
    });
    ctx.globalAlpha = 1;
  }

  function sec(name, t) {
    // section camera per beat
    if (name === 'drain') { const u = ease(seg(t, L(1) - 0.3, L(2) - 0.3)); const w = lerp(-10, 470, ease(seg(t, L(1) - 0.2, L(2) - 0.6)));
      let sx = 300; for (let x = 300; x < 1080; x += 5) if (fy(x) <= Math.min(w, 384)) sx = x;
      return { k: lerp(2.0, 1.1, u), cx: sx, cy: Math.min(w, 384), py: 120, water: w, old: seg(t, E('drains'), E('drains') + 0.6), moon: true }; }
    if (name === 'ridge') { const u = ease(seg(t, L(4) - 0.4, E('winds'))); return { k: lerp(1.2, 1.7, u), cx: lerp(1650, 2050, u), cy: lerp(260, 200, u), water: 1500, crest: seg(t, E('ridge') - 0.4, E('ridge')), old: 0.6, walker: 1 - seg(t, E('ridge') - 0.3, E('ridge')), wx: lerp(1500, 1700, seg(t, L(4), E('ridge'))) }; }
    if (name === 'island') { return { k: lerp(1.7, 1.9, seg(t, L(5), L(6))), cx: 2050, cy: 120, water: 1500, crest: 1, old: 1, ghost: seg(t, E('islands') - 0.6, E('islands')), py: 60 }; }
    if (name === 'trench') { const u = ease(seg(t, L(7) - 0.4, E('deepest') + 0.5)); const v = ease(seg(t, L(8) - 0.4, E('peak'))); return { k: lerp(lerp(1.4, 0.95, u), 0.85, v), cx: lerp(2900, 3200, u), cy: lerp(380, 560, u), py: lerp(-140 * u, 120, v), water: 1500, old: v, ruler: seg(t, E('deepest'), E('eleven') + 0.4) * (1 - v * 0.6), everest: seg(t, E('everest') - 0.3, E('peak')), gap: seg(t, E('two') - 0.4, E('two')) }; }
    if (name === 'cliff') { const u = ease(seg(t, L(9) - 0.4, E('cliffs'))); return { k: lerp(0.85, 0.42, u), cx: lerp(3200, 1100, u), cy: lerp(560, 240, u), py: lerp(120, -100, u), water: 1500, old: 1, moon: u > 0.5, walker: seg(t, E('above') - 0.2, E('above') + 0.3), wx: 1250, up: seg(t, E('cliffs') - 0.2, E('high')) }; }
  }
  const SEQ = () => [
    [0, (c, t) => beach(c, t, { z: lerp(1.0, 1.1, seg(t, 0, L(1))), drain: seg(t, E('plug') + 0.3, L(1) + 0.4), swirl: seg(t, E('plug') - 0.2, E('plug') + 0.4) * (1 - seg(t, L(1) - 0.6, L(1))), walk: seg(t, E('walking') - 0.2, E('walking') + 1.6), mood: t > E('plug') ? 'o' : 'smile' })],
    [L(1), (c, t) => section(c, t, sec('drain', t))],
    [L(2), (c, t) => globe(c, t, { z: lerp(1.05, 1.0, seg(t, L(2), L(3))), dry: seg(t, E('hiding') - 0.3, E('hiding') + 0.8), seam: 0 })],
    [L(3), (c, t) => salt(c, t, { z: lerp(1.0, 1.06, seg(t, L(3), L(4))), layer: seg(t, E('land') - 0.2, E('land') + 1.0), bld: seg(t, E('forty') - 0.3, E('forty') + 0.8), mood: t > E('forty') ? 'o' : 'flat' })],
    [L(4), (c, t) => section(c, t, sec('ridge', t))],
    [E('winds') - 0.1, (c, t) => globe(c, t, { z: lerp(1.0, 1.08, seg(t, E('winds'), L(5))), dry: 1, seam: seg(t, E('winds') - 0.1, E('sixty') + 0.6) })],
    [L(5), (c, t) => section(c, t, sec('island', t))],
    [L(6), (c, t) => wreck(c, t, { z: lerp(1.0, 1.08, seg(t, L(6), L(7))) })],
    [L(7), (c, t) => section(c, t, sec('trench', t))],
    [L(9), (c, t) => section(c, t, sec('cliff', t))],
    [L(10), (c, t) => compare(c, t, { moonA: seg(t, L(10) - 0.3, E('moon') + 0.1), floorA: seg(t, E('floor') - 0.6, E('floor') - 0.1), q: seg(t, E('floor'), E('floor') + 0.4) })]
  ];

  function draw(ctx, t) {
    const S = SEQ(); let i = 0; for (let k = 0; k < S.length; k++) if (t >= S[k][0] - 0.45) i = k;
    const a = i === 0 ? 1 : seg(t, S[i][0] - 0.45, S[i][0] + 0.05);
    if (a < 1) { ctx.save(); S[i - 1][1](ctx, t); ctx.restore(); }
    layer(ctx, a, c => { c.save(); S[i][1](c, t); c.restore(); });

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    badge(ctx, 540, 470, 'PLUG PULLED', C.cyan, off(1, on('plug')), 48);
    badge(ctx, 540, 1470, 'DOWN', C.cyan, on('down1') * (1 - seg(t, E('down2') - 0.3, E('down2') - 0.1)), 46);
    badge(ctx, 540, 1470, 'AND DOWN', C.cyan, off(2, on('down2')), 46);
    badge(ctx, 540, 1470, 'ABOUT 4 KM DEEP', C.cyan, off(3, on('four', 0.25)) * (1 - seg(t, E('most') - 0.4, E('most') - 0.2)), 46);
    badge(ctx, 540, 1470, 'MOST OF EARTH', C.amber, off(3, on('most')), 48);
    badge(ctx, 670, 470, 'SALT', C.white, off(4, on('salt')) * (1 - seg(t, E('forty') - 0.4, E('forty') - 0.2)), 48);
    badge(ctx, 540, 470, '40 STOREYS', C.amber, off(4, on('forty', 0.25)), 50);
    badge(ctx, 540, 470, 'LONGEST RANGE', C.coral, on('longest') * (1 - seg(t, E('sixty') - 0.4, E('sixty') - 0.2)), 46);
    badge(ctx, 540, 1470, 'EVERY OCEAN', C.coral, off(5, on('winds')) * (1 - seg(t, E('sixty') - 0.4, E('sixty') - 0.2)), 44);
    badge(ctx, 540, 470, '65,000 KM', C.amber, off(5, on('sixty', 0.25)), 54);
    badge(ctx, 540, 470, 'HIDDEN PEAKS', C.cyan, off(6, on('hidden')) * (1 - seg(t, E('iceland') - 0.4, E('iceland') - 0.2)), 46);
    badge(ctx, 540, 470, 'ICELAND', C.amber, off(6, on('iceland', 0.25)), 52);
    badge(ctx, 540, 470, 'SHIPWRECKS', C.amber, off(7, on('shipwrecks')), 48);
    badge(ctx, 540, 470, 'ABOUT 11 KM', C.cyan, off(8, on('eleven', 0.25)), 52);
    badge(ctx, 540, 400, 'EVEREST', C.white, on('everest') * (1 - seg(t, E('two') - 0.4, E('two') - 0.2)), 50);
    badge(ctx, 540, 400, '2 KM BELOW', C.amber, off(9, on('two', 0.25)), 48);
    badge(ctx, 540, 470, 'CLIFFS', C.cyan, off(10, on('cliffs')) * (1 - seg(t, E('high') - 0.4, E('high') - 0.2)), 50);
    badge(ctx, 540, 470, 'KILOMETRES HIGH', C.amber, off(10, on('high')), 46);
    badge(ctx, 280, 1060, 'MORE DETAIL', C.cyan, on('detail'), 38);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
