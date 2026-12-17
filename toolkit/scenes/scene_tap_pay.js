// Scene module: "How tap-to-pay works with no battery" — sets: night corner shop → card x-ray (wire loop, chip wakes)
// → card and reader talking (one-time code, a copier fails) → back at the counter (field fades with distance, card sleeps).
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['No battery?', 'An invisible field', 'A hidden wire loop', 'Field makes current', 'Power for the chip', 'Alive for a moment',
    'It talks back', 'Not just a number', 'A one-time code', 'Copy it? Useless', 'Only a few cm', 'Back to sleep'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const CARD = '#3B4C8C', CARD2 = '#22305E';

  // a payment card, centred at (x,y), width w, rotation r
  function card(ctx, x, y, w, r, glow = 0) {
    const h = w * 0.63;
    ctx.save(); ctx.translate(x, y); ctx.rotate(r);
    if (glow > 0) { ctx.shadowColor = C.cyan; ctx.shadowBlur = 40 * glow; }
    const g = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2); g.addColorStop(0, CARD); g.addColorStop(1, CARD2);
    rr(ctx, -w / 2, -h / 2, w, h, w * 0.06); ctx.fillStyle = g; ctx.fill(); ctx.shadowBlur = 0;
    ctx.strokeStyle = hexA('#9FB4FF', 0.35); ctx.lineWidth = Math.max(1.5, w * 0.008); ctx.stroke();
    // chip contacts
    rr(ctx, -w * 0.36, -h * 0.12, w * 0.15, h * 0.22, w * 0.02); ctx.fillStyle = mix('#C9A45A', '#FFE3A0', glow); ctx.fill();
    // contactless mark (generic arcs)
    ctx.strokeStyle = hexA(C.white, 0.6); ctx.lineWidth = Math.max(1.5, w * 0.012); ctx.lineCap = 'round';
    for (let k = 1; k <= 3; k++) { ctx.beginPath(); ctx.arc(w * 0.28, -h * 0.25, w * 0.025 * k, -0.7, 0.7); ctx.stroke(); }
    ctx.restore();
  }
  // card reader terminal (generic, no branding)
  function reader(ctx, x, y, s, lit, col = C.cyan) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    bloom(ctx, 0, -40, 260, col, 0.18 + 0.25 * lit);
    rr(ctx, -80, -150, 160, 230, 26); ctx.fillStyle = '#1B2638'; ctx.fill();
    ctx.strokeStyle = hexA(col, 0.35 + 0.4 * lit); ctx.lineWidth = 3; ctx.stroke();
    rr(ctx, -58, -128, 116, 70, 10); ctx.fillStyle = mix('#0E1A28', col, 0.25 + 0.45 * lit); ctx.fill();
    // contactless symbol on screen
    ctx.strokeStyle = hexA(C.white, 0.5 + 0.5 * lit); ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (let k = 1; k <= 3; k++) { ctx.beginPath(); ctx.arc(-14, -93, 9 * k, -0.75, 0.75); ctx.stroke(); }
    // keypad
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { rr(ctx, -50 + c * 36, -40 + r * 34, 28, 24, 6); ctx.fillStyle = '#2A3A50'; ctx.fill(); }
    ctx.restore();
  }
  // expanding field rings
  function rings(ctx, x, y, t, a, reach = 1, col = C.cyan) {
    if (a <= 0) return;
    for (let k = 0; k < 5; k++) {
      const f = (t * 0.55 + k / 5) % 1, r = 40 + f * 300 * reach;
      ctx.save(); ctx.globalAlpha = a * (1 - f) * 0.8; ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.shadowColor = col; ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }
  }

  // ---------- set A/D: the corner shop counter ----------
  const SHELF = (() => { const r = mulberry(21); return Array.from({ length: 22 }, (_, i) => ({ x: 60 + (i % 11) * 92 + r() * 20, row: Math.floor(i / 11), h: 50 + r() * 50, c: [C.coral, C.teal, C.mustard, C.violet][Math.floor(r() * 4)] })); })();
  function shop(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx || 540, s.cy || 960, 0, 0);
    const g = ctx.createLinearGradient(0, 0, 0, 1200); g.addColorStop(0, '#0C1626'); g.addColorStop(1, '#17283E');
    ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, 2800);
    // window with rainy street glow
    rr(ctx, 600, 340, 360, 300, 16); ctx.fillStyle = '#0A1322'; ctx.fill();
    bloom(ctx, 800, 520, 240, C.violet, 0.25); bloom(ctx, 700, 430, 160, C.teal, 0.18);
    ctx.save(); rr(ctx, 600, 340, 360, 300, 16); ctx.clip(); ctx.strokeStyle = hexA('#9FB4FF', 0.25); ctx.lineWidth = 2;
    const rr2 = mulberry(5); for (let i = 0; i < 40; i++) { const x = 600 + rr2() * 360, y = (rr2() * 300 + t * 260) % 300 + 340; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 4, y + 26); ctx.stroke(); }
    ctx.restore();
    ctx.strokeStyle = C.slate; ctx.lineWidth = 10; rr(ctx, 600, 340, 360, 300, 16); ctx.stroke(); ctx.beginPath(); ctx.moveTo(780, 340); ctx.lineTo(780, 640); ctx.stroke();
    // shelves left
    for (let r = 0; r < 2; r++) { ctx.fillStyle = C.slate; ctx.fillRect(-100, 540 + r * 200, 650, 14); }
    for (const p of SHELF) { if (p.x > 540) continue; const y = 540 + p.row * 200; rr(ctx, p.x, y - p.h, 56, p.h, 8); ctx.fillStyle = hexA(p.c, 0.55); ctx.fill(); }
    // hanging lamp
    ctx.strokeStyle = '#0A0F18'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(420, -200); ctx.lineTo(420, 380); ctx.stroke();
    ctx.fillStyle = '#1B2638'; ctx.beginPath(); ctx.moveTo(360, 420); ctx.lineTo(480, 420); ctx.lineTo(450, 380); ctx.lineTo(390, 380); ctx.closePath(); ctx.fill();
    bloom(ctx, 420, 430, 520, C.amber, 0.38 * s.lamp); bloom(ctx, 420, 425, 60, '#FFE3A0', 0.9 * s.lamp);
    // floor
    ctx.fillStyle = '#0D1828'; ctx.fillRect(-400, 1180, W + 800, 1200); ctx.fillStyle = hexA(C.amber, 0.18); ctx.fillRect(-400, 1180, W + 800, 3);
    // counter (right) with the reader on top
    const cg = ctx.createLinearGradient(0, 890, 0, 1180); cg.addColorStop(0, '#2E4058'); cg.addColorStop(0.05, '#1C2A3E'); cg.addColorStop(1, '#0E1726');
    ctx.fillStyle = cg; ctx.fillRect(640, 890, 800, 290); ctx.fillStyle = hexA(C.amber, 0.4); ctx.fillRect(640, 888, 800, 4);
    const RX = 800, RY = 890;
    reader(ctx, RX, RY - 80, 0.9, s.lit);
    rings(ctx, RX, RY - 160, t, s.field, s.fieldReach ?? 1);
    // customer
    const reach = s.reach;
    const f = figure(ctx, 440, 1180, { s: 1.15, body: C.coral, rim: C.amber, rimSide: -1, t, look: 0.7, mood: s.mood,
      armL: [110, 95], armR: [lerp(75, -8, reach), lerp(85, -2, reach)] });
    // card in hand (offset by the scene's "pull" when moving away)
    const hx = f.hand[0] + 30 + s.pull * -200, hy = f.hand[1] - 20 + s.pull * 60;
    card(ctx, hx, hy, 170, lerp(0.3, -0.05, reach), s.cardGlow);
    if (s.cardGlow > 0) bloom(ctx, hx, hy, 180, C.cyan, 0.35 * s.cardGlow);
    ctx.restore();
    return [hx, hy];
  }

  // ---------- set B: inside the card ----------
  function coilPath(ctx, i, w, h) { const m = 34 + i * 18; rr(ctx, -w / 2 + m, -h / 2 + m, w - 2 * m, h - 2 * m, 40); }
  function coilPoint(f, i, w, h) { // point along rounded rectangle approx (square corners fine for dots)
    const m = 34 + i * 18, a = w - 2 * m, b = h - 2 * m, P = 2 * (a + b); let d = ((f % 1) + 1) % 1 * P;
    const x0 = -w / 2 + m, y0 = -h / 2 + m;
    if (d < a) return [x0 + d, y0]; d -= a; if (d < b) return [x0 + a, y0 + d]; d -= b; if (d < a) return [x0 + a - d, y0 + b]; d -= a; return [x0, y0 + b - d];
  }
  function inside(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 820, 0, 820 - 960);
    const g = ctx.createRadialGradient(540, 760, 100, 540, 820, 1100); g.addColorStop(0, '#16263B'); g.addColorStop(1, '#060A14');
    ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, 2800);
    // field lines passing through (from the reader below)
    if (s.lines > 0) {
      for (let k = 0; k < 7; k++) {
        const x = 220 + k * 107; ctx.save(); ctx.globalAlpha = 0.45 * s.lines; ctx.strokeStyle = C.cyan; ctx.lineWidth = 4; ctx.setLineDash([18, 16]); ctx.lineDashOffset = t * 80;
        ctx.shadowColor = C.cyan; ctx.shadowBlur = 10; ctx.beginPath(); ctx.moveTo(x, 1150); ctx.bezierCurveTo(x + 30, 900, x - 30, 700, x, 400); ctx.stroke(); ctx.restore();
      }
    }
    const w = 820, h = 517, cx = 540, cy = 780;
    ctx.save(); ctx.translate(cx, cy);
    // body (x-ray look: translucent)
    bloom(ctx, 0, 0, 600, C.cyan, 0.12 + 0.3 * s.alive);
    rr(ctx, -w / 2, -h / 2, w, h, 44); ctx.fillStyle = hexA(CARD2, 0.85); ctx.fill();
    ctx.strokeStyle = hexA('#9FB4FF', 0.5); ctx.lineWidth = 4; ctx.stroke();
    // coil (3 turns), traced as it is revealed
    for (let i = 0; i < 3; i++) {
      const a = seg(s.coil, i * 0.2, i * 0.2 + 0.6); if (a <= 0) continue;
      ctx.save(); coilPath(ctx, i, w, h); ctx.strokeStyle = mix('#B08040', '#FFD27A', s.current); ctx.lineWidth = 7;
      ctx.shadowColor = C.amber; ctx.shadowBlur = 8 + 20 * s.current; ctx.setLineDash([2400 * a, 3000]); ctx.stroke(); ctx.restore();
    }
    // current: bright dots racing around the loop
    if (s.current > 0) for (let i = 0; i < 3; i++) for (let k = 0; k < 6; k++) {
      const [x, y] = coilPoint(t * 0.35 + k / 6 + i * 0.05, i, w, h);
      ctx.globalAlpha = s.current; bloom(ctx, x, y, 30, C.amber, 0.7); ctx.fillStyle = '#FFE9B8'; ctx.beginPath(); ctx.arc(x, y, 5, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    }
    // wires to chip
    ctx.strokeStyle = mix('#B08040', '#FFD27A', s.current); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-w / 2 + 70, -60); ctx.lineTo(-150, -60); ctx.moveTo(-w / 2 + 70, 60); ctx.lineTo(-150, 60); ctx.stroke();
    // the chip: a sleeping character that wakes
    const wake = s.wake, cr = 58;
    ion(ctx, -90, 0, cr, { body: mix('#5A6A80', C.mustard, wake), rim: mix('#7F8FA8', C.cyan, wake), glow: C.cyan, glowA: 0.05 + 0.5 * wake + 0.2 * s.alive * Math.sin(t * 6) ** 2, t, look: 0.4 * wake });
    if (wake < 0.5) { // closed eyes
      ctx.fillStyle = mix('#5A6A80', C.mustard, wake);
      for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(-90 + k * cr * 0.32, -cr * 0.1, cr * 0.17, cr * 0.2, 0, 0, 7); ctx.fill(); }
      ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.lineCap = 'round';
      for (const k of [-1, 1]) { ctx.beginPath(); ctx.arc(-90 + k * cr * 0.32, -cr * 0.14, cr * 0.13, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); }
      // zzz
      ctx.globalAlpha = 1 - wake * 2; ctx.fillStyle = hexA(C.white, 0.7); ctx.font = `700 34px ${FONT}`;
      for (let k = 0; k < 3; k++) { const f = (t * 0.4 + k / 3) % 1; ctx.globalAlpha = (1 - wake * 2) * (1 - f); ctx.fillText('z', -40 + f * 60 + k * 6, -60 - f * 90); }
      ctx.globalAlpha = 1;
    } else if (s.alive > 0) { // smile
      ctx.strokeStyle = C.ink; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(-90, cr * 0.2, cr * 0.22, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    }
    ctx.restore();
    ctx.restore();
  }

  // ---------- set C: card and reader talking ----------
  const P0 = [270, 640], P1 = [800, 640];
  function talk(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 820, 0, 820 - 960);
    const g = ctx.createRadialGradient(540, 700, 100, 540, 820, 1100); g.addColorStop(0, '#182A42'); g.addColorStop(1, '#070C18');
    ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, 2800);
    rings(ctx, P1[0], P1[1], t, 0.5, 1.1);
    reader(ctx, P1[0], P1[1] + 120, 1.15, 0.6 + 0.4 * s.flash, s.deny > 0 ? mix(C.cyan, C.coral, s.deny) : C.cyan);
    card(ctx, P0[0], P0[1] + 10, 300, -0.12, 0.6);
    ion(ctx, P0[0] - 40, P0[1] + 10, 34, { body: C.mustard, rim: C.cyan, glow: C.cyan, glowA: 0.4, t, look: 1 });
    // flickering field: the link between them pulses
    if (s.link > 0) {
      ctx.save(); ctx.globalAlpha = s.link * (0.5 + 0.5 * Math.abs(Math.sin(t * 18))); ctx.strokeStyle = C.cyan; ctx.lineWidth = 6; ctx.setLineDash([14, 12]); ctx.lineDashOffset = -t * 160;
      ctx.shadowColor = C.cyan; ctx.shadowBlur = 16; ctx.beginPath(); ctx.moveTo(P0[0] + 160, P0[1]); ctx.lineTo(P1[0] - 120, P1[1]); ctx.stroke(); ctx.restore();
    }
    // packets: each flies from card to reader over its window [a]
    const pk = (a, col) => { if (a <= 0 || a >= 1) return; const p = ease(a), x = lerp(P0[0] + 160, P1[0] - 120, p), y = P1[1] - Math.sin(Math.PI * p) * 120;
      bloom(ctx, x, y, 70, col, 0.6); ctx.fillStyle = col; rr(ctx, x - 22, y - 16, 44, 32, 8); ctx.fill(); };
    for (let k = 0; k < 4; k++) pk(seg(t, s.p0 + k * 0.55, s.p0 + k * 0.55 + 0.9), C.cyan);
    pk(s.codeFly, C.amber);
    // the copier
    if (s.thief > 0) {
      ctx.save(); ctx.globalAlpha = s.thief;
      figure(ctx, 540, 1140, { s: 0.72, body: C.violet, rim: C.cyan, rimSide: 1, t, look: s.deny > 0.5 ? 0.2 : -0.3, mood: s.deny > 0.5 ? 'worry' : 'smile',
        armL: [lerp(110, 200, s.grab), lerp(95, 250, s.grab)], armR: [lerp(70, -30, s.throwA), lerp(85, -20, s.throwA)] });
      ctx.restore();
      // copied packet: falls into the hand, then thrown at the reader
      if (s.grab > 0 && s.deny < 1) {
        let x, y;
        if (s.throwA <= 0) { x = lerp(540, 470, out(s.grab)); y = lerp(560, 860, out(s.grab)); }
        else { const p = ease(s.throwA); x = lerp(600, P1[0] - 70, p); y = lerp(840, P1[1] + 60, p) - Math.sin(Math.PI * p) * 120; }
        ctx.globalAlpha = 1 - s.deny; bloom(ctx, x, y, 70, C.violet, 0.6); ctx.fillStyle = '#B9A6FF'; rr(ctx, x - 22, y - 16, 44, 32, 8); ctx.fill(); ctx.globalAlpha = 1;
      }
      if (s.deny > 0) { // red cross on the reader
        const x = P1[0], y = P1[1] - 40, a = s.deny;
        ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = C.coral; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.shadowColor = C.coral; ctx.shadowBlur = 24;
        ctx.beginPath(); ctx.moveTo(x - 50, y - 50); ctx.lineTo(x + 50, y + 50); ctx.moveTo(x + 50, y - 50); ctx.lineTo(x - 50, y + 50); ctx.stroke(); ctx.restore();
      }
    }
    ctx.restore();
  }

  function draw(ctx, t) {
    const X = (k, d = 0.45) => seg(t, L(k) - d, L(k) + 0.1);
    const aIn = X(2) * (1 - X(6));
    const aTalk = X(6) * (1 - X(10));
    // shop: lines 0–1 and 10–11
    const late = t > L(9);
    const reachIn = late ? 1 : ease(seg(t, E('tap') - 0.9, E('tap') + 0.2));
    const shopS = late ? {
      z: lerp(1.15, 1.05, ease(seg(t, L(10), TL.duration))), cx: 600, cy: 880, lamp: 1, mood: t > E('sleep') ? 'smile' : 'flat',
      reach: 1, lit: 1 - seg(t, E('away'), E('sleep')),
      field: 1, fieldReach: lerp(1, 0.45, seg(t, E('fades') - 0.2, E('centi'))),
      // card moves back and forth: far (nothing) → close (glow) during line 10, then pulls away in line 11
      pull: t < L(11) ? 0.9 * (1 - ease(seg(t, E('close2') - 1.4, E('close2') + 0.2))) * seg(t, L(10) - 0.2, E('fades')) + 0.0 : ease(seg(t, E('away') - 0.2, E('away') + 0.8)) * 1.1,
      cardGlow: 0
    } : {
      z: lerp(1.0, 1.12, ease(seg(t, 0, L(2)))), cx: 580, cy: 900, lamp: 1, mood: t > E('battery') + 0.3 && t < E('tap') ? 'o' : 'flat',
      reach: reachIn, lit: seg(t, E('reader') - 0.3, E('reader') + 0.4), field: seg(t, E('field') - 0.4, E('field') + 0.6), fieldReach: 1, pull: 0,
      cardGlow: seg(t, E('tap') - 0.1, E('tap') + 0.3) * (1 - seg(t, E('reader') - 0.6, E('reader'))) * 0.6
    };
    if (late) shopS.cardGlow = seg(t, E('close2') - 1.0, E('close2')) * (1 - seg(t, E('away'), E('away') + 0.6));
    let cardPos = [0, 0];
    if (aIn < 1 && aTalk < 1) cardPos = shop(ctx, t, shopS);
    layer(ctx, aIn, c => inside(c, t, {
      z: lerp(1.0, 1.1, ease(seg(t, L(2), L(6)))), coil: seg(t, E('loop') - 0.3, E('edge') + 0.4), lines: seg(t, E('close') - 0.3, E('close') + 0.5),
      current: seg(t, E('current') - 0.2, E('current') + 0.4), wake: seg(t, E('chip') - 0.2, E('chip') + 0.4), alive: seg(t, E('alive') - 0.3, E('alive') + 0.3)
    }));
    layer(ctx, aTalk, c => talk(c, t, {
      z: lerp(1.0, 1.06, ease(seg(t, L(6), L(10)))), link: seg(t, E('flicker') - 0.3, E('flicker') + 0.3), flash: Math.max(0, Math.sin(t * 9)) * seg(t, E('details') - 0.2, E('details')),
      p0: E('details') - 0.4, codeFly: seg(t, E('code') - 0.2, E('payment') - 0.2),
      thief: seg(t, L(9) - 0.2, L(9) + 0.3), grab: seg(t, E('copied') - 0.1, E('copied') + 0.6), throwA: seg(t, E('copied') + 0.9, E('useless') - 0.1),
      deny: seg(t, E('useless') - 0.1, E('useless') + 0.2)
    }));

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    badge(ctx, 300, 520, 'NO BATTERY', C.coral, off(1, on('battery')), 44);
    badge(ctx, 720, 560, 'MAGNETIC FIELD', C.cyan, off(2, on('field')), 40);
    badge(ctx, 540, 430, 'WIRE LOOP', C.amber, off(3, on('loop')), 44);
    badge(ctx, 540, 430, 'TINY CURRENT', C.amber, off(4, on('current')), 44);
    badge(ctx, 620, 1120, 'CHIP', C.cyan, off(5, on('chip')), 44);
    badge(ctx, 540, 430, 'ALIVE!', C.cyan, off(6, on('alive')), 52);
    badge(ctx, 540, 400, 'CARD DETAILS', C.cyan, off(7, on('details')), 42);
    badge(ctx, 540, 400, 'NOT JUST THE NUMBER', C.white, off(8, on('number')), 38);
    badge(ctx, 540, 400, 'ONE-TIME CODE', C.amber, off(9, on('code')), 44);
    badge(ctx, 540, 1060, 'ONLY THIS PAYMENT', C.amber, off(9, on('payment')), 38);
    badge(ctx, 380, 400, 'COPIED?', C.violet, off(10, on('copied')), 42);
    badge(ctx, 800, 400, 'USELESS', C.coral, off(10, on('useless')), 46);
    badge(ctx, 600, 560, 'A FEW CENTIMETRES', C.cyan, off(11, on('centi')), 40);
    badge(ctx, 600, 560, 'ASLEEP', C.white, on('sleep') * (1 - seg(t, E('next') - 0.3, E('next'))), 44);
    badge(ctx, 600, 560, 'NEXT TAP', C.cyan, on('next'), 44);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
