// Scene module: "The doctor who asked doctors to wash their hands" — sets: gaslit hospital hall → two maternity wards (split) →
// autopsy room pans to the ward (glowing specks on hands) → chlorine basin → wards (rate plunges) → hall (backs turned, he leaves)
// → microscope germs → basin again (modern tap).
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Wash your hands?', 'Vienna, 1847', 'Ward one: midwives', 'Ward two: doctors', 'Mothers begged', 'A small cut',
    'From the dead...', 'Chlorine water', 'Deaths plunge', 'Insulted', 'Pushed out', 'Germs!', 'Simple life-saver'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const FLOOR = 1120, GERM = '#8BE36B';
  function gasLamp(ctx, x, y, t, a = 1, seed = 0) {
    const fl = 0.85 + 0.15 * Math.sin(t * 9 + seed) * Math.sin(t * 3.7 + seed * 2);
    ctx.strokeStyle = '#3A4A60'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x, y - 90); ctx.lineTo(x, y - 30); ctx.stroke();
    ctx.fillStyle = '#2A3A50'; ctx.beginPath(); ctx.moveTo(x - 30, y - 30); ctx.lineTo(x + 30, y - 30); ctx.lineTo(x + 20, y + 30); ctx.lineTo(x - 20, y + 30); ctx.closePath(); ctx.fill();
    ctx.fillStyle = hexA('#FFD58A', 0.25 + 0.75 * a); ctx.beginPath(); ctx.ellipse(x, y + 2, 13, 20, 0, 0, 7); ctx.fill();
    bloom(ctx, x, y, 320, C.amber, 0.5 * a * fl);
  }

  // ---------- set: gaslit hall ----------
  function hall(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900, 0, 0);
    const lampA = s.lamp;
    const g = ctx.createLinearGradient(0, 0, 0, FLOOR); g.addColorStop(0, '#0A1220'); g.addColorStop(1, mix('#101B2D', '#1E2E46', lampA));
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, FLOOR + 600);
    // arched windows with moonlight
    for (const wx of [170, 540, 910]) {
      ctx.fillStyle = '#0D1A2E'; ctx.beginPath(); ctx.moveTo(wx - 85, 900); ctx.lineTo(wx - 85, 560); ctx.arc(wx, 560, 85, Math.PI, 0); ctx.lineTo(wx + 85, 900); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#26364C'; ctx.lineWidth = 10; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(wx, 480); ctx.lineTo(wx, 900); ctx.moveTo(wx - 85, 700); ctx.lineTo(wx + 85, 700); ctx.stroke();
    }
    bloom(ctx, 540, 620, 260, '#9FB8DA', 0.12);
    // floor tiles
    const fg = ctx.createLinearGradient(0, FLOOR, 0, 1700); fg.addColorStop(0, mix('#1A2638', '#2E3C52', lampA)); fg.addColorStop(1, '#070D18');
    ctx.fillStyle = fg; ctx.fillRect(-600, FLOOR, W + 1200, 900);
    ctx.strokeStyle = hexA('#3A4A60', 0.5); ctx.lineWidth = 3;
    for (let k = -8; k <= 8; k++) { ctx.beginPath(); ctx.moveTo(540 + k * 90, FLOOR); ctx.lineTo(540 + k * 260, 1700); ctx.stroke(); }
    for (const [lx, sd] of [[355, 1], [725, 2]]) gasLamp(ctx, lx, 470, t, lampA * (sd === 2 ? s.lamp2 : 1), sd);
    if (s.who) s.who(ctx);
    ctx.restore();
  }

  // ---------- set: two wards side by side ----------
  function bed(ctx, x, y, sc, head, lit, t, k) {
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    ctx.fillStyle = '#2A3A50'; ctx.fillRect(-110, -10, 10, 70); ctx.fillRect(100, 10, 10, 50);
    ctx.fillStyle = '#3A4A60'; ctx.fillRect(-112, -60, 14, 120);
    rr(ctx, -100, -10, 210, 36, 10); ctx.fillStyle = '#C9D3E2'; ctx.fill();
    rr(ctx, -96, -38, 60, 30, 12); ctx.fillStyle = '#E6ECF4'; ctx.fill();
    ctx.beginPath(); ctx.arc(-66, -40, 22, 0, 7); ctx.fillStyle = C.ink; ctx.fill();
    rr(ctx, -40, -26, 150, 30, 14); ctx.fillStyle = head; ctx.fill();
    // bedside candle
    ctx.fillStyle = '#E6ECF4'; ctx.fillRect(130, -10, 10, 26);
    if (lit > 0.02) { ctx.fillStyle = hexA('#FFD58A', lit); ctx.beginPath(); ctx.ellipse(135, -20, 6, 10 + Math.sin(t * 11 + k) * 1.5, 0, 0, 7); ctx.fill(); bloom(ctx, 135, -20, 110, C.amber, 0.45 * lit); }
    ctx.restore();
  }
  function wards(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, 860, 0, 0);
    // left: midwives (warm)
    let g = ctx.createLinearGradient(0, 360, 0, FLOOR); g.addColorStop(0, '#16202E'); g.addColorStop(1, mix('#2A2A30', '#3A3226', s.warmL));
    ctx.fillStyle = g; ctx.fillRect(-400, 300, 940, FLOOR - 300);
    g = ctx.createLinearGradient(0, 360, 0, FLOOR); g.addColorStop(0, '#0B1322'); g.addColorStop(1, mix('#141E30', '#1B1830', s.coldR));
    ctx.fillStyle = g; ctx.fillRect(540, 300, 940, FLOOR - 300);
    // windows
    for (const wx of [150, 930]) { ctx.fillStyle = '#0D1A2E'; rr(ctx, wx - 60, 600, 120, 150, 60); ctx.fill(); ctx.strokeStyle = '#26364C'; ctx.lineWidth = 8; ctx.stroke(); }
    gasLamp(ctx, 330, 640, t, 0.9, 1); gasLamp(ctx, 760, 640, t, 0.4 + 0.3 * (1 - s.coldR), 3);
    // floor
    ctx.fillStyle = '#121C2C'; ctx.fillRect(-400, FLOOR, 1880, 700);
    // beds
    const heads = [C.coral, C.mustard, C.violet];
    for (let k = 0; k < 3; k++) {
      bed(ctx, 230 + (k % 2) * 60, 840 + k * 120, 0.8 + k * 0.12, heads[k], 0.9, t, k);
      const out = s.outR[k] || 0;
      bed(ctx, 780 + (k % 2) * 60, 840 + k * 120, 0.8 + k * 0.12, heads[(k + 1) % 3], 0.9 * (1 - out), t, k + 3);
    }
    // dividing wall
    const wg = ctx.createLinearGradient(520, 0, 560, 0); wg.addColorStop(0, '#0A1220'); wg.addColorStop(0.5, '#2A3A50'); wg.addColorStop(1, '#0A1220');
    ctx.fillStyle = wg; ctx.fillRect(522, 300, 36, FLOOR + 400);
    if (s.who) s.who(ctx);
    ctx.restore();
    // labels + meters (screen space)
    badge(ctx, 280, 420, 'MIDWIVES', C.teal, s.labL, 40);
    badge(ctx, 800, 420, 'DOCTORS', C.violet, s.labR, 40);
    if (s.met > 0) {
      ctx.save(); ctx.globalAlpha = s.met; ctx.font = `700 30px ${FONT}`; ctx.fillStyle = hexA(C.white, 0.8); ctx.textAlign = 'center';
      ctx.fillText('DEATHS', 280, 560); ctx.fillText('DEATHS', 800, 560); ctx.restore();
      meter(ctx, 140, 480, 280, s.lvL, C.teal, s.met);
      meter(ctx, 660, 480, 280, s.lvR, s.lvR > 0.3 ? C.coral : C.teal, s.met);
    }
  }

  // ---------- set: autopsy room → ward (wide, camera pans right) ----------
  const SPECKS = (() => { const r = mulberry(17); return Array.from({ length: 16 }, () => [(r() - 0.5) * 50, (r() - 0.5) * 40, r() * 6, 3 + r() * 4]); })();
  function specks(ctx, x, y, a, t) {
    if (a <= 0) return;
    bloom(ctx, x, y, 70, GERM, 0.35 * a);
    ctx.fillStyle = hexA(GERM, 0.9 * a);
    for (const [dx, dy, p, r] of SPECKS.slice(0, 10)) { ctx.beginPath(); ctx.arc(x + dx + Math.sin(t * 3 + p) * 4, y + dy + Math.cos(t * 2.6 + p) * 4, r, 0, 7); ctx.fill(); }
  }
  function autopsy(ctx, t, s) {
    ctx.save(); camera(ctx, 1, s.cx, 900, 0, 0);
    // autopsy room: cold, green-grey
    let g = ctx.createLinearGradient(0, 300, 0, FLOOR); g.addColorStop(0, '#0A1414'); g.addColorStop(1, '#182628');
    ctx.fillStyle = g; ctx.fillRect(-600, 200, 1700, FLOOR - 200);
    // ward side: warm
    g = ctx.createLinearGradient(0, 300, 0, FLOOR); g.addColorStop(0, '#16202E'); g.addColorStop(1, '#2E2A2C');
    ctx.fillStyle = g; ctx.fillRect(1100, 200, 1300, FLOOR - 200);
    // wall with doorway between
    ctx.fillStyle = '#0A1220'; ctx.fillRect(1000, 200, 120, FLOOR - 200);
    ctx.fillStyle = '#05080F'; rr(ctx, 1010, 700, 100, FLOOR - 700, 40); ctx.fill();
    ctx.fillStyle = '#101820'; ctx.fillRect(-600, FLOOR, 3000, 800);
    // hanging lamp over table (cold)
    ctx.strokeStyle = '#3A4A60'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(420, 200); ctx.lineTo(420, 560); ctx.stroke();
    ctx.fillStyle = '#2A3A50'; ctx.beginPath(); ctx.moveTo(360, 600); ctx.lineTo(480, 600); ctx.lineTo(440, 560); ctx.lineTo(400, 560); ctx.closePath(); ctx.fill();
    bloom(ctx, 420, 640, 380, '#BFE8D8', 0.3);
    // covered table
    ctx.fillStyle = '#2A3A50'; ctx.fillRect(250, 930, 12, 190); ctx.fillRect(580, 930, 12, 190);
    ctx.fillStyle = '#B9C6C9'; ctx.beginPath(); ctx.moveTo(230, 940); ctx.quadraticCurveTo(300, 860, 380, 885); ctx.quadraticCurveTo(470, 870, 610, 900); ctx.lineTo(620, 960); ctx.lineTo(225, 960); ctx.closePath(); ctx.fill();
    ctx.fillStyle = hexA('#7E8E92', 0.7); ctx.fillRect(225, 955, 395, 14);
    // ward beds on the right
    const heads = [C.coral, C.violet, C.mustard];
    for (let k = 0; k < 3; k++) bed(ctx, 1300 + k * 260, 960, 1.0, heads[k], 0.9, t, k + 7);
    gasLamp(ctx, 1560, 520, t, 0.9, 5);
    if (s.who) s.who(ctx);
    ctx.restore();
  }

  // ---------- set: basin close-up with hands ----------
  const BUB = (() => { const r = mulberry(51); return Array.from({ length: 26 }, () => [(r() - 0.5) * 380, r() * 6, 8 + r() * 14, r()]); })();
  function basin(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 900, 0, 0);
    const g = ctx.createRadialGradient(540, 700, 60, 540, 900, 1100);
    g.addColorStop(0, s.modern ? '#2A3448' : '#1A2638'); g.addColorStop(1, '#060A12');
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    bloom(ctx, 540, 560, 520, C.amber, s.modern ? 0.35 : 0.25);
    if (s.modern) {
      // modern tile wall + tap
      ctx.strokeStyle = hexA('#3A4A60', 0.5); ctx.lineWidth = 3;
      for (let y = 340; y < 820; y += 80) { ctx.beginPath(); ctx.moveTo(-100, y); ctx.lineTo(1200, y); ctx.stroke(); }
      for (let x = 0; x < 1100; x += 120) { ctx.beginPath(); ctx.moveTo(x, 340); ctx.lineTo(x, 820); ctx.stroke(); }
      ctx.fillStyle = '#8A9AB0'; rr(ctx, 515, 560, 50, 160, 20); ctx.fill(); rr(ctx, 515, 560, 170, 44, 20); ctx.fill();
      // water stream
      ctx.fillStyle = hexA('#9FE6F5', 0.6); ctx.fillRect(650, 600, 18, 330); bloom(ctx, 659, 760, 120, C.cyan, 0.3);
    } else {
      // jug
      ctx.fillStyle = '#5A6A80'; ctx.beginPath(); ctx.moveTo(780, 820); ctx.lineTo(860, 820); ctx.lineTo(880, 600); ctx.lineTo(760, 600); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#5A6A80'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(880, 690, 40, -1.2, 1.2); ctx.stroke();
    }
    // basin bowl
    ctx.fillStyle = '#C9D3E2'; ctx.beginPath(); ctx.ellipse(540, 930, 360, 90, 0, 0, Math.PI); ctx.lineTo(180, 930); ctx.fill();
    ctx.beginPath(); ctx.moveTo(180, 930); ctx.quadraticCurveTo(220, 1110, 540, 1120); ctx.quadraticCurveTo(860, 1110, 900, 930); ctx.fillStyle = '#AEB9C9'; ctx.fill();
    // water surface
    const wc = s.modern ? '#7FD6EA' : '#9FEFC8';
    ctx.fillStyle = hexA(wc, 0.85); ctx.beginPath(); ctx.ellipse(540, 935, 330, 72, 0, 0, 7); ctx.fill();
    bloom(ctx, 540, 935, 360, wc, 0.35);
    ctx.strokeStyle = '#E6ECF4'; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(540, 930, 360, 90, 0, 0, 7); ctx.stroke();
    // hands (forearms from below)
    const rub = Math.sin(t * 9) * 26 * s.rub;
    for (const k of [-1, 1]) {
      const hx = 540 + k * (70 + rub * k * 0.5) + rub, hy = 900 + Math.cos(t * 9) * 8 * s.rub;
      limb(ctx, [[540 + k * 300, 1750], [540 + k * 210, 1250], [hx, hy]], 40);
      ctx.beginPath(); ctx.arc(hx, hy, 46, 0, 7); ctx.fillStyle = C.ink; ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.arc(hx, hy, 46, 0, 7); ctx.clip(); ctx.beginPath(); ctx.arc(hx + 6, hy + 4, 46, 0, 7);
      ctx.strokeStyle = C.cyan; ctx.lineWidth = 7; ctx.shadowColor = C.cyan; ctx.shadowBlur = 12; ctx.stroke(); ctx.restore();
      specks(ctx, hx, hy - 10, s.germs, t);
    }
    // bubbles / washed-off specks rising
    for (const [dx, p, r, d] of BUB) {
      const f = (t * (0.35 + d * 0.3) + p) % 1, a = s.bub * Math.sin(Math.PI * f);
      if (a <= 0.02) continue;
      ctx.globalAlpha = a; ctx.strokeStyle = s.modern ? '#E6F6FF' : GERM; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(540 + dx + Math.sin(t * 2 + p * 9) * 12, 900 - f * 380, r, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  // ---------- set: microscope view ----------
  const BUGS = (() => { const r = mulberry(73); return Array.from({ length: 22 }, () => ({ a: r() * 7, d: Math.sqrt(r()) * 270, rod: r() < 0.55, rot: r() * 7, p: r() * 6, c: r() < 0.6 ? GERM : C.violet })); })();
  function micro(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 780, 0, 0);
    ctx.fillStyle = '#05080F'; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    const cx = 540, cy = 780, R = 340;
    bloom(ctx, cx, cy, 560, C.amber, 0.2);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip();
    const g = ctx.createRadialGradient(cx - 60, cy - 60, 20, cx, cy, R); g.addColorStop(0, '#E9DDB2'); g.addColorStop(1, '#8A7A50');
    ctx.fillStyle = g; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    BUGS.forEach((b, i) => {
      const a = seg(s.show, (i % 7) / 10, (i % 7) / 10 + 0.3); if (a <= 0) return;
      const x = cx + Math.cos(b.a + t * 0.05) * b.d + Math.sin(t * 1.3 + b.p) * 8, y = cy + Math.sin(b.a + t * 0.05) * b.d + Math.cos(t * 1.1 + b.p) * 8;
      ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(b.rot + Math.sin(t + b.p) * 0.3);
      ctx.shadowColor = b.c; ctx.shadowBlur = 20 * s.glow; ctx.fillStyle = mix('#5A6A40', b.c, s.glow);
      if (b.rod) { rr(ctx, -28, -10, 56, 20, 10); ctx.fill(); } else { ctx.beginPath(); ctx.arc(0, 0, 14, 0, 7); ctx.fill(); }
      ctx.restore();
    });
    ctx.restore();
    ctx.lineWidth = 34; ctx.strokeStyle = '#1C2636'; ctx.beginPath(); ctx.arc(cx, cy, R + 17, 0, 7); ctx.stroke();
    ctx.lineWidth = 4; ctx.strokeStyle = hexA(C.amber, 0.6); ctx.beginPath(); ctx.arc(cx, cy, R + 34, 0, 7); ctx.stroke();
    ctx.restore();
  }

  // ---------- timeline ----------
  const X = 0.45;
  function draw(ctx, t) {
    const T = TL.duration;
    const HERO = C.teal;
    // HALL A (line 0)
    const hallA = () => hall.bind(null);
    const setHallA = c => hall(c, t, {
      z: lerp(1.0, 1.08, ease(seg(t, 0, L(1)))), lamp: 1, lamp2: 1,
      who: cc => {
        const up = seg(t, E('wash') - 0.4, E('wash'));
        figure(cc, 300, FLOOR, { s: 1.05, body: HERO, rim: C.amber, rimSide: 1, t, look: 0.8, mood: t > E('refused') ? 'worry' : 'flat',
          armR: [lerp(70, -50, up), lerp(85, -95, up)], armL: [lerp(110, 200, up), lerp(95, 250, up)] });
        if (up > 0) bloom(cc, 340, 740, 90, C.cyan, 0.3 * up);
        const away = seg(t, E('refused') - 0.2, E('refused') + 0.2);
        figure(cc, 690, FLOOR, { s: 1.0, body: C.violet, rim: C.amber, rimSide: -1, t, look: lerp(-0.8, 0.9, away), mood: 'flat', armR: [150, 30], armL: [30, 150] });
        figure(cc, 870, FLOOR, { s: 0.95, body: C.mustard, rim: C.amber, rimSide: -1, t: t + 2, look: lerp(-0.8, 1, away), mood: 'flat', armR: [150, 30], armL: [30, 150] });
      }
    });
    // WARDS (lines 1-4, 8)
    const setWards = c => {
      const second = t > L(7);
      const push = t < L(3) ? lerp(1.0, 1.04, ease(seg(t, L(1), L(3)))) : t < L(4) ? lerp(1.04, 1.1, ease(seg(t, L(3), L(4)))) : lerp(1.1, 1.14, ease(seg(t, L(4), L(5))));
      const cx = t < L(2) ? 540 : t < L(3) ? lerp(540, 470, ease(seg(t, L(2), L(2) + 1))) : t < L(4) ? lerp(470, 610, ease(seg(t, L(3), L(3) + 1))) : 610;
      const outR = second ? [0, 0, 0] : [seg(t, E('double') - 0.2, E('double') + 0.2), 0, seg(t, E('double') + 0.2, E('double') + 0.6)];
      wards(c, t, {
        z: second ? lerp(1.0, 1.05, ease(seg(t, L(8), L(9)))) : push, cx: second ? 540 : cx,
        warmL: second ? 1 : seg(t, E('midwives') - 0.3, E('midwives') + 0.3), coldR: second ? 1 - seg(t, E('fell'), E('one') + 0.6) : seg(t, E('doctors') - 0.3, E('doctors') + 0.3),
        outR,
        labL: second ? 1 : seg(t, E('two') - 0.2, E('two') + 0.2) * 1, labR: second ? 1 : seg(t, E('two') + 0.1, E('two') + 0.5),
        met: second ? 1 : seg(t, E('few') - 0.3, E('few')),
        lvL: 0.22, lvR: second ? lerp(0.6, 0.06, ease(seg(t, E('fell') - 0.1, E('one') + 0.5))) : lerp(0.22, 0.6, ease(seg(t, E('double') - 0.5, E('double') + 0.3))),
        who: (!second && t > L(4) - 0.5) ? cc => {
          const a = seg(t, L(4) - 0.5, L(4) + 0.2);
          cc.globalAlpha = a;
          figure(cc, lerp(900, 640, out(seg(t, L(4) - 0.5, L(4) + 0.6))), FLOOR + 30, { s: 0.85, body: C.coral, rim: C.amber, rimSide: -1, t, look: -0.9, mood: 'worry',
            headTilt: Math.sin(t * 7) * 8 * seg(t, E('begged'), E('begged') + 0.3), armR: [-150, -40], armL: [-120, -60], step: t * 6 * (1 - seg(t, L(4) + 0.4, L(4) + 0.6)) });
          cc.globalAlpha = 1;
        } : null
      });
    };
    // AUTOPSY → WARD (lines 5-6)
    const setAutopsy = c => {
      const walk = seg(t, L(6) + 0.2, E('mothers') + 0.3);
      const dx = lerp(700, 1450, ease(walk));
      autopsy(c, t, {
        cx: lerp(470, 1350, ease(seg(t, L(6) + 0.1, E('mothers') + 0.6))),
        who: cc => {
          // the friend: small cut, then fever
          const sick = seg(t, E('same') - 0.2, E('same') + 0.8);
          const fa = 1 - seg(t, L(6), L(6) + 0.5);
          if (fa > 0) {
            cc.globalAlpha = fa;
            const f = figure(cc, 760, FLOOR, { s: 0.95, body: C.mustard, rim: '#BFE8D8', rimSide: -1, t, look: -0.6, mood: sick > 0.3 ? 'sad' : (t > E('cut') ? 'o' : 'flat'),
              headTilt: sick * 18, armR: [-160, -120], armL: [150, 80] });
            const cut = seg(t, E('cut'), E('cut') + 0.15) * (1 - seg(t, E('cut') + 0.6, E('cut') + 1.4));
            if (cut > 0) { bloom(cc, f.hand[0], f.hand[1], 80, C.coral, 0.8 * cut); cc.fillStyle = C.coral; cc.beginPath(); cc.arc(f.hand[0], f.hand[1], 9, 0, 7); cc.fill(); }
            if (sick > 0) bloom(cc, f.head[0], f.head[1], 160, C.coral, 0.45 * sick * (0.7 + 0.3 * Math.sin(t * 6)));
            cc.globalAlpha = 1;
          }
          // doctors walk from the table to the beds, specks on their hands
          const da = seg(t, L(6) - 0.2, L(6) + 0.3);
          if (da > 0) {
            cc.globalAlpha = da;
            for (const [off, col, ph] of [[0, C.violet, 0], [-170, C.slate2, 1.7]]) {
              const f = figure(cc, dx + off, FLOOR, { s: 0.95, body: col, rim: C.amber, rimSide: -1, t: t + ph, look: 0.8, mood: 'flat', step: walk > 0 && walk < 1 ? t * 8 + ph : 0, armR: [20, 10] });
              specks(cc, f.hand[0], f.hand[1], seg(t, E('carrying') - 0.2, E('carrying') + 0.3), t + ph);
            }
            cc.globalAlpha = 1;
          }
        }
      });
    };
    const setBasin = c => basin(c, t, {
      z: lerp(1.0, 1.06, ease(seg(t, L(7), L(8)))), rub: seg(t, E('scrub') - 0.2, E('scrub') + 0.2), modern: false,
      germs: 1 - seg(t, E('chlorine'), E('chlorine') + 1.4), bub: seg(t, E('scrub'), E('chlorine') + 0.2) * (1 - seg(t, L(8) - 0.6, L(8)))
    });
    const setBasin2 = c => basin(c, t, { z: lerp(1.04, 1.12, ease(seg(t, L(12), T))), rub: seg(t, L(12) - 0.3, L(12) + 0.3), modern: true, germs: 0, bub: seg(t, L(12) - 0.2, L(12) + 0.6) });
    // HALL B (lines 9-10)
    const setHallB = c => {
      const leave = seg(t, E('lost') - 0.2, E('ignored') + 0.6);
      hall(c, t, {
        z: lerp(1.06, 1.0, ease(seg(t, L(9), L(11)))), lamp: 1 - 0.5 * seg(t, E('died') - 0.3, E('ignored') + 0.5), lamp2: 1 - 0.8 * seg(t, E('died') - 0.3, E('died') + 0.4),
        who: cc => {
          const backs = seg(t, E('insulted') - 0.3, E('insulted') + 0.2);
          figure(cc, 690, FLOOR, { s: 1.0, body: C.violet, rim: C.amber, rimSide: -1, t, look: lerp(-0.8, 1, backs), mood: t > E('causing') ? 'worry' : 'flat', armR: [150, 30], armL: [30, 150], headTilt: backs * 10 });
          figure(cc, 870, FLOOR, { s: 0.95, body: C.mustard, rim: C.amber, rimSide: -1, t: t + 2, look: lerp(-0.8, 1, seg(t, E('insulted'), E('insulted') + 0.4)), mood: 'worry', armR: [150, 30], armL: [30, 150] });
          cc.globalAlpha = 1 - 0.85 * seg(t, E('ignored') - 0.2, E('ignored') + 0.8);
          figure(cc, lerp(360, -40, ease(leave)), FLOOR, { s: 1.05, body: HERO, rim: C.amber, rimSide: 1, t, look: leave > 0 ? -0.9 : 0.8, mood: t > E('insulted') ? 'sad' : 'flat',
            step: leave > 0 && leave < 1 ? t * 7 : 0 });
          cc.globalAlpha = 1;
        }
      });
    };
    const setMicro = c => micro(c, t, { z: lerp(0.95, 1.08, ease(seg(t, L(11) - 0.4, L(12)))), show: seg(t, L(11) - 0.3, E('germs') + 0.2), glow: seg(t, E('germs') - 0.2, E('germs') + 0.3) });

    const cuts = [0, L(1), L(5), L(7), L(8), L(9), L(11), L(12), 1e9];
    const sets = [setHallA, setWards, setAutopsy, setBasin, setWards, setHallB, setMicro, setBasin2];
    let k = 0; for (let i = 1; i < cuts.length - 1; i++) if (t >= cuts[i] - X) k = i;
    const a = seg(t, cuts[k] - X, cuts[k] + 0.1);
    if (k > 0 && a < 1) sets[k - 1](ctx);
    layer(ctx, k === 0 ? 1 : a, sets[k]);

    // ---------- badges ----------
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (i, v) => v * (1 - seg(t, L(i) - 0.25, L(i)));
    const on = (e, early = 0.2) => seg(t, E(e) - early, E(e) - early + 0.3);
    badge(ctx, 540, 470, '1847', C.amber, off(1, on('y1847')) * (1 - seg(t, E('refused') - 0.3, E('refused') - 0.1)), 54);
    badge(ctx, 560, 470, 'MOST REFUSED', C.coral, off(1, on('refused')), 50);
    badge(ctx, 540, 1450, 'VIENNA', C.amber, off(2, on('vienna')) * (1 - seg(t, E('two') - 0.3, E('two') - 0.1)), 46);
    badge(ctx, 540, 1450, 'TWO WARDS', C.cyan, off(2, on('two')), 46);
    badge(ctx, 280, 1450, 'FEW DEATHS', C.teal, off(3, on('few')), 42);
    badge(ctx, 620, 1450, 'MORE THAN DOUBLE', C.coral, off(4, on('double')), 44);
    badge(ctx, 540, 1450, 'BEGGED', C.coral, off(5, on('begged')), 46);
    badge(ctx, 540, 470, 'A SMALL CUT', C.coral, off(5, on('cut')) * (1 - seg(t, E('same') - 0.3, E('same') - 0.1)), 46);
    badge(ctx, 540, 470, 'SAME FEVER', C.coral, off(6, on('same')), 48);
    badge(ctx, 540, 470, 'FROM THE DEAD...', GERM, off(7, on('dead')) * (1 - seg(t, E('mothers') - 0.3, E('mothers') - 0.1)), 44);
    badge(ctx, 540, 470, '...TO THE MOTHERS', C.amber, off(7, on('mothers')), 44);
    badge(ctx, 540, 470, 'CHLORINE WATER', GERM, off(8, on('chlorine')), 48);
    badge(ctx, 540, 1450, '1 OR 2 IN 100', C.teal, off(9, on('one', 0.3)), 50);
    badge(ctx, 540, 470, 'INSULTED', C.coral, off(10, on('insulted')), 50);
    badge(ctx, 540, 470, 'LOST HIS POST', C.coral, off(11, on('lost')) * (1 - seg(t, E('ignored') - 0.3, E('ignored') - 0.1)), 46);
    badge(ctx, 540, 470, 'IGNORED', '#9FB8DA', off(11, on('ignored')), 50);
    badge(ctx, 540, 1450, 'GERMS', GERM, off(12, on('germs')) * (1 - seg(t, E('catch') - 0.3, E('catch') - 0.1)), 50);
    badge(ctx, 540, 1450, 'HE WAS RIGHT', C.amber, off(12, on('catch')), 50);
    badge(ctx, 540, 470, 'LIFE-SAVER', C.cyan, on('life'), 52);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
