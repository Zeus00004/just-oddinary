// Scene module: "Imagine waking up on Mars" — sets: habitat at dawn → red desert through a full sol (butterscotch day, blue sunset, two moons, frost) → Earth as a dot.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Waking up on Mars', 'A longer day', 'Suit up', 'Thin air', 'Butterscotch sky', 'Low gravity', 'Blue sunsets', 'Two moons', 'The cold', 'Look up', 'Home'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const GROUND = 1150;
  const STARS = (() => { const r = mulberry(44); return Array.from({ length: 170 }, () => [r() * 1080, 180 + r() * 900, 0.8 + r() * 2, r() * 6]); })();
  const ROCKS = (() => { const r = mulberry(12); return Array.from({ length: 18 }, () => [r() * 1200 - 60, GROUND + 10 + r() * 120, 14 + r() * 40]); })();
  const FROST = (() => { const r = mulberry(70); return Array.from({ length: 140 }, () => [r() * 1200 - 60, GROUND + 4 + r() * 200, r(), r() * 3]); })();
  const CO2 = (() => { const r = mulberry(19); return Array.from({ length: 9 }, () => [120 + r() * 840, 420 + r() * 520, r() * 6, 0.7 + r() * 0.5]); })();

  // mood keyframes: 0 dawn, 1 day, 2 dusk, 3 night
  function mood(t) {
    const d1 = ease(seg(t, E('sky') - 0.6, E('butter'))), d2 = ease(seg(t, E('dusk') - 0.6, E('flip') + 0.4)), d3 = ease(seg(t, L(7) - 0.4, E('moons') + 0.6));
    const P = [['#151526', '#6B3E2A'], ['#7A5A44', '#C4945F'], ['#231B26', '#4E3830'], ['#04070E', '#121A2A']];
    let top = mix(P[0][0], P[1][0], d1), bot = mix(P[0][1], P[1][1], d1);
    top = mix(top, P[2][0], d2); bot = mix(bot, P[2][1], d2);
    top = mix(top, P[3][0], d3); bot = mix(bot, P[3][1], d3);
    return { top, bot, day: d1 * (1 - d2), night: d3, dusk: d2 * (1 - d3) };
  }
  function sunPos(t) {
    // rises low, sits high by day, sets at dusk
    const up = ease(seg(t, 0, E('sky'))), down = ease(seg(t, E('dusk') - 0.4, L(7) - 0.2));
    return [lerp(260, 760, up) - 40 * down, lerp(1000, 470, up) + 600 * down];
  }
  function land(ctx, t, s) {
    const m = mood(t);
    const g = ctx.createLinearGradient(0, -300, 0, GROUND); g.addColorStop(0, m.top); g.addColorStop(1, m.bot);
    ctx.fillStyle = g; ctx.fillRect(-700, -700, W + 1400, GROUND + 700);
    const sa = clamp(1 - m.day * 1.4) * (0.3 + 0.7 * m.night) + 0.15 * (1 - m.day);
    for (const [x, y, r, p] of STARS) { ctx.globalAlpha = sa * (0.4 + 0.5 * Math.abs(Math.sin(t * 0.8 + p))); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    // sun
    const [sx, sy] = sunPos(t);
    if (sy < GROUND + 40) {
      if (m.dusk > 0) bloom(ctx, sx, sy, 520, '#7FB8FF', 0.55 * m.dusk);
      bloom(ctx, sx, sy, 200, '#FFE2B0', 0.45 * (1 - m.night));
      ctx.fillStyle = mix('#FFE9C4', '#DDEBFF', m.dusk); ctx.beginPath(); ctx.arc(sx, sy, 22, 0, 7); ctx.fill();
    }
    // sun-size comparison (line 4)
    if (s.cmp > 0) {
      ctx.save(); ctx.globalAlpha = s.cmp; ctx.setLineDash([10, 10]); ctx.strokeStyle = C.white; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(sx, sy, 33, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      ctx.font = `600 26px ${FONT}`; ctx.fillStyle = C.white; ctx.textAlign = 'center'; ctx.fillText('from Earth', sx, sy - 52); ctx.restore();
    }
    // moons
    if (s.moons > 0) {
      ctx.save(); ctx.globalAlpha = s.moons;
      bloom(ctx, 300, 430, 50, '#DDD4C8', 0.3); ctx.fillStyle = '#D8CFC2'; ctx.beginPath(); ctx.arc(300, 430, 6, 0, 7); ctx.fill();   // Deimos
      const p = s.phobos, px = lerp(110, 930, p), py = 820 - Math.sin(p * Math.PI) * 360;
      bloom(ctx, px, py, 110, '#DDD4C8', 0.3);
      ctx.translate(px, py); ctx.rotate(0.4); ctx.fillStyle = '#B9AE9E'; ctx.beginPath(); ctx.ellipse(0, 0, 30, 21, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#8F8576'; ctx.beginPath(); ctx.arc(-8, -4, 6, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(10, 6, 4, 0, 7); ctx.fill();
      ctx.restore();
      if (s.trail > 0) { ctx.save(); ctx.globalAlpha = s.trail * 0.6; ctx.strokeStyle = C.cyan; ctx.lineWidth = 4; ctx.setLineDash([10, 14]); ctx.beginPath(); for (let k = 0; k <= 40; k++) { const q = k / 40 * s.phobos; const x = lerp(110, 930, q), y = 820 - Math.sin(q * Math.PI) * 360; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore(); }
    }
    // Earth dot
    if (s.earth > 0) {
      const pul = 0.8 + 0.2 * Math.sin(t * 3);
      bloom(ctx, 780, 470, 70, '#9FD0FF', 0.6 * s.earth * pul); ctx.fillStyle = hexA('#DDF0FF', s.earth); ctx.beginPath(); ctx.arc(780, 470, 5.5, 0, 7); ctx.fill();
      if (s.ring > 0) { ctx.strokeStyle = hexA(C.cyan, s.ring); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(780, 470, 34 + 6 * Math.sin(t * 3), 0, 7); ctx.stroke(); }
    }
    // mesas
    const lit = 1 - m.night * 0.7;
    ctx.fillStyle = mix('#2A1A18', mix('#3E2620', '#6A3E2A', m.day), lit);
    ctx.beginPath(); ctx.moveTo(-200, 1060); ctx.lineTo(60, 1060); ctx.lineTo(110, 990); ctx.lineTo(330, 990); ctx.lineTo(390, 1070); ctx.lineTo(640, 1070); ctx.lineTo(700, 1010); ctx.lineTo(860, 1010); ctx.lineTo(930, 1080); ctx.lineTo(1300, 1080); ctx.lineTo(1300, GROUND); ctx.lineTo(-200, GROUND); ctx.fill();
    // ground
    const gg = ctx.createLinearGradient(0, GROUND - 60, 0, GROUND + 500);
    gg.addColorStop(0, mix('#3A2420', mix('#6A3A26', '#9A5A36', m.day), lit)); gg.addColorStop(1, '#120C0C');
    ctx.fillStyle = gg; ctx.beginPath(); ctx.moveTo(-200, GROUND - 40); for (let x = -200; x <= 1300; x += 50) ctx.lineTo(x, GROUND - 30 + Math.sin(x * 0.006) * 18); ctx.lineTo(1300, 2200); ctx.lineTo(-200, 2200); ctx.fill();
    for (const [x, y, r] of ROCKS) { ctx.fillStyle = mix('#1E1210', '#4A2A1E', lit * (0.4 + 0.6 * m.day)); ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.55, 0, Math.PI, 0); ctx.fill(); }
    // frost
    if (s.frost > 0) for (const [x, y, p, k] of FROST) { if (p > s.frost) continue; ctx.strokeStyle = hexA('#DDEEFF', 0.7); ctx.lineWidth = 2; ctx.beginPath(); for (let a = 0; a < 3; a++) { const an = a * Math.PI / 3 + k; ctx.moveTo(x - Math.cos(an) * 7, y - Math.sin(an) * 7); ctx.lineTo(x + Math.cos(an) * 7, y + Math.sin(an) * 7); } ctx.stroke(); }
    // W / E markers
    if (s.we > 0) { ctx.save(); ctx.globalAlpha = s.we; ctx.font = `700 40px ${FONT}`; ctx.fillStyle = C.white; ctx.textAlign = 'center'; ctx.fillText('W', 110, 960); ctx.fillText('E', 920, 960); ctx.restore(); }
    // habitat dome
    ctx.fillStyle = '#3A4A60'; ctx.beginPath(); ctx.arc(160, GROUND - 20, 200, Math.PI, 0); ctx.fill();
    ctx.strokeStyle = hexA(C.cyan, 0.5); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(160, GROUND - 20, 200, Math.PI, 0); ctx.stroke();
    rr(ctx, 230, GROUND - 170, 90, 150, 14); ctx.fillStyle = '#1A2436'; ctx.fill();
    ctx.fillStyle = hexA(C.amber, 0.9); ctx.beginPath(); ctx.arc(110, GROUND - 120, 30, 0, 7); ctx.fill(); bloom(ctx, 110, GROUND - 120, 140, C.amber, 0.4);
    if (s.door > 0) { ctx.fillStyle = hexA(C.amber, 0.8 * s.door); rr(ctx, 238, GROUND - 162, 74, 134, 10); ctx.fill(); bloom(ctx, 275, GROUND - 90, 200, C.amber, 0.35 * s.door); }
    if (m.night > 0) { ctx.fillStyle = `rgba(30,60,120,${0.12 * m.night + (s.frost > 0 ? 0.1 * s.frost : 0)})`; ctx.fillRect(-700, -700, W + 1400, H + 1400); }
  }
  // stickman in a suit
  function astro(ctx, x, y, o) {
    const s = o.s || 1, side = o.rimSide || -1;
    // backpack
    if (o.pose !== 'sit') { rr(ctx, x - 64 * s, y - 300 * s, 46 * s, 110 * s, 12 * s); ctx.fillStyle = '#C9CED6'; ctx.fill(); }
    const f = figure(ctx, x, y, o);
    const [hx, hy] = f.head;
    ctx.save(); ctx.beginPath(); ctx.arc(hx, hy, 68 * s, 0, 7);
    const hg = ctx.createRadialGradient(hx - 24 * s, hy - 28 * s, 4, hx, hy, 68 * s); hg.addColorStop(0, 'rgba(220,240,255,0.35)'); hg.addColorStop(1, 'rgba(120,170,220,0.08)');
    ctx.fillStyle = hg; ctx.fill(); ctx.strokeStyle = o.frost ? hexA('#E6F2FF', 0.6 + 0.4 * o.frost) : 'rgba(220,235,250,0.75)'; ctx.lineWidth = (4 + 4 * (o.frost || 0)) * s; ctx.stroke();
    ctx.beginPath(); ctx.arc(hx - 22 * s, hy - 26 * s, 16 * s, Math.PI * 1.1, Math.PI * 1.6); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 5 * s; ctx.stroke();
    ctx.restore();
    return f;
  }

  // ---------- habitat interior ----------
  function inside(ctx, t) {
    ctx.save(); camera(ctx, lerp(1, 1.06, seg(t, 0, L(2))), 540, 900, Math.sin(t * 0.3) * 8, 0);
    ctx.fillStyle = '#121D2E'; ctx.fillRect(-700, -700, W + 1400, H + 1400);
    // curved wall ribs
    ctx.strokeStyle = '#22324A'; ctx.lineWidth = 10; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(540, 1600, 700 + k * 170, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke(); }
    // porthole with Mars dawn
    const cx = 720, cy = 640, R = 190;
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip();
    ctx.translate(cx, cy); ctx.scale(0.42, 0.42); ctx.translate(-540, -1000);
    land(ctx, t, {}); ctx.restore();
    ctx.lineWidth = 22; ctx.strokeStyle = '#3A4A60'; ctx.beginPath(); ctx.arc(cx, cy, R + 8, 0, 7); ctx.stroke();
    bloom(ctx, cx, cy + 60, 420, '#E08A50', 0.22);
    // bunk
    rr(ctx, -40, 1000, 420, 60, 14); ctx.fillStyle = '#33465F'; ctx.fill(); rr(ctx, -40, 990, 420, 26, 10); ctx.fillStyle = '#8B6CF0'; ctx.globalAlpha = 0.6; ctx.fill(); ctx.globalAlpha = 1;
    ctx.fillStyle = '#0D1522'; ctx.fillRect(-700, GROUND, W + 1400, 900); ctx.fillStyle = hexA(C.amber, 0.25); ctx.fillRect(-700, GROUND, W + 1400, 3);
    const stretch = t < E('forty') + 0.3 && t > 0.8;
    figure(ctx, 460, GROUND, { body: C.coral, rim: '#F0A070', rimSide: 1, t, look: 0.6, mood: t > E('forty') ? 'o' : 'smile', armL: stretch ? [-120, -100] : [110, 95], armR: stretch ? [-60, -80] : [70, 85] });
    ctx.restore();
  }
  function clock(ctx, t, a) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = clamp(a * 2);
    const y = 520;
    rr(ctx, 170, y - 110, 740, 220, 34); ctx.fillStyle = 'rgba(8,14,26,0.92)'; ctx.fill(); ctx.strokeStyle = hexA(C.coral, 0.7); ctx.lineWidth = 4; ctx.stroke();
    const p = ease(seg(t, E('h24') + 0.2, E('m39') + 0.3)), mm = Math.round(39 * p);
    ctx.font = `800 120px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = C.white; ctx.shadowColor = C.coral; ctx.shadowBlur = 24;
    ctx.fillText(`24:${String(mm).padStart(2, '0')}`, 540, y + 6);
    ctx.restore();
  }

  function draw(ctx, t) {
    const toOut = seg(t, L(2) - 0.45, L(2) + 0.05);
    layer(ctx, 1 - toOut, c => { inside(c, t); clock(c, t, seg(t, L(1) - 0.2, L(1) + 0.3)); });
    layer(ctx, toOut, c => {
      const m = mood(t);
      // camera: gentle push, follows the jump, wide pull-back at the end
      const jp = seg(t, E('jump') - 0.1, E('jump') + 2.6), jy = Math.sin(jp * Math.PI) * 430;
      let z = lerp(1.05, 1.12, seg(t, L(2), L(9))), cy = 900 - jy * 0.35;
      z = lerp(z, 1.0, ease(seg(t, L(10) - 0.3, TL.duration)));
      c.save(); camera(c, z, 540, cy, Math.sin(t * 0.25) * 8, 0);
      land(c, t, {
        door: seg(t, L(2) - 0.2, E('step')) * (1 - seg(t, E('suit') + 0.5, E('air'))),
        cmp: seg(t, E('smaller') - 0.2, E('smaller') + 0.3) * (1 - seg(t, L(5) - 0.4, L(5))),
        moons: seg(t, E('moons') - 0.3, E('moons') + 0.5), phobos: ease(seg(t, E('phobos'), E('east') + 0.6)), trail: seg(t, E('races'), E('races') + 0.5) * (1 - seg(t, L(8) - 0.3, L(8) + 0.4)),
        we: seg(t, E('west') - 0.6, E('west')) * (1 - seg(t, L(8) - 0.3, L(8))),
        frost: seg(t, E('cold') - 0.3, E('seventy') + 1.2),
        earth: seg(t, E('dot') - 0.3, E('dot') + 0.3), ring: seg(t, E('earth') - 0.2, E('earth') + 0.3) * (1 - seg(t, L(10) - 0.3, L(10) + 0.5) * 0.6)
      });
      // CO2 molecules drifting (line 3)
      const ca = seg(t, E('co2') - 0.4, E('co2') + 0.2) * (1 - seg(t, L(4) - 0.3, L(4) + 0.2));
      if (ca > 0) for (const [x, y, p, sc] of CO2) {
        const xx = x + Math.sin(t * 0.7 + p) * 30, yy = y + Math.cos(t * 0.5 + p) * 20;
        c.save(); c.globalAlpha = ca; c.translate(xx, yy); c.rotate(Math.sin(t + p) * 0.4); c.scale(sc, sc);
        for (const dx of [-30, 30]) { c.fillStyle = C.coral; c.beginPath(); c.arc(dx, 0, 15, 0, 7); c.fill(); }
        c.fillStyle = '#3A3A44'; c.beginPath(); c.arc(0, 0, 19, 0, 7); c.fill(); c.strokeStyle = hexA(C.cyan, 0.6); c.lineWidth = 3; c.stroke();
        c.restore();
      }
      // the astronaut
      const walk = seg(t, E('step') - 0.2, E('step') + 2.2);
      let x = lerp(275, 560, ease(walk));
      if (t > L(10) - 0.3) x = 560;
      const sit = t > L(9) + 0.2;
      const night = m.night;
      const jumping = jp > 0 && jp < 1;
      // earth-gravity ghost arc
      if (jp > 0 && t < L(6) - 0.3) {
        const ga = seg(t, E('grav') - 0.3, E('grav') + 0.3) * (1 - seg(t, L(6) - 0.6, L(6) - 0.3));
        if (ga > 0) { c.save(); c.globalAlpha = ga; c.setLineDash([10, 12]); c.lineWidth = 4;
          c.strokeStyle = C.cyan; c.beginPath(); for (let k = 0; k <= 30; k++) { const q = k / 30; const yy = GROUND - 330 - Math.sin(q * Math.PI) * 430; k ? c.lineTo(400 + q * 320, yy) : c.moveTo(400, yy); } c.stroke();
          c.strokeStyle = C.white; c.beginPath(); for (let k = 0; k <= 30; k++) { const q = k / 30; const yy = GROUND - 330 - Math.sin(q * Math.PI) * 160; k ? c.lineTo(400 + q * 320, yy) : c.moveTo(400, yy); } c.stroke();
          c.setLineDash([]); c.font = `700 30px ${FONT}`; c.textAlign = 'left'; c.fillStyle = C.white; c.fillText('Earth', 730, GROUND - 330 - 10); c.fillStyle = C.cyan; c.fillText('Mars', 500, GROUND - 330 - 450);
          c.restore(); }
      }
      const rim = mix('#F0A070', '#9FC8FF', clamp(m.dusk + night));
      if (sit) astro(c, 520, GROUND - 30, { pose: 'sit', face: 1, body: C.coral, rim, rimSide: 1, t, look: 0.7, headTilt: 6, mood: 'flat', armL: [60, 20], armR: [50, 10], frost: night * seg(t, E('cold'), E('seventy') + 1) });
      else astro(c, x, GROUND - jy, {
        body: C.coral, rim, rimSide: 1, t, step: walk > 0 && walk < 1 ? t * 7 : 0, look: t > L(9) - 0.3 ? 0.7 : (t > L(4) ? 0.5 : 0.3), headTilt: t > L(4) ? 6 : 0,
        mood: jumping ? 'smile' : (t > E('cold') && t < L(9) ? 'worry' : (t > L(6) && t < L(8) ? 'o' : 'flat')),
        armL: jumping ? [-140, -120] : (t > E('cold') && t < L(9) ? [60, -60] : [110, 95]), armR: jumping ? [-40, -60] : (t > E('cold') && t < L(9) ? [120, -120] : [70, 85]),
        frost: night * seg(t, E('cold'), E('seventy') + 1)
      });
      if (sit) { c.fillStyle = '#2A1A16'; c.beginPath(); c.ellipse(520, GROUND - 10, 90, 40, 0, Math.PI, 0); c.fill(); }
      c.restore();
    });
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    // badges
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (k, s = 0.2, d = 0.15) => seg(t, E(k) - s, E(k) + d);
    badge(ctx, 300, 430, 'MARS', C.coral, off(1, on('mars')), 50);
    badge(ctx, 330, 560, 'ALMOST +40 MIN', C.amber, off(1, on('forty')), 40);
    badge(ctx, 540, 720, '24 H 39 MIN', C.coral, off(2, on('m39', 0.25)), 42);
    badge(ctx, 720, 460, 'PRESSURE SUIT', C.cyan, off(3, on('suit')) * (1 - seg(t, E('one') - 0.4, E('one') - 0.2)), 40);
    badge(ctx, 720, 460, 'AIR: UNDER 1%', C.coral, off(3, on('one')), 42);
    badge(ctx, 540, 380, 'CARBON DIOXIDE', C.coral, off(4, on('co2')), 40);
    badge(ctx, 330, 420, 'BUTTERSCOTCH SKY', C.amber, off(5, on('butter')) * (1 - seg(t, E('third') - 0.4, E('third') - 0.2)), 36);
    badge(ctx, 760, 620, '2/3 SIZE', C.amber, off(5, on('third')), 44);
    badge(ctx, 300, 420, 'FLY!', C.cyan, off(6, on('fly')) * (1 - seg(t, E('g38') - 0.4, E('g38') - 0.2)), 50);
    badge(ctx, 300, 420, '38% GRAVITY', C.cyan, off(6, on('g38')), 44);
    badge(ctx, 540, 560, 'BLUE SUNSET', '#7FB8FF', off(7, on('blue')), 46);
    badge(ctx, 540, 380, 'TWO MOONS', C.amber, off(8, on('moons')) * (1 - seg(t, E('phobos') - 0.4, E('phobos') - 0.2)), 42);
    badge(ctx, 540, 380, 'PHOBOS', C.amber, off(8, on('phobos')), 46);
    badge(ctx, 540, 600, 'BELOW -70°C', C.cyan, off(9, on('seventy', 0.4)), 48);
    badge(ctx, 780, 380, 'EARTH', C.cyan, off(10, on('earth')), 44);
    badge(ctx, 780, 380, 'HOME', C.amber, on('home'), 46);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
