// Scene module: "How a moon of Jupiter timed the speed of light" — sets: 1670s observatory terrace, Jupiter–Io orbit, Sun–Earth–Jupiter diagram.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Light takes time', 'Instant?', 'Timing Io', 'A moon like a clock', 'The clock drifted', 'Then: early', 'Distance, not the moon', 'Extra distance', 'Ten minutes late', "Huygens' number", 'Not bad at all'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const STARS = (() => { const r = mulberry(76); return Array.from({ length: 150 }, () => [r() * W * 1.4 - 200, r() * 1250, 0.8 + r() * 2, r() * 6]); })();
  function stars(ctx, t, a = 1) {
    for (const [x, y, r, p] of STARS) { ctx.globalAlpha = a * (0.35 + 0.5 * Math.sin(t * 1.3 + p) ** 2); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  function jupiter(ctx, x, y, r) {
    bloom(ctx, x, y, r * 4, C.amber, 0.3);
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip();
    ctx.fillStyle = '#D9A066'; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    const bands = ['#B97A48', '#E8C49A', '#A86A40', '#E2B88A', '#C08050'];
    bands.forEach((b, k) => { ctx.fillStyle = b; ctx.fillRect(x - r, y - r + (k + 0.5) * r * 0.36, 2 * r, r * 0.16); });
    ctx.fillStyle = 'rgba(10,15,25,0.35)'; ctx.beginPath(); ctx.arc(x + r * 0.35, y + r * 0.2, r, 0, 7); ctx.fill();
    ctx.restore();
  }
  function pocketClock(ctx, x, y, r, a, hand, col = C.amber) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    bloom(ctx, x, y, r * 2.4, col, 0.3);
    ctx.fillStyle = C.badge; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = r * 0.1; ctx.stroke();
    for (let k = 0; k < 12; k++) { const an = k * Math.PI / 6; ctx.fillStyle = hexA(C.white, 0.7); ctx.beginPath(); ctx.arc(x + Math.cos(an) * r * 0.78, y + Math.sin(an) * r * 0.78, r * 0.05, 0, 7); ctx.fill(); }
    ctx.strokeStyle = C.white; ctx.lineCap = 'round'; ctx.lineWidth = r * 0.08;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(hand - Math.PI / 2) * r * 0.65, y + Math.sin(hand - Math.PI / 2) * r * 0.65); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(hand / 12 - Math.PI / 2) * r * 0.42, y + Math.sin(hand / 12 - Math.PI / 2) * r * 0.42); ctx.stroke();
    ctx.restore();
  }

  // ---------- set A: observatory terrace ----------
  function terrace(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, s.cy);
    const g = ctx.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, '#060C1A'); g.addColorStop(1, '#16263B');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, 1800);
    stars(ctx, t);
    jupiter(ctx, 130, 440, 16);
    // distant hills
    ctx.fillStyle = '#0E1A2C'; ctx.beginPath(); ctx.moveTo(-600, 930); for (let x = -600; x <= 1700; x += 50) ctx.lineTo(x, 900 - Math.sin(x * 0.006) * 60 - Math.sin(x * 0.017) * 20); ctx.lineTo(1700, 1200); ctx.lineTo(-600, 1200); ctx.fill();
    // far lantern + beam (L1)
    if (s.lantern > 0) {
      ctx.save(); ctx.globalAlpha = s.lantern;
      const lx = 150, ly = 850;
      bloom(ctx, lx, ly, 120, C.amber, 0.7); ctx.fillStyle = '#FFE0A0'; ctx.beginPath(); ctx.arc(lx, ly, 8, 0, 7); ctx.fill();
      if (s.beam > 0) {
        const gr = ctx.createLinearGradient(lx, ly, 470, 900); gr.addColorStop(0, hexA(C.amber, 0.7 * s.beam)); gr.addColorStop(1, hexA(C.amber, 0.25 * s.beam));
        ctx.strokeStyle = gr; ctx.lineWidth = 10; ctx.shadowColor = C.amber; ctx.shadowBlur = 20; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(470, 900); ctx.stroke();
      }
      ctx.restore();
    }
    // observatory building (right)
    ctx.fillStyle = '#1C2A42'; ctx.fillRect(640, 640, 420, 420);
    ctx.beginPath(); ctx.arc(850, 640, 180, Math.PI, 0); ctx.fillStyle = '#26364E'; ctx.fill();
    ctx.fillStyle = '#0A1220'; ctx.fillRect(820, 470, 60, 170);
    for (const wx of [690, 950]) { ctx.fillStyle = hexA(C.amber, 0.75); rr(ctx, wx, 760, 60, 110, 30); ctx.fill(); bloom(ctx, wx + 30, 815, 120, C.amber, 0.3); }
    // terrace floor
    ctx.fillStyle = '#2A3A50'; ctx.fillRect(-600, 1060, W + 1200, 30); ctx.fillStyle = '#111C2E'; ctx.fillRect(-600, 1090, W + 1200, 900);
    // candle lantern on terrace
    bloom(ctx, 600, 1030, 260, C.amber, 0.35 + 0.05 * Math.sin(t * 7));
    ctx.fillStyle = '#3A2E24'; rr(ctx, 585, 1000, 30, 60, 6); ctx.fill(); ctx.fillStyle = '#FFD48A'; ctx.beginPath(); ctx.ellipse(600, 1018, 6, 10, 0, 0, 7); ctx.fill();
    // telescope: long tube on tripod aiming at Jupiter
    const pv = [380, 720], ang = Math.atan2(440 - pv[1], 130 - pv[0]);
    ctx.strokeStyle = '#0A0F18'; ctx.lineWidth = 10; for (const dx of [-60, 0, 60]) { ctx.beginPath(); ctx.moveTo(pv[0], pv[1]); ctx.lineTo(pv[0] + dx, 1062); ctx.stroke(); }
    ctx.save(); ctx.translate(pv[0], pv[1]); ctx.rotate(ang);
    rr(ctx, -90, -20, 330, 40, 14); ctx.fillStyle = '#6A4A2E'; ctx.fill(); ctx.fillStyle = C.amber; ctx.fillRect(-40, -18, 12, 36); ctx.fillRect(160, -18, 12, 36);
    ctx.restore();
    // astronomer at the eyepiece
    const f = figure(ctx, 500, 1062, { body: C.violet, rim: C.amber, rimSide: -1, t, look: -0.6, mood: s.mood || 'flat', s: 0.95,
      armL: [205, 215], armR: s.watch ? [80, -20] : [150, 200], headTilt: -10 });
    if (s.watch > 0) pocketClock(ctx, f.hand[0] + 6, f.hand[1] - 18, 30, s.watch, t * 2.4);
    ctx.restore();
  }
  // eyepiece inset: Jupiter, Io sliding into shadow
  function eyepiece(ctx, t, a, ioX) {
    if (a <= 0) return;
    const x = 720, y = 560, r = 175;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(lerp(0.85, 1, out(a)), lerp(0.85, 1, out(a))); ctx.translate(-x, -y);
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = '#04070E'; ctx.fill();
    ctx.save(); ctx.clip();
    stars(ctx, t, 0.5);
    jupiter(ctx, x - 30, y, 70);
    // shadow cone to the right of Jupiter
    const sg = ctx.createLinearGradient(x - 30, 0, x + r, 0); sg.addColorStop(0, 'rgba(0,0,0,0.9)'); sg.addColorStop(1, 'rgba(0,0,0,0.6)');
    ctx.fillStyle = sg; ctx.fillRect(x - 30, y - 70, r + 40, 140);
    const ix = x - 30 + ioX * 160, inShadow = ioX > 0.55 ? clamp((ioX - 0.55) * 8) : 0;
    ctx.globalAlpha = a * (1 - inShadow);
    bloom(ctx, ix, y - 10, 40, '#FFE6A0', 0.6); ctx.fillStyle = '#F4E08A'; ctx.beginPath(); ctx.arc(ix, y - 10, 11, 0, 7); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = '#6A4A2E'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
    ctx.strokeStyle = hexA(C.amber, 0.6); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r + 9, 0, 7); ctx.stroke();
    ctx.restore();
  }

  // ---------- set B: Jupiter + Io orbit (top view) ----------
  function ioOrbit(ctx, t, s) {
    ctx.fillStyle = '#070D18'; ctx.fillRect(0, 0, W, H); stars(ctx, t, 0.6);
    const jx = 470, jy = 760;
    // sunlight from the left
    const sl = ctx.createLinearGradient(0, 0, 600, 0); sl.addColorStop(0, hexA(C.amber, 0.25)); sl.addColorStop(1, hexA(C.amber, 0)); ctx.fillStyle = sl; ctx.fillRect(0, 0, 600, H);
    for (let k = 0; k < 5; k++) arrow(ctx, 40, 520 + k * 120, 150, 520 + k * 120, 1, hexA(C.amber, 0.6));
    // shadow behind Jupiter
    const sh = ctx.createLinearGradient(jx, 0, 1080, 0); sh.addColorStop(0, 'rgba(0,0,0,0.85)'); sh.addColorStop(1, 'rgba(0,0,0,0.3)');
    ctx.fillStyle = sh; ctx.fillRect(jx, jy - 95, 700, 190);
    ctx.strokeStyle = hexA(C.white, 0.2); ctx.lineWidth = 3; ctx.setLineDash([10, 12]); ctx.beginPath(); ctx.arc(jx, jy, 300, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    jupiter(ctx, jx, jy, 95);
    const an = s.ioAng, ix = jx + Math.cos(an) * 300, iy = jy + Math.sin(an) * 300;
    const inSh = Math.cos(an) > 0 && Math.abs(Math.sin(an) * 300) < 95;
    ion(ctx, ix, iy, 30, { body: inSh ? '#4A4A40' : '#E8D070', rim: inSh ? C.slate : '#FFF2C0', t, glowA: inSh ? 0 : 0.3, look: -1 });
    pocketClock(ctx, 790, 470, 70, s.clock || 0, (t - L(3)) * 3, C.cyan);
  }

  // ---------- set C: Sun, Earth's orbit, Jupiter ----------
  const SUN = [400, 860], RE = 210, JUP = [800, 460];
  const dirJ = Math.atan2(JUP[1] - SUN[1], JUP[0] - SUN[0]);
  const earthAt = th => [SUN[0] + Math.cos(dirJ + th) * RE, SUN[1] + Math.sin(dirJ + th) * RE];
  function earth(ctx, p, a = 1) {
    ctx.save(); ctx.globalAlpha *= a;
    bloom(ctx, p[0], p[1], 70, C.cyan, 0.4); ctx.fillStyle = '#3A7BD5'; ctx.beginPath(); ctx.arc(p[0], p[1], 22, 0, 7); ctx.fill();
    ctx.fillStyle = C.teal; ctx.beginPath(); ctx.arc(p[0] - 6, p[1] - 5, 9, 0, 7); ctx.fill(); ctx.restore();
  }
  function pulse(ctx, from, to, p, col, trail = true) {
    if (p <= 0) return;
    const x = lerp(from[0], to[0], clamp(p)), y = lerp(from[1], to[1], clamp(p));
    if (trail) { ctx.strokeStyle = hexA(col, 0.55); ctx.lineWidth = 6; ctx.shadowColor = col; ctx.shadowBlur = 14; ctx.beginPath(); ctx.moveTo(from[0], from[1]); ctx.lineTo(x, y); ctx.stroke(); ctx.shadowBlur = 0; }
    bloom(ctx, x, y, 60, col, 0.8); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, 8, 0, 7); ctx.fill();
  }
  function system(ctx, t, s) {
    ctx.fillStyle = '#070D18'; ctx.fillRect(0, 0, W, H); stars(ctx, t, 0.7);
    ctx.save(); ctx.globalAlpha = s.dim ?? 1;
    bloom(ctx, SUN[0], SUN[1], 260, C.amber, 0.7); ctx.fillStyle = '#FFD27A'; ctx.beginPath(); ctx.arc(SUN[0], SUN[1], 46, 0, 7); ctx.fill();
    ctx.strokeStyle = hexA(C.cyan, 0.3); ctx.lineWidth = 3; ctx.setLineDash([8, 12]); ctx.beginPath(); ctx.arc(SUN[0], SUN[1], RE, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    jupiter(ctx, JUP[0], JUP[1], 44);
    const io = [JUP[0] + Math.cos(t * 2) * 80, JUP[1] + Math.sin(t * 2) * 30]; ctx.fillStyle = '#F4E08A'; ctx.beginPath(); ctx.arc(io[0], io[1], 7, 0, 7); ctx.fill();
    const E1 = earthAt(s.th);
    if (s.dist > 0) {
      ctx.save(); ctx.globalAlpha = s.dist; ctx.strokeStyle = hexA(C.white, 0.7); ctx.lineWidth = 4; ctx.setLineDash([14, 10]);
      ctx.beginPath(); ctx.moveTo(E1[0], E1[1]); ctx.lineTo(JUP[0], JUP[1]); ctx.stroke(); ctx.setLineDash([]); ctx.restore();
    }
    if (s.ghost > 0) {   // L7: near Earth vs far Earth
      const near = earthAt(0.45), far = earthAt(2.5);
      earth(ctx, near, 0.45 * s.ghost); earth(ctx, far, s.ghost);
      const p = (t - E('extra') + 0.6) / 1.6;
      pulse(ctx, JUP, near, p * 1.5 * s.ghost, C.cyan);
      pulse(ctx, JUP, far, p * s.ghost, C.amber);
      // extra stretch: from near-distance point to far Earth
      const dN = Math.hypot(near[0] - JUP[0], near[1] - JUP[1]), dF = Math.hypot(far[0] - JUP[0], far[1] - JUP[1]);
      const q = dN / dF, mid = [lerp(JUP[0], far[0], q), lerp(JUP[1], far[1], q)];
      const xa = seg(t, E('distance7') - 0.3, E('distance7') + 0.3);
      if (xa > 0) { ctx.save(); ctx.globalAlpha = xa; ctx.strokeStyle = C.coral; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.shadowColor = C.coral; ctx.shadowBlur = 20;
        ctx.beginPath(); ctx.moveTo(mid[0], mid[1]); ctx.lineTo(lerp(mid[0], far[0], out(xa)), lerp(mid[1], far[1], out(xa))); ctx.stroke(); ctx.restore(); }
    } else earth(ctx, E1, 1);
    if (s.arrowA > 0) {  // direction of Earth's motion
      const d = s.dir, th2 = s.th + 0.35 * d, p2 = earthAt(th2);
      arrow(ctx, E1[0], E1[1], p2[0], p2[1], s.arrowA, d > 0 ? C.coral : C.cyan);
    }
    ctx.restore();
  }
  function speedBars(ctx, t, a1, a2) {
    if (a1 <= 0) return;
    const x = 110, w = 760;
    ctx.save(); ctx.globalAlpha = clamp(a1 * 2);
    rr(ctx, 70, 600, 840, 400, 30); ctx.fillStyle = 'rgba(10,18,32,0.9)'; ctx.fill(); ctx.strokeStyle = hexA(C.cyan, 0.35); ctx.lineWidth = 3; ctx.stroke();
    ctx.font = `700 40px ${FONT}`; ctx.fillStyle = C.white; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText('Huygens, from Roemer', x, 665); meter(ctx, x, 710, w, 0.733 * out(seg(t, E('k220') - 0.2, E('kps') + 0.4)), C.amber);
    ctx.fillStyle = C.amber; ctx.fillText('ROUGHLY 220,000 KM/S', x, 790);
    if (a2 > 0) { ctx.globalAlpha = clamp(a2 * 2); ctx.fillStyle = C.white; ctx.fillText('Today', x, 865); meter(ctx, x, 905, w, out(a2), C.cyan);
      ctx.fillStyle = C.cyan; ctx.fillText('ABOUT 300,000 KM/S', x, 970); }
    ctx.restore();
  }

  function draw(ctx, t) {
    const A = (1 - seg(t, L(3) - 0.35, L(3) + 0.05)) + seg(t, L(8) - 0.35, L(8) + 0.05) * (1 - seg(t, L(9) - 0.35, L(9) + 0.05));
    const B = seg(t, L(3) - 0.35, L(3) + 0.05) * (1 - seg(t, L(4) - 0.35, L(4) + 0.05));
    const Cc = seg(t, L(4) - 0.35, L(4) + 0.05) * (1 - seg(t, L(8) - 0.35, L(8) + 0.05)) + seg(t, L(9) - 0.35, L(9) + 0.05);
    if (A > 0) layer(ctx, A, c => {
      const late = t > L(8) - 0.4;
      const z = late ? lerp(1.1, 1.18, seg(t, L(8), L(9))) : lerp(1.0, 1.15, ease(seg(t, 0, L(3))));
      terrace(c, t, { z, cx: late ? 470 : 480, cy: late ? 860 : 820, lantern: seg(t, L(1) - 0.2, L(1) + 0.3) * (1 - seg(t, L(2) - 0.3, L(2))),
        beam: t > E('once') - 0.1 ? 1 : 0, watch: late ? 1 : seg(t, E('roemer') - 0.3, E('roemer') + 0.3),
        mood: (late && t > E('itwas') - 0.2) || t < L(1) ? 'smile' : (t > L(1) && t < L(2) ? 'flat' : 'flat') });
      c.setTransform(1, 0, 0, 1, 0, 0);
      if (!late) eyepiece(c, t, seg(t, E('io') - 0.4, E('io') + 0.1), clamp((t - E('io')) / 1.5) * 0.4);
      else {
        const ep = seg(t, L(8) + 0.3, L(8) + 0.8);
        eyepiece(c, t, ep, clamp((t - E('ten')) / (E('itwas') - E('ten'))) * 0.75);
        pocketClock(c, 260, 520, 90, ep, (t - L(8)) * 4, C.coral);
      }
    });
    if (B > 0) layer(ctx, B, c => ioOrbit(c, t, { ioAng: -2.2 + (t - L(3)) * 0.42, clock: seg(t, E('clockwork') - 0.3, E('clockwork')) }));
    if (Cc > 0) layer(ctx, Cc, c => {
      let th;
      if (t < L(5) - 0.3) th = lerp(0.5, 2.6, ease(seg(t, E('drifted'), L(5) - 0.4)));
      else th = lerp(2.6, 5.8, ease(seg(t, L(5) - 0.3, L(6)))) + (t > L(6) ? (1 - Math.cos((t - L(6)) * 2.0)) * 1.55 : 0);
      const end = t > L(9) - 0.4;
      system(c, t, { th: end ? 2.5 : th, dist: seg(t, E('moon6'), E('distance6')) * (1 - seg(t, L(7) - 0.3, L(7))) + (end ? 0 : 0),
        ghost: seg(t, L(7) - 0.3, L(7) + 0.2) * (1 - seg(t, L(8) - 0.4, L(8))) + (end ? 0 : 0),
        arrowA: seg(t, E('away') - 0.2, E('away') + 0.3) * (1 - seg(t, L(5) - 0.3, L(5))) + seg(t, E('back') - 0.3, E('back') + 0.2) * (1 - seg(t, L(6) - 0.2, L(6))),
        dir: t < L(5) - 0.3 ? 1 : 1, dim: end ? 0.35 : 1 });
      c.setTransform(1, 0, 0, 1, 0, 0);
      if (end) speedBars(c, t, seg(t, L(9) - 0.2, E('k220')), seg(t, E('k300') - 0.3, E('k300') + 0.4));
    });
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const until = (k, b) => seg(t, E(k) - 0.15, E(k) + 0.2) * (1 - seg(t, b - 0.25, b));
    badge(ctx, 690, 1080, '1676', C.amber, until('y1676', E('instant') - 0.1), 52);
    badge(ctx, 690, 1080, 'NOT INSTANT', C.cyan, until('instant', L(1)), 48);
    badge(ctx, 640, 1080, 'AT ONCE?', C.amber, until('once', L(2)), 48);
    badge(ctx, 690, 1080, 'PARIS OBSERVATORY', C.amber, until('paris', E('roemer') - 0.1), 38);
    badge(ctx, 690, 1080, 'OLE ROEMER', C.cyan, until('roemer', E('io') - 0.1), 44);
    badge(ctx, 720, 790, 'IO', C.amber, until('io', L(3)), 44);
    badge(ctx, 790, 610, '42.5 HOURS', C.cyan, until('hours', E('shadow') - 0.1), 42);
    badge(ctx, 760, 900, 'SHADOW', C.white, until('shadow', E('clockwork') - 0.1), 42);
    badge(ctx, 790, 610, 'LIKE CLOCKWORK', C.cyan, until('clockwork', L(4)), 40);
    badge(ctx, 300, 470, 'DRIFT', C.amber, until('drifted', E('away') - 0.1), 44);
    badge(ctx, 300, 470, 'MOVING AWAY', C.coral, until('away', E('late') - 0.1), 42);
    badge(ctx, 300, 470, 'LATE', C.coral, until('late', L(5)), 52);
    badge(ctx, 300, 470, 'COMING BACK', C.cyan, until('back', E('early') - 0.1), 42);
    badge(ctx, 300, 470, 'EARLY', C.cyan, until('early', L(6)), 52);
    badge(ctx, 300, 470, 'SAME MOON', C.amber, until('moon6', E('distance6') - 0.1), 42);
    badge(ctx, 300, 470, 'DISTANCE', C.white, until('distance6', L(7)), 46);
    badge(ctx, 300, 1100, 'EXTRA TIME', C.coral, until('extra', L(8)), 44);
    badge(ctx, 690, 1080, 'ABOUT 10 MIN LATE', C.coral, until('ten', E('itwas') - 0.1), 40);
    badge(ctx, 690, 1080, 'IT WAS', C.cyan, until('itwas', L(9)), 48);
    badge(ctx, 420, 470, 'CHRISTIAAN HUYGENS', C.amber, until('huygens', L(10)), 38);
    badge(ctx, 420, 470, 'A MOON AS A CLOCK', C.cyan, until('clock', 999), 40);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
