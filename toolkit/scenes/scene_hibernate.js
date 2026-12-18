// Scene module: "Imagine humans could hibernate" — sets: snowy cabin at night → cabin interior (feast, curl up in the nook,
// heart slows, body cools) → bear den cross-section (months, muscles intact vs ours) → Madagascar night forest (no human yet,
// a dwarf lemur asleep in a tree hollow) → hospital (cooling) → spaceship to Mars (sleep pods) → cabin as the snow melts to spring.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Sleep through winter', 'Feast first', 'Curl up, slow down', 'Heart: 70 to under 10', 'Cool and thrifty', 'Bears do it',
    'Muscles survive', 'Humans? Not yet', 'A primate cousin', 'Doctors cool patients', 'Space agencies', 'Sleep to Mars', 'Wake up to spring'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const COLD = '#5A7AA8';
  const SNOW = (() => { const r = mulberry(31); return Array.from({ length: 120 }, () => ({ x: r() * 1300 - 100, y: r() * 2000, v: 50 + r() * 70, s: 2 + r() * 4, p: r() * 6 })); })();
  const STARS = (() => { const r = mulberry(8); return Array.from({ length: 70 }, () => ({ x: r() * 1100, y: 200 + r() * 600, s: 1 + r() * 2.5, p: r() * 6 })); })();
  function snowfall(ctx, t, a, region = [0, 2000]) {
    if (a <= 0) return; ctx.fillStyle = hexA('#E8F0FA', 0.7 * a);
    for (const f of SNOW) { const y = (f.y + t * f.v) % 2000; if (y < region[0] || y > region[1]) continue; ctx.beginPath(); ctx.arc(f.x + Math.sin(t + f.p) * 20, y, f.s, 0, 7); ctx.fill(); }
  }
  // figure lying down / curled on its side (head to the left)
  function lying(ctx, x, y, s, o) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(-Math.PI / 2); figure(ctx, 0, 0, Object.assign({ s }, o)); ctx.restore();
  }
  function zzz(ctx, x, y, t, a) {
    if (a <= 0) return; ctx.save(); ctx.font = `700 40px ${FONT}`; ctx.fillStyle = C.white; ctx.textAlign = 'center';
    for (let k = 0; k < 3; k++) { const f = (t * 0.45 + k / 3) % 1; ctx.globalAlpha = a * Math.sin(Math.PI * f) * 0.8; ctx.font = `700 ${28 + 18 * f}px ${FONT}`; ctx.fillText('z', x + f * 60 + Math.sin(f * 6) * 10, y - f * 130); }
    ctx.restore();
  }

  // ---------- set 0: cabin in the snow (winter → spring) ----------
  function cabin(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 820);
    const sp = s.spring;
    const g = ctx.createLinearGradient(0, 0, 0, 1100);
    g.addColorStop(0, mix('#08101F', '#1E2B4C', sp)); g.addColorStop(0.7, mix('#14223A', '#B5714A', sp)); g.addColorStop(1, mix('#1B2C48', '#F2B25C', sp));
    ctx.fillStyle = g; ctx.fillRect(-500, -500, W + 1000, 1600);
    for (const st of STARS) { ctx.globalAlpha = (1 - sp) * (0.5 + 0.5 * Math.sin(t * 2 + st.p)); ctx.fillStyle = C.white; ctx.fillRect(st.x, st.y, st.s, st.s); }
    ctx.globalAlpha = 1;
    // moon → dawn sun
    bloom(ctx, 820, 430, 240, '#DCE6F5', 0.35 * (1 - sp)); ctx.fillStyle = hexA('#E6EDF7', 1 - sp); ctx.beginPath(); ctx.arc(820, 430, 44, 0, 7); ctx.fill();
    bloom(ctx, 760, 1010, 520, C.amber, 0.6 * sp);
    // hills
    const ground = mix('#C9D6E8', '#2F5A45', sp), shade = mix('#8EA2C0', '#1F3F30', sp);
    ctx.fillStyle = shade; ctx.beginPath(); ctx.moveTo(-500, 1000); for (let x = -500; x <= 1600; x += 40) ctx.lineTo(x, 960 - Math.sin(x * 0.004 + 1) * 60); ctx.lineTo(1600, 2000); ctx.lineTo(-500, 2000); ctx.fill();
    // trees
    for (const [tx, th] of [[90, 330], [210, 250], [950, 300], [1040, 220]]) {
      ctx.fillStyle = mix('#0E1A2C', '#173426', sp);
      for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(tx, 1000 - th + k * th * 0.25); ctx.lineTo(tx - th * 0.3 + k * 8, 1000 - th * 0.35 + k * th * 0.22); ctx.lineTo(tx + th * 0.3 - k * 8, 1000 - th * 0.35 + k * th * 0.22); ctx.fill(); }
      ctx.fillStyle = hexA('#E8F0FA', 0.85 * (1 - sp)); for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.ellipse(tx, 1000 - th + k * th * 0.25 + 26, th * 0.08 + k * 6, 8, 0, 0, 7); ctx.fill(); }
    }
    ctx.fillStyle = ground; ctx.beginPath(); ctx.moveTo(-500, 1080); for (let x = -500; x <= 1600; x += 40) ctx.lineTo(x, 1040 - Math.sin(x * 0.006) * 20); ctx.lineTo(1600, 2000); ctx.lineTo(-500, 2000); ctx.fill();
    // cabin
    const cx = 640, cy = 1050;
    ctx.fillStyle = '#3A2A22'; ctx.fillRect(cx - 170, cy - 230, 340, 230);
    for (let k = 0; k < 7; k++) { ctx.fillStyle = k % 2 ? '#43302A' : '#3A2A22'; ctx.fillRect(cx - 170, cy - 230 + k * 33, 340, 33); }
    ctx.fillStyle = '#24191A'; ctx.beginPath(); ctx.moveTo(cx - 210, cy - 225); ctx.lineTo(cx, cy - 380); ctx.lineTo(cx + 210, cy - 225); ctx.fill();
    ctx.fillStyle = hexA('#EEF3FA', 1 - sp); ctx.beginPath(); ctx.moveTo(cx - 215, cy - 222); ctx.lineTo(cx, cy - 384); ctx.lineTo(cx + 215, cy - 222); ctx.lineTo(cx + 180, cy - 240); ctx.lineTo(cx, cy - 360); ctx.lineTo(cx - 180, cy - 240); ctx.fill();
    ctx.fillStyle = '#2A1E1C'; ctx.fillRect(cx + 80, cy - 370, 44, 110);
    // window glow
    ctx.fillStyle = C.amber; rr(ctx, cx - 120, cy - 170, 110, 100, 8); ctx.fill(); bloom(ctx, cx - 65, cy - 120, 260, C.amber, 0.45);
    ctx.fillStyle = '#24191A'; ctx.fillRect(cx + 40, cy - 160, 90, 160);
    // smoke
    for (let k = 0; k < 6; k++) { const f = (t * 0.15 + k / 6) % 1; ctx.fillStyle = hexA('#9FB0C8', 0.25 * (1 - f)); ctx.beginPath(); ctx.arc(cx + 102 + Math.sin(f * 5 + k) * 30, cy - 390 - f * 300, 20 + f * 40, 0, 7); ctx.fill(); }
    // drips + sprouts in spring
    if (sp > 0) {
      for (let k = 0; k < 8; k++) { const x = 140 + k * 110, h = 30 * out(seg(sp, 0.4 + k * 0.05, 0.9)); ctx.strokeStyle = '#5FC48A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, 1110 + (k % 3) * 40); ctx.lineTo(x + 6, 1110 + (k % 3) * 40 - h); ctx.stroke(); }
    }
    const fig = figure(ctx, 330, 1140, { s: 0.85, body: C.coral, rim: sp > 0.5 ? C.amber : C.cyan, rimSide: 1, t, look: 0.4, mood: s.mood, armL: s.armsUp > 0 ? [lerp(110, -120, s.armsUp), lerp(95, -100, s.armsUp)] : [110, 95], armR: s.armsUp > 0 ? [lerp(70, -60, s.armsUp), lerp(85, -80, s.armsUp)] : [70, 85] });
    zzz(ctx, fig.head[0] + 40, fig.head[1] - 40, t, s.zzz);
    snowfall(ctx, t, 1 - sp, [0, 1500]);
    ctx.restore();
  }

  // ---------- set 1: cabin interior (feast, nook, heart, cooling) ----------
  function interior(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, s.cy);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1A1214'); g.addColorStop(1, '#2A1C18');
    ctx.fillStyle = g; ctx.fillRect(-500, -500, W + 1000, H + 1000);
    for (let k = 0; k < 14; k++) { ctx.fillStyle = k % 2 ? 'rgba(255,200,150,0.03)' : 'rgba(0,0,0,0.08)'; ctx.fillRect(-200, 300 + k * 55, W + 400, 55); }
    // fireplace
    const fire = s.fire;
    ctx.fillStyle = '#2E2624'; ctx.fillRect(340, 640, 260, 300); ctx.fillStyle = '#120C0C'; rr(ctx, 380, 720, 180, 220, 70); ctx.fill();
    bloom(ctx, 470, 880, 600, C.amber, 0.5 * fire);
    for (let k = 0; k < 5; k++) { const fh = (40 + 30 * Math.sin(t * 9 + k * 2)) * fire + 10; ctx.fillStyle = k % 2 ? '#F2B25C' : '#E8603C'; ctx.beginPath(); ctx.ellipse(420 + k * 25, 930 - fh / 2, 14, fh / 2, 0, 0, 7); ctx.fill(); }
    // window with snow
    rr(ctx, 700, 420, 200, 220, 10); ctx.fillStyle = '#0D1A2E'; ctx.fill();
    ctx.save(); rr(ctx, 700, 420, 200, 220, 10); ctx.clip(); snowfall(ctx, t, 1); ctx.restore();
    ctx.strokeStyle = '#3A2A22'; ctx.lineWidth = 10; rr(ctx, 700, 420, 200, 220, 10); ctx.stroke();
    // floor
    ctx.fillStyle = '#20160F'; ctx.fillRect(-500, 1040, W + 1000, 900);
    // table with food
    ctx.fillStyle = '#4A3424'; ctx.fillRect(40, 940, 300, 22); ctx.fillRect(60, 962, 16, 80); ctx.fillRect(300, 962, 16, 80);
    const food = 1 - s.eaten;
    if (food > 0) {
      ctx.globalAlpha = food;
      ctx.fillStyle = '#D9A066'; ctx.beginPath(); ctx.ellipse(110, 925, 50, 22, 0, 0, 7); ctx.fill();
      for (const [ax, col] of [[190, C.coral], [228, '#C24A34'], [208, C.mustard]]) { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(ax, 920 - (ax === 208 ? 22 : 0), 18, 0, 7); ctx.fill(); }
      ctx.fillStyle = '#B5652E'; ctx.beginPath(); ctx.ellipse(290, 922, 34, 20, 0.3, 0, 7); ctx.fill(); ctx.fillStyle = '#EEE3CF'; ctx.fillRect(300, 905, 30, 8);
      ctx.globalAlpha = 1;
    }
    // nook bed
    ctx.fillStyle = '#16100E'; rr(ctx, 560, 820, 440, 240, 110); ctx.fill();
    ctx.fillStyle = '#6A4A36'; rr(ctx, 580, 975, 400, 70, 30); ctx.fill();
    ctx.fillStyle = '#8A6A4E'; rr(ctx, 600, 960, 360, 40, 20); ctx.fill();
    // person: standing at table → curled in the nook
    const curl = s.curl;
    if (curl < 1) { ctx.save(); ctx.globalAlpha = 1 - curl; figure(ctx, 200, 1130, { s: 0.85, body: C.coral, rim: C.amber, rimSide: -1, t, look: -0.5, mood: 'smile', armL: [110, 95], armR: s.eat > 0 ? [-120 + 20 * Math.sin(t * 8), 140] : [70, 85] }); ctx.restore(); }
    if (curl > 0) {
      ctx.save(); ctx.globalAlpha = curl;
      const body = mix(C.coral, COLD, s.cold), rim = s.cold > 0.5 ? C.cyan : C.amber;
      lying(ctx, 880, 960 - 30, 0.62, { pose: 'sit', face: 1, body, rim, rimSide: 1, t: 0, mood: 'flat', look: 0, armL: [60, 120], armR: [40, 140] });
      // blanket
      ctx.fillStyle = mix('#7A5A9A', '#4A5A80', s.cold); rr(ctx, 720, 905, 220, 70, 30); ctx.fill();
      ctx.restore();
      zzz(ctx, 690, 780, t, curl * s.zz);
      if (s.cold > 0) { bloom(ctx, 760, 900, 260, C.cyan, 0.25 * s.cold); }
    }
    ctx.restore();
    // darkness for "somewhere dark"
    if (s.dark > 0) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = hexA('#05080F', 0.4 * s.dark); ctx.fillRect(0, 0, W, H); ctx.restore(); }
  }

  // heart + ECG overlay (screen space)
  function heartPhase(t) {
    const t0 = L(3) - 0.5; if (t < t0) return 0;
    let ph = 0; for (let u = t0; u < t; u += 0.04) ph += bpm(u) / 60 * 0.04; return ph;
  }
  const bpm = t => lerp(70, 8, ease(seg(t, E('seventy'), E('ten') + 1.2)));
  function heartUI(ctx, t, a) {
    if (a <= 0) return;
    const ph = heartPhase(t), beat = Math.exp(-((ph % 1)) * 9);
    ctx.save(); ctx.globalAlpha = a;
    rr(ctx, 110, 350, 820, 170, 26); ctx.fillStyle = hexA(C.badge, 0.9); ctx.fill(); ctx.strokeStyle = hexA(C.coral, 0.6); ctx.lineWidth = 3; ctx.stroke();
    // heart
    const hx = 200, hy = 435, sc = 1 + 0.25 * beat;
    ctx.save(); ctx.translate(hx, hy); ctx.scale(sc, sc); ctx.fillStyle = C.coral; ctx.shadowColor = C.coral; ctx.shadowBlur = 20 + 30 * beat;
    ctx.beginPath(); ctx.moveTo(0, 28); ctx.bezierCurveTo(-60, -10, -30, -55, 0, -25); ctx.bezierCurveTo(30, -55, 60, -10, 0, 28); ctx.fill(); ctx.restore();
    // ECG trace: last 4 seconds
    ctx.save(); rr(ctx, 280, 365, 630, 140, 16); ctx.clip();
    ctx.strokeStyle = C.coral; ctx.lineWidth = 5; ctx.shadowColor = C.coral; ctx.shadowBlur = 12; ctx.beginPath();
    const span = 4, ph0 = heartPhase(t - span);
    for (let k = 0; k <= 120; k++) {
      const u = t - span + span * k / 120, p = ph0 + (heartPhase(u) - ph0);
      const f = p % 1, spike = f < 0.06 ? Math.sin(f / 0.06 * Math.PI) * (f < 0.03 ? -55 : 30) : 0;
      const x = 290 + 610 * k / 120; k ? ctx.lineTo(x, 435 + spike) : ctx.moveTo(x, 435 + spike);
    }
    ctx.stroke(); ctx.restore();
    ctx.restore();
  }

  // ---------- set 2: bear den ----------
  function bear(ctx, x, y, s, awake, t) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const br = 1 + 0.02 * Math.sin(t * (awake ? 2 : 0.6));
    ctx.fillStyle = '#5B4334'; ctx.beginPath(); ctx.ellipse(0, 0, 230 * br, 130 * br, 0, 0, 7); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 230 * br, 130 * br, 0, 0, 7); ctx.clip(); ctx.strokeStyle = C.amber; ctx.lineWidth = 10; ctx.shadowColor = C.amber; ctx.shadowBlur = 16;
    ctx.beginPath(); ctx.ellipse(8, 8, 230 * br, 130 * br, 0, 0, 7); ctx.stroke(); ctx.restore();
    // head
    ctx.fillStyle = '#4E392C'; for (const ex of [130, 200]) { ctx.beginPath(); ctx.arc(ex, -60, 28, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#5B4334'; ctx.beginPath(); ctx.arc(170, 10, 90, 0, 7); ctx.fill();
    ctx.fillStyle = '#8A6A52'; ctx.beginPath(); ctx.ellipse(230, 40, 46, 32, 0.2, 0, 7); ctx.fill();
    ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(266, 30, 11, 0, 7); ctx.fill();
    ctx.strokeStyle = C.ink; ctx.fillStyle = C.ink; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (const ex of [140, 196]) { if (awake) { ctx.beginPath(); ctx.arc(ex, -8, 8, 0, 7); ctx.fill(); } else { ctx.beginPath(); ctx.arc(ex, -12, 11, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); } }
    ctx.restore();
  }
  function den(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 820);
    const g = ctx.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, '#0A1222'); g.addColorStop(1, '#1A2A44');
    ctx.fillStyle = g; ctx.fillRect(-500, -500, W + 1000, 1200);
    for (const st of STARS) { ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 2 + st.p); ctx.fillStyle = C.white; ctx.fillRect(st.x, st.y * 0.6, st.s, st.s); }
    ctx.globalAlpha = 1;
    // earth
    ctx.fillStyle = '#1E1814'; ctx.beginPath(); ctx.moveTo(-500, 620); for (let x = -500; x <= 1600; x += 40) ctx.lineTo(x, 600 - Math.sin(x * 0.005) * 50); ctx.lineTo(1600, 2000); ctx.lineTo(-500, 2000); ctx.fill();
    // snow layer
    ctx.fillStyle = '#C9D6E8'; ctx.beginPath(); ctx.moveTo(-500, 560); for (let x = -500; x <= 1600; x += 40) ctx.lineTo(x, 560 - Math.sin(x * 0.005) * 50); for (let x = 1600; x >= -500; x -= 40) ctx.lineTo(x, 610 - Math.sin(x * 0.005) * 50); ctx.fill();
    // rocks
    const r = mulberry(3); for (let k = 0; k < 18; k++) { ctx.fillStyle = '#2A221C'; ctx.beginPath(); ctx.ellipse(r() * 1100, 700 + r() * 600, 20 + r() * 30, 12 + r() * 16, 0, 0, 7); ctx.fill(); }
    // den cavity
    ctx.fillStyle = '#0F0B09'; ctx.beginPath(); ctx.ellipse(520, 900, 380, 220, 0, 0, 7); ctx.fill();
    bloom(ctx, 520, 900, 420, C.amber, 0.22);
    bear(ctx, 470, 940, 1.0, s.awake, t);
    zzz(ctx, 690, 820, t, 1 - s.awake);
    snowfall(ctx, t, 1, [0, 560]);
    ctx.restore();
  }
  function compare(ctx, a, human) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; rr(ctx, 110, 350, 820, 190, 24); ctx.fillStyle = hexA(C.badge, 0.92); ctx.fill(); ctx.strokeStyle = hexA(C.teal, 0.6); ctx.lineWidth = 3; ctx.stroke();
    ctx.font = `700 36px ${FONT}`; ctx.fillStyle = C.white; ctx.textBaseline = 'middle'; ctx.fillText('BEAR', 150, 410);
    ctx.globalAlpha = a * human.a; ctx.fillText('US', 150, 490); ctx.restore();
    meter(ctx, 330, 397, 560, 0.95, C.teal, a);
    meter(ctx, 330, 477, 560, human.level, C.coral, a * human.a);
  }

  // ---------- set 3: Madagascar night forest, lemur in a hollow ----------
  function forest(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, s.cy);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0A1424'); g.addColorStop(1, '#122A2A');
    ctx.fillStyle = g; ctx.fillRect(-500, -500, W + 1000, H + 1000);
    bloom(ctx, 200, 420, 260, '#DCE6F5', 0.3); ctx.fillStyle = '#E6EDF7'; ctx.beginPath(); ctx.arc(200, 420, 36, 0, 7); ctx.fill();
    for (let k = 0; k < 9; k++) { ctx.fillStyle = '#0D2020'; ctx.beginPath(); ctx.ellipse(k * 140 - 60, 980, 120, 220, 0, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#0A1716'; ctx.fillRect(-500, 1040, W + 1000, 900);
    // big tree with hollow
    ctx.fillStyle = '#2A2420'; ctx.beginPath(); ctx.moveTo(560, 1060); ctx.quadraticCurveTo(620, 700, 590, 340); ctx.lineTo(820, 340); ctx.quadraticCurveTo(800, 700, 880, 1060); ctx.fill();
    ctx.fillStyle = '#1C3A2A'; for (const [lx, ly, lr] of [[600, 330, 120], [760, 300, 140], [880, 360, 110], [680, 250, 100]]) { ctx.beginPath(); ctx.arc(lx, ly, lr, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#0E0907'; ctx.beginPath(); ctx.ellipse(705, 720, 90, 110, 0, 0, 7); ctx.fill();
    bloom(ctx, 705, 740, 200, C.amber, 0.2 * s.lit);
    // lemur
    const lx = 705, ly = 760;
    ctx.strokeStyle = '#6E6A72'; ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(lx, ly - 5, 60, 0.1 * Math.PI, 1.3 * Math.PI); ctx.stroke();
    ctx.fillStyle = '#8A8690'; ctx.beginPath(); ctx.ellipse(lx, ly, 58, 46, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#B9B4BC'; ctx.beginPath(); ctx.arc(lx + 20, ly - 22, 30, 0, 7); ctx.fill();
    ctx.fillStyle = '#5A5660'; for (const ex of [8, 34]) { ctx.beginPath(); ctx.arc(lx + ex, ly - 30, 12, 0, 7); ctx.fill(); }
    ctx.strokeStyle = C.ink; ctx.lineWidth = 3; for (const ex of [8, 34]) { ctx.beginPath(); ctx.arc(lx + ex, ly - 31, 6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); }
    zzz(ctx, lx + 70, ly - 80, t, s.lit);
    // person
    figure(ctx, 270, 1140, { s: 0.85, body: C.coral, rim: C.cyan, rimSide: 1, t, look: 0.7, mood: s.mood, headTilt: s.shake * Math.sin(t * 14) * 10 });
    ctx.restore();
  }

  // ---------- set 4: hospital, cooling ----------
  function hospital(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 860);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0C1626'); g.addColorStop(1, '#14283A');
    ctx.fillStyle = g; ctx.fillRect(-500, -500, W + 1000, H + 1000);
    ctx.fillStyle = '#0A1220'; ctx.fillRect(-500, 1080, W + 1000, 900);
    // monitor
    rr(ctx, 720, 520, 220, 160, 14); ctx.fillStyle = '#1C2A3E'; ctx.fill(); rr(ctx, 735, 535, 190, 130, 8); ctx.fillStyle = '#081420'; ctx.fill();
    ctx.strokeStyle = C.teal; ctx.lineWidth = 4; ctx.beginPath();
    for (let x = 0; x <= 180; x += 4) { const f = ((x / 180) + t * 0.5) % 0.5, y = f < 0.04 ? -40 * Math.sin(f / 0.04 * Math.PI) : 0; x ? ctx.lineTo(740 + x, 600 + y) : ctx.moveTo(740, 600 + y); }
    ctx.stroke(); ctx.fillRect(825, 680, 10, 400);
    // bed
    ctx.fillStyle = '#2A3A50'; ctx.fillRect(140, 940, 640, 30); ctx.fillRect(150, 970, 16, 110); ctx.fillRect(754, 970, 16, 110); ctx.fillRect(140, 860, 20, 110);
    ctx.fillStyle = '#C9D4E4'; rr(ctx, 160, 905, 600, 40, 14); ctx.fill();
    lying(ctx, 700, 905 - 32, 0.72, { body: C.coral, rim: C.cyan, rimSide: 1, t: 0, mood: 'flat', look: 0, armL: [90, 90], armR: [90, 90] });
    ctx.fillStyle = hexA(mix('#9FB8DA', C.cyan, s.cool), 0.95); rr(ctx, 330, 860, 400, 70, 24); ctx.fill();
    bloom(ctx, 460, 880, 380, C.cyan, 0.35 * s.cool);
    bloom(ctx, 220, 860, 180, C.cyan, 0.5 * s.brain);
    ctx.restore();
  }

  // ---------- set 5: spaceship to Mars ----------
  function ship(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0B1222'); g.addColorStop(1, '#16263B');
    ctx.fillStyle = g; ctx.fillRect(-500, -500, W + 1000, H + 1000);
    // window
    ctx.save(); ctx.beginPath(); ctx.arc(540, 560, 230, 0, 7); ctx.fillStyle = '#03060D'; ctx.fill(); ctx.clip();
    for (const st of STARS) { ctx.fillStyle = hexA(C.white, 0.6); ctx.fillRect(st.x, st.y - 100 + (t * 4) % 30, st.s, st.s); }
    const mr = lerp(40, 150, ease(s.mars)); bloom(ctx, 600, 580, mr * 2.4, C.coral, 0.35);
    const mg = ctx.createRadialGradient(570, 550, 10, 600, 580, mr); mg.addColorStop(0, '#E98A5C'); mg.addColorStop(1, '#8C3A22');
    ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(600, 580, mr, 0, 7); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = '#3A4F6E'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(540, 560, 240, 0, 7); ctx.stroke();
    // pods
    const cols = [C.violet, C.teal, C.mustard];
    for (let k = 0; k < 3; k++) {
      const px = 120 + k * 290, py = 900;
      rr(ctx, px - 10, py - 10, 250, 160, 70); ctx.fillStyle = '#22324A'; ctx.fill();
      lying(ctx, px + 210, py + 125 - 24, 0.45, { pose: 'sit', face: 1, body: cols[k], rim: C.cyan, rimSide: 1, t: 0, mood: k === 2 ? 'smile' : 'flat', armL: [60, 120], armR: [40, 140] });
      ctx.save(); rr(ctx, px, py, 230, 140, 64); ctx.fillStyle = hexA(C.cyan, 0.16); ctx.fill(); ctx.strokeStyle = hexA(C.cyan, 0.7); ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
      bloom(ctx, px + 115, py + 70, 200, C.cyan, 0.18);
      ctx.fillStyle = Math.sin(t * 2 + k) > 0 ? C.teal : hexA(C.teal, 0.3); ctx.beginPath(); ctx.arc(px + 115, py + 160, 7, 0, 7); ctx.fill();
    }
    ctx.restore();
  }

  function draw(ctx, t) {
    const D = TL.duration;
    const SETS = [
      [-1, L(1), c => cabin(c, t, { z: lerp(1.0, 1.08, ease(seg(t, 0, L(1)))), spring: 0, mood: 'smile', zzz: seg(t, E('sleep'), E('sleep') + 0.5), armsUp: 0 })],
      [L(1), L(5), c => interior(c, t, {
        z: t < L(3) ? lerp(1.0, 1.1, ease(seg(t, L(1), L(3)))) : lerp(1.1, 1.45, ease(seg(t, L(3) - 0.5, L(3) + 1.5))),
        cx: t < L(2) ? 420 : t < L(3) ? lerp(420, 640, ease(seg(t, L(2), L(2) + 1.2))) : 760, cy: t < L(3) ? 830 : lerp(830, 860, ease(seg(t, L(3), L(3) + 1))),
        fire: 1 - 0.75 * seg(t, E('dark') - 0.3, E('dark') + 0.8), eat: t < E('curl') ? 1 : 0, eaten: seg(t, E('fat'), E('curl')) * 0.8,
        curl: seg(t, E('curl') - 0.2, E('curl') + 0.5), zz: seg(t, E('slow'), E('slow') + 0.5), cold: seg(t, E('cool') - 0.2, E('cool') + 1.6), dark: seg(t, E('dark') - 0.2, E('dark') + 0.6) * 0.8
      })],
      [L(5), L(7), c => den(c, t, { z: t < L(6) ? lerp(1.0, 1.1, ease(seg(t, L(5), L(6)))) : lerp(1.1, 1.02, ease(seg(t, L(6), L(7)))), awake: seg(t, E('wake') - 0.2, E('wake') + 0.2) })],
      [L(7), L(9), c => forest(c, t, {
        z: t < L(8) ? 1.05 : lerp(1.05, 1.9, ease(seg(t, L(8) - 0.3, L(8) + 1.8))), cx: t < L(8) ? 540 : lerp(540, 690, ease(seg(t, L(8) - 0.3, L(8) + 1.8))),
        cy: t < L(8) ? 820 : lerp(820, 760, ease(seg(t, L(8) - 0.3, L(8) + 1.8))), lit: seg(t, E('lemur') - 0.4, E('lemur')),
        shake: seg(t, E('human') - 0.1, E('human') + 0.1) * (1 - seg(t, E('yet') - 0.5, E('yet') - 0.2)), mood: t > E('yet') - 0.1 ? 'smile' : 'flat'
      })],
      [L(9), L(10), c => hospital(c, t, { z: lerp(1.05, 1.15, ease(seg(t, L(9), L(10)))), cool: seg(t, E('cool9') - 0.2, E('cool9') + 0.6), brain: seg(t, E('brain') - 0.2, E('brain') + 0.3) })],
      [L(10), L(12), c => ship(c, t, { z: lerp(1.0, 1.12, ease(seg(t, L(10), L(12)))), mars: seg(t, L(10), L(12)) })],
      [L(12), D + 1, c => cabin(c, t, {
        z: lerp(1.12, 1.0, ease(seg(t, L(12), D))), spring: seg(t, E('opening') - 0.6, E('spring') + 0.4),
        mood: t > E('opening') ? 'smile' : 'flat', zzz: 1 - seg(t, E('opening') - 0.6, E('opening')), armsUp: seg(t, E('spring') - 0.4, E('spring') + 0.4)
      })]
    ];
    const vis = [];
    for (const [s0, s1, fn] of SETS) { const a = seg(t, s0 - 0.45, s0 + 0.05) * (1 - seg(t, s1 - 0.45, s1 + 0.05)); if (a > 0) vis.push([a, fn]); }
    if (vis.length) { ctx.save(); vis[0][1](ctx); ctx.restore(); }
    if (vis.length > 1) layer(ctx, vis[1][0], vis[1][1]);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    // interior overlays
    const fatA = off(2, seg(t, E('fat') - 0.3, E('fat'))) + off(5, seg(t, E('trickle') - 0.3, E('trickle')));
    meter(ctx, 300, t < L(3) ? 520 : 690, 480, t < L(4) ? seg(t, E('feast'), E('fuel') + 0.3) * 0.9 : lerp(0.9, 0.78, seg(t, E('trickle'), L(5))), C.amber, clamp(fatA) * 0.95);
    heartUI(ctx, t, seg(t, L(3) - 0.3, L(3) + 0.2) * (1 - seg(t, L(5) - 0.45, L(5))));
    compare(ctx, seg(t, E('muscles') - 0.3, E('muscles') + 0.2) * (1 - seg(t, L(7) - 0.45, L(7))), { a: seg(t, E('months2') - 0.2, E('months2') + 0.2), level: lerp(0.95, 0.35, ease(seg(t, E('months2'), E('away') + 0.3))) });

    badge(ctx, 540, 440, 'ALL WINTER', C.cyan, off(1, on('winter', 0.25)) * (1 - seg(t, E('spring0') - 0.35, E('spring0') - 0.15)), 52);
    badge(ctx, 540, 440, 'WAKE IN SPRING', C.teal, off(1, on('spring0')), 50);
    badge(ctx, 540, 440, 'FEAST', C.amber, off(2, on('feast')) * (1 - seg(t, E('fat') - 0.3, E('fat') - 0.1)), 54);
    badge(ctx, 540, 440, 'FAT = FUEL', C.amber, off(2, on('fat')), 52);
    badge(ctx, 540, 440, 'SLOW DOWN', C.cyan, off(3, on('slow')), 52);
    badge(ctx, 540, 600, '70 BEATS A MINUTE', C.coral, off(4, on('seventy', 0.25)) * (1 - seg(t, E('ten') - 0.35, E('ten') - 0.15)), 44);
    badge(ctx, 540, 600, 'UNDER 10', C.cyan, off(4, on('ten', 0.25)), 54);
    badge(ctx, 540, 600, 'BODY COOLS', C.cyan, off(5, on('cool')) * (1 - seg(t, E('trickle') - 0.35, E('trickle') - 0.15)), 50);
    badge(ctx, 540, 600, 'A TRICKLE OF FAT', C.amber, off(5, on('trickle')), 46);
    badge(ctx, 540, 400, 'MONTHS', C.amber, off(6, on('months')) * (1 - seg(t, E('eating') - 0.3, E('eating') - 0.1)), 52);
    badge(ctx, 540, 380, 'NO EATING', C.coral, off(6, on('eating')), 42);
    badge(ctx, 540, 470, 'NO DRINKING', C.coral, off(6, on('drinking')), 42);
    badge(ctx, 540, 560, 'NO PEEING', C.coral, off(6, on('peeing')), 42);
    badge(ctx, 540, 640, 'MUSCLES INTACT', C.teal, off(7, on('intact')) * (1 - seg(t, E('waste') - 0.35, E('waste') - 0.15)), 46);
    badge(ctx, 540, 640, 'OURS WASTE AWAY', C.coral, off(7, on('waste')), 46);
    badge(ctx, 540, 440, 'NO HUMAN', C.coral, off(8, on('human')) * (1 - seg(t, E('yet') - 0.3, E('yet') - 0.1)), 52);
    badge(ctx, 540, 440, '...YET', C.amber, off(8, on('yet')), 56);
    badge(ctx, 540, 440, 'MADAGASCAR', C.teal, off(9, on('madagascar')) * (1 - seg(t, E('primate') - 0.3, E('primate') - 0.1)), 50);
    badge(ctx, 540, 440, 'PRIMATE COUSIN', C.amber, off(9, on('primate')), 48);
    badge(ctx, 540, 440, 'COOLED', C.cyan, off(10, on('cool9')) * (1 - seg(t, E('brain') - 0.3, E('brain') - 0.1)), 54);
    badge(ctx, 540, 440, 'PROTECTS THE BRAIN', C.cyan, off(10, on('brain', 0.25)), 44);
    badge(ctx, 540, 900, 'LONG TRIPS', C.cyan, off(11, on('trips')) * (1 - seg(t, E('mars') - 0.3, E('mars') - 0.1)), 50);
    badge(ctx, 540, 900, 'MARS', C.coral, off(11, on('mars')), 56);
    badge(ctx, 300, 400, 'LESS FOOD', C.teal, off(12, on('food')), 40);
    badge(ctx, 760, 400, 'LESS AIR', C.teal, off(12, on('air')), 40);
    badge(ctx, 300, 780, 'LESS SPACE', C.teal, off(12, on('space11')), 40);
    badge(ctx, 760, 780, 'NEVER BORED', C.mustard, off(12, on('bored')), 40);
    badge(ctx, 540, 440, 'SPRING', C.teal, on('spring', 0.25), 56);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
