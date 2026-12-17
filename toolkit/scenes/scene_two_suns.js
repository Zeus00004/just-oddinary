// Scene module: "Imagine a planet with two suns" — sets: alien desert at dusk (two suns, two shadows) → dawn sky arc (rise together, chase, eclipse) → space (Kepler-16b, a cold gas giant, more two-sun systems) → desert double sunset.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Imagine two suns', 'Orange + red', 'Two shadows', 'Suns that chase', 'A sun eclipse', 'Not just fiction',
    'A real one: 2011', 'Cold gas giant', 'More keep turning up', 'Somewhere, right now'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const ORANGE = '#FF9A3C', RED = '#E8503C', HOR = 900, FEET = [400, 1085];

  function sun(ctx, x, y, r, col, a = 1, glow = 1) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    bloom(ctx, x, y, r * 5.5, col, 0.5 * glow); bloom(ctx, x, y, r * 2.2, '#FFE2B0', 0.35 * glow);
    const g = ctx.createRadialGradient(x - r * 0.25, y - r * 0.25, r * 0.1, x, y, r);
    g.addColorStop(0, '#FFF1D6'); g.addColorStop(0.55, mix(col, '#FFF1D6', 0.35)); g.addColorStop(1, col);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore();
  }
  const STARS = (() => { const r = mulberry(19); return Array.from({ length: 120 }, () => [r() * W, r() * H, 0.8 + r() * 1.8, r() * 6]); })();
  function stars(ctx, t, a, ymax = H) {
    if (a <= 0) return;
    for (const [x, y, s, p] of STARS) { if (y > ymax) continue; ctx.globalAlpha = a * (0.45 + 0.35 * Math.sin(t * 1.3 + p)); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, s, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  function mesas(ctx, base, col) {
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-600, base);
    const pts = [[-200, base], [-120, base - 90], [60, base - 96], [110, base - 30], [300, base - 22], [360, base - 140], [520, base - 146], [560, base - 60], [760, base - 50], [800, base], [1700, base]];
    for (const p of pts) ctx.lineTo(...p); ctx.lineTo(1700, base + 300); ctx.lineTo(-600, base + 300); ctx.fill();
  }
  function shadow(ctx, from, to, w0, w1, col, a) {
    if (a <= 0) return;
    const an = Math.atan2(to[1] - from[1], to[0] - from[0]) + Math.PI / 2;
    const ex = to[0] * a + from[0] * (1 - a), ey = to[1] * a + from[1] * (1 - a);
    ctx.save(); ctx.fillStyle = col; ctx.beginPath();
    ctx.moveTo(from[0] + Math.cos(an) * w0, from[1] + Math.sin(an) * w0); ctx.lineTo(ex + Math.cos(an) * w1, ey + Math.sin(an) * w1);
    ctx.lineTo(ex - Math.cos(an) * w1, ey - Math.sin(an) * w1); ctx.lineTo(from[0] - Math.cos(an) * w0, from[1] - Math.sin(an) * w0); ctx.closePath();
    ctx.filter = 'blur(3px)'; ctx.fill(); ctx.restore();
    // head blob at the end
    ctx.save(); ctx.fillStyle = col; ctx.filter = 'blur(3px)'; ctx.beginPath(); ctx.arc(ex, ey, w1 * 1.25, 0, 7); ctx.fill(); ctx.restore();
  }

  // ---------- set A: desert at dusk ----------
  function desert(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860, s.px || 0, -100);
    const k = s.sunK;
    const g = ctx.createLinearGradient(0, -300, 0, HOR);
    g.addColorStop(0, '#0B1426'); g.addColorStop(0.45, mix('#2A2350', '#1C1838', k)); g.addColorStop(0.8, mix('#8A3E4A', '#6A2E40', k)); g.addColorStop(1, mix('#F2A04C', '#E0663A', k));
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, HOR + 600);
    stars(ctx, t, 0.25 + 0.45 * k, 620);
    const oy = lerp(640, 862, k), ry = lerp(690, 884, k);
    sun(ctx, 700, oy, 78, ORANGE, 1, 1);
    sun(ctx, 868, ry, 46, RED, 1, 0.9);
    mesas(ctx, HOR, mix('#2A1A2C', '#1A1222', k));
    // ground
    const gg = ctx.createLinearGradient(0, HOR, 0, 1500); gg.addColorStop(0, mix('#B0603E', '#8A4436', k)); gg.addColorStop(0.22, mix('#7A4236', '#5E3230', k)); gg.addColorStop(0.5, '#2E1C26'); gg.addColorStop(1, '#120D16');
    ctx.fillStyle = gg; ctx.fillRect(-600, HOR, W + 1200, 1400);
    // glow line on horizon
    bloom(ctx, 760, HOR, 420, ORANGE, 0.25 * (1 - 0.4 * k));
    // dunes ripples
    ctx.strokeStyle = 'rgba(242,178,92,0.10)'; ctx.lineWidth = 3;
    for (let i = 0; i < 7; i++) { const y = HOR + 40 + i * i * 9; ctx.beginPath(); ctx.moveTo(-100, y); ctx.bezierCurveTo(300, y - 18, 700, y + 18, 1200, y - 6); ctx.stroke(); }
    // rocks
    [[160, 1000, 40], [880, 1060, 60], [700, 960, 24]].forEach(([x, y, r]) => { ctx.fillStyle = '#1A1119'; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.55, 0, Math.PI, 0); ctx.fill(); ctx.strokeStyle = hexA(ORANGE, 0.5); ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.55, 0, 1.2 * Math.PI, 1.9 * Math.PI); ctx.stroke(); });
    // two shadows: from the orange sun (tinted red by the other sun) and from the red sun (fainter)
    const fp = s.sit ? [FEET[0] + 30, FEET[1]] : FEET;
    shadow(ctx, fp, [30, 1030], 20, 42, 'rgba(26,4,10,0.85)', s.sh1);
    shadow(ctx, fp, [190, 935], 16, 28, 'rgba(46,14,6,0.6)', s.sh2);
    if (s.label > 0) {
      ctx.save(); ctx.globalAlpha = s.label; ctx.setLineDash([10, 10]); ctx.lineWidth = 3;
      ctx.strokeStyle = ORANGE; ctx.beginPath(); ctx.moveTo(700, oy + 40); ctx.lineTo(fp[0] + 20, fp[1] - 30); ctx.stroke();
      ctx.strokeStyle = RED; ctx.beginPath(); ctx.moveTo(860, ry + 30); ctx.lineTo(fp[0] + 20, fp[1] - 30); ctx.stroke(); ctx.restore();
    }
    figure(ctx, fp[0], fp[1], { s: 0.9, body: C.teal, rim: mix('#FFC27A', '#FF8A5A', k), rimSide: 1, t, look: s.look, mood: s.mood, pose: s.sit ? 'sit' : 'stand', face: 1,
      armL: [110, 95], armR: s.point ? [-35, -45] : (s.sit ? [40, 100] : [70, 85]) });
    ctx.restore();
  }

  // ---------- set B: dawn sky arc (rise together, chase, eclipse) ----------
  const ARC = [540, 1000], AR = 470;
  const onArc = th => [ARC[0] + Math.cos(th * Math.PI / 180) * AR, ARC[1] - Math.sin(th * Math.PI / 180) * AR];
  function sky(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, s.cy, 0, s.py);
    const g = ctx.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#0E1730'); g.addColorStop(0.6, '#2B2A55'); g.addColorStop(1, '#B85A48');
    ctx.fillStyle = g; ctx.fillRect(-900, -900, W + 1800, 1900 + 900);
    stars(ctx, t, 0.35, 800);
    // dotted path
    ctx.save(); ctx.globalAlpha = 0.45 * s.path; ctx.strokeStyle = C.amber; ctx.lineWidth = 4; ctx.setLineDash([8, 16]); ctx.lineDashOffset = -t * 30;
    ctx.beginPath(); ctx.arc(ARC[0], ARC[1], AR, Math.PI, 2 * Math.PI); ctx.stroke(); ctx.restore();
    const po = onArc(s.thO), pr = onArc(s.thR);
    // orange first, red on top when it crosses in front
    sun(ctx, po[0], po[1], 62, ORANGE, 1, 1 - 0.5 * s.dim);
    sun(ctx, pr[0], pr[1] + s.rOff, 40, RED, 1, 1);
    // horizon + ground
    mesas(ctx, 1000, '#1C1426');
    const gg = ctx.createLinearGradient(0, 1000, 0, 1700); gg.addColorStop(0, '#3A2230'); gg.addColorStop(1, '#100C14');
    ctx.fillStyle = gg; ctx.fillRect(-900, 1000, W + 1800, 1400);
    figure(ctx, 540, 1160, { s: 0.6, body: C.teal, rim: '#FFC27A', rimSide: -1, t, look: s.look, mood: s.mood, armR: [70, 85] });
    ctx.restore();
    if (s.dim > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(4,6,14,${0.5 * s.dim})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  }

  // ---------- set D: space ----------
  const CEN = [540, 760];
  const planetAng = t => 1.1 + 0.16 * (t - 40);
  const planetPos = t => { const f = planetAng(t); return [CEN[0] + Math.cos(f) * 340, CEN[1] + Math.sin(f) * 130, Math.sin(f)]; };
  function gasGiant(ctx, x, y, r, t) {
    bloom(ctx, x, y, r * 3, C.cyan, 0.25);
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip();
    ctx.fillStyle = '#A9C9DA'; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    const bands = ['#86AFC6', '#C9DDE6', '#7AA2BC', '#B8D2DF', '#90B6CB'];
    bands.forEach((c, i) => { ctx.fillStyle = c; const yy = y - r + (i + 0.6) * r * 0.38; ctx.beginPath(); ctx.ellipse(x + Math.sin(t * 0.3 + i) * 4, yy, r * 1.2, r * 0.07 + (i % 2) * r * 0.05, 0, 0, 7); ctx.fill(); });
    // night side toward away from the stars (stars at centre-left)
    const sg = ctx.createLinearGradient(x - r, y, x + r, y); sg.addColorStop(0, 'rgba(5,9,16,0)'); sg.addColorStop(1, 'rgba(5,9,16,0.6)');
    ctx.fillStyle = sg; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip(); ctx.beginPath(); ctx.arc(x + r * 0.08, y + r * 0.04, r, 0, 7);
    ctx.strokeStyle = C.cyan; ctx.lineWidth = r * 0.07; ctx.shadowColor = C.cyan; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
  }
  function binary(ctx, x, y, t, sc, a = 1) {
    const f = t * 1.4;
    const o = [x + Math.cos(f) * 40 * sc, y + Math.sin(f) * 14 * sc], rd = [x - Math.cos(f) * 70 * sc, y - Math.sin(f) * 25 * sc];
    const order = Math.sin(f) > 0 ? [[rd, 22, RED], [o, 36, ORANGE]] : [[o, 36, ORANGE], [rd, 22, RED]];
    for (const [p, r, c] of order) sun(ctx, p[0], p[1], r * sc, c, a, 0.8);
  }
  function space(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, s.cy, 0, s.py);
    const g = ctx.createRadialGradient(540, 760, 50, 540, 760, 1300); g.addColorStop(0, '#1A1A38'); g.addColorStop(1, '#05070F');
    ctx.fillStyle = g; ctx.fillRect(-1600, -1600, W + 3200, H + 3200);
    stars(ctx, t, 0.8);
    const pp = planetPos(t);
    // orbit ring
    if (s.orbit > 0) {
      ctx.save(); ctx.globalAlpha = 0.5 * s.orbit; ctx.strokeStyle = C.cyan; ctx.lineWidth = 3; ctx.setLineDash([10, 12]);
      ctx.beginPath(); ctx.ellipse(CEN[0], CEN[1], 340, 130, 0, 0, Math.PI * 2 * out(s.orbit)); ctx.stroke(); ctx.restore();
    }
    const drawP = () => { if (s.planet > 0) { ctx.globalAlpha = s.planet; gasGiant(ctx, pp[0], pp[1], 46 * (0.9 + 0.1 * pp[2]), t); ctx.globalAlpha = 1; if (s.frost > 0) frost(ctx, pp[0], pp[1], 46, t, s.frost); } };
    if (pp[2] < 0) drawP();
    binary(ctx, CEN[0], CEN[1], t, 1, s.stars);
    if (pp[2] >= 0) drawP();
    ctx.restore();
    // more systems, screen space
    if (s.more > 0) {
      const SYS = [[230, 470, 0.5], [830, 520, 0.45], [210, 1040, 0.55], [820, 1020, 0.5], [560, 420, 0.38]];
      SYS.forEach(([x, y, sc], i) => {
        const a = seg(s.more, i * 0.12, i * 0.12 + 0.35); if (a <= 0) return;
        ctx.save(); ctx.globalAlpha = a * 0.5; ctx.strokeStyle = C.cyan; ctx.lineWidth = 2; ctx.setLineDash([6, 8]);
        ctx.beginPath(); ctx.ellipse(x, y, 230 * sc, 85 * sc, 0, 0, 7); ctx.stroke(); ctx.restore();
        binary(ctx, x, y, t + i * 1.7, sc, a);
        const f = t * 0.5 + i * 2; ctx.globalAlpha = a; gasGiant(ctx, x + Math.cos(f) * 230 * sc, y + Math.sin(f) * 85 * sc, 34 * sc, t); ctx.globalAlpha = 1;
      });
    }
  }
  function frost(ctx, x, y, r, t, a) {
    const rnd = mulberry(5);
    for (let i = 0; i < 18; i++) {
      const an = rnd() * 7, d = r * (1.15 + rnd() * 0.5), tw = 0.5 + 0.5 * Math.sin(t * 3 + i);
      const px = x + Math.cos(an) * d, py = y + Math.sin(an) * d;
      ctx.save(); ctx.globalAlpha = a * tw; ctx.strokeStyle = '#DFF6FF'; ctx.lineWidth = 1.2; const l = 4 + rnd() * 4;
      ctx.beginPath(); ctx.moveTo(px - l, py); ctx.lineTo(px + l, py); ctx.moveTo(px, py - l); ctx.lineTo(px, py + l); ctx.stroke(); ctx.restore();
    }
  }

  function draw(ctx, t) {
    const aSky = seg(t, L(3) - 0.45, L(3) + 0.1) * (t < L(5) + 0.1 ? 1 : 0);
    const aSpace = seg(t, L(5) - 0.45, L(5) + 0.1) * (1 - seg(t, L(9) - 0.45, L(9) + 0.1));
    const late = t > L(8);
    const desS = late ? {
      z: lerp(1.04, 1.12, ease(seg(t, L(9), TL.duration))), px: 0, sunK: lerp(0.7, 1, ease(seg(t, L(9) - 0.5, TL.duration))),
      sh1: 1, sh2: 1, label: 0, look: 0.6, mood: 'smile', sit: true, point: false
    } : {
      z: lerp(1.0, 1.07, ease(seg(t, 0, L(3)))) + 0.04 * ease(seg(t, E('shadows') - 0.3, E('shadows') + 0.8)), px: Math.sin(t * 0.3) * 10 - 40 * ease(seg(t, E('shadows') - 0.3, E('shadows') + 0.8)),
      sunK: 0.6 * ease(seg(t, E('sinking') - 0.3, L(3))),
      sh1: ease(seg(t, E('shadows') - 0.3, E('shadows') + 0.6)), sh2: ease(seg(t, E('different') - 0.3, E('different') + 0.6)),
      label: seg(t, E('different') - 0.1, E('different') + 0.4) * (1 - seg(t, L(3) - 0.6, L(3) - 0.3)),
      look: t < E('shadows') - 0.3 ? 0.6 : -0.7, mood: t < E('two') ? 'flat' : (t < E('shadows') ? 'o' : 'smile'), sit: false,
      point: t > E('orange') - 0.2 && t < E('shadows') - 0.3
    };
    if (aSky < 1 && aSpace < 1) desert(ctx, t, desS);

    // sky arc: rise together, then chase, then eclipse (zoomed in)
    const rise = ease(seg(t, L(3) - 0.2, E('chase') - 0.2)), chase = ease(seg(t, E('chase') - 0.2, L(4) - 0.2));
    const thO = lerp(180, 150, rise) - 40 * chase, thR = lerp(180, 150, rise) - 8 * chase;
    const ecl = ease(seg(t, E('slide') - 0.3, E('dim') + 0.2));
    const zoomIn = ease(seg(t, L(4) - 0.5, E('slide')));
    const po = onArc(110);
    layer(ctx, aSky, c => sky(c, t, {
      z: lerp(1.0, 1.9, zoomIn), cx: lerp(540, po[0], zoomIn), cy: lerp(860, po[1], zoomIn), py: lerp(-100, -220, zoomIn),
      path: seg(t, L(3) - 0.2, L(3) + 0.6), thO, thR: lerp(thR, 110.5, ecl), rOff: lerp(0, 6, ecl), dim: seg(t, E('dim') - 0.4, E('dim') + 0.4),
      look: -0.4, mood: t > E('dim') - 0.2 ? 'o' : 'flat'
    }));

    // space
    const pp = planetPos(clamp(t, L(7), L(8)));
    const zin = ease(seg(t, E('cold') - 0.6, E('cold') + 0.4)) * (1 - ease(seg(t, L(8) - 0.3, E('more') + 0.2)));
    const zout = ease(seg(t, L(8) - 0.3, E('more') + 0.4));
    layer(ctx, aSpace, c => space(c, t, {
      z: lerp(lerp(0.95, 1.05, ease(seg(t, L(5), L(7)))), 2.6, zin) * lerp(1, 0.55 / 1.05, zout), cx: lerp(540, pp[0], zin), cy: lerp(760, pp[1], zin), py: -200 + 100 * zin,
      stars: seg(t, L(5) - 0.2, L(5) + 0.6), orbit: seg(t, E('planet') - 0.3, E('planet') + 1.2), planet: seg(t, E('planet') - 0.2, E('planet') + 0.4),
      frost: seg(t, E('cold'), E('cold') + 0.6) * (1 - zout), more: seg(t, E('more') - 0.2, E('turned') + 1.0)
    }));

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    badge(ctx, 560, 470, 'ORANGE', ORANGE, off(2, on('orange')), 46);
    badge(ctx, 800, 600, 'RED', RED, off(2, on('red')), 46);
    badge(ctx, 330, 520, 'TWO SHADOWS', C.amber, off(3, on('shadows')), 44);
    badge(ctx, 540, 520, 'TOGETHER', C.amber, on('together') * (1 - seg(t, E('chase') - 0.3, E('chase') - 0.1)), 46);
    badge(ctx, 540, 520, 'THE CHASE', C.coral, off(4, on('chase')), 46);
    badge(ctx, 540, 1060, 'DAYLIGHT DIMS', C.cyan, off(5, on('dim', 0.3)), 44);
    badge(ctx, 540, 1060, 'NOT FICTION', C.cyan, off(6, on('fiction', 0.3)), 46);
    badge(ctx, 260, 470, '2011', C.amber, off(7, on('y2011')), 52);
    badge(ctx, 540, 1060, 'TWO STARS', C.amber, off(7, on('stars')) * (1 - seg(t, E('kepler') - 0.35, E('kepler') - 0.15)), 44);
    badge(ctx, 540, 1060, 'KEPLER-16b', C.cyan, off(7, on('kepler')), 48);
    badge(ctx, 540, 1060, 'COLD GAS GIANT', C.cyan, off(8, on('cold')), 46);
    badge(ctx, 540, 1060, 'MORE TWO-SUN PLANETS', C.amber, off(9, on('more')), 40);
    badge(ctx, 540, 520, 'RIGHT NOW', C.amber, on('now', 0.3), 46);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
