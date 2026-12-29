// Scene module: "Imagine the universe's whole history squeezed into one year" — sets: New Year's night rooftop with a giant
// glowing wall calendar (12 month tiles, Big Bang flash on JAN) → close-up on the tiles: first stars in January, months flip
// past empty, Sun & Earth land in September, tiny life, the sweep to December → December page: a dinosaur on the 25th,
// an asteroid on the 30th → Dec 31 clock: humans at 11:48 → the last minute: history crammed into the last 12 seconds →
// back on the rooftop under fireworks: your whole life is a hairline at the very end.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['One cosmic year', 'Big Bang: Jan 1', 'A day = 38M years', 'First stars', 'A very long wait', 'Life, at last',
    'Dinosaurs', 'Gone by Dec 30', 'Humans arrive', 'All of history', 'Your whole life'];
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
  const EARTH = '#4FB0E8', LIFE = '#6BE39A';
  const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const STARS = (() => { const r = mulberry(8); return Array.from({ length: 110 }, () => ({ x: r() * 1500 - 210, y: r() * 1400 - 200, s: 0.8 + r() * 2.2, p: r() * 6 })); })();
  function stars(ctx, t, a = 1) { for (const st of STARS) { ctx.globalAlpha = a * (0.3 + 0.3 * Math.sin(t * 1.3 + st.p)); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(st.x, st.y, st.s, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
  function sky(ctx) {
    const g = ctx.createLinearGradient(0, -400, 0, 1300); g.addColorStop(0, '#070D1A'); g.addColorStop(1, C.bg1);
    ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
  }
  function skyline(ctx, t) {
    const r = mulberry(31);
    for (let x = -300; x < 1400; ) { const w = 80 + r() * 120, h = 120 + r() * 300; ctx.fillStyle = '#0C1626'; ctx.fillRect(x, 1150 - h, w, h);
      for (let wy = 1150 - h + 20; wy < 1130; wy += 34) for (let wx = x + 12; wx < x + w - 16; wx += 26) if (r() < 0.22) { ctx.fillStyle = hexA(C.amber, 0.35 + 0.2 * r()); ctx.fillRect(wx, wy, 10, 14); }
      x += w + 6; }
  }
  // firework burst
  function burst(ctx, x, y, age, col, seed) {
    if (age < 0 || age > 1.6) return; const r = mulberry(seed), a = 1 - age / 1.6, R = 40 + 180 * out(age / 1.2);
    bloom(ctx, x, y, R * 1.4, col, 0.3 * a);
    for (let k = 0; k < 26; k++) { const an = k / 26 * 6.283 + r() * 0.1, rr2 = R * (0.8 + r() * 0.3);
      ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x + Math.cos(an) * rr2, y + Math.sin(an) * rr2 + age * age * 30, 4, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
  }

  // ---------- calendar wall ----------
  const X0 = 330, Y0 = 360, TW = 190, TH = 150, G = 12;
  const tileXY = i => [X0 + (i % 3) * (TW + G), Y0 + Math.floor(i / 3) * (TH + G)];
  const tileC = p => { const k = clamp(Math.floor(p), 0, 11), f = clamp(p - k, 0, 1), a = tileXY(k), b = tileXY(Math.min(11, k + 1));
    const fx = k < 11 ? ease(f) : 0; return [lerp(a[0], b[0], fx) + TW / 2, lerp(a[1], b[1], fx) + TH / 2]; };
  function sunIcon(ctx, x, y, r, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; bloom(ctx, x, y, r * 3, C.amber, 0.7); ctx.fillStyle = '#FFE2A8'; ctx.beginPath(); ctx.arc(x, y, r * settle(a), 0, 7); ctx.fill(); ctx.restore(); }
  function earthIcon(ctx, x, y, r, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; bloom(ctx, x, y, r * 2.5, EARTH, 0.5); ctx.fillStyle = EARTH; ctx.beginPath(); ctx.arc(x, y, r * settle(a), 0, 7); ctx.fill();
    ctx.fillStyle = hexA(LIFE, 0.8); ctx.beginPath(); ctx.ellipse(x - r * 0.3, y - r * 0.2, r * 0.35, r * 0.22, 0.4, 0, 7); ctx.fill(); ctx.restore(); }
  function calendar(ctx, t, s) {
    const p = s.p;
    // wall panel
    rr(ctx, X0 - 30, Y0 - 90, 3 * TW + 2 * G + 60, 4 * TH + 3 * G + 120, 26); ctx.fillStyle = '#132238'; ctx.fill();
    ctx.strokeStyle = hexA(C.cyan, 0.25); ctx.lineWidth = 3; ctx.stroke();
    txt(ctx, 'ONE COSMIC YEAR', X0 + (3 * TW + 2 * G) / 2, Y0 - 48, 34, C.cyan, 'center', 0.9);
    for (let i = 0; i < 12; i++) {
      const [x, y] = tileXY(i), lit = clamp(p - i), cur = p >= i && p < i + 1;
      rr(ctx, x, y, TW, TH, 18); ctx.fillStyle = mix('#1A2C46', '#22385A', lit); ctx.fill();
      ctx.save(); ctx.lineWidth = cur ? 5 : 3; ctx.strokeStyle = cur ? C.cyan : hexA(C.amber, 0.25 + 0.4 * lit); if (cur) { ctx.shadowColor = C.cyan; ctx.shadowBlur = 22; } ctx.stroke(); ctx.restore();
      txt(ctx, MONTHS[i], x + 20, y + 30, 30, lit > 0 ? C.white : hexA(C.white, 0.45), 'left');
      // flip shimmer while the sweep passes
      if (s.flip && lit > 0 && lit < 1) { ctx.save(); ctx.globalAlpha = 0.35 * Math.sin(lit * Math.PI); ctx.fillStyle = C.amber; rr(ctx, x, y + TH * (1 - lit), TW, TH * lit, 18); ctx.fill(); ctx.restore(); }
    }
    // JAN: bang + stars
    const [jx, jy] = tileXY(0);
    if (s.bang > 0) { const b = s.bang; bloom(ctx, jx + TW / 2, jy + TH / 2 + 10, 60 + 420 * out(b) * (1 - 0.6 * b), '#FFF3D6', 1.1 * (1 - b * 0.7)); }
    if (s.stars > 0) { const r = mulberry(4); for (let k = 0; k < 14; k++) { const x = jx + 20 + r() * (TW - 40), y = jy + 55 + r() * (TH - 70), a = seg(s.stars, k / 14, k / 14 + 0.2);
      ctx.globalAlpha = a * (0.6 + 0.4 * Math.sin(t * 5 + k)); ctx.fillStyle = k % 3 ? C.white : C.cyan; ctx.beginPath(); ctx.arc(x, y, 3 + (k % 4), 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
    // SEP: sun, earth, life
    const [sx, sy] = tileXY(8);
    sunIcon(ctx, sx + 62, sy + 92, 26, s.sun);
    earthIcon(ctx, sx + 140, sy + 98, 20, s.earth);
    if (s.life > 0) { for (let k = 0; k < 9; k++) { const a = seg(s.life, k / 9, k / 9 + 0.3); ctx.globalAlpha = a; ctx.fillStyle = LIFE; bloom(ctx, sx + 100 + k * 9, sy + 132, 10, LIFE, 0.5 * a);
      ctx.beginPath(); ctx.arc(sx + 100 + k * 9, sy + 134 + Math.sin(t * 3 + k) * 2, 3, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
  }
  function wall(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, s.cy, 0, s.py || 0);
    sky(ctx); stars(ctx, t, 0.8); skyline(ctx, t);
    bloom(ctx, 620, 680, 640, C.amber, 0.12 + 0.12 * (s.bang || 0));
    calendar(ctx, t, s);
    // roof
    ctx.fillStyle = '#0A1322'; ctx.fillRect(-800, 1150, W + 1600, 1500); ctx.fillStyle = '#1C2A3E'; ctx.fillRect(-800, 1150, W + 1600, 14);
    if (s.fig) figure(ctx, 190, 1150, { s: 0.8, body: C.violet, rim: C.cyan, rimSide: 1, t, look: 0.7, mood: s.mood || 'flat', armR: s.point ? [-25, -25] : [70, 85] });
    ctx.restore();
  }

  // ---------- December page ----------
  const DX = 105, DY = 520, CW = 124, CH = 112;
  const cell = d => { const i = d - 1; return [DX + (i % 7) * CW, DY + Math.floor(i / 7) * CH]; };
  function dino(ctx, x, y, s, col) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col;
    ctx.beginPath(); ctx.ellipse(0, 0, 34, 18, 0, 0, 7); ctx.fill();                          // body
    ctx.beginPath(); ctx.moveTo(22, -8); ctx.quadraticCurveTo(40, -40, 46, -46); ctx.lineTo(54, -40); ctx.quadraticCurveTo(44, -30, 32, 4); ctx.fill(); // neck
    ctx.beginPath(); ctx.ellipse(52, -46, 9, 6, 0, 0, 7); ctx.fill();                          // head
    ctx.beginPath(); ctx.moveTo(-30, -4); ctx.quadraticCurveTo(-60, 0, -72, 14); ctx.quadraticCurveTo(-52, 6, -28, 10); ctx.fill(); // tail
    for (const lx of [-18, -6, 10, 22]) ctx.fillRect(lx - 4, 10, 8, 18);
    ctx.restore();
  }
  function december(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900);
    sky(ctx); stars(ctx, t, 0.5);
    rr(ctx, 80, 380, 920, 740, 30); ctx.fillStyle = '#132238'; ctx.fill(); ctx.strokeStyle = hexA(C.cyan, 0.3); ctx.lineWidth = 3; ctx.stroke();
    txt(ctx, 'DECEMBER', 540, 450, 52, C.white);
    const hit = s.hit;
    for (let d = 1; d <= 31; d++) {
      const [x, y] = cell(d), on = d >= 25 && d <= 29 && s.dino > 0;
      rr(ctx, x + 5, y + 5, CW - 10, CH - 10, 12); ctx.fillStyle = d === 30 && hit > 0 ? mix('#1A2C46', '#5A2A22', hit) : on ? mix('#1A2C46', '#20403A', s.dino) : '#1A2C46'; ctx.fill();
      if (d === 25 && s.dino > 0) { ctx.save(); ctx.strokeStyle = C.amber; ctx.lineWidth = 4; ctx.shadowColor = C.amber; ctx.shadowBlur = 16; ctx.globalAlpha = s.dino; ctx.stroke(); ctx.restore(); }
      if (d === 30 && hit > 0) { ctx.save(); ctx.strokeStyle = C.coral; ctx.lineWidth = 4; ctx.shadowColor = C.coral; ctx.shadowBlur = 16; ctx.globalAlpha = hit; ctx.stroke(); ctx.restore(); }
      txt(ctx, String(d), x + 22, y + 28, 24, hexA(C.white, 0.6), 'left');
    }
    // dinosaurs living 25..29
    for (let d = 25; d <= 29; d++) {
      const a = seg(s.dino, (d - 25) / 6, (d - 25) / 6 + 0.35); if (a <= 0) continue;
      const [x, y] = cell(d); ctx.save(); ctx.globalAlpha = a * (1 - 0.7 * hit);
      dino(ctx, x + CW / 2 - 4, y + CH / 2 + 20 + Math.sin(t * 3 + d) * 2, 0.95, hit > 0.5 ? '#5A6678' : LIFE); ctx.restore();
    }
    // asteroid streak into the 30th
    if (s.ast > 0 && s.ast < 1.6) {
      const [x, y] = cell(30), tx = x + CW / 2, ty = y + CH / 2, k = out(clamp(s.ast));
      const ax = lerp(1100, tx, k), ay = lerp(300, ty, k);
      ctx.save(); ctx.strokeStyle = C.amber; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.shadowColor = C.coral; ctx.shadowBlur = 30; ctx.globalAlpha = 1 - seg(s.ast, 1, 1.6);
      ctx.beginPath(); ctx.moveTo(ax + 200 * (1 - 0.6 * k), ay - 150 * (1 - 0.6 * k)); ctx.lineTo(ax, ay); ctx.stroke(); ctx.restore();
      bloom(ctx, ax, ay, 50, '#FFE2A8', 0.9 * (1 - seg(s.ast, 1, 1.6)));
    }
    if (hit > 0) bloom(ctx, cell(30)[0] + CW / 2, cell(30)[1] + CH / 2, 120 + 500 * hit, C.coral, 0.7 * (1 - hit * 0.6));
    ctx.restore();
  }

  // ---------- Dec 31 clock ----------
  const KX = 540, KY = 700, KR = 290;
  function clockFace(ctx, t, s) {
    bloom(ctx, KX, KY, KR * 1.8, C.cyan, 0.12);
    ctx.beginPath(); ctx.arc(KX, KY, KR, 0, 7); ctx.fillStyle = '#132238'; ctx.fill();
    ctx.save(); ctx.strokeStyle = hexA(C.cyan, 0.7); ctx.lineWidth = 8; ctx.shadowColor = C.cyan; ctx.shadowBlur = 20; ctx.stroke(); ctx.restore();
    for (let k = 0; k < 60; k++) { const an = k / 60 * 6.283 - Math.PI / 2, r1 = k % 5 ? KR - 26 : KR - 46;
      const hl = s.wedge > 0 && k >= 48 && seg(s.wedge, (k - 48) / 12, (k - 48) / 12 + 0.1) > 0;
      ctx.strokeStyle = hl ? C.amber : hexA(C.white, k % 5 ? 0.35 : 0.8); ctx.lineWidth = k % 5 ? 4 : 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(KX + Math.cos(an) * r1, KY + Math.sin(an) * r1); ctx.lineTo(KX + Math.cos(an) * (KR - 14), KY + Math.sin(an) * (KR - 14)); ctx.stroke(); }
  }
  function wedge(ctx, from, to, col, a) {
    if (a <= 0 || to <= from) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = hexA(col, 0.28); ctx.beginPath(); ctx.moveTo(KX, KY);
    ctx.arc(KX, KY, KR - 50, from / 60 * 6.283 - Math.PI / 2, to / 60 * 6.283 - Math.PI / 2); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  function hand(ctx, v60, len, w, col) { const an = v60 / 60 * 6.283 - Math.PI / 2; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(KX, KY); ctx.lineTo(KX + Math.cos(an) * len, KY + Math.sin(an) * len); ctx.stroke(); }
  function clock(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 800);
    sky(ctx); stars(ctx, t, 0.6);
    txt(ctx, 'DEC 31', KX, 360, 46, C.amber);
    clockFace(ctx, t, s);
    wedge(ctx, 48, 60, C.cyan, s.wed);
    const m = s.min; // minutes past 11
    hand(ctx, 55 + m / 12, KR * 0.5, 16, C.white);
    hand(ctx, m, KR * 0.78, 10, C.cyan);
    ctx.beginPath(); ctx.arc(KX, KY, 14, 0, 7); ctx.fillStyle = C.amber; ctx.fill();
    txt(ctx, `11:${String(Math.floor(m)).padStart(2, '0')} PM`, KX, KY + 150, 54, C.white);
    // tiny humans popping up near the 48 mark
    if (s.hum > 0) for (let k = 0; k < 3; k++) { const a = seg(s.hum, k * 0.25, k * 0.25 + 0.4); if (a <= 0) continue; ctx.save(); ctx.globalAlpha = a;
      figure(ctx, 170 + k * 80, 600 - k * 70, { s: 0.32, body: [C.coral, C.teal, C.mustard][k], rim: C.cyan, t: t + k, mood: 'smile' }); ctx.restore(); }
    ctx.restore();
  }
  // ---------- the last minute ----------
  function pyramid(ctx, x, y, r) { ctx.fillStyle = C.mustard; ctx.beginPath(); ctx.moveTo(x - r, y + r * 0.7); ctx.lineTo(x, y - r * 0.8); ctx.lineTo(x + r, y + r * 0.7); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.moveTo(x, y - r * 0.8); ctx.lineTo(x + r, y + r * 0.7); ctx.lineTo(x + r * 0.2, y + r * 0.7); ctx.closePath(); ctx.fill(); }
  function columns(ctx, x, y, r) { ctx.fillStyle = '#DDE3EC'; ctx.beginPath(); ctx.moveTo(x - r, y - r * 0.45); ctx.lineTo(x, y - r * 0.9); ctx.lineTo(x + r, y - r * 0.45); ctx.closePath(); ctx.fill();
    for (let k = -2; k <= 2; k++) ctx.fillRect(x + k * r * 0.42 - r * 0.1, y - r * 0.4, r * 0.2, r * 1.0); ctx.fillRect(x - r, y + r * 0.6, 2 * r, r * 0.2); }
  function crown(ctx, x, y, r) { ctx.fillStyle = C.amber; ctx.beginPath(); ctx.moveTo(x - r, y + r * 0.5); ctx.lineTo(x - r, y - r * 0.4); ctx.lineTo(x - r * 0.5, y + r * 0.05); ctx.lineTo(x, y - r * 0.7);
    ctx.lineTo(x + r * 0.5, y + r * 0.05); ctx.lineTo(x + r, y - r * 0.4); ctx.lineTo(x + r, y + r * 0.5); ctx.closePath(); ctx.fill(); }
  function swords(ctx, x, y, r) { ctx.strokeStyle = '#C9D2DE'; ctx.lineWidth = r * 0.16; ctx.lineCap = 'round';
    for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x - k * r * 0.8, y + r * 0.8); ctx.lineTo(x + k * r * 0.8, y - r * 0.8); ctx.stroke();
      ctx.strokeStyle = C.coral; ctx.beginPath(); ctx.moveTo(x - k * r * 0.75 - r * 0.25, y + r * 0.45); ctx.lineTo(x - k * r * 0.4, y + r * 0.8); ctx.stroke(); ctx.strokeStyle = '#C9D2DE'; } }
  function book(ctx, x, y, r) { ctx.fillStyle = C.teal; rr(ctx, x - r, y - r * 0.6, r * 0.95, r * 1.2, 6); ctx.fill(); rr(ctx, x + r * 0.05, y - r * 0.6, r * 0.95, r * 1.2, 6); ctx.fill();
    ctx.fillStyle = '#EEF3FA'; ctx.fillRect(x - r * 0.85, y - r * 0.45, r * 0.75, r * 0.9); ctx.fillRect(x + r * 0.1, y - r * 0.45, r * 0.75, r * 0.9); }
  const ICONS = [pyramid, columns, crown, swords, book];
  function lastMinute(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 800);
    sky(ctx); stars(ctx, t, 0.6);
    txt(ctx, '11:59 PM', KX, 360, 46, C.amber);
    clockFace(ctx, t, s);
    wedge(ctx, 48, 48 + 12 * clamp(s.wedge), C.amber, 1);
    // second hand ticking
    hand(ctx, 48 + Math.floor(12 * clamp(s.sec)), KR * 0.8, 7, C.coral);
    ctx.beginPath(); ctx.arc(KX, KY, 12, 0, 7); ctx.fillStyle = C.amber; ctx.fill();
    // icons: pop in a row, then squeeze into the wedge
    ICONS.forEach((fn, k) => {
      const a = s.icons[k]; if (a <= 0) return;
      const rowX = 200 + k * 170, rowY = KY + 30;
      const an = (49.2 + k * 2.3) / 60 * 6.283 - Math.PI / 2, wx = KX + Math.cos(an) * (KR - 110), wy = KY + Math.sin(an) * (KR - 110);
      const q = ease(s.squeeze), x = lerp(rowX, wx, q), y = lerp(rowY, wy, q), r = lerp(62, 30, q) * settle(a);
      ctx.save(); ctx.globalAlpha = clamp(a * 2); bloom(ctx, x, y, r * 2.4, C.amber, 0.25); fn(ctx, x, y, r); ctx.restore();
    });
    ctx.restore();
  }

  // ---------- final rooftop ----------
  function finale(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860);
    sky(ctx); stars(ctx, t, 0.7); skyline(ctx, t);
    const fw = [[0.0, 300, 520, C.coral, 1], [0.7, 780, 460, C.cyan, 2], [1.5, 560, 380, C.amber, 3], [2.3, 250, 420, C.teal, 4], [3.0, 820, 560, C.violet, 5]];
    for (const [d, x, y, col, sd] of fw) burst(ctx, x, y, (t - s.t0 - d) % 3.6, col, sd);
    // the year as a bar, with your life as a hairline at the end
    const bx = 120, bw = 820, by = 760;
    rr(ctx, bx, by, bw, 34, 17); ctx.fillStyle = C.badge; ctx.fill(); ctx.strokeStyle = hexA(C.amber, 0.6); ctx.lineWidth = 3; ctx.stroke();
    rr(ctx, bx + 5, by + 5, bw - 10, 24, 12); ctx.fillStyle = hexA(C.amber, 0.45); ctx.fill();
    txt(ctx, 'JAN 1', bx, by - 34, 28, hexA(C.white, 0.7), 'left'); txt(ctx, 'MIDNIGHT', bx + bw, by - 34, 28, hexA(C.white, 0.7), 'right');
    if (s.you > 0) { ctx.save(); ctx.globalAlpha = s.you; ctx.fillStyle = C.cyan; ctx.shadowColor = C.cyan; ctx.shadowBlur = 20; ctx.fillRect(bx + bw - 8, by - 14, 3, 62); ctx.restore();
      arrow(ctx, bx + bw - 120, by + 140, bx + bw - 14, by + 52, s.you, C.cyan); txt(ctx, 'YOU', bx + bw - 160, by + 160, 40, C.cyan, 'center', s.you); }
    ctx.fillStyle = '#0A1322'; ctx.fillRect(-800, 1150, W + 1600, 1500); ctx.fillStyle = '#1C2A3E'; ctx.fillRect(-800, 1150, W + 1600, 14);
    figure(ctx, 300, 1150, { s: 0.75, body: C.violet, rim: C.cyan, rimSide: 1, t, look: 0.5, mood: s.you > 0.5 ? 'o' : 'smile', armR: [-30, -40] });
    ctx.restore();
  }

  function draw(ctx, t) {
    const fade = k => seg(t, L(k) - 0.4, L(k) + 0.1);
    const aZ = fade(3), aD = fade(6), aK = fade(8), aM = fade(9), aF = fade(10);
    // calendar progress p (months)
    let p = 0;
    if (t >= E('bang') - 0.1) p = 0.04;
    p = lerp(p, 0.3, seg(t, E('week') - 0.2, E('stars') + 0.5));
    p = lerp(p, 8.15, ease(seg(t, E('wait'), E('sept') + 0.2)));
    p = lerp(p, 8.85, seg(t, E('late') - 0.2, E('late') + 0.4));
    p = lerp(p, 11.5, ease(seg(t, E('tiny') - 0.3, E('dec') + 0.3)));
    const cs = { p, flip: true, bang: seg(t, E('bang') - 0.1, E('bang') + 1.4), stars: seg(t, E('stars') - 0.3, E('stars') + 1.2),
      sun: seg(t, E('sun') - 0.25, E('sun') + 0.2), earth: seg(t, E('earth') - 0.25, E('earth') + 0.2), life: seg(t, E('life') - 0.2, E('oceans') + 0.6) };
    if (aZ < 1) wall(ctx, t, { ...cs, z: lerp(1.0, 1.1, ease(seg(t, 0, L(3)))), cx: 560, cy: 860, fig: true, mood: t > E('bang') ? 'o' : 'flat', point: t > E('day') - 0.3 });
    layerN(ctx, aZ * (1 - aD), c => { const [tx, ty] = tileC(p); wall(c, t, { ...cs, z: lerp(1.5, 1.7, seg(t, L(3), L(6))), cx: tx, cy: ty, py: -210, fig: false });
      c.setTransform(1, 0, 0, 1, 0, 0); const g = c.createLinearGradient(0, 0, 0, 420); g.addColorStop(0, '#070D1A'); g.addColorStop(0.7, 'rgba(7,13,26,0.92)'); g.addColorStop(1, 'rgba(7,13,26,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 420); }, 0);
    layerN(ctx, aD * (1 - aK), c => december(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(6) - 0.4, L(7) + 1))), dino: seg(t, E('dinos') - 0.3, E('xmas') + 1.0),
      ast: (t - (E('asteroid') - 0.2)) / Math.max(0.3, E('wipes') - E('asteroid') + 0.2), hit: t < E('wipes') ? 0 : seg(t, E('wipes'), E('thirtieth') + 0.6) }), 1);
    layerN(ctx, aK * (1 - aM), c => clock(c, t, { z: lerp(1.12, 1.0, out(seg(t, L(8) - 0.4, L(9)))), min: 48 * ease(seg(t, L(8), E('twelve8') + 0.2)), hum: seg(t, E('humans') - 0.2, E('humans') + 1.2), wed: seg(t, E('twelve8') - 0.3, E('twelve8') + 0.3), wedge: 0 }), 2);
    layerN(ctx, aM * (1 - aF), c => lastMinute(c, t, { z: lerp(1.0, 1.1, seg(t, L(9), L(10))),
      icons: ['pyramids', 'romans', 'king', 'war', 'book'].map(e => seg(t, E(e) - 0.2, E(e) + 0.15)),
      squeeze: seg(t, E('book') + 0.5, E('last') + 0.3), wedge: seg(t, E('book') + 0.3, E('last') + 0.3), sec: seg(t, E('book') + 0.3, L(10)) }), 3);
    layerN(ctx, aF, c => finale(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(10) - 0.4, L(10) + 2))), t0: L(10) - 0.4, you: seg(t, E('less') - 0.3, E('less')) }), 4);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = e => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'ONE YEAR', C.cyan, off(1, on('year0')), 52);
    badge(ctx, 540, 1460, 'BIG BANG: JANUARY 1', C.amber, off(2, on('bang')), 44);
    badge(ctx, 540, 1460, '1 DAY = 38 MILLION YEARS', C.amber, off(3, on('million')), 40);
    badge(ctx, 540, 1460, 'FIRST STARS', C.cyan, off(4, on('stars')), 50);
    badge(ctx, 540, 1460, 'SUN & EARTH: SEPTEMBER', C.amber, off(5, on('sept')), 40);
    badge(ctx, 540, 1460, 'SIMPLE LIFE', LIFE, on('life') * till('tiny'), 48);
    badge(ctx, 540, 1460, 'TINY UNTIL MID-DECEMBER', C.cyan, off(6, on('dec')), 40);
    badge(ctx, 540, 1460, 'DINOSAURS: CHRISTMAS DAY', LIFE, off(7, on('xmas')), 40);
    badge(ctx, 540, 1460, 'GONE: DECEMBER 30', C.coral, off(8, on('thirtieth')), 44);
    badge(ctx, 540, 1460, '12 MINUTES TO MIDNIGHT', C.cyan, off(9, on('twelve8')), 42);
    badge(ctx, 540, 1460, 'THE LAST 12 SECONDS', C.amber, off(10, on('twelve9')), 44);
    badge(ctx, 540, 1460, 'LESS THAN 1/5 SECOND', C.cyan, on('fifth'), 44);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
