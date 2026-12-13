// Scene module: "How your microwave really heats food" — sets: night kitchen + microwave, molecule close-up, plate diagram, ice lattice.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Water that dances', 'The magnetron', 'A flipping field', 'Lopsided water', 'Flip, twist, flip', 'Jostling = heat', 'Outside first', 'Hot & cold spots', 'Why the plate turns', 'Frozen food'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  // field direction: flips visibly (stand-in for billions/s)
  const field = t => Math.sin(t * Math.PI * 2 * 0.9) >= 0 ? 1 : -1;
  const fieldSmooth = t => clamp(Math.sin(t * Math.PI * 2 * 0.9) * 4, -1, 1);

  // ---------- set A: kitchen ----------
  const MW = { x: 330, y: 560, w: 600, h: 390 };   // microwave body
  const WIN = { x: 360, y: 595, w: 390, h: 320 };   // door window / cavity
  function kitchen(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, s.cy);
    const g = ctx.createLinearGradient(0, 0, 0, 1000); g.addColorStop(0, '#0B1526'); g.addColorStop(1, '#16263B');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, 1600);
    // window with night city
    ctx.fillStyle = '#060C18'; rr(ctx, 60, 330, 240, 200, 14); ctx.fill();
    for (let k = 0; k < 12; k++) { ctx.fillStyle = hexA(k % 3 ? C.amber : C.cyan, 0.5); ctx.fillRect(80 + (k * 53) % 200, 420 + (k * 37) % 90, 10, 6); }
    ctx.strokeStyle = C.slate; ctx.lineWidth = 10; rr(ctx, 60, 330, 240, 200, 14); ctx.stroke(); ctx.fillStyle = C.slate; ctx.fillRect(176, 330, 8, 200);
    // cabinets
    ctx.fillStyle = '#1D2C44'; ctx.fillRect(360, 300, 760, 200); ctx.strokeStyle = '#2A3A50'; ctx.lineWidth = 4;
    for (let x = 360; x < 1100; x += 190) ctx.strokeRect(x + 8, 308, 174, 184);
    // counter
    ctx.fillStyle = '#2A3A50'; ctx.fillRect(-600, 950, W + 1200, 40); ctx.fillStyle = hexA(C.amber, 0.25); ctx.fillRect(-600, 950, W + 1200, 4);
    ctx.fillStyle = '#121E30'; ctx.fillRect(-600, 990, W + 1200, 900);
    // microwave body
    rr(ctx, MW.x, MW.y, MW.w, MW.h, 26); ctx.fillStyle = '#26364E'; ctx.fill();
    ctx.strokeStyle = hexA(C.cyan, 0.35); ctx.lineWidth = 4; ctx.stroke();
    // cavity
    const on = s.on ?? 1, heatGlow = 0.55 + 0.1 * Math.sin(t * 3);
    ctx.save(); rr(ctx, WIN.x, WIN.y, WIN.w, WIN.h, 18); ctx.clip();
    const cg = ctx.createRadialGradient(555, 780, 20, 555, 780, 320); cg.addColorStop(0, hexA('#FFD08A', on * 0.9)); cg.addColorStop(1, hexA('#6A4020', on * 0.9));
    ctx.fillStyle = '#0A0F18'; ctx.fillRect(WIN.x, WIN.y, WIN.w, WIN.h); ctx.fillStyle = cg; ctx.fillRect(WIN.x, WIN.y, WIN.w, WIN.h);
    // plate + bowl
    const ang = t * 0.8;
    ctx.fillStyle = hexA('#FFFFFF', 0.2); ctx.beginPath(); ctx.ellipse(555, 880, 160, 30, 0, 0, 7); ctx.fill();
    ctx.fillStyle = C.coral; ctx.beginPath(); ctx.moveTo(470, 820); ctx.lineTo(640, 820); ctx.quadraticCurveTo(630, 880, 555, 880); ctx.quadraticCurveTo(480, 880, 470, 820); ctx.fill();
    ctx.fillStyle = '#F6C77A'; ctx.beginPath(); ctx.ellipse(555, 820, 85, 16, 0, 0, 7); ctx.fill();
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(555 + Math.cos(ang) * 60, 870 + Math.sin(ang) * 6, 6, 0, 7); ctx.fill();
    // steam
    for (let k = 0; k < 3; k++) { const p = (t * 0.4 + k / 3) % 1; ctx.strokeStyle = hexA(C.white, 0.35 * Math.sin(p * Math.PI) * on); ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(520 + k * 35, 800 - p * 120); ctx.quadraticCurveTo(540 + k * 35, 770 - p * 120, 520 + k * 35, 740 - p * 120); ctx.stroke(); }
    // microwaves inside (L1-L2)
    if (s.waves > 0) {
      ctx.strokeStyle = hexA(C.cyan, 0.8 * s.waves); ctx.lineWidth = 5; ctx.shadowColor = C.cyan; ctx.shadowBlur = 12;
      for (let k = 0; k < 4; k++) {
        const y0 = 640 + k * 70; ctx.beginPath();
        const reach = WIN.x + WIN.w - (WIN.w + 40) * s.waves;
        for (let x = WIN.x + WIN.w; x >= reach; x -= 6) { const y = y0 + Math.sin(x * 0.06 + t * 9 + k) * 16; x === WIN.x + WIN.w ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
        ctx.stroke();
      }
      ctx.shadowBlur = 0;
    }
    ctx.restore();
    bloom(ctx, 555, 760, 420, C.amber, 0.3 * on * heatGlow);
    ctx.strokeStyle = '#1A2638'; ctx.lineWidth = 16; rr(ctx, WIN.x, WIN.y, WIN.w, WIN.h, 18); ctx.stroke();
    // control panel: magnetron sits behind it
    ctx.fillStyle = '#0A121F'; rr(ctx, 780, 610, 120, 50, 10); ctx.fill();
    ctx.font = `700 34px ${FONT}`; ctx.fillStyle = C.cyan; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const left = Math.max(0, 30 - Math.floor(t)); ctx.fillText(`0:${String(left % 60).padStart(2, '0')}`, 840, 637);
    for (let k = 0; k < 6; k++) { ctx.fillStyle = '#33465F'; rr(ctx, 790 + (k % 2) * 56, 690 + Math.floor(k / 2) * 50, 46, 36, 8); ctx.fill(); }
    if (s.mag > 0) {
      ctx.save(); ctx.globalAlpha = s.mag;
      rr(ctx, 778, 830, 124, 90, 14); ctx.fillStyle = '#3A2A1E'; ctx.fill(); ctx.strokeStyle = C.amber; ctx.lineWidth = 4; ctx.stroke();
      for (let k = 0; k < 5; k++) { ctx.fillStyle = C.amber; ctx.fillRect(792 + k * 22, 842, 10, 66); }
      bloom(ctx, 840, 875, 160, C.cyan, 0.4 + 0.2 * Math.sin(t * 20));
      ctx.restore();
    }
    // stickman waiting
    figure(ctx, 250, 1150, { body: C.teal, rim: C.amber, rimSide: 1, t, look: 1, mood: s.mood || 'flat', s: 0.9, armL: [100, 95], armR: [60, 40] });
    ctx.restore();
  }

  // ---------- molecules ----------
  // dipole angle th: direction the H side points (the + end)
  function molecule(ctx, x, y, r, th, o = {}) {
    const hr = r * 0.55, d = r * 0.95;
    for (const k of [-1, 1]) {
      const a = th + k * 0.91;
      const hx = x + Math.cos(a) * d, hy = y + Math.sin(a) * d;
      bloom(ctx, hx, hy, hr * 2.2, C.teal, 0.2);
      ctx.fillStyle = C.teal; ctx.beginPath(); ctx.arc(hx, hy, hr, 0, 7); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.arc(hx, hy, hr, 0, 7); ctx.clip(); ctx.strokeStyle = C.cyan; ctx.lineWidth = hr * 0.22; ctx.beginPath(); ctx.arc(hx - hr * 0.15, hy + hr * 0.1, hr, 0, 7); ctx.stroke(); ctx.restore();
    }
    ion(ctx, x, y, r, { body: o.body || C.violet, rim: o.rim || C.cyan, t: o.t || 0, look: Math.cos(th + Math.PI) * 0.6, mood: o.mood, glowA: 0.18 });
    if (o.signs > 0) {
      ctx.save(); ctx.globalAlpha = o.signs; ctx.lineCap = 'round'; ctx.lineWidth = r * 0.12;
      const px = x + Math.cos(th) * r * 1.9, py = y + Math.sin(th) * r * 1.9, s2 = r * 0.22;
      const mx = x - Math.cos(th) * r * 1.5, my = y - Math.sin(th) * r * 1.5;
      bloom(ctx, px, py, r * 0.8, C.coral, 0.5 * o.signs); bloom(ctx, mx, my, r * 0.8, C.cyan, 0.5 * o.signs);
      ctx.strokeStyle = C.coral; ctx.beginPath(); ctx.moveTo(px - s2, py); ctx.lineTo(px + s2, py); ctx.moveTo(px, py - s2); ctx.lineTo(px, py + s2); ctx.stroke();
      ctx.strokeStyle = C.cyan; ctx.beginPath(); ctx.moveTo(mx - s2, my); ctx.lineTo(mx + s2, my); ctx.stroke();
      ctx.restore();
    }
  }
  function fieldArrow(ctx, t, a) {
    if (a <= 0) return;
    const f = fieldSmooth(t);
    ctx.save(); ctx.globalAlpha = a;
    for (const x of [150, 930]) {
      const y0 = 720, len = 170 * f;
      arrow(ctx, x, y0 - len, x, y0 + len, 1, f > 0 ? C.amber : C.cyan);
    }
    ctx.restore();
  }
  const CROWD = (() => { const r = mulberry(5); const a = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) a.push({ x: 170 + i * 150 + (j % 2) * 60, y: 430 + j * 150, p: r() * 6, s: 0.8 + r() * 0.4 }); return a; })();
  function molSet(ctx, t, s) {
    const heat = s.heat || 0, ice = s.ice || 0;
    const g = ctx.createRadialGradient(540, 760, 50, 540, 760, 900);
    g.addColorStop(0, mix(mix('#1C2C48', '#5A2A1C', heat), '#1A3A58', ice)); g.addColorStop(1, mix(mix('#0A1220', '#200E0A', heat), '#061424', ice));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    if (heat > 0) bloom(ctx, 540, 760, 700, C.coral, 0.25 * heat);
    if (ice > 0) bloom(ctx, 540, 700, 700, C.cyan, 0.15 * ice);
    const ft = fieldSmooth(t);
    if (s.crowd > 0) {
      ctx.save(); ctx.globalAlpha = s.crowd;
      for (const m of CROWD) {
        const jig = heat * 12;
        const th = ice > 0 ? -Math.PI / 2 + Math.sin(t * 9 + m.p) * 0.08 + m.p * 0.3 * (1 - ice)
                           : -Math.PI / 2 * ft + Math.sin(t * 7 + m.p) * 0.9 * (0.4 + heat);
        molecule(ctx, m.x + Math.sin(t * 13 + m.p) * jig, m.y + Math.cos(t * 11 + m.p) * jig, 34 * m.s, th, { t, body: ice > 0.5 ? '#9FD7F0' : C.violet, rim: ice > 0.5 ? C.white : C.cyan });
      }
      if (ice > 0) {  // bonds of the lattice
        ctx.strokeStyle = hexA('#BFEFFF', 0.45 * ice); ctx.lineWidth = 4; ctx.setLineDash([8, 10]);
        for (const m of CROWD) for (const n of CROWD) { const d = Math.hypot(m.x - n.x, m.y - n.y); if (d > 10 && d < 165 && m.x < n.x + 1) { ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(n.x, n.y); ctx.stroke(); } }
        ctx.setLineDash([]);
      }
      ctx.restore();
    }
    if (s.hero > 0) {
      ctx.save(); ctx.globalAlpha = s.hero;
      const th = s.follow ? -Math.PI / 2 * fieldSmooth(t - 0.12) : -Math.PI / 2 + Math.sin(t * 1.2) * 0.25;
      molecule(ctx, 540, 720, 110, th, { t, signs: s.signs, mood: s.follow ? 'worry' : undefined });
      ctx.restore();
    }
    fieldArrow(ctx, t, s.field || 0);
  }

  // ---------- plate diagram ----------
  function plateSet(ctx, t, s) {
    const g = ctx.createLinearGradient(0, 300, 0, 1200); g.addColorStop(0, '#2A1A12'); g.addColorStop(1, '#120C0A');
    ctx.fillStyle = '#0B1220'; ctx.fillRect(0, 0, W, H);
    // cavity walls (perspective box)
    ctx.fillStyle = g; rr(ctx, 110, 360, 820, 760, 30); ctx.fill();
    bloom(ctx, 520, 740, 560, C.amber, 0.25);
    ctx.strokeStyle = hexA(C.amber, 0.35); ctx.lineWidth = 4; rr(ctx, 110, 360, 820, 760, 30); ctx.stroke();
    const cx = 520, cy = 760, R = 270;
    // bouncing wave paths
    if (s.bounce > 0) {
      ctx.save(); ctx.globalAlpha = s.bounce; ctx.strokeStyle = hexA(C.cyan, 0.6); ctx.lineWidth = 4; ctx.shadowColor = C.cyan; ctx.shadowBlur = 10;
      const pts = [[900, 420], [140, 700], [880, 1080], [300, 380], [140, 1050], [900, 760]];
      const n = Math.min(pts.length - 1, (t - E('bounce') + 0.3) * 3);
      ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
      for (let k = 1; k <= Math.floor(n); k++) ctx.lineTo(pts[k][0], pts[k][1]);
      const f = n - Math.floor(n), k = Math.floor(n); if (k + 1 < pts.length && n > 0) ctx.lineTo(lerp(pts[k][0], pts[k + 1][0], f), lerp(pts[k][1], pts[k + 1][1], f));
      ctx.stroke(); ctx.restore();
    }
    // plate
    ctx.fillStyle = hexA('#FFFFFF', 0.12); ctx.beginPath(); ctx.arc(cx, cy, R + 40, 0, 7); ctx.fill();
    const rot = s.rot || 0;
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip();
    // food base temperature: outer ring warm first (L6)
    const ring = s.ring || 0;
    const fg = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
    fg.addColorStop(0, mix('#3A6FA8', '#E8B04B', ring * 0.15)); fg.addColorStop(0.55, mix('#3A6FA8', '#E8B04B', ring * 0.5)); fg.addColorStop(0.8, mix('#3A6FA8', C.coral, ring)); fg.addColorStop(1, mix('#3A6FA8', C.coral, ring));
    ctx.fillStyle = fg; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    // hot/cold spots fixed in the box frame
    if (s.spots > 0) {
      const even = s.even || 0;
      for (const [dx, dy, hot] of [[-120, -110, 1], [110, -40, 0], [-40, 120, 1], [150, 140, 0], [-170, 40, 0], [60, -170, 1]]) {
        const a = s.spots * (1 - even * 0.85);
        bloom(ctx, cx + dx, cy + dy, 160, hot ? C.coral : C.cyan, 0.75 * a);
      }
      if (even > 0) { ctx.fillStyle = hexA(C.mustard, 0.35 * even); ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R); }
    }
    // food chunks rotate with the plate
    for (let k = 0; k < 7; k++) {
      const a = rot + k * 0.9, rr2 = 70 + (k * 37) % 170;
      ctx.fillStyle = hexA(k % 2 ? '#F6C77A' : '#E28A5A', 0.85); ctx.beginPath(); ctx.arc(cx + Math.cos(a) * rr2, cy + Math.sin(a) * rr2, 18 + (k % 3) * 6, 0, 7); ctx.fill();
    }
    ctx.restore();
    ctx.strokeStyle = hexA(C.white, 0.5); ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke();
    // depth marker (L6)
    if (s.depth > 0) {
      ctx.save(); ctx.globalAlpha = s.depth; ctx.strokeStyle = C.white; ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(cx + R, cy); ctx.lineTo(cx + R - 80, cy); ctx.moveTo(cx + R, cy - 18); ctx.lineTo(cx + R, cy + 18); ctx.moveTo(cx + R - 80, cy - 18); ctx.lineTo(cx + R - 80, cy + 18); ctx.stroke();
      ctx.restore();
    }
    if (s.turn > 0) {   // rotation arrow
      ctx.save(); ctx.globalAlpha = s.turn; ctx.strokeStyle = C.cyan; ctx.lineWidth = 8; ctx.shadowColor = C.cyan; ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.arc(cx, cy, R + 60, -0.4 + rot, 1.2 + rot); ctx.stroke();
      const e = 1.2 + rot, ex = cx + Math.cos(e) * (R + 60), ey = cy + Math.sin(e) * (R + 60);
      ctx.fillStyle = C.cyan; ctx.beginPath(); ctx.moveTo(ex + Math.cos(e) * 22, ey + Math.sin(e) * 22); ctx.lineTo(ex - Math.cos(e) * 22, ey - Math.sin(e) * 22); ctx.lineTo(ex + Math.cos(e + Math.PI / 2) * 30, ey + Math.sin(e + Math.PI / 2) * 30); ctx.fill();
      ctx.restore();
    }
  }

  function draw(ctx, t) {
    const A = 1 - seg(t, L(3) - 0.35, L(3) + 0.05);
    const B = seg(t, L(3) - 0.35, L(3) + 0.05) * (1 - seg(t, L(6) - 0.35, L(6) + 0.05)) + seg(t, L(9) - 0.35, L(9) + 0.05);
    const P = seg(t, L(6) - 0.35, L(6) + 0.05) * (1 - seg(t, L(9) - 0.35, L(9) + 0.05));
    if (A > 0) layer(ctx, A, c => {
      const push = ease(seg(t, L(1), L(1) + 2.5));
      const cam = { z: lerp(1.2, 1.26, seg(t, 0, L(1))) * lerp(1, 1.35, push), cx: lerp(600, 610, push), cy: lerp(800, 770, push) };
      kitchen(c, t, { z: cam.z, cx: cam.cx, cy: cam.cy,
        waves: seg(t, E('microwaves') - 0.4, E('microwaves') + 0.6), mag: seg(t, E('magnetron') - 0.3, E('magnetron') + 0.2) * (1 - seg(t, L(2) + 1, L(2) + 1.5)),
        mood: t > E('dance') ? 'smile' : 'flat' });
      c.setTransform(1, 0, 0, 1, 0, 0); camera(c, cam.z, cam.cx, cam.cy);
      // L0 dancing water droplets
      const dA = seg(t, E('water') - 0.2, E('water') + 0.3) * (1 - seg(t, L(1) - 0.2, L(1) + 0.3));
      if (dA > 0) for (let k = 0; k < 5; k++) {
        const x = 445 + k * 55, y = 720 + Math.sin(t * 8 + k * 1.3) * 25 * seg(t, E('dance') - 0.2, E('dance') + 0.2);
        c.globalAlpha = dA; molecule(c, x, y, 16, -Math.PI / 2 + Math.sin(t * 6 + k) * 1.2 * seg(t, E('dance') - 0.2, E('dance')), { t }); c.globalAlpha = 1;
      }
      // L2 flipping field over the cavity
      const fA = seg(t, E('flips') - 0.3, E('flips') + 0.1) * (1 - seg(t, L(3) - 0.4, L(3)));
      if (fA > 0) { c.save(); c.globalAlpha = fA; const f = fieldSmooth(t); arrow(c, 555, 755 - 120 * f, 555, 755 + 120 * f, 1, f > 0 ? C.amber : C.cyan); c.restore(); }
    });
    if (B > 0) layer(ctx, B, c => {
      const ice = seg(t, L(9) - 0.35, E('ice'));
      molSet(c, t, { hero: (1 - seg(t, L(5) - 0.3, L(5) + 0.2)) * (t < L(9) - 0.4 ? 1 : 0), signs: seg(t, E('plus') - 0.2, E('plus') + 0.2), follow: t > E('twists') - 0.3,
        field: seg(t, E('twists') - 0.3, E('twists')) * (t < L(9) - 0.4 ? 1 : 0) + (t > E('locks') ? seg(t, E('locks'), E('locks') + 0.3) : 0),
        crowd: seg(t, L(5) - 0.3, L(5) + 0.3) + (t > L(9) - 0.4 ? 1 : 0), heat: seg(t, E('bump'), E('heat') + 0.3) * (1 - ice), ice });
    });
    if (P > 0) layer(ctx, P, c => {
      const rotOn = seg(t, E('plate') - 0.3, E('plate') + 0.5);
      plateSet(c, t, { ring: seg(t, E('few') - 0.5, E('middle')), depth: seg(t, E('few') - 0.2, E('few') + 0.2) * (1 - seg(t, L(7) - 0.3, L(7))),
        bounce: seg(t, E('bounce') - 0.3, E('bounce')) * (1 - seg(t, L(8) - 0.2, L(8) + 0.3)), spots: seg(t, E('hot') - 0.5, E('hot')),
        rot: (t - L(6)) * 0.05 + Math.max(0, t - E('plate') + 0.3) * 1.6 * rotOn, turn: rotOn, even: seg(t, E('plate') + 0.5, L(9)) });
    });
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const until = (k, b) => seg(t, E(k) - 0.15, E(k) + 0.2) * (1 - seg(t, b - 0.25, b));
    badge(ctx, 720, 1010, 'WATER', C.cyan, until('water', L(1)));
    badge(ctx, 720, 1100, 'DANCE', C.amber, until('dance', L(1)));
    badge(ctx, 640, 470, 'MAGNETRON', C.amber, until('magnetron', L(2)));
    badge(ctx, 640, 1050, 'MICROWAVES', C.cyan, until('microwaves', L(2)));
    badge(ctx, 540, 470, 'FLIPS', C.amber, until('flips', L(3)));
    badge(ctx, 540, 1060, 'BILLIONS A SECOND', C.cyan, until('billions', L(3)), 42);
    badge(ctx, 540, 450, 'LOPSIDED', C.cyan, until('lopsided', L(4)));
    badge(ctx, 540, 1040, 'PLUS END', C.coral, until('plus', E('minus') - 0.05), 42);
    badge(ctx, 540, 1040, 'MINUS END', C.cyan, until('minus', L(4)), 42);
    badge(ctx, 540, 450, 'TWIST', C.amber, until('twists', L(5)));
    badge(ctx, 540, 1040, 'LINE UP', C.cyan, until('lineup', L(5)));
    badge(ctx, 540, 1080, 'BUMP', C.amber, until('bump', E('heat') - 0.1));
    badge(ctx, 540, 1080, 'HEAT', C.coral, until('heat', L(6)), 56);
    badge(ctx, 700, 660, 'A FEW CM', C.white, until('few', L(7)), 42);
    badge(ctx, 780, 470, 'SLOWER MIDDLE', C.cyan, until('middle', L(7)), 38);
    badge(ctx, 360, 470, 'HOT SPOTS', C.coral, until('hot', L(8)), 42);
    badge(ctx, 700, 1090, 'COLD SPOTS', C.cyan, until('cold', L(8)), 42);
    badge(ctx, 540, 470, 'PLATE TURNS', C.cyan, until('plate', L(9)), 46);
    badge(ctx, 540, 1085, 'FROZEN', C.cyan, until('frozen', E('ice') - 0.1));
    badge(ctx, 540, 1085, 'ICE: LOCKED', C.white, until('ice', E('barely') - 0.1), 44);
    badge(ctx, 540, 1085, 'BARELY SPINS', C.cyan, seg(t, E('barely') - 0.15, E('barely') + 0.2), 44);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
