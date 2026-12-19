// Scene module: "Imagine you could hear the Sun" — sets: field before dawn (Sun rises, sound rings roll in) → boiling solar surface close-up →
// field (loudness meter, 100 decibels) → jackhammer, hands over ears → two friends shouting → space diagram (rings die in the vacuum) → calm field, silent Sun.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['If space carried sound', 'A boiling surface', 'About 100 decibels', 'Like a jackhammer', 'Shouting, all day', 'Nothing to carry it', 'Roaring, silently'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const SOUND = '#B58CFF', SUNC = '#FFB25C', HOR = 1040, GROUND = 1150;
  const STARS = (() => { const r = mulberry(61); return Array.from({ length: 140 }, () => [r() * W * 1.4 - W * 0.2, 120 + r() * 880, 0.7 + r() * 2.2, r() * 6]); })();
  const GRASS = (() => { const r = mulberry(8); return Array.from({ length: 70 }, () => [r() * 1500 - 200, HOR + 30 + r() * 220, 10 + r() * 22, r() * 6]); })();

  function rings(ctx, x, y, t, s) {
    // expanding sound rings from (x, y); s.a overall alpha, s.loud thickness, s.max radius
    if (s.a <= 0) return;
    const per = 0.55, maxR = s.max || 1400;
    for (let k = 0; k < 6; k++) {
      const ph = ((t / per + k / 6 * 6) % 6) / 6, R = 120 + ph * maxR;
      const fa = (1 - ph) * s.a;
      if (fa <= 0.01) continue;
      ctx.save(); ctx.globalAlpha = clamp(fa) * 0.85; ctx.strokeStyle = SOUND; ctx.lineWidth = 4 + 8 * s.loud; ctx.shadowColor = SOUND; ctx.shadowBlur = 22;
      ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }
  }

  // ---------- set A: the field ----------
  function field(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900, s.shx || 0, s.shy || 0);
    const d = s.dawn;
    const g = ctx.createLinearGradient(0, 0, 0, HOR);
    g.addColorStop(0, mix('#0A1222', '#1A2648', d)); g.addColorStop(0.6, mix('#16263B', '#5A3456', d)); g.addColorStop(1, mix('#1E2C44', '#E07A45', d));
    ctx.fillStyle = g; ctx.fillRect(-700, -700, W + 1400, HOR + 720);
    for (const [x, y, r, p] of STARS) { const a = (1 - 0.8 * d) * (0.35 + 0.5 * Math.sin(t * 1.3 + p)); if (a <= 0) continue; ctx.globalAlpha = clamp(a) * (y < 750 ? 1 : 0.4); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    // sun rising
    const sy = lerp(HOR + 120, 760, ease(s.rise)), sx = 730;
    if (s.rise > 0) {
      bloom(ctx, sx, sy, 620, SUNC, 0.75 * s.rise);
      ctx.save(); ctx.beginPath(); ctx.rect(-700, -700, W + 1400, HOR - 8 + 700); ctx.clip();
      ctx.fillStyle = '#FFD08A'; ctx.beginPath(); ctx.arc(sx, sy, 105, 0, 7); ctx.fill();
      // churning surface hint
      ctx.globalAlpha = 0.45; ctx.fillStyle = '#FFE9B8';
      for (let k = 0; k < 7; k++) { const a = k * 0.9 + t * 0.6; ctx.beginPath(); ctx.arc(sx + Math.cos(a) * 55, sy + Math.sin(a * 1.3) * 50, 22 + 6 * Math.sin(t * 3 + k), 0, 7); ctx.fill(); }
      ctx.restore();
    }
    rings(ctx, sx, sy, t, { a: s.ring, loud: s.loud, max: 1500 });
    // hills
    ctx.fillStyle = mix('#0D1828', '#3A2840', d); ctx.beginPath(); ctx.moveTo(-700, HOR);
    for (let x = -700; x <= 1800; x += 40) ctx.lineTo(x, HOR - 26 - Math.sin(x * 0.005 + 1) * 30 - Math.sin(x * 0.019) * 10);
    ctx.lineTo(1800, HOR + 10); ctx.lineTo(-700, HOR + 10); ctx.fill();
    // field
    const fg = ctx.createLinearGradient(0, HOR, 0, 1600); fg.addColorStop(0, mix('#14233A', '#4A3442', d)); fg.addColorStop(1, '#070D18');
    ctx.fillStyle = fg; ctx.fillRect(-700, HOR, W + 1400, 1000);
    // grass tufts sway (more with the roar)
    ctx.strokeStyle = mix('#1E3048', '#6A4A52', d); ctx.lineWidth = 3;
    for (const [x, y, h, p] of GRASS) { const sw = Math.sin(t * 2 + p) * (3 + 14 * s.loud); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + sw, y - h); ctx.moveTo(x + 6, y); ctx.lineTo(x + 6 + sw * 0.8, y - h * 0.8); ctx.stroke(); }
    // fence post + lantern
    ctx.fillStyle = mix('#0B1424', '#2A2030', d); ctx.fillRect(110, GROUND - 190, 14, 200);
    ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(117, GROUND - 205, 14, 0, 7); ctx.fill(); bloom(ctx, 117, GROUND - 205, 200, C.amber, 0.4 * (1 - 0.6 * d));
    // ground line light
    ctx.fillStyle = hexA(mix('#33465F', SUNC, d), 0.5); ctx.fillRect(-700, GROUND, W + 1400, 4);
    if (s.jack > 0) jackhammer(ctx, t, 640, GROUND, s.jack);
    if (s.friend > 0) {
      ctx.globalAlpha = s.friend;
      figure(ctx, 700, GROUND, { s: 0.9, body: C.violet, rim: C.amber, rimSide: -1, t, look: -0.8, mood: s.shout ? 'o' : 'flat', armL: [150, 120], armR: s.shout ? [-30, -60] : [80, 95], headTilt: -4 });
      ctx.globalAlpha = 1;
    }
    figure(ctx, s.manX, GROUND, { s: 0.95, body: C.teal, rim: d > 0.4 ? C.amber : C.cyan, rimSide: 1, t, look: s.look, mood: s.mood, armL: s.ears ? [200, -50] : (s.shout ? [200, 230] : [110, 95]), armR: s.ears ? [-20, -130] : (s.shout ? [-30, -50] : [70, 85]), headTilt: s.ears ? Math.sin(t * 30) * 3 : 0 });
    // shout bubbles
    if (s.shout) {
      const a = s.shoutA;
      for (const [bx, by, txt, col, ph] of [[330, 610, 'WHAT?!', C.coral, 0], [690, 640, 'WHAT?!', C.mustard, 0.6]]) {
        const aa = seg(a, ph * 0.5, ph * 0.5 + 0.4); if (aa <= 0) continue;
        badge(ctx, bx + Math.sin(t * 40) * 3, by, txt, col, aa, 40);
      }
    }
    ctx.restore();
  }

  function jackhammer(ctx, t, x, gy, a) {
    ctx.save(); ctx.globalAlpha = clamp(a);
    const bob = Math.abs(Math.sin(t * 38)) * 12;
    // handle bar
    ctx.fillStyle = '#3A4A60'; rr(ctx, x - 70, gy - 330 - bob, 140, 22, 10); ctx.fill();
    // body
    ctx.fillStyle = C.mustard; rr(ctx, x - 34, gy - 320 - bob, 68, 190, 16); ctx.fill();
    ctx.fillStyle = '#2A3A50'; ctx.fillRect(x - 34, gy - 250 - bob, 68, 16);
    // chisel
    ctx.fillStyle = '#9AA8BC'; ctx.fillRect(x - 8, gy - 130 - bob, 16, 120 + bob * 0.5);
    // dust spurts
    const r = mulberry(Math.floor(t * 12));
    for (let k = 0; k < 8; k++) { ctx.globalAlpha = clamp(a) * 0.5 * r(); ctx.fillStyle = '#C8B89A'; ctx.beginPath(); ctx.arc(x + (r() - 0.5) * 120, gy - r() * 40, 5 + r() * 9, 0, 7); ctx.fill(); }
    ctx.globalAlpha = clamp(a);
    // vibration lines
    ctx.strokeStyle = hexA(C.white, 0.6); ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (const k of [-1, 1]) for (let j = 0; j < 3; j++) { const yy = gy - 280 + j * 50, xx = x + k * (60 + (t * 120 % 20)); ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + k * 30, yy - 10); ctx.stroke(); }
    ctx.restore();
  }

  // ---------- set B: boiling surface ----------
  const CELLS = (() => { const r = mulberry(17); const a = []; for (let gy = 0; gy < 11; gy++) for (let gx = 0; gx < 7; gx++) a.push([gx * 170 - 30 + (gy % 2) * 85 + (r() - 0.5) * 50, 250 + gy * 150 + (r() - 0.5) * 40, 70 + r() * 25, r() * 6]); return a; })();
  const BUBS = (() => { const r = mulberry(29); return Array.from({ length: 12 }, () => [120 + r() * 820, 420 + r() * 900, r() * 2.4, 40 + r() * 50]); })();
  function surface(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900, 0, 0);
    ctx.fillStyle = '#5A1E0E'; ctx.fillRect(-500, -500, W + 1000, H + 1000);
    for (const [x, y, rad, p] of CELLS) {
      const rr2 = rad * (0.9 + 0.12 * Math.sin(t * (1.2 + s.boil * 2) + p));
      const g = ctx.createRadialGradient(x, y, 4, x, y, rr2);
      g.addColorStop(0, '#FFE2A0'); g.addColorStop(0.55, '#F59A3C'); g.addColorStop(1, 'rgba(160,50,15,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rr2, 0, 7); ctx.fill();
    }
    // bubbles rising and crashing
    for (const [bx, by, p, br] of BUBS) {
      const per = 2.4, ph = ((t + p) % per) / per;
      const grow = s.bub * out(seg(ph, 0, 0.7)), pop = seg(ph, 0.7, 1);
      if (grow <= 0) continue;
      if (pop <= 0) {
        bloom(ctx, bx, by, br * 2.6 * grow, '#FFF0C0', 0.55 * grow);
        ctx.fillStyle = hexA('#FFF4D6', 0.85); ctx.beginPath(); ctx.arc(bx, by, br * grow, 0, 7); ctx.fill();
      } else {
        ctx.save(); ctx.globalAlpha = (1 - pop) * s.crash; ctx.strokeStyle = SOUND; ctx.lineWidth = 7; ctx.shadowColor = SOUND; ctx.shadowBlur = 20;
        ctx.beginPath(); ctx.arc(bx, by, br + pop * 160, 0, 7); ctx.stroke(); ctx.restore();
        ctx.globalAlpha = (1 - pop) * 0.6; ctx.fillStyle = '#FFE2A0';
        for (let k = 0; k < 6; k++) { const a = k * 1.05 + p; ctx.beginPath(); ctx.arc(bx + Math.cos(a) * (br + pop * 70), by + Math.sin(a) * (br + pop * 70), 8 * (1 - pop), 0, 7); ctx.fill(); }
        ctx.globalAlpha = 1;
      }
    }
    // heat haze vignette
    const v = ctx.createRadialGradient(540, 900, 300, 540, 900, 1100); v.addColorStop(0, 'rgba(40,10,5,0)'); v.addColorStop(1, 'rgba(20,6,4,0.7)');
    ctx.fillStyle = v; ctx.fillRect(-500, -500, W + 1000, H + 1000);
    ctx.restore();
  }

  // ---------- set C: space diagram ----------
  const SPST = (() => { const r = mulberry(77); return Array.from({ length: 180 }, () => [r() * W, r() * H, 0.6 + r() * 1.8, r() * 6]); })();
  const GAS = (() => { const r = mulberry(91); return Array.from({ length: 40 }, () => [r() * W, 350 + r() * 1100, r() * 6]); })();
  function space(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900, 0, 0);
    ctx.fillStyle = '#04070E'; ctx.fillRect(-500, -500, W + 1000, H + 1000);
    for (const [x, y, r, p] of SPST) { ctx.globalAlpha = 0.3 + 0.4 * Math.sin(t + p); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    const sx = 230, sy = 560, ex = 790, ey = 1010;
    // sun
    bloom(ctx, sx, sy, 520, SUNC, 0.8); ctx.fillStyle = '#FFD08A'; ctx.beginPath(); ctx.arc(sx, sy, 150, 0, 7); ctx.fill();
    ctx.globalAlpha = 0.45; ctx.fillStyle = '#FFE9B8';
    for (let k = 0; k < 9; k++) { const a = k * 0.8 + t * 0.7; ctx.beginPath(); ctx.arc(sx + Math.cos(a) * 85, sy + Math.sin(a * 1.2) * 80, 30 + 8 * Math.sin(t * 3 + k), 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    // rings that die out in the vacuum
    const maxR = lerp(900, 260, s.die);
    for (let k = 0; k < 5; k++) {
      const ph = ((t / 0.6 + k) % 5) / 5, R = 160 + ph * maxR, fa = (1 - ph) * (1 - 0.85 * s.die);
      ctx.save(); ctx.globalAlpha = fa * 0.85; ctx.strokeStyle = SOUND; ctx.lineWidth = 8; ctx.shadowColor = SOUND; ctx.shadowBlur = 20;
      ctx.beginPath(); ctx.arc(sx, sy, R, 0, 7); ctx.stroke(); ctx.restore();
    }
    // sparse gas: a few lonely particles
    for (const [x, y, p] of GAS) { ctx.globalAlpha = 0.55 * s.gas; ctx.fillStyle = C.cyan; ctx.beginPath(); ctx.arc(x + Math.sin(t * 0.5 + p) * 10, y + Math.cos(t * 0.4 + p) * 10, 4, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    // earth
    bloom(ctx, ex, ey, 180, C.cyan, 0.4);
    ctx.fillStyle = '#2A6FB8'; ctx.beginPath(); ctx.arc(ex, ey, 70, 0, 7); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(ex, ey, 70, 0, 7); ctx.clip(); ctx.fillStyle = '#3FA06A';
    ctx.beginPath(); ctx.ellipse(ex - 20, ey - 15, 30, 22, 0.4, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(ex + 30, ey + 25, 22, 16, -0.3, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.beginPath(); ctx.arc(ex + 40, ey + 20, 75, 0, 7); ctx.fill(); ctx.restore();
    ctx.restore();
  }

  function draw(ctx, t) {
    const aSurf = seg(t, L(1) - 0.45, L(1) + 0.1) * (1 - seg(t, L(2) - 0.45, L(2) + 0.1));
    const aSpace = seg(t, L(5) - 0.45, L(5) + 0.1) * (1 - seg(t, L(6) - 0.45, L(6) + 0.1));
    const loud = t < L(5) ? seg(t, E('roar') - 0.3, E('hundred') + 0.4) * 0.8 + 0.2 * seg(t, E('sun') - 0.2, E('sun') + 0.6) : 0;
    const shk = (t > E('jack') - 0.1 && t < L(5) - 0.4) ? 1 : (t > E('roar') && t < L(3) ? 0.5 : 0);
    const last = t > L(6) - 0.45;
    const shout = t > L(4) - 0.3 && t < L(5);
    const fS = {
      z: last ? lerp(1.04, 1.12, ease(seg(t, L(6), TL.duration))) : (t < L(2) ? lerp(1.0, 1.08, ease(seg(t, 0, L(1)))) : lerp(1.04, 1.12, ease(seg(t, L(2), L(5))))),
      shx: Math.sin(t * 57) * 6 * shk, shy: Math.cos(t * 49) * 4 * shk,
      dawn: last ? 0.75 : ease(seg(t, E('sun') - 1.0, L(2) + 1.0)) * 0.8,
      rise: last ? 1 : ease(seg(t, E('sun') - 0.8, L(2) + 0.5)),
      ring: last ? 0 : seg(t, E('sun') - 0.1, E('sun') + 0.5),
      loud, manX: shout ? 330 : 300,
      jack: (shout || last) ? 0 : seg(t, E('jack') - 0.3, E('jack') + 0.05),
      friend: shout ? seg(t, L(4) - 0.3, L(4) + 0.1) : 0, shout, shoutA: seg(t, E('conv'), E('shout') + 0.3),
      ears: !shout && !last && t > E('roar') + 0.2,
      look: shout ? 0.8 : 0.6,
      mood: last ? 'smile' : t < E('sun') ? 'flat' : t < E('roar') ? 'o' : 'worry'
    };
    if (aSurf < 1 && aSpace < 1) field(ctx, t, fS);
    layer(ctx, aSurf, c => surface(c, t, { z: lerp(1.0, 1.1, ease(seg(t, L(1), L(2)))), boil: seg(t, E('boiling') - 0.2, E('boiling') + 0.5), bub: seg(t, E('bubbles') - 0.3, E('bubbles') + 0.4), crash: seg(t, E('crashing') - 0.6, E('crashing')) }));
    layer(ctx, aSpace, c => space(c, t, { z: lerp(1.0, 1.06, ease(seg(t, L(5), L(6)))), die: ease(seg(t, E('empty') - 0.2, E('sound5') + 0.4)), gas: seg(t, E('empty') - 0.3, E('empty') + 0.3) }));

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    badge(ctx, 540, 470, 'SOUND IN SPACE?', SOUND, off(1, on('space', 0.1)), 44);
    badge(ctx, 540, 470, 'BOILING', C.coral, off(2, on('boiling')), 50);
    badge(ctx, 540, 1460, 'HOT GAS', C.amber, off(2, on('bubbles')), 46);
    badge(ctx, 540, 470, 'THE ROAR', SOUND, off(2, on('roar')) * (1 - seg(t, E('hundred') - 0.35, E('hundred') - 0.15)), 48);
    badge(ctx, 540, 470, '100 DECIBELS', SOUND, off(3, on('hundred', 0.25)), 52);
    meter(ctx, 300, 560, 480, seg(t, E('roar') - 0.2, E('hundred') + 0.5) * 0.85, SOUND, off(3, seg(t, E('roar') - 0.3, E('roar'))));
    badge(ctx, 540, 1460, 'HERE ON EARTH', C.cyan, off(3, on('earth')), 42);
    badge(ctx, 540, 470, 'JACKHAMMER', C.mustard, off(4, on('jack')), 50);
    badge(ctx, 540, 1460, 'ALL DAY, NONSTOP', C.coral, off(4, on('allday')), 42);
    badge(ctx, 540, 470, 'ALMOST EMPTY', C.cyan, off(6, on('empty')), 48);
    badge(ctx, 540, 1460, 'NOTHING TO CARRY IT', SOUND, off(6, on('nothing')), 40);
    badge(ctx, 540, 470, 'ROARING', SUNC, on('roaring'), 50);
    badge(ctx, 540, 1460, 'SILENT TO US', C.cyan, on('hear', 0.25), 44);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
