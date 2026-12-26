// Scene module: "Why cutting onions makes you cry" — sets: a kitchen at night under a pendant lamp (stickman, board, onion, knife)
// → macro: onion cells with a violet chemical in the middle and amber specks around it, kept apart; the knife sweeps through,
// walls burst, the two mix and a stinging gas rises → close-up on the face: gas reaches the eyes, nerve sparks, tears
// → night garden: a hungry critter bites a growing onion, gets a puff and backs off → kitchen again: a chilled, frosty onion
// and a gleaming sharp knife; the gas meter stays low.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['An armed vegetable', 'Kept apart', 'Walls burst', 'A stinging gas', 'Straight to your eyes', 'Tears to the rescue', 'A defence', 'Fewer tears'];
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
  const GAS = '#D8E86A', ONI = '#B9785A', ONI2 = '#7E3F62', TEAR = '#7FD8FF';

  function onion(ctx, x, y, r, o = {}) {
    const cold = o.cold || 0;
    if (o.halves > 0) {
      const d = o.halves * 40;
      for (const k of [-1, 1]) {
        ctx.save(); ctx.translate(x + k * d, y); ctx.beginPath(); ctx.ellipse(0, 0, r * 0.55, r, 0, k < 0 ? Math.PI / 2 : -Math.PI / 2, k < 0 ? Math.PI * 1.5 : Math.PI / 2); ctx.closePath();
        ctx.fillStyle = mix('#EADCF0', '#CFE6F5', cold); ctx.fill(); ctx.clip();
        ctx.strokeStyle = mix('#B08AC0', '#8FB6D6', cold); ctx.lineWidth = 4;
        for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.ellipse(0, r * 0.05 * i, r * 0.55 * (1 - i * 0.15), r * (1 - i * 0.15), 0, 0, 7); ctx.stroke(); }
        ctx.restore();
      }
      return;
    }
    ctx.save(); ctx.translate(x, y);
    const g = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r * 1.1);
    g.addColorStop(0, mix('#E2A07E', '#CFE6F5', cold)); g.addColorStop(0.6, mix(ONI, '#7FA7C8', cold)); g.addColorStop(1, mix(ONI2, '#3E5E80', cold));
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, -r * 1.35); ctx.bezierCurveTo(r * 0.3, -r * 0.9, r * 1.1, -r * 0.6, r, r * 0.1);
    ctx.bezierCurveTo(r * 0.9, r * 0.8, r * 0.4, r, 0, r); ctx.bezierCurveTo(-r * 0.4, r, -r * 0.9, r * 0.8, -r, r * 0.1); ctx.bezierCurveTo(-r * 1.1, -r * 0.6, -r * 0.3, -r * 0.9, 0, -r * 1.35); ctx.fill();
    ctx.strokeStyle = 'rgba(60,20,40,0.35)'; ctx.lineWidth = 3;
    for (const k of [-0.55, 0, 0.55]) { ctx.beginPath(); ctx.moveTo(0, -r * 1.25); ctx.quadraticCurveTo(k * r * 1.6, 0, 0, r * 0.98); ctx.stroke(); }
    ctx.strokeStyle = '#C9B08A'; ctx.lineWidth = 3; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 4, r); ctx.lineTo(i * 9, r + 16); ctx.stroke(); }
    if (cold > 0) { const rn = mulberry(5); ctx.fillStyle = '#FFFFFF'; for (let i = 0; i < 18; i++) { ctx.globalAlpha = cold * (0.4 + 0.6 * rn()); ctx.beginPath(); ctx.arc((rn() - 0.5) * r * 1.6, (rn() - 0.4) * r * 1.6, 2 + rn() * 4, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
    ctx.restore();
  }
  function knife(ctx, hx, hy, ang, glint = 0) {
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(ang);
    rr(ctx, -20, -14, 90, 28, 10); ctx.fillStyle = '#3A2A22'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(70, -16); ctx.lineTo(330, -10); ctx.quadraticCurveTo(350, 0, 330, 24); ctx.lineTo(70, 22); ctx.closePath();
    const g = ctx.createLinearGradient(0, -16, 0, 24); g.addColorStop(0, '#E6ECF4'); g.addColorStop(1, '#8894A6'); ctx.fillStyle = g; ctx.fill();
    if (glint > 0) { const gx = lerp(80, 330, glint); bloom(ctx, gx, 0, 90, C.white, 0.9 * Math.sin(Math.PI * glint)); }
    ctx.restore();
  }
  function wisps(ctx, t, x0, y0, x1, y1, a, n = 9, seed = 2) {
    if (a <= 0) return; const r = mulberry(seed);
    for (let i = 0; i < n; i++) { const ph = (t * 0.45 + r()) % 1, k = ph; const x = lerp(x0, x1, k) + Math.sin(t * 2 + i) * 30 * (1 - k * 0.5) + (r() - 0.5) * 60, y = lerp(y0, y1, k) + (r() - 0.5) * 40;
      ctx.save(); ctx.globalAlpha = a * Math.sin(Math.PI * ph) * 0.55; const rad = 30 + 40 * k;
      const g = ctx.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, hexA(GAS, 0.9)); g.addColorStop(1, hexA(GAS, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rad, 0, 7); ctx.fill(); ctx.restore(); }
  }

  // ---------- kitchen ----------
  function kitchen(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx || 540, s.cy || 960);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#16263B'); g.addColorStop(1, '#0F1B2D'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    // tiles
    ctx.strokeStyle = 'rgba(80,100,130,0.15)'; ctx.lineWidth = 3; for (let y = 640; y < 980; y += 60) { ctx.beginPath(); ctx.moveTo(-800, y); ctx.lineTo(W + 800, y); ctx.stroke(); }
    // upper cabinets
    rr(ctx, 60, 380, 280, 220, 12); ctx.fillStyle = '#1B2A40'; ctx.fill(); rr(ctx, 360, 380, 280, 220, 12); ctx.fill();
    // pendant lamp
    ctx.strokeStyle = '#4A5A72'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(720, -200); ctx.lineTo(720, 440); ctx.stroke();
    bloom(ctx, 720, 520, 800, C.amber, 0.36);
    ctx.fillStyle = C.amber; ctx.beginPath(); ctx.moveTo(650, 500); ctx.lineTo(790, 500); ctx.lineTo(750, 440); ctx.lineTo(690, 440); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FFE3B0'; ctx.beginPath(); ctx.ellipse(720, 500, 70, 10, 0, 0, 7); ctx.fill();
    // figure behind the counter
    const chop = s.chop || 0;
    const fig = figure(ctx, 330, 1180, { s: 1.15, body: C.coral, rim: C.amber, rimSide: 1, t, look: s.look ?? 0.6, mood: s.mood || 'flat', armR: [lerp(-35, 8, chop), lerp(-20, 22, chop)], armL: [100, 80] });
    // counter
    ctx.fillStyle = '#2A3A50'; ctx.fillRect(-800, 975, W + 1600, 40); ctx.fillStyle = '#1B2A40'; ctx.fillRect(-800, 1015, W + 1600, 900);
    for (let x = 40; x < 1080; x += 260) { rr(ctx, x, 1060, 230, 380, 10); ctx.strokeStyle = '#2A3A50'; ctx.lineWidth = 4; ctx.stroke(); }
    // board + onion
    rr(ctx, 470, 950, 420, 30, 10); ctx.fillStyle = '#7A5634'; ctx.fill();
    onion(ctx, 690, 870, 78, { halves: s.halves || 0, cold: s.cold || 0 });
    if (s.cold > 0) bloom(ctx, 690, 870, 200, C.cyan, 0.25 * s.cold);
    knife(ctx, fig.hand[0], fig.hand[1], lerp(-0.15, 0.12, chop), s.glint || 0);
    // gas, nerves, tears
    const head = fig.head;
    wisps(ctx, t, 690, 840, head[0] + 20, head[1], s.gas || 0, 10);
    if (s.nerve > 0) for (const k of [-1, 1]) { const ex = head[0] + 0.6 * 14 * 1.15 + k * 16 * 1.15, ey = head[1] - 7;
      for (let i = 0; i < 6; i++) { const an = i / 6 * Math.PI * 2 + t * 3, r1 = 18, r2 = 30 + 8 * Math.sin(t * 12 + i);
        ctx.save(); ctx.globalAlpha = s.nerve; ctx.strokeStyle = C.cyan; ctx.lineWidth = 3; ctx.shadowColor = C.cyan; ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.moveTo(ex + Math.cos(an) * r1, ey + Math.sin(an) * r1); ctx.lineTo(ex + Math.cos(an) * r2, ey + Math.sin(an) * r2); ctx.stroke(); ctx.restore(); } }
    if (s.tears > 0) for (const k of [-1, 1]) { const ex = head[0] + 8 + k * 18, ey = head[1] + 4;
      for (let i = 0; i < 3; i++) { const ph = (t * 0.9 + i / 3 + (k > 0 ? 0.15 : 0)) % 1; const y = ey + ph * 150, a = s.tears * (1 - ph);
        ctx.save(); ctx.globalAlpha = a; bloom(ctx, ex, y, 26, TEAR, 0.6); ctx.fillStyle = TEAR; ctx.beginPath(); ctx.moveTo(ex, y - 14); ctx.quadraticCurveTo(ex + 9, y + 2, ex, y + 9); ctx.quadraticCurveTo(ex - 9, y + 2, ex, y - 14); ctx.fill(); ctx.restore(); } }
    ctx.restore();
  }

  // ---------- macro: cells ----------
  const CELLS = (() => { const out = []; for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) {
    const x = 70 + c * 240 + (r % 2) * 30 - 15, y = 380 + r * 170; out.push({ x, y, w: 220, h: 150, i: out.length }); } return out; })();
  const LINE = [[1060, 300], [40, 1240]];
  function distLine(x, y) { const [a, b] = LINE, dx = b[0] - a[0], dy = b[1] - a[1]; return Math.abs(dy * x - dx * y + b[0] * a[1] - b[1] * a[0]) / Math.hypot(dx, dy); }
  function cells(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 790);
    ctx.fillStyle = '#120E1E'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    bloom(ctx, 540, 790, 700, C.violet, 0.14);
    const cutT = E('cut') + 0.3;
    for (const c of CELLS) {
      const cx = c.x + c.w / 2, cy = c.y + c.h / 2, hit = distLine(cx, cy) < 150;
      const along = clamp((LINE[0][1] - cy) / (LINE[0][1] - LINE[1][1]) * -1 + 0, 0, 1);
      const bt = cutT + ((cy - 300) / 940) * 0.8, burst = hit ? seg(t, bt, bt + 0.4) * s.cut : 0;
      // wall
      ctx.save();
      if (burst > 0) { ctx.setLineDash([40 * (1 - burst) + 10, 30 * burst + 4]); }
      rr(ctx, c.x, c.y, c.w, c.h, 30); ctx.fillStyle = 'rgba(234,220,240,0.10)'; ctx.fill();
      ctx.strokeStyle = hexA('#D9B8EA', 0.75); ctx.lineWidth = 7; ctx.shadowColor = C.violet; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
      const spill = burst;
      // compartment with chemical A (violet)
      const vw = c.w * 0.55, vh = c.h * 0.55;
      if (spill < 1) { ctx.save(); ctx.globalAlpha = 1 - spill; rr(ctx, cx - vw / 2, cy - vh / 2, vw, vh, 22);
        ctx.fillStyle = hexA(C.violet, 0.85); ctx.fill(); ctx.strokeStyle = '#C8B8FF'; ctx.lineWidth = 3; ctx.stroke();
        if (s.hiA > 0) bloom(ctx, cx, cy, 120, C.violet, 0.5 * s.hiA); ctx.restore(); }
      // chemical B specks (amber) around
      const r = mulberry(c.i + 3);
      for (let k = 0; k < 9; k++) {
        const an = k / 9 * Math.PI * 2 + r() * 0.3, px = cx + Math.cos(an) * c.w * 0.38, py = cy + Math.sin(an) * c.h * 0.36;
        const mx = cx + (r() - 0.5) * 60, my = cy + (r() - 0.5) * 40;
        const x = lerp(px, mx, ease(spill)) + Math.sin(t * 2 + k) * 3, y = lerp(py, my, ease(spill)) + Math.cos(t * 2 + k) * 3;
        ctx.save(); ctx.globalAlpha = s.showB; if (s.hiB > 0) bloom(ctx, x, y, 26, C.amber, 0.6 * s.hiB); ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fill(); ctx.restore();
      }
      if (spill > 0) {
        // violet spills out and meets amber: coral sparks, then gas
        ctx.save(); ctx.globalAlpha = spill * (1 - 0.6 * s.react); const sg = ctx.createRadialGradient(cx, cy, 0, cx, cy, c.w * 0.6); sg.addColorStop(0, hexA(C.violet, 0.7)); sg.addColorStop(1, hexA(C.violet, 0));
        ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(cx, cy, c.w * 0.6, 0, 7); ctx.fill(); ctx.restore();
        if (s.react > 0) { const rn = mulberry(c.i + 50); for (let k = 0; k < 6; k++) { const ph = (t * 1.3 + rn()) % 1; const x = cx + (rn() - 0.5) * 120, y = cy + (rn() - 0.5) * 80;
          ctx.save(); ctx.globalAlpha = s.react * (1 - ph); bloom(ctx, x, y, 40, C.coral, 0.8); ctx.fillStyle = '#FFD0B8'; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill(); ctx.restore(); } }
        wisps(ctx, t, cx, cy, cx + 40, cy - 520, s.gas * spill, 4, c.i + 9);
      }
    }
    // the blade sweep
    const sw = seg(t, E('cut') + 0.1, E('cut') + 1.1);
    if (sw > 0 && sw < 1) {
      const p = ease(sw), x = lerp(LINE[0][0] + 200, LINE[1][0] - 200, p), y = lerp(LINE[0][1] - 180, LINE[1][1] + 180, p);
      ctx.save(); ctx.translate(x, y); ctx.rotate(Math.atan2(LINE[1][1] - LINE[0][1], LINE[1][0] - LINE[0][0]));
      ctx.beginPath(); ctx.moveTo(-500, -40); ctx.lineTo(120, -30); ctx.quadraticCurveTo(170, 0, 120, 40); ctx.lineTo(-500, 40); ctx.closePath();
      const g = ctx.createLinearGradient(0, -40, 0, 40); g.addColorStop(0, '#F2F6FA'); g.addColorStop(1, '#7F8A9B'); ctx.fillStyle = g; ctx.shadowColor = C.white; ctx.shadowBlur = 30; ctx.fill(); ctx.restore();
    }
    if (s.cut > 0) { ctx.save(); ctx.globalAlpha = 0.5 * seg(t, E('cut') + 0.3, E('cut') + 1.0); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.setLineDash([16, 18]);
      ctx.beginPath(); ctx.moveTo(LINE[0][0], LINE[0][1]); ctx.lineTo(LINE[1][0], LINE[1][1]); ctx.stroke(); ctx.restore(); }
    ctx.restore();
  }

  // ---------- garden ----------
  function garden(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0E1A2E'); g.addColorStop(1, '#17283E'); ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    const rn = mulberry(8); ctx.fillStyle = C.white; for (let i = 0; i < 60; i++) { ctx.globalAlpha = 0.2 + rn() * 0.5; ctx.beginPath(); ctx.arc(rn() * W, 150 + rn() * 600, 1 + rn() * 2, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
    tkMoon(ctx, 820, 420);
    ctx.fillStyle = '#2B2218'; ctx.fillRect(-800, 1060, W + 1600, 1000);
    ctx.fillStyle = '#3A2E20'; ctx.beginPath(); ctx.ellipse(540, 1062, 900, 26, 0, 0, 7); ctx.fill();
    // leaves
    ctx.strokeStyle = '#3E9A62'; ctx.lineWidth = 14; ctx.lineCap = 'round';
    for (const [dx, h] of [[-30, 300], [0, 360], [30, 290]]) { ctx.beginPath(); ctx.moveTo(420, 990); ctx.quadraticCurveTo(420 + dx * 2, 990 - h * 0.6, 420 + dx * 3.5, 990 - h); ctx.stroke(); }
    onion(ctx, 420, 1040, 82, {});
    // critter
    const app = out(seg(t, L(6) - 0.2, E('animals') - 0.3)), back = out(seg(t, E('animals') + 0.3, E('animals') + 1.2));
    const cx = lerp(980, 560, app) + 260 * back, cy = 1000;
    for (const k of [-1, 1]) { ctx.save(); ctx.translate(cx + k * 18, cy - 58); ctx.rotate(k * 0.25); ctx.fillStyle = '#8C7A9E'; ctx.beginPath(); ctx.ellipse(0, -30, 13, 40, 0, 0, 7); ctx.fill(); ctx.restore(); }
    ion(ctx, cx, cy, 58, { body: '#8C7A9E', rim: C.cyan, t, look: back > 0 ? -1 : -0.8, mood: back > 0.1 ? 'worry' : undefined, glowA: 0.12 });
    const puff = seg(t, E('animals') - 0.1, E('animals') + 0.3) * (1 - seg(t, E('animals') + 1.4, E('animals') + 2.2));
    wisps(ctx, t, 470, 1000, 640, 900, puff * 1.4, 10, 4);
    if (back > 0.2) for (let i = 0; i < 2; i++) { const ph = (t * 1.5 + i * 0.5) % 1; ctx.save(); ctx.globalAlpha = back * (1 - ph); ctx.fillStyle = TEAR; ctx.beginPath(); ctx.arc(cx - 30 + i * 30, cy + ph * 60, 7, 0, 7); ctx.fill(); ctx.restore(); }
    ctx.restore();
  }
  function tkMoon(ctx, x, y) { bloom(ctx, x, y, 300, C.cyan, 0.18); ctx.fillStyle = '#DCE6F2'; ctx.beginPath(); ctx.arc(x, y, 50, 0, 7); ctx.fill(); }

  function draw(ctx, t) {
    const aB = seg(t, L(1) - 0.4, L(1)), aK = seg(t, L(4) - 0.4, L(4)), aG = seg(t, L(6) - 0.4, L(6)), aE = seg(t, L(7) - 0.4, L(7));
    if (aB < 1) kitchen(ctx, t, { z: lerp(1.0, 1.25, ease(seg(t, 0, L(1)))), cx: 560, cy: lerp(960, 860, seg(t, 0, L(1))) + 0, chop: seg(t, E('knife') - 0.15, E('knife') + 0.1) * (1 - seg(t, E('trap') + 0.2, E('trap') + 0.5)) , look: 0.8, mood: 'o' });
    layerN(ctx, aB * (1 - aK), c => cells(c, t, { z: lerp(1.15, 1.0, out(seg(t, L(1) - 0.4, L(1) + 1.5))) + 0.06 * seg(t, L(2), L(4)), hiA: seg(t, E('two') - 0.2, E('two')) * (1 - seg(t, E('apart') - 0.2, E('apart'))),
      showB: seg(t, E('two') + 0.2, E('two') + 0.6), hiB: seg(t, E('apart') - 0.4, E('apart')) * (1 - seg(t, L(2) - 0.4, L(2))), cut: seg(t, E('cut') - 0.1, E('cut')),
      react: seg(t, E('meet') - 0.2, E('meet') + 0.3), gas: seg(t, E('gas') - 0.4, E('gas') + 0.3) }), 0);
    layerN(ctx, aK * (1 - aG), c => kitchen(c, t, { z: lerp(1.6, 1.72, seg(t, L(4), L(6))), cx: 520, cy: 830, chop: 0.5, halves: 1, look: 0.4,
      mood: t > E('alarm') - 0.2 ? 'sad' : t > E('eyes') ? 'worry' : 'flat', gas: 1 - 0.7 * seg(t, E('wash'), L(6)), nerve: seg(t, E('nerves') - 0.2, E('nerves') + 0.2) * (1 - 0.5 * seg(t, E('tears'), E('wash') + 0.5)), tears: seg(t, E('tears') - 0.3, E('tears') + 0.2) }), 1);
    layerN(ctx, aG * (1 - aE), c => garden(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(6) - 0.4, L(7)))) }), 2);
    layerN(ctx, aE, c => kitchen(c, t, { z: lerp(1.3, 1.2, out(seg(t, L(7) - 0.4, L(7) + 2))), cx: 560, cy: 860, cold: seg(t, E('chill') - 0.2, E('chill') + 0.5),
      chop: 0.5 + 0.5 * Math.max(0, Math.sin((t - E('sharp')) * 5)) * seg(t, E('sharp'), E('sharp') + 0.2) * (1 - seg(t, E('fewer2'), E('fewer2') + 0.3)),
      glint: seg(t, E('sharp') - 0.1, E('sharp') + 0.6), gas: 0.25 * seg(t, E('fewer') - 0.5, E('fewer')), look: 0.6, mood: 'smile' }), 3);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    // gas meter in the last set
    if (aE > 0) { const lv = lerp(0.9, 0.2, ease(seg(t, E('less') - 0.4, E('less') + 0.4))); ctx.save(); ctx.globalAlpha = aE * seg(t, E('fewer') - 0.4, E('fewer'));
      txt(ctx, 'GAS', 100, 420, 30, '#AFC0D6', 'left'); meter(ctx, 180, 407, 560, lv, lv > 0.5 ? GAS : C.cyan, 1); ctx.restore(); }
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = (e) => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'ARMED', C.coral, on('armed') * till('trap'), 56);
    badge(ctx, 540, 1460, 'A TRAP', C.amber, off(1, on('trap')), 56);
    badge(ctx, 540, 1460, 'TWO CHEMICALS', C.violet, on('two') * till('apart'), 50);
    badge(ctx, 540, 1460, 'KEPT APART', C.amber, off(2, on('apart')), 52);
    badge(ctx, 540, 1460, 'WALLS BURST', C.coral, off(3, on('burst')), 52);
    badge(ctx, 540, 1460, 'THEY MEET', C.coral, on('meet') * till('gas'), 52);
    badge(ctx, 540, 1460, 'A STINGING GAS', GAS, off(4, on('gas')), 50);
    badge(ctx, 540, 1460, 'INTO YOUR EYES', GAS, on('eyes') * till('nerves'), 50);
    badge(ctx, 540, 1460, 'NERVES FIRE', C.cyan, off(5, on('nerves')), 52);
    badge(ctx, 540, 1460, 'ALARM!', C.coral, on('alarm') * till('tears'), 56);
    badge(ctx, 540, 1460, 'TEARS WASH IT AWAY', C.cyan, off(6, on('tears')), 46);
    badge(ctx, 540, 1460, 'A DEFENCE', C.amber, on('defence') * till('animals'), 52);
    badge(ctx, 540, 1460, 'HUNGRY ANIMALS BACK OFF', C.coral, off(7, on('animals')), 40);
    badge(ctx, 540, 1460, 'CHILL IT', C.cyan, on('chill') * till('sharp'), 54);
    badge(ctx, 540, 1460, 'SHARP KNIFE', C.white, on('sharp') * till('fewer'), 52);
    badge(ctx, 540, 1460, 'FEWER BURST CELLS', C.amber, on('fewer') * till('less'), 46);
    badge(ctx, 540, 1460, 'LESS GAS, FEWER TEARS', C.cyan, on('less'), 44);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
