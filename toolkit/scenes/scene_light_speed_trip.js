// Scene module: "Imagine a trip at nearly the speed of light" — sets: a launch pad at night, two twins, the traveller boards a
// glowing ship and it lifts off → deep space: speed meter to 99.5%, two clocks (ship slow, Earth fast) → the cabin: watch and
// heartbeat feel normal → clocks again, "slow motion" from Earth → the front window: stars crowd ahead and turn blue; rear view red
// → landing back on the pad: the twin is older, the city has grown, the phone wants updates → the sky: tiny particles made high
// up should fade out before the ground, but they make it → final split: two clocks, you vs everyone else.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['One year, ten years', 'All aboard', 'Goodbye, twin', '99.5% of light speed', 'Slower time', 'Feels normal', 'Slow motion', 'Stars crowd ahead', 'Red behind', 'Landing', 'Ten years later', "Einstein's relativity", 'Particles from the sky', 'They make it', 'Your time, their time'];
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
  const BLUE = '#6A9BFF', RED = '#FF5A4A';
  const STARS = (() => { const r = mulberry(31); return Array.from({ length: 200 }, () => [r() * W, 180 + r() * 1150, 0.8 + r() * 2.2, r() * 6]); })();
  function stars(ctx, t, a = 1) { for (const [x, y, r, p] of STARS) { ctx.globalAlpha = a * (0.3 + 0.45 * Math.sin(t * 1.3 + p)); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }

  function ship(ctx, x, y, s, rot, flame = 1, t = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    if (flame > 0) { const f = 1 + 0.15 * Math.sin(t * 30); bloom(ctx, -190, 0, 220 * f, C.amber, 0.7 * flame);
      ctx.fillStyle = hexA('#FFE2A8', flame); ctx.beginPath(); ctx.moveTo(-150, -26); ctx.lineTo(-150 - 120 * f * flame, 0); ctx.lineTo(-150, 26); ctx.fill(); }
    ctx.fillStyle = '#5A6678'; ctx.beginPath(); ctx.moveTo(-120, -45); ctx.lineTo(-175, -100); ctx.lineTo(-150, -40); ctx.fill(); ctx.beginPath(); ctx.moveTo(-120, 45); ctx.lineTo(-175, 100); ctx.lineTo(-150, 40); ctx.fill();
    const g = ctx.createLinearGradient(0, -50, 0, 50); g.addColorStop(0, '#EEF3FA'); g.addColorStop(1, '#7F8A9B');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-150, -48); ctx.lineTo(80, -48); ctx.quadraticCurveTo(190, -40, 210, 0); ctx.quadraticCurveTo(190, 40, 80, 48); ctx.lineTo(-150, 48); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.shadowColor = C.cyan; ctx.shadowBlur = 16; ctx.strokeStyle = hexA(C.cyan, 0.8); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
    for (const wx of [-60, 10, 80]) { bloom(ctx, wx, 0, 40, C.cyan, 0.5); ctx.fillStyle = '#BFF4FF'; ctx.beginPath(); ctx.arc(wx, 0, 15, 0, 7); ctx.fill(); }
    ctx.restore();
  }
  function clock(ctx, x, y, r, ang, label, col, a = 1, hi = 0) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
    bloom(ctx, x, y, r * 2, col, 0.18 + 0.25 * hi);
    ctx.fillStyle = C.badge; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.shadowColor = col; ctx.shadowBlur = 16; ctx.stroke(); ctx.shadowBlur = 0;
    ctx.strokeStyle = hexA(C.white, 0.5); ctx.lineWidth = 4; for (let k = 0; k < 12; k++) { const q = k / 12 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(x + Math.cos(q) * r * 0.8, y + Math.sin(q) * r * 0.8); ctx.lineTo(x + Math.cos(q) * r * 0.92, y + Math.sin(q) * r * 0.92); ctx.stroke(); }
    ctx.strokeStyle = C.white; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang / 12 - Math.PI / 2) * r * 0.45, y + Math.sin(ang / 12 - Math.PI / 2) * r * 0.45); ctx.stroke();
    ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ang - Math.PI / 2) * r * 0.75, y + Math.sin(ang - Math.PI / 2) * r * 0.75); ctx.stroke();
    ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, 8, 0, 7); ctx.fill();
    ctx.restore();
    txt(ctx, label, x, y + r + 46, 38, col, 'center', a);
  }

  // ---------- launch pad ----------
  function city(ctx, grow) {
    const r = mulberry(7);
    for (let i = 0; i < 18; i++) { const x = -40 + i * 66, w = 50 + r() * 20, h0 = 80 + r() * 160, extra = r() > 0.5 ? (80 + r() * 200) * grow : 0, h = h0 + extra;
      ctx.fillStyle = '#16263B'; ctx.fillRect(x, 1000 - h, w, h);
      const rr2 = mulberry(i + 50); for (let yy = 1000 - h + 14; yy < 990; yy += 26) for (let xx = x + 8; xx < x + w - 8; xx += 16) if (rr2() < 0.35 + 0.2 * grow) { ctx.fillStyle = hexA(C.amber, 0.55); ctx.fillRect(xx, yy, 6, 9); } }
  }
  function pad(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, s.cy || 960);
    const g = ctx.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, '#0A1428'); g.addColorStop(1, '#1C2E4A'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, 2000);
    stars(ctx, t, 0.7);
    city(ctx, s.grow || 0);
    ctx.fillStyle = '#0C1524'; ctx.fillRect(-800, 1000, W + 1600, 1200);
    ctx.fillStyle = '#1E2C40'; ctx.fillRect(560, 1000, 420, 30);
    // tower
    ctx.strokeStyle = '#33465F'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(940, 1000); ctx.lineTo(940, 380); ctx.stroke();
    for (let y = 420; y < 1000; y += 60) { ctx.beginPath(); ctx.moveTo(940, y); ctx.lineTo(900, y + 30); ctx.stroke(); }
    bloom(ctx, 940, 380, 60, RED, 0.7 + 0.3 * Math.sin(t * 3));
    const lift = s.lift || 0;
    ship(ctx, 770, 760 - 900 * lift * lift, 1.15, -Math.PI / 2, s.flame || 0, t);
    bloom(ctx, 770, 1000, 300, C.amber, 0.25 * (s.flame || 0));
    // traveller
    if (s.trav > 0) { ctx.save(); ctx.globalAlpha = s.trav;
      const fig = figure(ctx, s.tx || 380, 1150, { s: 0.9, body: C.teal, rim: C.amber, rimSide: 1, t, step: s.walk ? t * 9 : 0, look: s.tlook ?? 0.7, mood: s.tmood || 'smile',
        holdPhone: !!s.phone, phoneGlow: C.amber, armR: s.phone ? [-30, -70] : [70, 85] });
      if (s.phone) { meter(ctx, fig.hand[0] - 90, fig.hand[1] - 120, 180, (t * 0.12) % 1, C.amber, 1); }
      ctx.restore(); }
    // twin (older on return)
    const old = s.old || 0;
    const twin = figure(ctx, s.wx || 200, 1150, { s: 0.9 * (1 - 0.04 * old), body: C.teal, rim: C.cyan, rimSide: -1, t, look: s.wlook ?? 0.6, mood: s.wmood || 'smile',
      armR: s.wave ? [-70 + Math.sin(t * 9) * 18, -110 + Math.sin(t * 9) * 25] : (old > 0 ? [80, 95] : [70, 85]), headTilt: old * 6 });
    if (old > 0) { ctx.save(); ctx.globalAlpha = old; ctx.strokeStyle = '#D8DEE8'; ctx.lineWidth = 12; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(twin.head[0], twin.head[1], 44, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke();
      ctx.strokeStyle = '#8A6A4A'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(twin.hand[0], twin.hand[1]); ctx.lineTo(twin.hand[0] + 14, 1150); ctx.stroke(); ctx.restore(); }
    ctx.restore();
  }

  // ---------- deep space with clocks ----------
  function space(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    ctx.fillStyle = '#050911'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    const sp = s.speed || 0;
    for (const [x, y, r, p] of STARS) { const len = 10 + sp * 160 * (r / 3); const xx = ((x - t * (60 + sp * 1400) * (r / 2)) % (W + 400) + W + 400) % (W + 400) - 200;
      ctx.globalAlpha = 0.35 + 0.4 * Math.sin(p + t); ctx.strokeStyle = mix('#FFFFFF', '#BFD4FF', sp); ctx.lineWidth = r; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(xx, y); ctx.lineTo(xx + len, y); ctx.stroke(); }
    ctx.globalAlpha = 1;
    const sx = 540 + Math.sin(t * 1.3) * 10, sy = 980 + Math.sin(t * 0.9) * 8;
    if (s.ghost > 0) for (let k = 1; k <= 3; k++) { ctx.save(); ctx.globalAlpha = s.ghost * 0.18 * (4 - k); ship(ctx, sx - k * 70, sy, 0.95, 0, 0, t); ctx.restore(); }
    ship(ctx, sx, sy, 0.95, 0, 1, s.slow ? t * 0.1 : t);
    if (s.meter > 0) { txt(ctx, 'SPEED', 170, 1110, 32, '#AFC0D6', 'left', s.meter); meter(ctx, 300, 1097, 520, 0.995 * out(s.fill), C.cyan, s.meter);
      txt(ctx, `${(99.5 * out(s.fill)).toFixed(1)}%`, 840, 1110, 32, C.cyan, 'left', s.meter); }
    const ck = s.clocks || 0;
    if (ck > 0) { const base = s.c0 || 0, w = 1.0, dt = Math.max(0, t - base);
      clock(ctx, 300, 520, 120, dt * w * 0.6, s.labA || 'SHIP', C.amber, ck, s.hiA || 0);
      clock(ctx, 780, 520, 120, dt * w * 6, s.labB || 'EARTH', C.cyan, ck, s.hiB || 0); }
    ctx.restore();
  }

  // ---------- cabin ----------
  function cabin(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    ctx.fillStyle = '#121E30'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    rr(ctx, 520, 420, 420, 300, 60); ctx.fillStyle = '#050911'; ctx.fill();
    ctx.save(); rr(ctx, 520, 420, 420, 300, 60); ctx.clip();
    for (const [x, y, r, p] of STARS) { const xx = ((x - t * 900 * (r / 2)) % 600 + 600) % 600 + 460; const yy = 420 + (y % 300);
      ctx.strokeStyle = hexA('#BFD4FF', 0.6); ctx.lineWidth = r; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + 80, yy); ctx.stroke(); }
    ctx.restore();
    ctx.strokeStyle = '#33465F'; ctx.lineWidth = 16; rr(ctx, 520, 420, 420, 300, 60); ctx.stroke();
    bloom(ctx, 730, 570, 400, C.cyan, 0.12);
    ctx.fillStyle = '#0C1524'; ctx.fillRect(-800, 1130, W + 1600, 900);
    rr(ctx, 160, 760, 120, 380, 30); ctx.fillStyle = '#2A3A50'; ctx.fill();
    const fig = figure(ctx, 300, 1130, { s: 1.0, pose: 'sit', face: 1, body: C.teal, rim: C.cyan, rimSide: 1, t, look: s.look ?? 0.3, mood: 'smile', armR: [-20, -100] });
    // watch on wrist
    const hx = fig.hand[0], hy = fig.hand[1];
    if (s.watch > 0) { ctx.save(); ctx.globalAlpha = s.watch; ctx.fillStyle = C.badge; ctx.beginPath(); ctx.arc(hx - 8, hy + 20, 20, 0, 7); ctx.fill(); ctx.strokeStyle = C.amber; ctx.lineWidth = 4; ctx.stroke();
      const q = Math.floor(t * 2) / 2 * Math.PI / 3; ctx.beginPath(); ctx.moveTo(hx - 8, hy + 20); ctx.lineTo(hx - 8 + Math.sin(q) * 15, hy + 20 - Math.cos(q) * 15); ctx.stroke(); ctx.restore();
      clock(ctx, 730, 880, 80, Math.floor(t * 2) / 2 * Math.PI / 3, 'TICK, TICK', C.amber, s.watch); }
    // heartbeat
    if (s.heart > 0) { const beat = Math.pow(Math.max(0, Math.sin(t * Math.PI * 1.2)), 12); const cx = 300, cy = 600 - 170;
      ctx.save(); ctx.globalAlpha = s.heart; ctx.translate(cx + 170, cy); ctx.scale(1 + 0.18 * beat, 1 + 0.18 * beat);
      bloom(ctx, 0, 0, 120, C.coral, 0.5 + 0.4 * beat); ctx.fillStyle = C.coral; ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -40, -60, 0, -30); ctx.bezierCurveTo(40, -60, 60, -10, 0, 30); ctx.fill(); ctx.restore(); }
    ctx.restore();
  }

  // ---------- window view: crowding stars ----------
  const SKY = (() => { const r = mulberry(41); return Array.from({ length: 170 }, () => { const a = r() * Math.PI * 2, d = Math.sqrt(r()); return [a, d, 1 + r() * 2.4, r() * 6]; }); })();
  function windowView(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    ctx.fillStyle = '#121E30'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    const cx = 540, cy = 780, R = 400;
    ctx.save(); ctx.beginPath(); ctx.ellipse(cx, cy, R, R * 0.85, 0, 0, 7); ctx.clip();
    ctx.fillStyle = '#03060C'; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    const front = s.rear > 0.5 ? 0 : 1, cr = s.crowd * front, rd = s.rear;
    for (const [a, d, r, p] of SKY) {
      const dd = rd > 0 ? d * lerp(1, 1.2, rd) : d * (1 - 0.72 * cr) ;
      const x = cx + Math.cos(a) * dd * R, y = cy + Math.sin(a) * dd * R * 0.85;
      const col = rd > 0 ? mix('#FFFFFF', RED, rd) : mix('#FFFFFF', BLUE, cr);
      const al = (0.5 + 0.4 * Math.sin(t * 1.5 + p)) * (rd > 0 ? 1 - 0.35 * rd : 1);
      ctx.globalAlpha = al; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r * (1 + cr * 0.5), 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (cr > 0) bloom(ctx, cx, cy, 260, BLUE, 0.45 * cr);
    if (rd > 0) bloom(ctx, cx, cy, 380, RED, 0.12 * rd);
    ctx.restore();
    ctx.strokeStyle = '#33465F'; ctx.lineWidth = 28; ctx.beginPath(); ctx.ellipse(cx, cy, R, R * 0.85, 0, 0, 7); ctx.stroke();
    ctx.save(); ctx.strokeStyle = hexA(C.cyan, 0.5); ctx.lineWidth = 4; ctx.shadowColor = C.cyan; ctx.shadowBlur = 12; ctx.beginPath(); ctx.ellipse(cx, cy, R - 16, R * 0.85 - 16, 0, 0, 7); ctx.stroke(); ctx.restore();
    txt(ctx, s.rear > 0.5 ? 'REAR VIEW' : 'FRONT VIEW', cx, cy + R * 0.85 + 60, 36, s.rear > 0.5 ? '#FFB0A6' : '#AFC8FF');
    ctx.restore();
  }

  // ---------- particles from the sky ----------
  const PART = (() => { const r = mulberry(13); return Array.from({ length: 14 }, (_, i) => ({ x: 150 + r() * 780, p: r(), v: 0.55 + r() * 0.25, die: 0.35 + r() * 0.2, k: i })); })();
  function sky(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    const g = ctx.createLinearGradient(0, 300, 0, 1100); g.addColorStop(0, '#060B18'); g.addColorStop(1, '#1A2C48'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, 2000);
    stars(ctx, t, 0.6);
    // upper atmosphere glow band
    const ug = ctx.createLinearGradient(0, 440, 0, 540); ug.addColorStop(0, 'rgba(79,216,240,0)'); ug.addColorStop(0.5, `rgba(79,216,240,${0.18 * s.top})`); ug.addColorStop(1, 'rgba(79,216,240,0)'); ctx.fillStyle = ug; ctx.fillRect(-800, 440, W + 1600, 100);
    txt(ctx, 'HIGH IN THE SKY', 540, 420, 34, C.cyan, 'center', s.top * 0.9);
    ctx.fillStyle = '#0C1524'; ctx.fillRect(-800, 1080, W + 1600, 1000);
    // detector + stickman
    const hits = s.reach;
    rr(ctx, 700, 1010, 180, 70, 12); ctx.fillStyle = '#2A3A50'; ctx.fill();
    const blink = hits > 0 ? Math.pow(Math.max(0, Math.sin(t * 9)), 6) * hits : 0;
    bloom(ctx, 790, 1000, 200, C.amber, 0.6 * blink); ctx.fillStyle = mix('#33465F', C.amber, blink); ctx.beginPath(); ctx.arc(790, 1030, 14, 0, 7); ctx.fill();
    figure(ctx, 520, 1080, { s: 0.85, body: C.mustard, rim: C.cyan, rimSide: -1, t, look: 0.6, mood: hits > 0.5 ? 'o' : 'flat', armR: [30, 40] });
    // particles
    if (s.part > 0) PART.forEach(pt => {
      const ph = (t * pt.v * 0.5 + pt.p) % 1, y = 500 + ph * 560, x = pt.x - ph * 60;
      const dieAt = lerp(1.2, pt.die, s.vanish) + s.reach * 2;
      const a = s.part * (ph < dieAt ? 1 : 0) * (1 - seg(ph, dieAt - 0.08, dieAt));
      if (s.vanish > 0 && s.reach < 0.5 && ph > dieAt - 0.08 && ph < dieAt + 0.15) { ctx.save(); ctx.globalAlpha = s.vanish * (1 - seg(ph, dieAt, dieAt + 0.15)); ctx.strokeStyle = hexA(C.white, 0.6); ctx.lineWidth = 3; ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.arc(pt.x - dieAt * 60, 500 + dieAt * 560, 22, 0, 7); ctx.stroke(); ctx.restore(); }
      if (a <= 0) return;
      ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = C.amber; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.shadowColor = C.amber; ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.moveTo(x + 14, y - 150); ctx.lineTo(x, y); ctx.stroke(); ctx.restore();
      bloom(ctx, x, y, 40, C.amber, 0.7 * a); ctx.fillStyle = hexA('#FFF3D6', a); ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fill();
    });
    // big "RELATIVITY" card for line 11
    if (s.card > 0) { ctx.save(); ctx.globalAlpha = s.card; const x = 540, y = 580;
      ctx.font = `700 110px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = C.cyan; ctx.shadowBlur = 30; ctx.fillStyle = C.white; ctx.fillText('RELATIVITY', x, y);
      ctx.shadowBlur = 0; ctx.restore(); txt(ctx, 'TESTED AND MEASURED', 540, 680, 40, C.cyan, 'center', s.card); }
    ctx.restore();
  }

  function draw(ctx, t) {
    const aS = seg(t, L(3) - 0.4, L(3) + 0.1), aC = seg(t, L(5) - 0.4, L(5) + 0.1), aS2 = seg(t, L(6) - 0.4, L(6) + 0.1), aWv = seg(t, L(7) - 0.4, L(7) + 0.1),
      aP = seg(t, L(9) - 0.4, L(9) + 0.1), aK = seg(t, L(11) - 0.4, L(11) + 0.1), aF = seg(t, L(14) - 0.4, L(14) + 0.1);
    const board = seg(t, E('ship') - 0.6, L(2) - 0.2);
    if (aS < 1) pad(ctx, t, { z: lerp(1.0, 1.08, ease(seg(t, 0, L(3)))), trav: 1 - seg(t, L(2) - 0.4, L(2) - 0.1), tx: lerp(380, 700, ease(board)), walk: board > 0 && board < 1,
      wave: t > E('waves') - 0.4, flame: seg(t, E('waves'), L(3) - 0.6), lift: seg(t, E('waves') + 0.4, L(3) + 0.2), tmood: 'smile', wmood: t > E('twin') ? 'smile' : 'smile' });
    layerN(ctx, aS * (1 - aC), c => space(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(3) - 0.4, L(4)))), speed: seg(t, L(3) - 0.4, E('strange')), meter: seg(t, L(3) - 0.3, L(3)) * (1 - seg(t, E('time4') - 0.3, E('time4'))),
      fill: seg(t, E('ninety') - 0.2, E('strange')), clocks: seg(t, E('time4') - 0.3, E('time4')), c0: E('time4') - 0.3, hiA: seg(t, E('slower4') - 0.3, E('slower4')) }), 0);
    layerN(ctx, aC * (1 - aS2), c => cabin(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(5) - 0.4, L(6)))), watch: seg(t, E('watch') - 0.3, E('watch')), heart: seg(t, E('heart') - 0.3, E('heart')) }), 1);
    layerN(ctx, aS2 * (1 - aWv), c => space(c, t, { z: 1.0, speed: 1, meter: 0, clocks: 1, c0: E('time4') - 0.3, hiB: seg(t, E('earth6') - 0.3, E('earth6')), ghost: seg(t, E('slowmo') - 0.4, E('slowmo')), slow: t > E('slowmo') - 0.3,
      labA: 'SHIP', labB: 'EARTH' }), 2);
    layerN(ctx, aWv * (1 - aP), c => windowView(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(7) - 0.4, L(8)))), crowd: seg(t, E('crowd') - 0.3, E('blue') + 0.3), rear: seg(t, L(8) - 0.2, E('red') + 0.2) }), 3);
    layerN(ctx, aP * (1 - aK), c => pad(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(9) - 0.4, L(10)))), flame: 1 - seg(t, E('land') - 0.2, E('land') + 0.6), lift: 1 - seg(t, L(9) - 0.3, E('land')),
      trav: seg(t, E('land') + 0.3, E('land') + 0.8), tx: 620, tlook: -0.7, tmood: t > E('older') ? 'o' : 'smile', wx: 300, wlook: 0.7, old: seg(t, E('older') - 0.6, E('older')), grow: seg(t, E('older') - 0.6, E('older') + 0.4),
      phone: t > E('phone') - 0.3, wmood: 'smile' }), 4);
    layerN(ctx, aK * (1 - aF), c => sky(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(11) - 0.4, L(12)))), card: seg(t, E('einstein') - 0.3, E('einstein')) * (1 - seg(t, L(12) - 0.4, L(12))),
      top: seg(t, E('sky12') - 0.4, E('sky12')), part: seg(t, E('particles') - 0.3, E('particles')), vanish: seg(t, E('vanish') - 0.3, E('vanish')), reach: seg(t, E('clocks') - 0.2, E('make')) }), 5);
    layerN(ctx, aF, c => space(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(14) - 0.4, L(14) + 1.5))), speed: 1, clocks: 1, c0: L(14) - 0.4, labA: 'YOU', labB: 'EVERYONE ELSE', hiA: seg(t, E('slower14') - 0.3, E('slower14')), hiB: seg(t, E('everyone') - 0.3, E('everyone')) }), 6);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = e => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'YOU: 1 YEAR', C.amber, on('leaving') * till('ten0'), 48);
    badge(ctx, 540, 1460, 'EARTH: 10 YEARS', C.cyan, off(1, on('ten0')), 48);
    badge(ctx, 540, 1460, 'ALMOST LIGHT SPEED', C.cyan, off(2, on('speed1')), 44);
    badge(ctx, 540, 1460, 'YOUR TWIN', C.amber, off(3, on('twin')), 50);
    badge(ctx, 540, 1460, '99.5%', C.cyan, off(4, on('ninety')), 56);
    badge(ctx, 540, 1460, '10x SLOWER', C.amber, off(5, on('tenx')), 52);
    badge(ctx, 540, 1460, 'FEELS NORMAL', C.cyan, off(6, on('notice')), 48);
    badge(ctx, 540, 1460, 'SLOW MOTION', C.coral, off(7, on('slowmo')), 50);
    badge(ctx, 540, 1460, 'BLUER AHEAD', BLUE, off(8, on('blue')), 50);
    badge(ctx, 540, 1460, 'REDDER BEHIND', RED, off(9, on('red')), 48);
    badge(ctx, 540, 1460, '1 YEAR LATER', C.amber, off(10, on('year9')), 50);
    badge(ctx, 540, 1460, '10 YEARS OLDER', C.cyan, on('older') * till('updates'), 48);
    badge(ctx, 540, 1460, '10 YEARS OF UPDATES', C.amber, off(11, on('updates')), 44);
    badge(ctx, 540, 1460, 'MEASURED', C.cyan, off(12, on('measured')), 52);
    badge(ctx, 540, 1460, 'SHOULD VANISH', C.coral, off(13, on('vanish')), 48);
    badge(ctx, 540, 1460, 'MANY MAKE IT', C.amber, off(14, on('make')), 50);
    badge(ctx, 540, 1460, 'FASTER = SLOWER TIME', C.cyan, on('slower14'), 44);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
