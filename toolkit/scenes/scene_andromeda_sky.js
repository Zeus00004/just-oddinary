// Scene module: "Imagine Andromeda filling the night sky" — sets: desert night, a stickman on a dune as a huge spiral galaxy
// swells across the sky → tonight's real sky: a faint smudge beside the full Moon, then its true faint extent outlined, wider
// than the Moon → top view: the Milky Way and Andromeda, an arrow as it closes in, the years ticking → a spinning coin for
// the odds → back in the desert, a giant tilted spiral across the stars → close-up: two streams of stars slipping through
// each other with huge gaps → gas clouds colliding and lighting up with new blue stars → one big glowing ball of stars.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['A sky full of galaxy', 'Our neighbour', 'Tonight: a smudge', 'Heading our way', 'Billions of years', 'A coin toss',
    'A spiral overhead', 'Stars colliding?', 'Huge gaps', 'Gas clouds crash', 'One giant galaxy'];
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
  function stars(ctx, a, seed = 3, y1 = 1100, n = 120) { const r = mulberry(seed); ctx.fillStyle = C.white; for (let i = 0; i < n; i++) { ctx.globalAlpha = a * (0.15 + r() * 0.6); ctx.beginPath(); ctx.arc(r() * (W + 400) - 200, r() * y1, 0.8 + r() * 2, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
  // spiral galaxy made of dots; unit radius, drawn at (x,y) radius R, rotation rot, tilt (y squash)
  const ARMS = (() => { const r = mulberry(77), pts = [];
    for (let k = 0; k < 2; k++) for (let i = 0; i < 420; i++) { const th = i / 420 * 9.5, rad = 0.06 + 0.94 * (th / 9.5), sp = (r() - 0.5) * 0.35 * (0.3 + rad);
      pts.push([rad + sp * 0.4, th * 0.62 + k * Math.PI + sp, 0.8 + r() * 2.2, r()]); }
    for (let i = 0; i < 260; i++) { const rad = Math.pow(r(), 2) * 0.45; pts.push([rad, r() * 7, 0.8 + r() * 2, r()]); }
    return pts; })();
  function galaxy(ctx, x, y, R, rot, tilt, a, o = {}) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(o.angle || 0); ctx.scale(1, tilt);
    const core = o.core || '#FFE3B8', arm = o.arm || '#A9C8FF';
    bloom(ctx, 0, 0, R * 1.1, arm, 0.22); bloom(ctx, 0, 0, R * 0.45, core, 0.75);
    for (const [rad, th, sz, q] of ARMS) {
      const an = th + rot, px = Math.cos(an) * rad * R, py = Math.sin(an) * rad * R;
      ctx.globalAlpha = a * (0.35 + 0.6 * q) * (1 - rad * 0.5); ctx.fillStyle = q > 0.92 ? '#FFB3D1' : rad < 0.3 ? core : arm;
      ctx.beginPath(); ctx.arc(px, py, sz * (R / 400), 0, 7); ctx.fill();
    }
    ctx.restore();
  }
  function moon(ctx, x, y, r, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; bloom(ctx, x, y, r * 4, '#FFE7B8', 0.35); ctx.fillStyle = '#F4EBD8'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(160,150,130,0.35)'; ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.2, r * 0.25, 0, 7); ctx.arc(x + r * 0.25, y + r * 0.3, r * 0.18, 0, 7); ctx.fill(); ctx.restore(); }

  // ---------- desert ----------
  function desert(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, s.cy || 960);
    const sky = ctx.createLinearGradient(0, -300, 0, 1200); sky.addColorStop(0, '#060B16'); sky.addColorStop(1, mix('#1A2740', '#2A2440', s.glow || 0)); ctx.fillStyle = sky; ctx.fillRect(-700, -700, W + 1400, H + 1400);
    stars(ctx, 1, 5);
    if (s.draw) s.draw(ctx);
    // dunes
    ctx.fillStyle = mix('#151C2A', '#2A2436', s.glow || 0); ctx.beginPath(); ctx.moveTo(-700, 1130); ctx.quadraticCurveTo(200, 990, 700, 1100); ctx.quadraticCurveTo(1000, 1160, 1700, 1060); ctx.lineTo(1700, 2400); ctx.lineTo(-700, 2400); ctx.fill();
    ctx.fillStyle = '#0B111C'; ctx.beginPath(); ctx.moveTo(-700, 1260); ctx.quadraticCurveTo(500, 1170, 1700, 1280); ctx.lineTo(1700, 2400); ctx.lineTo(-700, 2400); ctx.fill();
    figure(ctx, 300, 1100, { s: 0.95, body: C.coral, rim: s.rim || C.cyan, rimSide: 1, t, look: 0.5, mood: s.mood || 'o', headTilt: 6, armL: [115, 95], armR: s.point ? [-50, -60] : [70, 85] });
    ctx.restore();
  }

  // ---------- top view ----------
  function topView(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860);
    ctx.fillStyle = '#04070E'; ctx.fillRect(-700, -700, W + 1400, H + 1400); stars(ctx, 0.6, 23, 1900, 160);
    const p = s.close, ax = lerp(790, 650, p), ay = lerp(470, 640, p);
    galaxy(ctx, 330, 900, 230, t * 0.05, 0.75, 1, { angle: 0.3 });
    galaxy(ctx, ax, ay, 190, -t * 0.05, 0.55, 1, { angle: -0.6, arm: '#C8B8FF' });
    txt(ctx, 'MILKY WAY', 330, 1120, 36, C.cyan);
    txt(ctx, 'ANDROMEDA', ax, ay - 160, 36, '#C8B8FF');
    if (s.arrow > 0) arrow(ctx, ax - 120, ay + 90, 470, 790, s.arrow, C.amber);
    if (s.sun > 0) { txt(ctx, 'YOU ARE HERE', 470, 1010, 26, C.amber, 'center', s.sun); ctx.save(); ctx.globalAlpha = s.sun; ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(420, 960, 7, 0, 7); ctx.fill(); ctx.restore(); }
    ctx.restore();
  }
  function coin(ctx, t, a, spin) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = clamp(a * 2); ctx.fillStyle = 'rgba(4,7,14,0.55)'; ctx.fillRect(0, 0, W, H);
    const y = 700 - Math.sin(Math.PI * clamp(spin)) * 220, sx = Math.cos(spin * 24);
    bloom(ctx, 540, y, 260, C.amber, 0.5);
    ctx.translate(540, y); ctx.scale(Math.abs(sx) < 0.08 ? 0.08 : sx, 1);
    ctx.fillStyle = sx > 0 ? '#E8B04B' : '#C98E2E'; ctx.beginPath(); ctx.arc(0, 0, 130, 0, 7); ctx.fill();
    ctx.strokeStyle = '#FFE3A8'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 105, 0, 7); ctx.stroke();
    // face: a tiny spiral (heads) or a star (tails)
    if (sx > 0) galaxy(ctx, 0, 0, 80, 0, 1, 0.9, { arm: '#5A3A10', core: '#5A3A10' });
    else { ctx.fillStyle = '#5A3A10'; ctx.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 30 : 70, an = k * Math.PI / 5 - Math.PI / 2; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.fill(); }
    ctx.restore();
  }

  // ---------- star streams slipping past ----------
  const STREAM = (() => { const r = mulberry(91); return Array.from({ length: 46 }, (_, i) => ({ y: 360 + r() * 760, x: r() * 1400, v: 90 + r() * 40, dir: i % 2 ? 1 : -1, s: 5 + r() * 6 })); })();
  function streams(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    ctx.fillStyle = '#03060C'; ctx.fillRect(-700, -700, W + 1400, H + 1400); stars(ctx, 0.3, 61, 1900);
    for (const st of STREAM) {
      const x = ((st.x + st.dir * t * st.v) % 1600 + 1600) % 1600 - 260, col = st.dir > 0 ? '#A9C8FF' : '#C8B8FF';
      ctx.globalAlpha = 0.35; ctx.strokeStyle = col; ctx.lineWidth = st.s * 0.6; ctx.beginPath(); ctx.moveTo(x, st.y); ctx.lineTo(x - st.dir * 60, st.y); ctx.stroke(); ctx.globalAlpha = 1;
      bloom(ctx, x, st.y, st.s * 5, col, 0.5); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(x, st.y, st.s, 0, 7); ctx.fill();
    }
    // gap bracket between two close passers
    if (s.gap > 0) { ctx.save(); ctx.globalAlpha = s.gap; ctx.strokeStyle = C.amber; ctx.lineWidth = 5; ctx.setLineDash([16, 12]); ctx.shadowColor = C.amber; ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.moveTo(140, 700); ctx.lineTo(940, 700); ctx.stroke(); ctx.setLineDash([]); ctx.beginPath(); ctx.moveTo(140, 670); ctx.lineTo(140, 730); ctx.moveTo(940, 670); ctx.lineTo(940, 730); ctx.stroke(); ctx.restore();
      txt(ctx, 'EMPTY SPACE', 540, 650, 40, C.amber, 'center', s.gap); }
    ctx.restore();
  }

  // ---------- gas clouds colliding ----------
  function gas(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    ctx.fillStyle = '#05060F'; ctx.fillRect(-700, -700, W + 1400, H + 1400); stars(ctx, 0.5, 71, 1900);
    const p = ease(s.push), x1 = lerp(-60, 420, p), x2 = lerp(1140, 660, p);
    const cloud = (x, col, seed) => { const r = mulberry(seed); for (let i = 0; i < 14; i++) { const cx = x + (r() - 0.5) * 360, cy = 720 + (r() - 0.5) * 380; bloom(ctx, cx + Math.sin(t + i) * 10, cy, 140 + r() * 120, col, 0.28); } };
    cloud(x1, '#B06CF0', 4); cloud(x2, '#F06CA8', 8);
    if (s.hit > 0) { bloom(ctx, 540, 720, 420, '#FF9CC8', 0.6 * s.hit); }
    // new stars popping
    const r = mulberry(13);
    for (let i = 0; i < 40; i++) { const bx = 540 + (r() - 0.5) * 520, by = 720 + (r() - 0.5) * 460, t0 = r(); const a = clamp((s.born - t0) * 5);
      if (a <= 0) continue; bloom(ctx, bx, by, 40, C.cyan, 0.6 * a); ctx.fillStyle = '#EAF9FF'; ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(bx, by, 5 + 3 * Math.sin(t * 6 + i), 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
    ctx.restore();
  }

  // ---------- one big ball ----------
  function ball(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 960);
    ctx.fillStyle = '#04070E'; ctx.fillRect(-700, -700, W + 1400, H + 1400); stars(ctx, 0.5, 81, 1900);
    const m = ease(s.merge);
    if (m < 1) { galaxy(ctx, lerp(380, 540, m), lerp(620, 720, m), 220, t * 0.2, 0.7, 1 - m, { angle: 0.3 }); galaxy(ctx, lerp(700, 540, m), lerp(820, 720, m), 200, -t * 0.2, 0.55, 1 - m, { angle: -0.6, arm: '#C8B8FF' }); }
    if (m > 0) {
      ctx.save(); ctx.globalAlpha = m; ctx.translate(540, 720); ctx.scale(1, 0.78);
      bloom(ctx, 0, 0, 480, '#FFD9A8', 0.55); bloom(ctx, 0, 0, 200, '#FFF1DC', 0.8);
      const r = mulberry(17); ctx.fillStyle = '#FFEBD0';
      for (let i = 0; i < 520; i++) { const rad = Math.pow(r(), 1.6) * 360, an = r() * 7; ctx.globalAlpha = m * (0.3 + r() * 0.6) * (1 - rad / 420); ctx.beginPath(); ctx.arc(Math.cos(an) * rad, Math.sin(an) * rad, 1 + r() * 2.5, 0, 7); ctx.fill(); }
      ctx.restore();
    }
    ctx.restore();
  }

  function draw(ctx, t) {
    const fade = (a, b) => seg(t, a - 0.4, a + 0.1) * (1 - seg(t, b - 0.4, b + 0.1));
    const sToday = L(1), sTop = L(3), sSky = L(6), sStream = L(7), sGas = L(9), sBall = L(10);
    // 1. desert, galaxy swells
    const g0 = seg(t, 0.1, E('fills') + 0.8);
    if (t < sToday + 0.1) desert(ctx, t, { z: lerp(1.0, 1.05, seg(t, 0, sToday)), glow: 0.5 * g0, rim: mix(C.cyan, '#C8B8FF', g0), draw: c => galaxy(c, 600, 520, lerp(300, 720, ease(g0)), t * 0.03, 0.42, g0, { angle: -0.35 }) });
    // 2. tonight's sky: smudge + moon
    layerN(ctx, fade(sToday, sTop), c => desert(c, t, { z: lerp(1.0, 1.08, seg(t, sToday, sTop)), cy: 900, point: t > E('smudge'), draw: cc => {
      const ext = seg(t, E('wider') - 0.4, E('wider') + 0.3);
      moon(cc, 270, 520, 34, 1);
      // faint core smudge, then the true faint extent (about three Moon-widths across)
      cc.save(); cc.translate(700, 560); cc.rotate(-0.6); cc.scale(1, 0.32);
      bloom(cc, 0, 0, 60, '#DDE6FF', 0.6 + 0.2 * seg(t, E('smudge') - 0.3, E('smudge')));
      if (ext > 0) { bloom(cc, 0, 0, 240, '#C8B8FF', 0.25 * ext); cc.globalAlpha = ext; cc.strokeStyle = hexA(C.amber, 0.9); cc.lineWidth = 5; cc.setLineDash([16, 12]); cc.beginPath(); cc.ellipse(0, 0, 230, 230, 0, 0, 7); cc.stroke(); }
      cc.restore();
      txt(cc, 'ANDROMEDA', 720, 420, 34, '#C8B8FF', 'center', seg(t, E('andromeda') - 0.3, E('andromeda')));
      txt(cc, 'MOON', 270, 610, 30, '#F4EBD8', 'center', seg(t, E('moon') - 0.4, E('moon')));
    } }), 0);
    // 3. top view + coin
    layerN(ctx, fade(sTop, sSky), c => { topView(c, t, { z: lerp(1.1, 1.0, out(seg(t, sTop - 0.4, sTop + 2))), close: ease(seg(t, E('heading'), E('milky') + 1.0)), arrow: seg(t, E('heading') - 0.2, E('heading') + 0.5) * (1 - seg(t, E('milky') + 0.6, E('milky') + 1)), sun: seg(t, E('milky') - 0.3, E('milky') + 0.2) });
      coin(c, t, seg(t, E('odds') - 0.5, E('odds')) * (1 - seg(t, sSky - 0.6, sSky - 0.3)), seg(t, E('odds') - 0.3, E('coin') + 0.9)); }, 1);
    // 4. the giant tilted spiral
    const g1 = seg(t, sSky - 0.3, E('spiral') + 0.6);
    layerN(ctx, fade(sSky, sStream), c => desert(c, t, { z: lerp(1.12, 1.0, out(seg(t, sSky - 0.4, sStream))), glow: 0.8, rim: '#C8B8FF', point: true, mood: 'smile',
      draw: cc => galaxy(cc, 560, 540, lerp(500, 900, ease(g1)), t * 0.02, lerp(0.5, 0.36, seg(t, E('tilted') - 0.3, E('tilted') + 0.8)), 1, { angle: lerp(-0.2, -0.55, seg(t, E('tilted') - 0.3, E('tilted') + 0.8)), arm: '#C8B8FF' }) }), 2);
    // 5. streams of stars
    layerN(ctx, fade(sStream, sGas), c => streams(c, t, { z: lerp(1.08, 1.0, out(seg(t, sStream - 0.4, sGas))), gap: seg(t, E('gaps') - 0.3, E('gaps') + 0.2) }), 3);
    // 6. gas
    layerN(ctx, fade(sGas, sBall), c => gas(c, t, { z: lerp(1.05, 1.0, out(seg(t, sGas - 0.4, sBall))), push: seg(t, sGas - 0.2, E('crash') + 0.6), hit: seg(t, E('crash'), E('crash') + 0.5), born: seg(t, E('new') - 0.3, sBall - 0.2) }), 4);
    // 7. one ball
    layerN(ctx, seg(t, sBall - 0.4, sBall + 0.1), c => ball(c, t, { z: lerp(1.0, 1.1, seg(t, sBall, TL.duration)), merge: seg(t, E('blend') - 0.6, E('ball') + 0.6) }), 5);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (kk, a) => a * (1 - seg(t, L(kk) - 0.25, L(kk)));
    const onE = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = e => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'A WHOLE GALAXY', '#C8B8FF', off(1, onE('galaxy')), 48);
    badge(ctx, 540, 1460, '2.5 MILLION LIGHT-YEARS', C.cyan, off(2, onE('million')), 40);
    badge(ctx, 540, 1460, 'FAINT SMUDGE', C.white, onE('smudge') * till('wider'), 48);
    badge(ctx, 540, 1460, 'WIDER THAN THE MOON', C.amber, off(3, onE('wider')), 44);
    badge(ctx, 540, 1460, '100 KM A SECOND', C.amber, off(4, onE('hundred')), 46);
    badge(ctx, 540, 1460, '4 TO 5 BILLION YEARS', C.cyan, off(5, onE('billion')), 42);
    badge(ctx, 540, 1460, 'A COIN TOSS', C.amber, off(6, onE('coin')), 50);
    badge(ctx, 540, 1460, 'GIANT SPIRAL', '#C8B8FF', off(7, onE('spiral')), 50);
    badge(ctx, 540, 1460, 'ALMOST NEVER', C.cyan, off(8, onE('never')), 50);
    badge(ctx, 540, 1460, 'HUGE GAPS', C.amber, off(9, onE('gaps')), 52);
    badge(ctx, 540, 1460, 'GAS CLOUDS CRASH', '#F06CA8', onE('crash') * till('new'), 46);
    badge(ctx, 540, 1460, 'MILLIONS OF NEW STARS', C.cyan, off(10, onE('new')), 42);
    badge(ctx, 540, 1460, 'ONE BALL OF STARS', C.amber, onE('ball'), 46);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
