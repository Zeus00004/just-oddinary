// Scene module: "Why your phone charges slower after 80%" — sets: bedroom, garage, split.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const tA = L(2) - 0.35;          // bedroom -> garage (zoom through phone)
  const tB = L(6) - 0.25;          // garage -> bedroom
  const tC = L(7) - 0.2;           // bedroom -> split at dawn
  const HEAD = ['Races… then crawls', 'Not a bug', 'A parking garage', 'Empty = fast', 'Filling up', 'Heat & damage', 'Gentle trickle', 'Years longer'];
  const PHONE = [200, 940];

  let OFF = null, OCTX = null;
  function layer(ctx, alpha, fn) {
    if (alpha <= 0) return;
    if (alpha >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OCTX = OFF.getContext('2d'); }
    OCTX.setTransform(1, 0, 0, 1, 0, 0); OCTX.clearRect(0, 0, W, H); fn(OCTX);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = alpha; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }

  // ---------------- bedroom ----------------
  const STARS = (() => { const r = mulberry(3); return Array.from({ length: 26 }, () => [575 + r() * 310, 415 + r() * 300, 1 + r() * 2.4, r() * 6]); })();
  function bedroom(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, s.cy, s.px || 0, s.py || 0);
    const dawn = s.dawn || 0, lamp = s.lamp ?? 1;
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, C.sh); g.addColorStop(0.45, mix(C.bg0, '#2A2638', dawn * 0.6)); g.addColorStop(1, mix(C.bg1, '#3A3040', dawn * 0.5));
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    // wainscot
    ctx.fillStyle = hexA(C.slate, 0.35); ctx.fillRect(-600, 1000, W + 1200, 8);
    // window
    const wx = 575, wy = 410, ww = 320, wh = 430;
    const sky = ctx.createLinearGradient(0, wy, 0, wy + wh);
    sky.addColorStop(0, mix('#081226', '#5B6FA8', dawn)); sky.addColorStop(0.6, mix('#11203D', '#E8603C', dawn)); sky.addColorStop(1, mix('#1A2C4C', '#F2B25C', dawn));
    ctx.fillStyle = sky; ctx.fillRect(wx, wy, ww, wh);
    ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip();
    for (const [x, y, r, p] of STARS) { ctx.globalAlpha = (1 - dawn) * (0.5 + 0.5 * Math.sin(t * 1.3 + p)); ctx.fillStyle = C.white; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1 - dawn; ctx.fillStyle = '#DDE8F5'; ctx.beginPath(); ctx.arc(820, 500, 34, 0, 7); ctx.fill();
    ctx.globalAlpha = 1; bloom(ctx, 735, wy + wh + 30, 260, C.amber, 0.7 * dawn);
    // distant rooftops
    ctx.fillStyle = mix('#0A1324', '#3A2A3A', dawn);
    ctx.beginPath(); ctx.moveTo(wx, wy + wh); [[0, 330], [60, 330], [60, 300], [120, 300], [120, 345], [190, 345], [190, 290], [250, 290], [250, 335], [320, 335]].forEach(([dx, dy]) => ctx.lineTo(wx + dx, wy + dy)); ctx.lineTo(wx + ww, wy + wh); ctx.fill();
    ctx.fillStyle = hexA(C.amber, 0.8 * (1 - dawn * 0.7));
    [[80, 315], [140, 320], [205, 305], [215, 320], [270, 345]].forEach(([dx, dy]) => ctx.fillRect(wx + dx, wy + dy, 10, 12));
    ctx.restore();
    ctx.strokeStyle = C.slate; ctx.lineWidth = 16; ctx.strokeRect(wx, wy, ww, wh);
    ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.moveTo(wx, wy + wh * 0.45); ctx.lineTo(wx + ww, wy + wh * 0.45); ctx.stroke();
    bloom(ctx, 735, 640, 560, dawn > 0 ? mix('#6FA8DC', '#F2B25C', dawn) : '#6FA8DC', 0.12 + 0.22 * dawn);
    // light shaft on floor
    ctx.fillStyle = hexA(dawn > 0.01 ? mix('#6FA8DC', '#F2B25C', dawn) : '#6FA8DC', 0.05 + 0.1 * dawn);
    ctx.beginPath(); ctx.moveTo(wx, wy + wh); ctx.lineTo(wx + ww, wy + wh); ctx.lineTo(wx + ww - 160, 1380); ctx.lineTo(wx - 260, 1380); ctx.fill();
    // floor
    const fg = ctx.createLinearGradient(0, 1180, 0, 1500); fg.addColorStop(0, '#0E1A2C'); fg.addColorStop(1, '#080F1B');
    ctx.fillStyle = fg; ctx.fillRect(-600, 1180, W + 1200, 900);
    ctx.fillStyle = hexA(C.slate, 0.5); ctx.fillRect(-600, 1176, W + 1200, 6);
    // bed
    if (!s.noBed) {
      rr(ctx, 470, 880, 560, 190, 26); ctx.fillStyle = C.slate; ctx.fill();
      rr(ctx, 430, 1040, 620, 110, 18); ctx.fillStyle = '#22324A'; ctx.fill();
      ctx.fillStyle = '#1A2638'; ctx.fillRect(450, 1150, 24, 30); ctx.fillRect(1000, 1150, 24, 30);
      rr(ctx, 820, 990, 180, 62, 30); ctx.fillStyle = '#7E8DA8'; ctx.fill();
      if (s.sleep) {
        rr(ctx, 520, 1010, 360, 120, 50); ctx.fillStyle = '#3B3570'; ctx.fill();
        const head = [880, 985 + Math.sin(t * 1.4) * 2];
        ctx.beginPath(); ctx.arc(head[0], head[1], 46, 0, 7); ctx.fillStyle = C.ink; ctx.fill();
        ctx.strokeStyle = C.white; ctx.lineWidth = 4; ctx.lineCap = 'round';
        for (const k of [-1, 1]) { ctx.beginPath(); ctx.arc(head[0] - 12 + k * 15, head[1] - 4, 7, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke(); }
        ctx.save(); ctx.beginPath(); ctx.arc(head[0], head[1], 46, 0, 7); ctx.clip(); ctx.beginPath(); ctx.arc(head[0] + 6, head[1] + 3, 46, 0, 7); ctx.strokeStyle = C.cyan; ctx.lineWidth = 6; ctx.stroke(); ctx.restore();
        for (let k = 0; k < 3; k++) {
          const p = (t * 0.35 + k / 3) % 1;
          ctx.globalAlpha = Math.sin(p * Math.PI) * 0.8; ctx.fillStyle = C.white; ctx.font = `700 ${34 + k * 6}px ${FONT}`;
          ctx.fillText('z', 905 + p * 40 + k * 8, 930 - p * 150); ctx.globalAlpha = 1;
        }
      } else {
        rr(ctx, 760, 1030, 270, 50, 22); ctx.fillStyle = '#3B3570'; ctx.fill();
      }
    }
    if (!s.noBed) {
    // nightstand + lamp
    rr(ctx, 100, 1010, 290, 170, 14); ctx.fillStyle = C.slate2; ctx.fill();
    ctx.fillStyle = hexA(C.ink, 0.5); ctx.fillRect(130, 1085, 230, 5); rr(ctx, 225, 1108, 40, 10, 5); ctx.fill();
    bloom(ctx, 320, 870, 460, C.amber, 0.42 * lamp);
    ctx.fillStyle = '#1E2C40'; rr(ctx, 290, 995, 60, 16, 6); ctx.fill(); ctx.fillRect(315, 890, 10, 110);
    ctx.beginPath(); ctx.moveTo(262, 900); ctx.lineTo(378, 900); ctx.lineTo(352, 820); ctx.lineTo(288, 820); ctx.closePath();
    ctx.fillStyle = mix('#3A4458', C.amber, lamp); ctx.fill();
    // phone on stand
    const glow = s.phoneGlow || C.teal;
    ctx.fillStyle = '#1E2C40'; rr(ctx, 160, 990, 80, 20, 6); ctx.fill();
    ctx.save(); ctx.translate(PHONE[0], PHONE[1]); ctx.rotate(-0.08);
    rr(ctx, -38, -70, 76, 136, 14); ctx.fillStyle = '#121C2B'; ctx.fill();
    rr(ctx, -31, -62, 62, 120, 9); ctx.fillStyle = hexA(glow, 0.85 * (s.screen ?? 1)); ctx.fill();
    // battery glyph on screen
    ctx.strokeStyle = C.badge; ctx.lineWidth = 4; rr(ctx, -14, -24, 28, 50, 6); ctx.stroke();
    ctx.fillStyle = C.badge; ctx.fillRect(-6, -30, 12, 6);
    const lv = clamp(s.level ?? 0.5); ctx.fillRect(-9, 21 - 40 * lv, 18, 40 * lv);
    ctx.restore();
    bloom(ctx, PHONE[0], PHONE[1] - 20, 210, glow, 0.35 * (s.screen ?? 1));
    // cable
    ctx.strokeStyle = '#05080E'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(200, 1010); ctx.bezierCurveTo(200, 1060, 90, 1060, 80, 1180); ctx.stroke();
    }
    if (s.figure) s.figure(ctx);
    ctx.restore();
  }

  // ---------------- garage ----------------
  const fx = (u, v) => [lerp(lerp(150, -110, v), lerp(930, 1190, v), u), lerp(680, 1200, v)];
  const SLOTS = [];
  for (const [u0, u1] of [[0.03, 0.2], [0.2, 0.37], [0.63, 0.8], [0.8, 0.97]])
    for (const [v0, v1] of [[0.06, 0.34], [0.36, 0.64], [0.66, 0.94]]) SLOTS.push({ u0, u1, v0, v1, u: (u0 + u1) / 2, v: (v0 + v1) / 2 });
  const ORDER = (() => { const r = mulberry(21), a = SLOTS.map((_, i) => i); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })();
  const DOOR = [0.5, -0.02];
  const ionR = v => lerp(24, 38, v);
  const COLS = [C.violet, C.teal, C.violet, C.mustard];

  function ionPath(slot, p) {             // door -> down aisle -> into slot
    const s = SLOTS[slot], a = ease(clamp(p / 0.55)), b = ease(clamp((p - 0.45) / 0.55));
    let u = 0.5, v = lerp(DOOR[1], s.v, a);
    u = lerp(u, s.u, b);
    const hop = Math.abs(Math.sin(p * Math.PI * 3)) * 18 * (1 - b);
    return [u, v, hop];
  }
  function drawIon(ctx, t, u, v, k, extra = {}) {
    const [x, y] = fx(u, v), r = ionR(v);
    ion(ctx, x, y - r - (extra.hop || 0), r, { body: extra.body || COLS[k % 4], t, look: extra.look || 0, mood: extra.mood, glow: extra.glow, glowA: extra.glowA });
  }

  function garage(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, s.cy, s.px || 0, s.py || 0);
    const heat = s.heat || 0, lit = s.lit ?? 1;
    const tube = mix('#BFEFFF', C.coral, heat);
    const g = ctx.createLinearGradient(0, 300, 0, 1200);
    g.addColorStop(0, C.sh); g.addColorStop(0.5, mix(C.bg1, '#3A1E24', heat * 0.7)); g.addColorStop(1, mix(C.bg0, '#2A1418', heat * 0.6));
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    // ceiling beams
    ctx.fillStyle = hexA(C.ink, 0.6); ctx.fillRect(-600, 300, W + 1200, 60); ctx.fillRect(-600, 430, W + 1200, 26);
    // wall panels
    ctx.fillStyle = hexA(C.slate, 0.35); for (let x = 150; x < 930; x += 130) ctx.fillRect(x, 470, 4, 210);
    // tubes
    for (const [x0, x1, y] of [[190, 420, 395], [660, 890, 395]]) {
      bloom(ctx, (x0 + x1) / 2, y, 340, tube, 0.3 * lit);
      ctx.fillStyle = hexA(tube, 0.5 + 0.5 * lit); rr(ctx, x0, y - 7, x1 - x0, 14, 7); ctx.fill();
    }
    // door (entrance)
    const dx0 = 462, dx1 = 618;
    bloom(ctx, 540, 640, 330, mix(C.amber, C.coral, heat), 0.45 + 0.35 * heat);
    const dg = ctx.createLinearGradient(0, 480, 0, 680); dg.addColorStop(0, mix('#6B4A2A', '#7A2A20', heat)); dg.addColorStop(1, mix(C.amber, C.coral, heat));
    ctx.fillStyle = dg; ctx.fillRect(dx0, 490, dx1 - dx0, 190);
    ctx.strokeStyle = C.slate; ctx.lineWidth = 14; ctx.strokeRect(dx0, 490, dx1 - dx0, 190);
    // P sign
    ctx.beginPath(); ctx.arc(820, 560, 44, 0, 7); ctx.fillStyle = C.badge; ctx.fill(); ctx.strokeStyle = C.amber; ctx.lineWidth = 5; ctx.stroke();
    ctx.fillStyle = C.amber; ctx.font = `800 54px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('P', 820, 563);
    // pillars
    ctx.fillStyle = C.slate; ctx.fillRect(80, 360, 70, 860); ctx.fillRect(930, 360, 70, 860);
    ctx.fillStyle = hexA(C.cyan, 0.25 * lit); ctx.fillRect(144, 360, 6, 860); ctx.fillRect(930, 360, 6, 860);
    // floor
    const fl = ctx.createLinearGradient(0, 680, 0, 1200); fl.addColorStop(0, mix('#1C2C44', '#3A2028', heat * 0.6)); fl.addColorStop(1, '#0D1726');
    ctx.fillStyle = fl; ctx.beginPath(); const c = [fx(0, 0), fx(1, 0), fx(1, 1), fx(0, 1)];
    ctx.moveTo(...c[0]); c.slice(1).forEach(p => ctx.lineTo(...p)); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#080F1B'; ctx.fillRect(-600, 1200, W + 1200, 900);
    // door light spill on floor
    ctx.fillStyle = hexA(mix(C.amber, C.coral, heat), 0.1 + 0.12 * heat);
    ctx.beginPath(); ctx.moveTo(...fx(0.4, 0)); ctx.lineTo(...fx(0.6, 0)); ctx.lineTo(...fx(0.7, 0.7)); ctx.lineTo(...fx(0.3, 0.7)); ctx.fill();
    // slot lines (draw-in)
    const dr = s.lines ?? 1;
    ctx.strokeStyle = hexA(C.amber, 0.55); ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (const sl of SLOTS) for (const u of [sl.u0, sl.u1]) {
      const a = fx(u, sl.v0), b = fx(u, lerp(sl.v0, sl.v1, dr));
      ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke();
    }
    // cracks
    if (s.crack > 0) {
      ctx.strokeStyle = C.coral; ctx.lineWidth = 5; ctx.shadowColor = C.coral; ctx.shadowBlur = 16;
      const pts = [[0.5, 0.05], [0.46, 0.18], [0.53, 0.3], [0.48, 0.44], [0.55, 0.56]];
      ctx.beginPath(); ctx.moveTo(...fx(...pts[0]));
      const n = s.crack * (pts.length - 1);
      for (let i = 1; i <= Math.ceil(n); i++) { const f = Math.min(1, n - (i - 1)); const a = fx(...pts[i - 1]), b = fx(...pts[i]); ctx.lineTo(lerp(a[0], b[0], f), lerp(a[1], b[1], f)); }
      ctx.stroke(); ctx.shadowBlur = 0;
    }
    // ions sorted by depth
    const list = s.ions(t).sort((a, b) => a.v - b.v);
    for (const d of list) drawIon(ctx, t, d.u, d.v, d.k, d);
    if (s.over) s.over(ctx);
    ctx.restore();
  }

  // ion states per beat
  const ARR3 = k => L(3) + 0.15 + k * 0.42;          // fast arrivals (8)
  const ARR4 = k => L(4) + 0.1 + k * 0.85;           // slower arrivals (3)
  function ionsAt(t) {
    const res = [];
    // waiting at door during L2
    if (t < L(3) + 0.2) {
      for (let k = 0; k < 3; k++) {
        const a = seg(t, L(2) + 0.6 + k * 0.25, L(2) + 1.0 + k * 0.25);
        if (a > 0 && t < ARR3(k)) res.push({ u: 0.44 + k * 0.06, v: 0.04 + 0.04 * (k % 2), k, hop: Math.abs(Math.sin(t * 4 + k)) * 10 * a, look: Math.sin(t + k) });
      }
    }
    for (let k = 0; k < 11; k++) {
      const st = k < 8 ? ARR3(k) : ARR4(k - 8), du = k < 8 ? 0.75 : 1.2;
      if (t < st) continue;
      const p = (t - st) / du;
      if (p >= 1) { const s = SLOTS[ORDER[k]]; res.push({ u: s.u, v: s.v, k, mood: t > E('heat') - 0.3 ? 'worry' : null, body: t > E('heat') - 0.3 ? mix(COLS[k % 4], C.coral, seg(t, E('heat') - 0.3, E('heat') + 1)) : null }); }
      else { const [u, v, hop] = ionPath(ORDER[k], p); res.push({ u, v, k, hop }); }
    }
    // the searcher (L4)
    const ws = L(4) + 1.2;
    if (t > ws && t < L(5) + 0.5) {
      const p = (t - ws) * 0.9;
      const u = 0.5 + Math.sin(p * 2.2) * 0.07, v = 0.12 + (0.5 - 0.38 * Math.cos(p * 1.1));
      res.push({ u, v: Math.min(v, 0.9), k: 3, look: Math.sin(p * 3), hop: Math.abs(Math.sin(p * 6)) * 12, mood: 'worry', searcher: true });
    }
    // pile-up at entrance (L5)
    if (t > E('push') - 0.2) {
      const heatX = seg(t, E('heat') - 0.6, E('heat') + 0.8);
      for (let k = 0; k < 9; k++) {
        const st = E('push') + k * 0.28;
        if (t < st) continue;
        const a = out(seg(t, st, st + 0.5));
        const row = Math.floor(k / 3), col = k % 3;
        const tu = 0.44 + col * 0.06 + (row % 2) * 0.03, tv = 0.04 + row * 0.07;
        const jit = Math.sin(t * 18 + k * 2) * 0.006 * heatX;
        res.push({ u: tu + jit, v: lerp(-0.05, tv, a), k: k + 4, hop: row * 6 + Math.abs(Math.sin(t * 9 + k)) * 6 * heatX, mood: 'worry',
          body: mix(COLS[k % 4], C.coral, heatX), glow: mix(C.cyan, C.coral, heatX), glowA: 0.22 + 0.25 * heatX });
      }
    }
    return res;
  }

  // ---------------- scene draw ----------------
  function draw(ctx, t, opts) {
    // ---- bedroom 1 (L0, L1) ----
    const zIn = seg(t, tA - 0.5, tA + 0.25);
    const bedA = 1 - seg(t, tA - 0.05, tA + 0.25);
    const lvl = t < E('eighty') + 0.5 ? 0.15 + 0.65 * ease(seg(t, E('races') - 0.2, E('eighty') + 0.2)) : 0.8 + 0.03 * seg(t, E('eighty') + 0.5, L(1));
    const fz = lerp(1, 1.07, ease(seg(t, 0, L(1)))) * (1 + Math.pow(zIn, 2.2) * 3.2);
    const cxp = lerp(540, PHONE[0], ease(zIn)), cyp = lerp(960, PHONE[1], ease(zIn));
    const freeze = seg(t, E('bug') - 0.3, E('bug')) * (1 - seg(t, tA - 0.5, tA - 0.2));
    if (bedA > 0 && t < tA + 0.3) {
      layer(ctx, 1, c => {
        bedroom(c, t, {
          z: fz, cx: cxp + (t < L(1) ? -t * 4 : 0), cy: cyp, level: lvl, phoneGlow: C.teal,
          figure: c2 => figure(c2, 560, 1180, { pose: 'sit', face: -1, body: C.coral, rim: C.amber, rimSide: -1, t: freeze > 0.5 ? E('bug') : t,
            look: -1, mood: t > E('crawls') - 0.1 ? 'worry' : (t > E('races') ? 'o' : 'flat'), armL: [100, 100], armR: [125, 80], headTilt: t > E('crawls') ? -6 : 0 })
        });
        // freeze & point
        if (freeze > 0) {
          const g = c.createRadialGradient(PHONE[0], PHONE[1] - 20, 120, PHONE[0], PHONE[1], 900);
          g.addColorStop(0, 'rgba(5,9,16,0)'); g.addColorStop(0.25, `rgba(5,9,16,${0.55 * freeze})`); g.addColorStop(1, `rgba(5,9,16,${0.75 * freeze})`);
          c.fillStyle = g; c.fillRect(0, 0, W, H);
        }
        if (t < tA - 0.3) {
          badge(c, 230, 640, '80%', C.cyan, seg(t, E('eighty') - 0.15, E('eighty') + 0.25), 54);
          meter(c, 120, 720, 220, lvl, t > E('crawls') - 0.1 ? C.amber : C.cyan, seg(t, E('races') - 0.3, E('races')));
          badge(c, 470, 800, 'crawls…', C.amber, seg(t, E('crawls') - 0.15, E('crawls') + 0.2) * (1 - seg(t, L(1) - 0.3, L(1))), 40);
          arrow(c, 560, 640, 300, 850, seg(t, E('bug') - 0.25, E('bug') + 0.2));
          badge(c, 640, 560, 'NOT A BUG', C.amber, seg(t, E('bug') - 0.2, E('bug') + 0.15), 46);
          badge(c, 640, 690, 'ON PURPOSE', C.cyan, seg(t, E('purpose') - 0.2, E('purpose') + 0.15), 46);
        }
      });
      if (bedA < 1) { ctx.save(); ctx.globalAlpha = 1 - bedA; ctx.fillStyle = C.sh; ctx.fillRect(0, 0, W, H); ctx.restore(); }
    }
    // ---- garage (L2-L5) ----
    const gA = seg(t, tA - 0.05, tA + 0.3) * (1 - seg(t, tB - 0.1, tB + 0.25));
    if (gA > 0) {
      layer(ctx, gA, c => {
        const enter = 1 - out(seg(t, tA - 0.05, tA + 0.7));
        const push = ease(seg(t, L(2), L(6)));
        const shake = seg(t, E('heat') - 0.2, E('heat') + 0.3) * (1 - seg(t, E('damage') + 0.6, E('damage') + 1.2));
        const heat = ease(seg(t, E('heat') - 0.8, E('heat') + 0.6));
        garage(c, t, {
          z: 1.0 + 0.25 * enter + 0.1 * push, cx: 540 + Math.sin(t * 0.25) * 25, cy: 900 - 120 * ease(seg(t, L(5), E('heat'))),
          px: Math.sin(t * 47) * 7 * shake, py: Math.cos(t * 39) * 5 * shake,
          lit: 1 - 0.3 * seg(t, L(4), L(4) + 1) * (1 - heat), heat, lines: ease(seg(t, E('garage') - 0.3, E('garage') + 0.6)),
          crack: ease(seg(t, E('damage') - 0.1, E('damage') + 0.7)),
          ions: ionsAt,
          over: c2 => {
            // heat shimmer above the pile
            const hs = seg(t, E('heat') - 0.5, E('heat') + 0.3);
            if (hs > 0) {
              c2.strokeStyle = hexA(C.coral, 0.7 * hs); c2.lineWidth = 7; c2.lineCap = 'round';
              for (let k = 0; k < 4; k++) {
                c2.beginPath();
                for (let i = 0; i < 26; i++) { const y = 620 - i * 9 - (t * 70 % 36); const x = 470 + k * 45 + Math.sin(i * 0.55 + t * 6 + k) * 12; i ? c2.lineTo(x, y) : c2.moveTo(x, y); }
                c2.stroke();
              }
            }
          }
        });
        // overlays in screen space
        c.setTransform(1, 0, 0, 1, 0, 0);
        const fade = t < L(3) - 0.2 ? 1 - seg(t, L(3) - 0.5, L(3) - 0.2) : 0;
        badge(c, 540, 470, 'LITHIUM IONS', C.cyan, seg(t, E('lithium') - 0.15, E('lithium') + 0.2) * fade, 44);
        badge(c, 540, 470, 'FAST', C.cyan, seg(t, E('fast') - 0.2, E('fast') + 0.15) * (1 - seg(t, L(4) - 0.1, L(4) + 0.2)), 58);
        badge(c, 540, 470, 'HARDER', C.amber, seg(t, E('harder') - 0.2, E('harder') + 0.15) * (1 - seg(t, L(5) - 0.1, L(5) + 0.2)), 54);
        badge(c, 330, 470, 'HEAT', C.amber, seg(t, E('heat') - 0.2, E('heat') + 0.15), 52);
        badge(c, 700, 470, 'DAMAGE', C.coral, seg(t, E('damage') - 0.2, E('damage') + 0.15), 52);
        // searcher question mark
        if (t > L(4) + 1.4 && t < L(5)) badge(c, 540, 1080, '?', C.amber, seg(t, L(4) + 1.4, L(4) + 1.7), 48);
      });
    }
    // ---- bedroom 2 (L6) and dawn split (L7) ----
    const b2 = seg(t, tB - 0.05, tB + 0.3);
    if (b2 > 0) {
      layer(ctx, b2, c => {
        const dawn = ease(seg(t, tC, L(7) + 2.2));
        const split = ease(seg(t, tC, tC + 0.5));
        const lv = 0.8 + 0.2 * ease(seg(t, L(6) + 0.3, L(7) - 0.2));
        const z = (1.12 - 0.12 * out(seg(t, tB - 0.05, tB + 0.8))) * lerp(1, 1.06, ease(seg(t, L(6), L(7))));
        bedroom(c, t, {
          z: lerp(z, 1.0, split), cx: lerp(470, 540, split), cy: 960, level: lv, phoneGlow: C.teal, lamp: 0, dawn,
          sleep: split < 0.5, noBed: split > 0.5, screen: 1 - split
        });
        c.setTransform(1, 0, 0, 1, 0, 0);
        if (split < 1) {
          c.save(); c.globalAlpha = 1 - split;
          badge(c, 230, 640, 'LAST 20%', C.cyan, seg(t, E('twenty') - 0.2, E('twenty') + 0.15), 46);
          const mx = 120, my = 720;
          meter(c, mx, my, 220, lv, C.cyan, seg(t, L(6), L(6) + 0.4));
          c.strokeStyle = C.cyan; c.lineWidth = 3; c.setLineDash([8, 8]);
          c.strokeRect(mx + 5 + 210 * 0.8, my - 10, 210 * 0.2, 46); c.setLineDash([]);
          // trickle drops
          for (let k = 0; k < 2; k++) {
            const p = (t * 0.9 + k * 0.5) % 1, a = seg(t, E('gentle') - 0.3, E('gentle'));
            c.globalAlpha = (1 - split) * a * (1 - p);
            c.fillStyle = C.cyan; c.beginPath(); c.arc(mx + 5 + 210 * lv, my - 70 + p * 70, 9, 0, 7); c.fill();
          }
          c.restore();
        }
        if (split > 0) {
          c.save(); c.globalAlpha = split;
          // halves tint + divider
          c.fillStyle = hexA(C.coral, 0.07); c.fillRect(0, 380, 540, 820);
          c.fillStyle = hexA(C.cyan, 0.06); c.fillRect(540, 380, 540, 820);
          c.strokeStyle = hexA(C.cyan, 0.45); c.lineWidth = 4; c.setLineDash([16, 14]); c.beginPath(); c.moveTo(540, 400); c.lineTo(540, 1170); c.stroke(); c.setLineDash([]);
          const k = ease(seg(t, L(7), TL.duration - 0.5));
          figure(c, 290, 1180, { body: C.coral, rim: C.amber, rimSide: 1, t, mood: k > 0.4 ? 'sad' : 'flat', look: 0.3, holdPhone: true, phoneGlow: C.coral, armL: [115, 95], armR: [60, 230] });
          figure(c, 760, 1180, { body: C.teal, rim: C.cyan, rimSide: -1, t, mood: 'smile', look: -0.3, holdPhone: true, phoneGlow: C.cyan, armL: [120, 95], armR: [60, 230] });
          meter(c, 180, 700, 220, 1 - 0.62 * k, C.coral, 1);
          meter(c, 650, 700, 220, 1 - 0.08 * k, C.cyan, 1);
          bloom(c, 290, 713, 160, C.coral, 0.15); bloom(c, 760, 713, 160, C.cyan, 0.15);
          badge(c, 760, 600, 'SLOWER CHARGING', C.amber, seg(t, E('slower') - 0.2, E('slower') + 0.15) * (1 - seg(t, E('years') - 0.4, E('years') - 0.15)), 38);
          badge(c, 760, 600, 'YEARS LONGER', C.cyan, seg(t, E('years') - 0.25, E('years') + 0.1), 44);
          c.restore();
        }
      });
    }
  }

  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15;
    return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
