// Scene module: "Imagine Earth had rings like Saturn" — sets: night ground view where the ring changes with latitude ↔ globe with rings (shadow, rocket).
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Earth with rings', 'Above the equator', 'Where you live', 'At the equator', 'Mid-latitudes', 'Near the poles', 'Ring-light', 'A shadow', 'Ring-shadow winter', 'Dodging rocks', 'Not forever', 'Imagine the view'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const HZ = 1050, FEET = 1160;
  const RING = '#E9DCC0';
  const STARS = (() => { const r = mulberry(41); return Array.from({ length: 170 }, () => [r() * W * 1.4 - W * 0.2, 140 + r() * 900, 0.8 + r() * 2, r() * 6]); })();
  const BANDS = [[0.0, 0.2, 0.45], [0.3, 0.64, 0.95], [0.74, 1.0, 0.7]];   // [from, to, brightness] across the ring's width

  // ring arch in the sky: centre (cx, cy), radii rx/ry for the inner edge, width w
  function arch(c, cx, cy, rx, ry, w, a, t) {
    if (a <= 0) return;
    c.save(); c.beginPath(); c.rect(-800, -800, W + 1600, HZ + 800); c.clip();
    for (const [f0, f1, b] of BANDS) {
      const mid = w * (f0 + f1) / 2, lw = w * (f1 - f0);
      c.globalAlpha = a * b; c.strokeStyle = RING; c.lineWidth = lw; c.shadowColor = '#FFE6B0'; c.shadowBlur = 14;
      c.beginPath(); c.ellipse(cx, cy, rx + mid, ry + mid * ry / rx, 0, Math.PI, 2 * Math.PI); c.stroke();
    }
    // sparkle
    c.shadowBlur = 0; c.globalAlpha = a;
    for (let k = 0; k < 40; k++) { const an = Math.PI + (k / 40) * Math.PI, o = w * ((k * 0.37) % 1); const x = cx + Math.cos(an) * (rx + o), y = cy + Math.sin(an) * (ry + o * ry / rx); c.fillStyle = hexA(C.white, 0.4 + 0.4 * Math.sin(t * 2 + k)); c.fillRect(x, y, 3, 3); }
    c.restore();
  }

  function palm(c, x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s); c.strokeStyle = '#0A121E'; c.fillStyle = '#0A121E'; c.lineWidth = 16; c.lineCap = 'round';
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(20, -150, -10, -300); c.stroke();
    for (let k = 0; k < 6; k++) { const an = -Math.PI / 2 + (k - 2.5) * 0.55; c.beginPath(); c.moveTo(-10, -300); c.quadraticCurveTo(-10 + Math.cos(an) * 90, -300 + Math.sin(an) * 90 - 30, -10 + Math.cos(an) * 170, -300 + Math.sin(an) * 140 + 40); c.lineWidth = 10; c.stroke(); }
    c.restore();
  }

  // ---------- ground view ----------
  function ground(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900, s.px || 0, 0);
    const shade = s.shade || 0, lit = s.lit || 0, snow = s.snow || 0;
    const g = ctx.createLinearGradient(0, 100, 0, HZ);
    g.addColorStop(0, mix('#07101F', '#03060C', shade)); g.addColorStop(1, mix(mix('#1A2A46', '#26384F', lit), '#080E1A', shade));
    ctx.fillStyle = g; ctx.fillRect(-800, -800, W + 1600, HZ + 800);
    for (const [x, y, r, p] of STARS) { ctx.globalAlpha = (0.35 + 0.45 * Math.sin(t * 1.3 + p)) * (1 - 0.6 * lit); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    // ring: edge-on line (equator) or arch (elsewhere)
    const lat = s.lat;
    const edge = 1 - seg(lat, 0.12, 0.3);
    if (edge > 0) {
      ctx.save(); ctx.globalAlpha = edge * s.ring;
      const gl = ctx.createLinearGradient(0, HZ, 0, 100); gl.addColorStop(0, hexA(RING, 0.6)); gl.addColorStop(1, hexA(RING, 1));
      ctx.strokeStyle = gl; ctx.shadowColor = '#FFE6B0'; ctx.shadowBlur = 24;
      ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(540, HZ); ctx.lineTo(540, -200); ctx.stroke();
      ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(530, HZ); ctx.lineTo(522, -200); ctx.stroke();
      ctx.restore();
    }
    if (lat > 0.12) {
      const k = seg(lat, 0.12, 0.5), sink = seg(lat, 0.5, 1);
      const rx = lerp(200, 400, k), ry = lerp(1200, 620, k) - sink * 260, w = lerp(10, 110, k) * (1 - 0.5 * sink);
      const cy = HZ + 40 + sink * 900;
      arch(ctx, 540, cy, rx, ry, w, (1 - edge) * s.ring * (1 - 0.4 * shade), t);
    }
    if (lit > 0) bloom(ctx, 540, 500, 900, '#FFE6B0', 0.18 * lit);
    // hills
    ctx.fillStyle = mix(mix('#101C2E', '#3A4A62', snow), '#060A12', shade); ctx.beginPath(); ctx.moveTo(-800, HZ + 10);
    for (let x = -800; x <= 1900; x += 50) ctx.lineTo(x, HZ - 20 - Math.abs(Math.sin(x * 0.004)) * 70 - Math.sin(x * 0.013) * 15);
    ctx.lineTo(1900, HZ + 60); ctx.lineTo(-800, HZ + 60); ctx.fill();
    // ground
    const gg = ctx.createLinearGradient(0, HZ, 0, 1600);
    gg.addColorStop(0, mix(mix(mix('#16263B', '#1B3A3A', s.tropic || 0), '#4E6382', snow), '#05080E', shade));
    gg.addColorStop(1, mix(mix('#0A1220', '#22324A', snow), '#030509', shade));
    ctx.fillStyle = gg; ctx.fillRect(-800, HZ + 20, W + 1600, 1200);
    if (lit > 0) { ctx.fillStyle = hexA('#FFE6B0', 0.10 * lit); ctx.fillRect(-800, HZ + 20, W + 1600, 1200); }
    if (s.tropic > 0) { ctx.globalAlpha = s.tropic; palm(ctx, 120, HZ + 60, 1.1); palm(ctx, 950, HZ + 40, 0.8); ctx.globalAlpha = 1; }
    if (snow > 0) { const r = mulberry(8); ctx.globalAlpha = snow; for (let k = 0; k < 40; k++) { ctx.fillStyle = hexA(C.white, 0.5 * r()); ctx.beginPath(); ctx.arc(r() * W, (r() * 800 + t * 40 * (0.5 + r())) % 1000 + 100, 2 + r() * 2, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
    // house
    if (s.house > 0) {
      ctx.globalAlpha = s.house;
      ctx.fillStyle = '#1C2A40'; ctx.fillRect(700, 860, 300, 260); ctx.beginPath(); ctx.moveTo(680, 870); ctx.lineTo(850, 740); ctx.lineTo(1020, 870); ctx.fill();
      ctx.fillStyle = hexA('#FFD9A0', 0.9); ctx.fillRect(760, 960, 80, 160); bloom(ctx, 800, 1040, 260, C.amber, 0.4);
      ctx.fillStyle = hexA(C.amber, 0.7); ctx.fillRect(880, 940, 70, 60);
      ctx.globalAlpha = 1;
    }
    // shadow band sweeping across
    if (s.sweep > 0) {
      const x = lerp(1400, -200, s.sweep);
      const sg = ctx.createLinearGradient(x - 500, 0, x + 300, 0); sg.addColorStop(0, 'rgba(2,4,8,0)'); sg.addColorStop(0.5, 'rgba(2,4,8,0.6)'); sg.addColorStop(1, 'rgba(2,4,8,0.15)');
      ctx.fillStyle = sg; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    }
    if (s.who) s.who(ctx);
    if (shade > 0) { ctx.fillStyle = `rgba(2,4,8,${0.35 * shade})`; ctx.fillRect(-800, -800, W + 1600, H + 1600); }
    ctx.restore();
  }

  // ---------- globe view ----------
  const G = [540, 760], GR = 230, TILT = -0.38;
  const PARTS = (() => { const r = mulberry(13); return Array.from({ length: 260 }, () => [r() * Math.PI * 2, 1.45 + r() * 0.95, 1 + r() * 2.5, r()]); })();
  function ringHalf(c, back, a, fade, t) {
    c.save(); c.translate(G[0], G[1]); c.rotate(TILT);
    const ry = 0.2;
    for (const [f0, f1, b] of BANDS) {
      const r0 = GR * (1.45 + f0 * 0.95), r1 = GR * (1.45 + f1 * 0.95);
      c.globalAlpha = a * b * fade * 0.85; c.strokeStyle = RING; c.lineWidth = (r1 - r0) * ry * 1.0;
      c.beginPath(); c.ellipse(0, 0, (r0 + r1) / 2, (r0 + r1) / 2 * ry, 0, back ? Math.PI : 0, back ? 2 * Math.PI : Math.PI); c.stroke();
    }
    c.globalAlpha = a;
    for (const [an0, rr_, sz, p] of PARTS) {
      const an = an0 + t * 0.05 / rr_;
      const s = Math.sin(an); if ((s < 0) !== back) continue;
      const fall = (1 - fade) * p; const R = GR * lerp(rr_, 1.0, fall);
      c.fillStyle = hexA(C.white, (0.3 + 0.5 * p) * (fade + (1 - fade) * 0.6)); c.fillRect(Math.cos(an) * R, s * R * ry, sz, sz);
    }
    c.restore();
  }
  function globe(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, G[0], G[1] + 60, 0, 0);
    ctx.fillStyle = '#050A14'; ctx.fillRect(-800, -800, W + 1600, H + 1600);
    for (const [x, y, r, p] of STARS) { ctx.globalAlpha = 0.35 + 0.4 * Math.sin(t + p); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y + 200, r * 0.8, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    bloom(ctx, -100, 500, 600, C.amber, 0.25);   // the Sun off to the left
    ringHalf(ctx, true, s.ring, s.fade, t);
    // planet
    const eg = ctx.createRadialGradient(G[0] - 90, G[1] - 60, 20, G[0], G[1], GR);
    eg.addColorStop(0, '#3F86B8'); eg.addColorStop(0.7, '#1C4670'); eg.addColorStop(1, '#0E2440');
    ctx.beginPath(); ctx.arc(G[0], G[1], GR, 0, 7); ctx.fillStyle = eg; ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(G[0], G[1], GR, 0, 7); ctx.clip();
    ctx.translate(G[0], G[1]); ctx.rotate(TILT);
    ctx.fillStyle = hexA(C.teal, 0.75);
    [[-60, -90, 70, 40], [50, -40, 60, 70], [-100, 60, 50, 40], [80, 110, 70, 30]].forEach(([x, y, a, b]) => { ctx.beginPath(); ctx.ellipse(x + Math.sin(t * 0.1) * 6, y, a, b, 0.4, 0, 7); ctx.fill(); });
    ctx.fillStyle = hexA(C.white, 0.75); ctx.beginPath(); ctx.ellipse(0, -GR + 10, 120, 32, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, GR - 10, 120, 32, 0, 0, 7); ctx.fill();
    // equator line
    if (s.eq > 0) { ctx.strokeStyle = hexA(C.cyan, 0.9 * s.eq); ctx.lineWidth = 4; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.ellipse(0, 0, GR, GR * 0.2, 0, 0, Math.PI); ctx.stroke(); ctx.setLineDash([]); }
    // ring shadow band on the winter half (lower hemisphere here)
    if (s.shadow > 0) {
      ctx.fillStyle = `rgba(2,4,10,${0.85 * s.shadow})`;
      ctx.beginPath(); ctx.ellipse(-30, 100, GR * 1.2, 40, -0.05, 0, 7); ctx.fill();
      ctx.strokeStyle = hexA(C.coral, 0.8 * s.shadow); ctx.lineWidth = 4; ctx.setLineDash([10, 8]); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = `rgba(2,4,10,${0.35 * s.shadow})`; ctx.beginPath(); ctx.ellipse(-30, 95, GR * 1.3, 80, -0.05, 0, 7); ctx.fill();
    }
    ctx.restore();
    // night side
    ctx.save(); ctx.beginPath(); ctx.arc(G[0], G[1], GR, 0, 7); ctx.clip();
    const ng = ctx.createLinearGradient(G[0] - GR, 0, G[0] + GR, 0); ng.addColorStop(0, 'rgba(2,4,10,0)'); ng.addColorStop(0.55, 'rgba(2,4,10,0.15)'); ng.addColorStop(1, 'rgba(2,4,10,0.75)');
    ctx.fillStyle = ng; ctx.fillRect(G[0] - GR, G[1] - GR, GR * 2, GR * 2); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(G[0], G[1], GR, 0, 7); ctx.strokeStyle = C.cyan; ctx.lineWidth = 5; ctx.shadowColor = C.cyan; ctx.shadowBlur = 16; ctx.globalAlpha = 0.6; ctx.stroke(); ctx.restore();
    // pin travelling north
    if (s.pin > 0) {
      const latA = s.pinLat * 1.2;   // radians from equator
      const px = G[0] + Math.sin(TILT) * -Math.sin(latA) * GR * 0.98 + Math.cos(TILT) * 0, py = G[1] - Math.cos(TILT) * Math.sin(latA) * GR * 0.98;
      ctx.globalAlpha = s.pin; bloom(ctx, px, py, 70, C.coral, 0.6);
      ctx.fillStyle = C.coral; ctx.beginPath(); ctx.arc(px, py - 26, 18, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(px - 14, py - 18); ctx.lineTo(px, py); ctx.lineTo(px + 14, py - 18); ctx.fill();
      ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(px, py - 26, 7, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    }
    ringHalf(ctx, false, s.ring, s.fade, t);
    // rocket dodging through
    if (s.rocket > 0 && s.rocket < 1) {
      const p = s.rocket;
      const x = G[0] + 140 + p * 320 + Math.sin(p * 18) * 30 * seg(p, 0.25, 0.75), y = G[1] - 180 - p * 560;
      const ang = Math.atan2(-560, 320 + Math.cos(p * 18) * 18 * 30 * seg(p, 0.25, 0.75));
      ctx.save(); ctx.translate(x, y); ctx.rotate(ang + Math.PI / 2); ctx.scale(1.5, 1.5);
      bloom(ctx, 0, 50, 80, C.amber, 0.7);
      ctx.fillStyle = C.amber; ctx.beginPath(); ctx.moveTo(-10, 30); ctx.lineTo(0, 70 + Math.sin(t * 40) * 8); ctx.lineTo(10, 30); ctx.fill();
      rr(ctx, -14, -40, 28, 74, 12); ctx.fillStyle = C.white; ctx.fill(); ctx.fillStyle = C.coral; ctx.beginPath(); ctx.moveTo(-14, -26); ctx.lineTo(0, -56); ctx.lineTo(14, -26); ctx.fill();
      ctx.restore();
      // trail
      ctx.strokeStyle = hexA(C.amber, 0.35); ctx.lineWidth = 5; ctx.beginPath();
      for (let q = 0; q <= p; q += 0.01) { const xx = G[0] + 140 + q * 320 + Math.sin(q * 18) * 30 * seg(q, 0.25, 0.75), yy = G[1] - 180 - q * 560; q ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
      ctx.stroke();
      // nearby rocks
      const r = mulberry(77); for (let k = 0; k < 10; k++) { const rx = G[0] + 120 + r() * 380, ry = G[1] - 260 - r() * 260; ctx.fillStyle = hexA('#B8A78A', 0.9); ctx.beginPath(); ctx.arc(rx + Math.sin(t + k) * 6, ry, 6 + r() * 10, 0, 7); ctx.fill(); }
    }
    ctx.restore();
  }

  function draw(ctx, t) {
    // set switches: ground (0..L1), globe (L1..L3), ground (L3..L8), globe (L8..L11), ground (L11..)
    const cuts = [L(1) - 0.35, L(3) - 0.35, L(8) - 0.35, L(11) - 0.35];
    let i = 0; for (let k = 0; k < cuts.length; k++) if (t >= cuts[k]) i = k + 1;
    const a = i === 0 ? 1 : seg(t, cuts[i - 1], cuts[i - 1] + 0.5);
    const walk = c => {
      const p = seg(t, E('stepping') - 0.4, E('ring') + 0.4), x = lerp(800, 400, out(p));
      figure(c, x, FEET, { s: 1.0, body: C.coral, rim: '#FFE6B0', rimSide: 1, t, step: p < 1 ? t * 6 : 0, look: 0.2, headTilt: p >= 1 ? -10 : 0, mood: t > E('arches') - 0.3 ? 'o' : 'flat', armL: [110, 95], armR: p >= 1 ? [-30, -60] : [70, 85] });
    };
    const stand = (mood, look) => c => figure(c, 300, FEET, { s: 1.0, body: C.coral, rim: '#FFE6B0', rimSide: 1, t, look, headTilt: -10, mood, armL: [110, 95], armR: [70, 85] });
    const sit = c => figure(c, 330, FEET, { pose: 'sit', face: 1, s: 1.0, body: C.coral, rim: '#FFE6B0', rimSide: 1, t, look: 0.4, headTilt: -10, mood: 'smile', armL: [60, 20], armR: [50, 10] });
    const drawSet = (k, c) => {
      if (k === 0) ground(c, t, { z: lerp(1.0, 1.06, seg(t, 0, L(1))), lat: 0.5, ring: seg(t, E('ring') - 0.6, E('arches') + 0.6), house: 1, who: walk });
      if (k === 1) globe(c, t, { z: lerp(0.95, 1.05, seg(t, L(1), L(3))), ring: seg(t, E('saturn') - 0.4, E('saturn') + 0.6), fade: 1, eq: seg(t, E('equator') - 0.2, E('equator') + 0.3), pin: seg(t, E('live') - 0.3, E('live')), pinLat: ease(seg(t, E('live'), L(3) - 0.4)) });
      if (k === 2) {
        const lat = t < L(4) - 0.3 ? 0 : (t < L(5) - 0.3 ? lerp(0, 0.5, ease(seg(t, L(4) - 0.3, E('arch')))) : lerp(0.5, 1, ease(seg(t, L(5) - 0.3, E('vanish') + 0.3))));
        const night6 = t >= L(6) - 0.3;
        const latF = night6 ? lerp(lat, 0.5, ease(seg(t, L(6) - 0.3, L(6) + 0.3))) : lat;
        ground(c, t, {
          z: 1.02, px: Math.sin(t * 0.2) * 16, lat: latF, ring: 1,
          tropic: 1 - seg(t, L(4) - 0.3, L(4) + 0.3), snow: night6 ? 1 - seg(t, L(6) - 0.3, L(6) + 0.3) : seg(t, L(5) - 0.3, L(5) + 0.4),
          lit: seg(t, E('sunlight') - 0.3, E('moon') + 0.3) * (1 - seg(t, L(7), E('shadow') + 0.5)),
          sweep: seg(t, E('shadow') - 0.6, E('shadow') + 1.2), shade: seg(t, E('shadow') - 0.2, E('shadow') + 1.0),
          who: t < L(5) - 0.3 ? stand(t > E('line') ? 'o' : 'flat', 0.2) : (t < L(6) - 0.3 ? stand(t > E('vanish') ? 'sad' : 'flat', 0.3) : stand(t > L(7) ? 'o' : 'smile', 0.3))
        });
      }
      if (k === 3) globe(c, t, {
        z: lerp(1.0, 1.08, seg(t, L(8), L(11))), ring: 1, fade: 1 - 0.75 * ease(seg(t, E('forever') - 0.6, L(11))), eq: 0,
        shadow: seg(t, E('band') - 0.4, E('band') + 0.4) * (1 - seg(t, L(9) - 0.3, L(9))), pin: 0, pinLat: 0,
        rocket: seg(t, E('rocket') - 0.3, E('ice') + 1.2)
      });
      if (k === 4) ground(c, t, { z: lerp(1.0, 1.1, ease(seg(t, L(11), TL.duration))), lat: 0.5, ring: 1, lit: 0.5, house: 1, who: sit });
    };
    if (i > 0 && a < 1) drawSet(i - 1, ctx);
    layer(ctx, a, c => drawSet(i, c));
    const off = (k, x) => x * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    badge(ctx, 540, 420, 'A GIANT RING', C.amber, off(1, on('ring')), 46);
    badge(ctx, 540, 1150, 'LIKE SATURN', C.amber, off(2, on('saturn')), 44);
    badge(ctx, 760, 420, 'ABOVE THE EQUATOR', C.cyan, off(2, on('equator')), 38);
    badge(ctx, 540, 1150, 'WHERE YOU LIVE', C.coral, off(3, on('live')), 42);
    badge(ctx, 780, 470, 'EDGE-ON', C.cyan, off(4, on('edge')), 46);
    badge(ctx, 780, 580, 'STRAIGHT OVERHEAD', C.amber, off(4, on('overhead')), 36);
    badge(ctx, 540, 1110, 'HORIZON TO HORIZON', C.amber, off(5, on('horizon')), 38);
    badge(ctx, 720, 420, 'NEAR THE POLES', C.cyan, off(6, on('poles')), 40);
    badge(ctx, 720, 530, 'GONE', C.coral, off(6, on('vanish')), 46);
    badge(ctx, 720, 420, 'LIKE A SECOND MOON', C.amber, off(7, on('moon', 0.3)), 38);
    badge(ctx, 700, 420, 'SHADOW', C.coral, off(8, on('shadow')), 46);
    badge(ctx, 300, 420, 'WINTER', C.cyan, off(9, on('winter')), 46);
    badge(ctx, 540, 1100, 'RING SHADOW', C.coral, off(9, on('band')) * (1 - seg(t, E('darker') - 0.3, E('darker') - 0.1)), 42);
    badge(ctx, 540, 1100, 'EVEN DARKER', C.coral, off(9, on('darker')), 42);
    badge(ctx, 300, 1100, 'ICE AND ROCK', C.amber, off(10, on('ice')), 40);
    badge(ctx, 540, 1100, 'NOT FOREVER', C.coral, off(11, on('forever')), 44);
    badge(ctx, 620, 420, 'IMAGINE THE VIEW', C.amber, on('view', 0.3), 42);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
