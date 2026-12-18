// Scene module: "How websites check your password without knowing it" — sets: late-night desk (login, unknown) →
// server room (one-way scrambler machine, vault keeps only the jumble, login match, thief gets jumbles) → desk (email red flag).
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ["They don't know it", 'On purpose', 'One-way scrambler', "Can't turn it back", 'Site keeps the jumble',
    'Log in: scramble again', "Match = you're in", 'Stolen? Just jumbles', 'The red-flag test'];
  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }
  const PW = 'sunset42', HASH = '9F3AC71E';
  const LOOT = ['A7C2E91B', '04DF6B3E', 'E58A1C9F', '3B90D47A', 'C16E2F08'];

  function tile(ctx, x, y, text, col, a, sc = 1, dots = false) {
    if (a <= 0 || sc <= 0.01) return;
    ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.scale(sc, sc);
    ctx.font = `700 44px ${FONT}`;
    const w = dots ? 250 : ctx.measureText(text).width + 56, h = 84;
    ctx.shadowColor = col; ctx.shadowBlur = 26; rr(ctx, -w / 2, -h / 2, w, h, 16); ctx.fillStyle = '#0B1424'; ctx.fill();
    ctx.shadowBlur = 12; ctx.lineWidth = 4; ctx.strokeStyle = col; ctx.stroke(); ctx.shadowBlur = 0;
    ctx.fillStyle = C.white; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (dots) for (let k = 0; k < 8; k++) { ctx.beginPath(); ctx.arc(-98 + k * 28, 0, 9, 0, 7); ctx.fill(); }
    else ctx.fillText(text, 0, 3);
    ctx.restore();
  }

  // ---------- set A: late-night desk ----------
  const CITY = (() => { const r = mulberry(4); return Array.from({ length: 26 }, () => ({ x: 660 + r() * 230, y: 430 + r() * 230, on: r() })); })();
  function desk(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, 820);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0C1626'); g.addColorStop(1, '#16263B');
    ctx.fillStyle = g; ctx.fillRect(-400, -400, W + 800, H + 800);
    // window with a city at night
    rr(ctx, 640, 380, 270, 330, 12); ctx.fillStyle = '#0A1322'; ctx.fill();
    ctx.save(); rr(ctx, 640, 380, 270, 330, 12); ctx.clip();
    for (let k = 0; k < 6; k++) { ctx.fillStyle = '#111D30'; ctx.fillRect(650 + k * 45, 520 + (k % 3) * 40, 38, 300); }
    for (const c of CITY) { ctx.fillStyle = hexA(C.amber, c.on > 0.4 ? 0.7 : 0.15); ctx.fillRect(c.x, c.y + 80, 7, 9); }
    ctx.restore();
    ctx.strokeStyle = C.slate; ctx.lineWidth = 10; rr(ctx, 640, 380, 270, 330, 12); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(775, 380); ctx.lineTo(775, 710); ctx.stroke();
    // desk lamp
    ctx.fillStyle = C.slate2; ctx.fillRect(195, 860, 12, 150); ctx.beginPath(); ctx.moveTo(150, 870); ctx.lineTo(250, 870); ctx.lineTo(225, 820); ctx.lineTo(175, 820); ctx.fill();
    bloom(ctx, 200, 900, 300, C.amber, 0.28);
    // desk
    ctx.fillStyle = C.slate; ctx.fillRect(100, 1010, 840, 26); ctx.fillStyle = '#0E1828'; ctx.fillRect(120, 1036, 20, 200); ctx.fillRect(900, 1036, 20, 200);
    // laptop
    const sx = 560, sy = 870;
    ctx.fillStyle = '#1C2A3E'; ctx.beginPath(); ctx.moveTo(sx - 190, 1010); ctx.lineTo(sx + 190, 1010); ctx.lineTo(sx + 165, 990); ctx.lineTo(sx - 165, 990); ctx.fill();
    rr(ctx, sx - 165, sy - 115, 330, 225, 12); ctx.fillStyle = '#1C2A3E'; ctx.fill();
    rr(ctx, sx - 150, sy - 100, 300, 195, 6); ctx.fillStyle = s.alarm > 0 ? mix('#123040', '#3A1A1C', s.alarm) : '#123040'; ctx.fill();
    bloom(ctx, sx, sy, 340, s.alarm > 0.5 ? C.coral : C.cyan, 0.22);
    // login form on screen
    ctx.fillStyle = hexA(C.white, 0.85); ctx.font = `700 22px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('LOG IN', sx, sy - 62);
    rr(ctx, sx - 110, sy - 40, 220, 34, 8); ctx.fillStyle = hexA(C.white, 0.18); ctx.fill();
    rr(ctx, sx - 110, sy + 6, 220, 34, 8); ctx.fillStyle = hexA(C.white, 0.18); ctx.fill();
    const nd = Math.floor(8 * s.typed);
    ctx.fillStyle = C.white; for (let k = 0; k < nd; k++) { ctx.beginPath(); ctx.arc(sx - 90 + k * 22, sy + 23, 5, 0, 7); ctx.fill(); }
    rr(ctx, sx - 50, sy + 54, 100, 28, 8); ctx.fillStyle = C.teal; ctx.fill();
    // person
    ctx.fillStyle = '#1A283C'; ctx.fillRect(200, 1060, 110, 18); ctx.fillRect(248, 1078, 14, 70);
    figure(ctx, 255, 1150, { pose: 'sit', face: 1, s: 0.9, body: C.coral, rim: C.cyan, rimSide: 1, t, look: s.look, mood: s.mood, armL: [40, 10], armR: [30, -5] });
    // email + red flag
    if (s.mail > 0) {
      const a = s.mail, sc = settle(a);
      ctx.save(); ctx.globalAlpha = clamp(a * 2); ctx.translate(560, 600); ctx.scale(sc, sc);
      ctx.shadowColor = C.amber; ctx.shadowBlur = 30; rr(ctx, -230, -110, 460, 220, 18); ctx.fillStyle = '#ECE4D4'; ctx.fill(); ctx.shadowBlur = 0;
      ctx.strokeStyle = '#B9AE98'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-230, -110); ctx.lineTo(0, 10); ctx.lineTo(230, -110); ctx.stroke();
      rr(ctx, -175, 30, 350, 62, 10); ctx.fillStyle = '#FFFFFF'; ctx.fill();
      ctx.fillStyle = C.ink; ctx.font = `700 34px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(PW, 0, 63);
      ctx.restore();
    }
    if (s.flag > 0) {
      const p = out(s.flag), fx = 770, fy = 990, top = lerp(990, 640, p);
      ctx.fillStyle = '#B8C2D0'; ctx.fillRect(fx - 5, top, 10, fy - top);
      ctx.save(); ctx.translate(fx + 5, top); ctx.beginPath(); ctx.moveTo(0, 0);
      for (let k = 0; k <= 10; k++) ctx.lineTo(k * 14, Math.sin(t * 8 - k * 0.7) * 8 * k / 10);
      for (let k = 10; k >= 0; k--) ctx.lineTo(k * 14, 80 + Math.sin(t * 8 - k * 0.7) * 8 * k / 10);
      ctx.closePath(); ctx.fillStyle = C.coral; ctx.shadowColor = C.coral; ctx.shadowBlur = 24; ctx.fill(); ctx.restore();
      bloom(ctx, fx + 70, top + 40, 200, C.coral, 0.3 * p);
    }
    ctx.restore();
  }

  // ---------- set B: server room with the scrambler and the vault ----------
  const LEDS = (() => { const r = mulberry(9); return Array.from({ length: 70 }, () => ({ s: r() < 0.5 ? 0 : 1, y: 380 + r() * 700, x: r() * 70, p: r() * 9, c: r() < 0.7 ? C.cyan : C.teal })); })();
  function gear(ctx, x, y, r, a, col) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = col; ctx.beginPath();
    for (let k = 0; k < 20; k++) { const rr_ = k % 2 ? r : r * 0.78, an = k * Math.PI / 10; ctx.lineTo(Math.cos(an) * rr_, Math.sin(an) * rr_); }
    ctx.closePath(); ctx.fill(); ctx.fillStyle = '#0B1424'; ctx.beginPath(); ctx.arc(0, 0, r * 0.3, 0, 7); ctx.fill(); ctx.restore();
  }
  function room(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, s.cy);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0B1424'); g.addColorStop(1, '#16263B');
    ctx.fillStyle = g; ctx.fillRect(-500, -500, W + 1000, H + 1000);
    // racks both sides
    for (const [rx, side] of [[-60, 0], [960, 1]]) {
      ctx.fillStyle = '#111D30'; ctx.fillRect(rx, 330, 180, 860);
      for (let k = 0; k < 9; k++) { ctx.fillStyle = '#18273D'; ctx.fillRect(rx + 10, 345 + k * 94, 160, 80); }
      for (const d of LEDS) if (d.s === side) {
        const on = Math.sin(t * 3 + d.p * 7) > 0.2; ctx.fillStyle = hexA(d.c, on ? 0.9 : 0.2);
        ctx.fillRect(rx + 20 + d.x * 1.6, d.y, 8, 5);
      }
    }
    // floor
    ctx.fillStyle = '#0A1220'; ctx.fillRect(-500, 1150, W + 1000, 800);
    ctx.strokeStyle = hexA(C.cyan, 0.08); ctx.lineWidth = 2;
    for (let k = -8; k < 16; k++) { ctx.beginPath(); ctx.moveTo(540 + k * 90, 1150); ctx.lineTo(540 + k * 260, 1900); ctx.stroke(); }
    // vault (right)
    const va = s.vault;
    if (va > 0) {
      ctx.save(); ctx.globalAlpha = clamp(va * 1.5); const vy = lerp(1300, 0, out(va));
      ctx.translate(0, vy);
      rr(ctx, 680, 620, 240, 270, 14); ctx.fillStyle = '#26364E'; ctx.fill(); ctx.strokeStyle = '#3B5070'; ctx.lineWidth = 6; ctx.stroke();
      // door (swings open when robbed)
      const op = s.open;
      ctx.save(); ctx.translate(695, 635); ctx.scale(1 - 0.85 * out(op), 1);
      rr(ctx, 0, 0, 210, 240, 10); ctx.fillStyle = '#2F4260'; ctx.fill();
      ctx.strokeStyle = '#8091AE'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(105, 120, 46, 0, 7); ctx.stroke();
      for (let k = 0; k < 4; k++) { const an = s.dial + k * Math.PI / 2; ctx.beginPath(); ctx.moveTo(105, 120); ctx.lineTo(105 + Math.cos(an) * 46, 120 + Math.sin(an) * 46); ctx.stroke(); }
      ctx.restore();
      if (s.stored > 0 && op < 0.5) { ctx.fillStyle = hexA(C.cyan, 0.8 * s.stored); rr(ctx, 730, 840, 140, 20, 6); ctx.fill(); bloom(ctx, 800, 850, 90, C.cyan, 0.4 * s.stored); }
      if (op > 0) bloom(ctx, 800, 755, 240, C.coral, 0.35 * op);
      ctx.restore();
    }
    // machine
    ctx.save(); ctx.globalAlpha = s.dimM;
    const act = s.act;
    bloom(ctx, 470, 720, 420, C.cyan, 0.12 + 0.25 * act);
    ctx.fillStyle = '#2A3A50'; ctx.beginPath(); ctx.moveTo(350, 520); ctx.lineTo(590, 520); ctx.lineTo(515, 600); ctx.lineTo(425, 600); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = hexA(C.cyan, 0.5 + 0.5 * act); ctx.lineWidth = 4; ctx.stroke();
    rr(ctx, 320, 595, 300, 270, 22); ctx.fillStyle = '#22324A'; ctx.fill(); ctx.strokeStyle = '#3A4F6E'; ctx.lineWidth = 5; ctx.stroke();
    rr(ctx, 350, 625, 240, 150, 14); ctx.fillStyle = '#0B1424'; ctx.fill();
    ctx.save(); rr(ctx, 350, 625, 240, 150, 14); ctx.clip();
    gear(ctx, 425, 700, 62, s.spin, mix('#3A4F6E', C.cyan, act * 0.7));
    gear(ctx, 527, 690, 52, -s.spin * 1.2 + 0.2, mix('#3A4F6E', C.teal, act * 0.7));
    if (act > 0) { ctx.globalAlpha = 0.5 * act; for (let k = 0; k < 8; k++) { const x = 360 + ((k * 61 + t * 500) % 230); ctx.fillStyle = C.cyan; ctx.fillRect(x, 640 + (k * 37) % 120, 6, 6); } }
    ctx.restore();
    ctx.fillStyle = hexA(C.white, 0.85 * s.label); ctx.font = `700 38px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('HASH', 470, 820);
    rr(ctx, 435, 862, 70, 40, 6); ctx.fillStyle = '#1A283C'; ctx.fill();
    // one-way arrow on the machine
    if (s.noBack > 0) {
      ctx.save(); ctx.globalAlpha = s.noBack; ctx.setLineDash([14, 12]); ctx.strokeStyle = C.coral; ctx.lineWidth = 6; ctx.shadowColor = C.coral; ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.moveTo(640, 990); ctx.quadraticCurveTo(720, 760, 600, 560); ctx.stroke(); ctx.setLineDash([]);
      const p = out(seg(s.noBack, 0.3, 1)); ctx.lineWidth = 10;
      ctx.beginPath(); ctx.moveTo(690 - 26 * p, 760 - 26 * p); ctx.lineTo(690 + 26 * p, 760 + 26 * p); ctx.moveTo(690 + 26 * p, 760 - 26 * p); ctx.lineTo(690 - 26 * p, 760 + 26 * p); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
    // thief
    if (s.thief > 0) {
      ctx.save(); ctx.globalAlpha = s.thief;
      figure(ctx, lerp(-80, 290, out(s.thief)), 1150, { s: 0.85, body: C.violet, rim: C.coral, rimSide: 1, t, look: 0.8, mood: s.thiefMood, armL: [-30, -60], armR: [-20, -50], step: t * 6 * (1 - s.thief) });
      ctx.restore();
    }
    ctx.restore();
  }

  function draw(ctx, t) {
    const aRoom = seg(t, L(2) - 0.45, L(2) + 0.05) * (1 - seg(t, L(8) - 0.45, L(8) + 0.05));
    const end = t > L(8) - 0.5;
    const sA = {
      z: end ? lerp(1.2, 1.3, ease(seg(t, L(8), TL.duration))) : lerp(1.18, 1.3, ease(seg(t, 0, L(2)))), cx: end ? 580 : 560,
      typed: end ? 1 : seg(t, 0.3, 1.6), look: end ? 0.4 : 0.6, alarm: end ? seg(t, E('old'), E('flag')) : 0,
      mood: end ? (t > E('old') ? 'worry' : 'flat') : (t > E('purpose') - 0.2 ? 'smile' : 'flat'),
      mail: end ? seg(t, E('email') - 0.25, E('email') + 0.3) : 0, flag: end ? seg(t, E('flag') - 0.4, E('flag') + 0.3) : 0
    };
    const robbing = t > L(7) - 0.4;
    const spinF = (a, b) => ease(seg(t, a, b));
    const spin = 9 * spinF(E('goes'), E('hash') + 0.3) + 9 * spinF(E('scrambles'), E('scrambles') + 1.0) + t * 0.3;
    const act = Math.max(seg(t, E('goes'), E('goes') + 0.3) * (1 - seg(t, E('hash') + 0.2, E('hash') + 0.8)),
      seg(t, E('scrambles') - 0.2, E('scrambles')) * (1 - seg(t, E('scrambles') + 0.9, E('scrambles') + 1.4)));
    const sB = {
      z: robbing ? lerp(1.2, 1.1, ease(seg(t, L(7), L(7) + 1.5))) : t < L(4) ? lerp(1.18, 1.28, ease(seg(t, L(2), L(4)))) : lerp(1.28, 1.2, ease(seg(t, L(4), L(4) + 1))),
      cx: robbing ? 540 : lerp(480, 590, ease(seg(t, L(4) - 0.3, L(4) + 0.5))), cy: robbing ? lerp(780, 880, ease(seg(t, L(7) - 0.4, L(7) + 0.6))) : 780, spin, act, label: seg(t, E('hash') - 0.2, E('hash') + 0.2),
      noBack: seg(t, E('back') - 0.4, E('back') + 0.2) * (1 - seg(t, L(4) - 0.2, L(4) + 0.2)),
      vault: seg(t, L(4) - 0.3, L(4) + 0.5), stored: seg(t, E('only') - 0.2, E('only') + 0.3), dial: t * 0.4 + 4 * ease(seg(t, E('Steal'), E('Steal') + 0.6)),
      open: seg(t, E('Steal'), E('Steal') + 0.6), thief: seg(t, L(7) - 0.3, L(7) + 0.7),
      thiefMood: t > E('not') ? 'sad' : t > E('jumbles') ? 'o' : 'smile', dimM: robbing ? lerp(1, 0.35, seg(t, L(7) - 0.3, L(7) + 0.3)) : 1
    };
    if (aRoom < 1) desk(ctx, t, sA);
    layer(ctx, aRoom, c => {
      room(c, t, sB);
      // tiles in screen space with the same camera
      c.save(); camera(c, sB.z, sB.cx, sB.cy);
      // first pass: password -> machine -> hash -> vault
      const pIn = ease(seg(t, E('goes'), E('scrambler')));
      tile(c, lerp(250, 470, pIn), lerp(430, 560, pIn), PW, C.amber, seg(t, E('password') - 0.3, E('password')) * (1 - seg(t, E('scrambler') - 0.2, E('scrambler'))), lerp(1, 0.5, pIn));
      const hOut = out(seg(t, E('hash') - 0.1, E('hash') + 0.5)), hStore = ease(seg(t, E('keeps'), E('keeps') + 0.7));
      tile(c, lerp(470, 800, hStore), lerp(lerp(880, 940, hOut), 850, hStore), HASH, C.cyan, hOut * (1 - seg(t, E('keeps') + 0.5, E('keeps') + 0.7)), lerp(hOut, 0.6, hStore));
      // second pass: log in
      const p2 = ease(seg(t, E('scrambles') - 0.6, E('scrambles') + 0.1));
      tile(c, lerp(250, 470, p2), lerp(430, 560, p2), PW, C.amber, seg(t, E('Log'), E('Log') + 0.3) * (1 - seg(t, E('scrambles'), E('scrambles') + 0.2)), lerp(1, 0.5, p2));
      const match = seg(t, E('match') - 0.15, E('match') + 0.2), gone = seg(t, L(7) - 0.4, L(7));
      const n2 = out(seg(t, E('type') - 0.1, E('type') + 0.4));
      tile(c, lerp(470, 330, n2), lerp(880, 935, n2), HASH, match > 0.5 ? C.teal : C.cyan, n2 * (1 - gone), Math.max(0.01, n2) * (0.85 + 0.08 * match));
      const s2 = out(seg(t, E('type') + 0.1, E('type') + 0.6));
      tile(c, lerp(800, 630, s2), lerp(850, 935, s2), HASH, match > 0.5 ? C.teal : C.cyan, s2 * (1 - gone), Math.max(0.01, s2) * (0.85 + 0.08 * match));
      if (match > 0) { c.save(); c.globalAlpha = match * (1 - gone); c.fillStyle = C.teal; c.font = `700 70px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = C.teal; c.shadowBlur = 20; c.fillText('=', 480, 935); c.restore(); }
      // loot flies to the thief
      LOOT.forEach((h, k) => {
        const p = ease(seg(t, E('database') + k * 0.18, E('database') + 0.9 + k * 0.18));
        if (p <= 0) return;
        const tx = [170, 420, 670, 300, 560][k], ty = [470, 420, 470, 575, 565][k];
        tile(c, lerp(800, tx, p), lerp(760, ty, p) - Math.sin(p * Math.PI) * 120, h, C.coral, p, 0.4 + 0.45 * p);
      });
      c.restore();
    });

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    badge(ctx, 540, 560, 'PASSWORD: UNKNOWN', C.coral, off(1, on('know', 0.3)), 44);
    badge(ctx, 540, 560, 'ON PURPOSE', C.amber, off(2, on('purpose')), 50);
    badge(ctx, 720, 430, 'ONE-WAY', C.cyan, off(3, on('one-way', 0.25)), 46);
    badge(ctx, 470, 430, "CAN'T GO BACK", C.coral, off(4, on('back', 0.25)), 46);
    badge(ctx, 560, 430, 'KEEPS ONLY THIS', C.cyan, off(5, on('only', 0.3)), 46);
    badge(ctx, 540, 440, 'MATCH', C.teal, off(6, on('match')) * (1 - seg(t, E('in.') - 0.3, E('in.') - 0.1)), 50);
    badge(ctx, 540, 440, "YOU'RE IN", C.teal, off(7, on('in.')), 50);
    badge(ctx, 700, 1060, 'JUMBLES', C.coral, off(8, on('jumbles')) * (1 - seg(t, E('not') - 0.3, E('not') - 0.1)), 50);
    badge(ctx, 700, 1060, 'NOT PASSWORDS', C.coral, off(8, on('not')), 48);
    badge(ctx, 480, 440, 'RED FLAG', C.coral, on('flag', 0.25), 52);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
