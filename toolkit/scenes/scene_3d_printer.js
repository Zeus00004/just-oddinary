// Scene module: "How a 3D printer builds things layer by layer" — sets: a garage workshop at night, a printer under an
// amber lamp and a monitor with the 3D model → the slicer: the model splits into a stack of thin "pancake" layers, one pulled
// out and measured → nozzle close-up: filament feeds into a glowing hot end, a bead traces the first layer, cools, the nozzle
// steps up one layer → top view: outline filled with a honeycomb grid → overhang: blobs droop into thin air, scaffolding grows
// under the arm, then snaps off → the workshop again: the part rises through the night while the clock spins → finale cards:
// a rocket engine part, a hearing aid, a concrete house printed in layers.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const HEAD = ['Not carved, built', 'It starts as a model', 'Sliced like pancakes', 'Super thin layers', 'A very hot nozzle',
    'Tracing the outline', 'Cools in seconds', 'Up one layer', 'Hollow on purpose', 'Printing on air?', 'Hour after hour',
    'Evenings to days', 'Rockets to houses'];
  const offs = [];
  function layerN(ctx, a, fn, n) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!offs[n]) { const c = document.createElement('canvas'); c.width = W; c.height = H; offs[n] = [c, c.getContext('2d')]; }
    const [c, oc] = offs[n]; oc.setTransform(1, 0, 0, 1, 0, 0); oc.clearRect(0, 0, W, H); fn(oc);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(c, 0, 0); ctx.restore();
  }
  function txt(ctx, s, x, y, size, col, align = 'center', a = 1) {
    if (a <= 0) return; ctx.save(); ctx.globalAlpha *= a; ctx.font = `700 ${size}px ${FONT}`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.restore();
  }
  const FIL = C.teal, HOT = C.amber, METAL = '#5A6E8C', METALD = '#38485F';
  const NL = 26; // layers in the model
  // half-width of the model at height u (0..1)
  const prof = u => u > 0.86 ? 64 : lerp(92, 50, u) + 10 * Math.sin(u * 7);
  const ARM0 = 15, ARM1 = 19; // overhang layers

  function room(ctx, t, lamp = 1) {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.bg0); g.addColorStop(1, C.bg1); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    // pegboard wall
    ctx.fillStyle = hexA(C.slate, 0.5); for (let y = 380; y < 940; y += 46) for (let x = -100; x < 1200; x += 46) { ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill(); }
    // window with moon
    rr(ctx, 680, 360, 260, 220, 14); ctx.fillStyle = '#0A1426'; ctx.fill(); ctx.strokeStyle = C.slate2; ctx.lineWidth = 10; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(810, 360); ctx.lineTo(810, 580); ctx.moveTo(680, 470); ctx.lineTo(940, 470); ctx.stroke();
    // tools on the wall
    ctx.strokeStyle = METAL; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(120, 420); ctx.lineTo(120, 560); ctx.moveTo(190, 430); ctx.lineTo(230, 560); ctx.stroke();
    // bench
    ctx.fillStyle = '#2A2F3A'; ctx.fillRect(-200, 1000, W + 400, 30); ctx.fillStyle = '#1A2130'; ctx.fillRect(-200, 1030, W + 400, 500);
    // lamp
    ctx.strokeStyle = C.slate2; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(470, 180); ctx.lineTo(470, 330); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(400, 370); ctx.lineTo(540, 370); ctx.lineTo(500, 320); ctx.lineTo(440, 320); ctx.closePath(); ctx.fillStyle = '#3A4A62'; ctx.fill();
    bloom(ctx, 470, 380, 520, HOT, 0.32 * lamp);
  }
  // model drawn as flat side-view layers; prog 0..1 = layers done
  function part(ctx, cx, by, sc, prog, o = {}) {
    const lh = 10 * sc, n = prog * NL;
    for (let i = 0; i < NL; i++) {
      const f = clamp(n - i); if (f <= 0) break;
      const u = i / NL, w = prof(u) * sc, y = by - (i + 1) * lh;
      const hot = i >= n - 1.5 && prog < 1 ? 1 : 0;
      ctx.fillStyle = hot ? HOT : mix(FIL, '#1C6E66', (i % 2) * 0.35);
      rr(ctx, cx - w, y, 2 * w * f, lh - 1.5 * sc, 4 * sc); ctx.fill();
      if (o.arm !== false && i >= ARM0 && i < ARM1) { rr(ctx, cx + w - 4, y, 90 * sc * f, lh - 1.5 * sc, 4 * sc); ctx.fill(); }
    }
    if (n > 1) bloom(ctx, cx, by - n * lh, 120 * sc, HOT, 0.25 * (prog < 1 ? 1 : 0));
    return by - n * lh;
  }
  function printer(ctx, x, by, s, t, prog) {
    const w = 460 * s, ht = 520 * s;
    ctx.fillStyle = METALD; rr(ctx, x - w / 2 - 20 * s, by, w + 40 * s, 40 * s, 10 * s); ctx.fill();
    ctx.fillStyle = METAL; ctx.fillRect(x - w / 2, by - ht, 22 * s, ht); ctx.fillRect(x + w / 2 - 22 * s, by - ht, 22 * s, ht);
    ctx.fillRect(x - w / 2, by - ht, w, 22 * s);
    rr(ctx, x - w / 2 + 30 * s, by - 14 * s, w - 60 * s, 14 * s, 4 * s); ctx.fillStyle = '#20293A'; ctx.fill();
    const topY = part(ctx, x, by - 14 * s, s, prog);
    // gantry + head
    const gy = Math.min(topY, by - 14 * s) - 70 * s, hx = x + Math.sin(t * 5) * 80 * s * (prog > 0 && prog < 1 ? 1 : 0.2);
    ctx.fillStyle = METAL; ctx.fillRect(x - w / 2, gy - 8 * s, w, 16 * s);
    rr(ctx, hx - 40 * s, gy - 30 * s, 80 * s, 60 * s, 8 * s); ctx.fillStyle = '#273449'; ctx.fill();
    ctx.fillStyle = HOT; ctx.beginPath(); ctx.moveTo(hx - 14 * s, gy + 30 * s); ctx.lineTo(hx + 14 * s, gy + 30 * s); ctx.lineTo(hx, gy + 56 * s); ctx.closePath(); ctx.fill();
    bloom(ctx, hx, gy + 52 * s, 90 * s, HOT, 0.7);
    // spool
    ctx.strokeStyle = FIL; ctx.lineWidth = 18 * s; ctx.beginPath(); ctx.arc(x + w / 2 + 70 * s, by - ht + 40 * s, 42 * s, 0, 7); ctx.stroke();
    ctx.strokeStyle = hexA(FIL, 0.7); ctx.lineWidth = 4 * s; ctx.beginPath(); ctx.moveTo(x + w / 2 + 70 * s, by - ht + 82 * s);
    ctx.quadraticCurveTo(x + w / 2 + 40 * s, gy - 120 * s, hx + 10 * s, gy - 30 * s); ctx.stroke();
  }

  // ---------- A: workshop ----------
  function workshop(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx || 540, s.cy || 820);
    room(ctx, t);
    // moon in window
    const mx = lerp(720, 900, s.moon || 0), my = lerp(430, 400, s.moon || 0);
    bloom(ctx, mx, my, 80, C.white, 0.5); ctx.fillStyle = '#E6EEF8'; ctx.beginPath(); ctx.arc(mx, my, 20, 0, 7); ctx.fill();
    printer(ctx, 560, 990, 0.9, t, s.prog);
    if (s.monitor > 0) {
      ctx.save(); ctx.globalAlpha = s.monitor; ctx.translate(lerp(60, 0, out(s.monitor)), 0);
      rr(ctx, 690, 640, 300, 210, 14); ctx.fillStyle = '#111C2C'; ctx.fill(); ctx.strokeStyle = C.slate2; ctx.lineWidth = 8; ctx.stroke();
      ctx.fillStyle = C.slate2; ctx.fillRect(830, 850, 20, 60); ctx.fillRect(790, 905, 100, 14);
      bloom(ctx, 840, 745, 220, C.cyan, 0.35);
      // wireframe model
      ctx.strokeStyle = C.cyan; ctx.lineWidth = 3; ctx.shadowColor = C.cyan; ctx.shadowBlur = 10;
      const rot = t * 1.4;
      for (let i = 0; i <= 8; i++) { const u = i / 8, w = prof(u) * 0.5, y = 820 - u * 150;
        ctx.beginPath(); ctx.ellipse(840, y, w, w * 0.28, 0, 0, 7); ctx.stroke(); }
      for (let k = 0; k < 6; k++) { const a = rot + k * Math.PI / 3; ctx.beginPath();
        for (let i = 0; i <= 8; i++) { const u = i / 8, w = prof(u) * 0.5; const px = 840 + Math.cos(a) * w, py = 820 - u * 150 + Math.sin(a) * w * 0.28; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); }
      ctx.shadowBlur = 0; ctx.restore();
    }
    if (s.clock > 0) {
      ctx.save(); ctx.globalAlpha = s.clock; const cx = 250, cy = 470;
      ctx.beginPath(); ctx.arc(cx, cy, 70, 0, 7); ctx.fillStyle = '#111C2C'; ctx.fill(); ctx.strokeStyle = HOT; ctx.lineWidth = 6; ctx.shadowColor = HOT; ctx.shadowBlur = 14; ctx.stroke(); ctx.shadowBlur = 0;
      const ah = s.spin * 6.283, am = s.spin * 6.283 * 12; ctx.strokeStyle = C.white; ctx.lineCap = 'round';
      ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(ah) * 36, cy - Math.cos(ah) * 36); ctx.stroke();
      ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(am) * 54, cy - Math.cos(am) * 54); ctx.stroke();
      ctx.restore();
    }
    const sit = !!s.sit;
    figure(ctx, sit ? 190 : 170, 1000, { s: 0.95, body: C.violet, pose: sit ? 'sit' : 'stand', face: 1, rim: HOT, rimSide: 1, t, look: 0.8, mood: s.mood || 'smile',
      armR: s.point ? [-20, -25] : [70, 85], headTilt: s.sleepy ? 14 : 0 });
    if (s.sleepy) txt(ctx, 'z z', 260, 640, 44, C.cyan, 'center', 0.6 + 0.4 * Math.sin(t * 3));
    ctx.restore();
  }

  // ---------- B: slicer ----------
  function slicer(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 800);
    ctx.fillStyle = '#0A1322'; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    ctx.strokeStyle = hexA(C.cyan, 0.08); ctx.lineWidth = 2;
    for (let x = -60; x < 1140; x += 60) { ctx.beginPath(); ctx.moveTo(x, 300); ctx.lineTo(x, 1180); ctx.stroke(); }
    for (let y = 300; y < 1180; y += 60) { ctx.beginPath(); ctx.moveTo(-60, y); ctx.lineTo(1140, y); ctx.stroke(); }
    const cx = s.pull > 0 ? lerp(540, 380, ease(s.pull)) : 540, base = 1050;
    const N = Math.round(lerp(8, NL, s.cut));
    const gap = 26 * s.split;
    for (let i = 0; i < N; i++) {
      const u = i / N, w = prof(u) * 1.6, lh = 400 / N, y = base - u * 400 - i * gap;
      if (s.pull > 0 && i === 9) continue;
      ctx.save(); ctx.translate(cx, y);
      ctx.fillStyle = mix(C.violet, '#5A44B0', (i % 2) * 0.5); ctx.beginPath(); ctx.ellipse(0, 0, w, w * 0.26, 0, 0, Math.PI); ctx.lineTo(-w, -lh * 0.6); ctx.ellipse(0, -lh * 0.6, w, w * 0.26, 0, Math.PI, 0, true); ctx.closePath(); ctx.fill();
      ctx.fillStyle = mix(C.violet, '#C3B4FF', 0.35); ctx.beginPath(); ctx.ellipse(0, -lh * 0.6, w, w * 0.26, 0, 0, 7); ctx.fill();
      ctx.strokeStyle = hexA(C.cyan, 0.7); ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();
    }
    // cutting blade line sweeping
    if (s.blade > 0 && s.blade < 1) { const y = lerp(1080, 560, s.blade); ctx.strokeStyle = C.cyan; ctx.lineWidth = 6; ctx.shadowColor = C.cyan; ctx.shadowBlur = 24;
      ctx.beginPath(); ctx.moveTo(150, y); ctx.lineTo(930, y); ctx.stroke(); ctx.shadowBlur = 0; }
    // pulled-out slice with thickness bracket
    if (s.pull > 0) {
      const p = ease(s.pull), x = lerp(cx, 760, p), y = lerp(base - 160, 720, p), w = 150, th = lerp(8, 40, p);
      ctx.save(); ctx.translate(x, y);
      ctx.fillStyle = '#5A44B0'; ctx.beginPath(); ctx.ellipse(0, th, w, w * 0.26, 0, 0, Math.PI); ctx.lineTo(-w, 0); ctx.ellipse(0, 0, w, w * 0.26, 0, Math.PI, 0, true); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#B4A2FF'; ctx.beginPath(); ctx.ellipse(0, 0, w, w * 0.26, 0, 0, 7); ctx.fill();
      bloom(ctx, 0, 0, 260, C.violet, 0.4);
      ctx.restore();
      if (s.measure > 0) { ctx.save(); ctx.globalAlpha = s.measure; ctx.strokeStyle = HOT; ctx.lineWidth = 5; ctx.shadowColor = HOT; ctx.shadowBlur = 12;
        const bx = x + w + 28; ctx.beginPath(); ctx.moveTo(bx - 14, y); ctx.lineTo(bx, y); ctx.lineTo(bx, y + th + 40); ctx.lineTo(bx - 14, y + th + 40); ctx.stroke(); ctx.restore();
        txt(ctx, '1/5 MM', x, y - 110, 54, HOT, 'center', s.measure); }
    }
    
    ctx.restore();
  }

  // ---------- C: nozzle close-up ----------
  function nozzle(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 820);
    ctx.fillStyle = '#0B1424'; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    bloom(ctx, 540, 800, 700, HOT, 0.12 + 0.2 * s.heat);
    // bed
    ctx.fillStyle = '#20293A'; ctx.fillRect(-200, 1060, W + 400, 140); ctx.fillStyle = '#2E3A50'; ctx.fillRect(-200, 1060, W + 400, 10);
    const lh = 34, x0 = 170, x1 = 760;
    // finished layers
    for (let k = 0; k < s.layers.length; k++) {
      const f = s.layers[k]; if (f <= 0) continue; const y = 1060 - (k + 1) * lh;
      const cool = s.cool[k];
      ctx.save(); ctx.fillStyle = mix(HOT, FIL, cool); ctx.shadowColor = mix(HOT, FIL, cool); ctx.shadowBlur = 20 * (1 - cool) + 4;
      rr(ctx, x0, y + 3, (x1 - x0) * f, lh - 6, lh / 2); ctx.fill(); ctx.restore();
    }
    // nozzle position
    const k = s.cur, f = s.layers[k] || 0, nx = x0 + (x1 - x0) * f, ny = 1060 - (k + 1) * lh - s.lift * lh - 6;
    const hx = s.layers[k] > 0 ? nx : lerp(540, x0, s.toStart);
    // filament from top
    ctx.strokeStyle = FIL; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(hx, 200); ctx.lineTo(hx, ny - 300); ctx.stroke();
    // feed marks moving down
    ctx.strokeStyle = hexA(C.white, 0.35); ctx.lineWidth = 3; for (let i = 0; i < 8; i++) { const yy = 200 + ((i * 60 + t * 120 * s.feed) % 480); if (yy < ny - 300) { ctx.beginPath(); ctx.moveTo(hx - 8, yy); ctx.lineTo(hx + 8, yy); ctx.stroke(); } }
    // heater block
    const hc = mix('#3A4A62', '#C8641E', s.heat);
    rr(ctx, hx - 110, ny - 300, 220, 170, 16); ctx.fillStyle = '#273449'; ctx.fill();
    rr(ctx, hx - 90, ny - 140, 180, 90, 12); ctx.fillStyle = hc; ctx.fill();
    bloom(ctx, hx, ny - 90, 260, HOT, 0.6 * s.heat);
    ctx.fillStyle = mix('#5A6E8C', '#FFC07A', s.heat); ctx.beginPath(); ctx.moveTo(hx - 50, ny - 50); ctx.lineTo(hx + 50, ny - 50); ctx.lineTo(hx + 10, ny); ctx.lineTo(hx - 10, ny); ctx.closePath(); ctx.fill();
    // fins
    ctx.fillStyle = METAL; for (let i = 0; i < 5; i++) ctx.fillRect(hx - 100, ny - 290 + i * 30, 200, 10);
    if (s.thermo > 0) {
      const v = Math.round(lerp(20, 200, s.thermo));
      txt(ctx, `${v}°`, hx > 560 ? hx - 230 : hx + 230, ny - 120, 80, HOT, 'center', clamp(s.thermo * 4));
    }
    if (s.liftArrow > 0) arrow(ctx, hx - 170, ny + 40, hx - 170, ny - 70, s.liftArrow, C.cyan);
    ctx.restore();
  }

  // ---------- D: honeycomb top view ----------
  function honey(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 800);
    ctx.fillStyle = '#0B1424'; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    const cx = 540, cy = 760, R = 330;
    const shape = () => { ctx.beginPath(); for (let i = 0; i < 64; i++) { const a = i / 64 * 6.283, r = R * (1 + 0.06 * Math.sin(3 * a)); const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.9; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.closePath(); };
    // solid fill (fades away)
    if (s.solid > 0) { ctx.save(); ctx.globalAlpha = s.solid; shape(); ctx.fillStyle = mix(FIL, '#1C6E66', 0.3); ctx.fill(); ctx.restore(); }
    // honeycomb
    ctx.save(); shape(); ctx.clip();
    const hr = 46, dx = hr * 1.732, dy = hr * 1.5; let idx = 0;
    for (let row = -6; row <= 6; row++) for (let col = -5; col <= 5; col++) {
      const x = cx + col * dx + (row & 1 ? dx / 2 : 0), y = cy + row * dy; idx++;
      const d = Math.hypot(x - cx, y - cy) / (R * 1.1); const a = clamp((s.hex - d) * 4); if (a <= 0) continue;
      ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = mix(HOT, FIL, clamp(s.hex * 1.2 - d)); ctx.lineWidth = 9; ctx.shadowColor = FIL; ctx.shadowBlur = 10; ctx.beginPath();
      for (let i = 0; i < 6; i++) { const an = Math.PI / 6 + i * Math.PI / 3; const px = x + Math.cos(an) * hr, py = y + Math.sin(an) * hr; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      ctx.closePath(); ctx.stroke(); ctx.restore();
    }
    ctx.restore();
    shape(); ctx.strokeStyle = FIL; ctx.lineWidth = 18; ctx.shadowColor = FIL; ctx.shadowBlur = 20; ctx.stroke(); ctx.shadowBlur = 0;
    ctx.restore();
  }

  // ---------- E: overhang ----------
  function overhang(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 820);
    ctx.fillStyle = '#0B1424'; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    bloom(ctx, 540, 700, 600, HOT, 0.12);
    ctx.fillStyle = '#20293A'; ctx.fillRect(-200, 1080, W + 400, 140);
    const cx = 420, by = 1080, sc = 2.1, lh = 10 * sc;
    // main body up to arm top, arm only if supported
    const armLayers = s.armP * (ARM1 - ARM0);
    for (let i = 0; i < ARM1; i++) {
      const u = i / NL, w = prof(u) * sc, y = by - (i + 1) * lh;
      ctx.fillStyle = mix(FIL, '#1C6E66', (i % 2) * 0.35); rr(ctx, cx - w, y, 2 * w, lh - 3, 6); ctx.fill();
      if (i >= ARM0 && i - ARM0 < armLayers) { ctx.fillStyle = mix(FIL, '#1C6E66', (i % 2) * 0.35); rr(ctx, cx + w - 6, y, 90 * sc * clamp(armLayers - (i - ARM0)), lh - 3, 6); ctx.fill(); }
    }
    const armX0 = cx + prof(ARM0 / NL) * sc, armX1 = armX0 + 90 * sc, armY = by - ARM0 * lh;
    // failed blobs drooping
    if (s.droop > 0) {
      ctx.save(); ctx.globalAlpha = s.droop;
      for (let k = 0; k < 4; k++) { const x = armX0 + 30 + k * 40, fall = s.fall * (200 + k * 120);
        ctx.strokeStyle = HOT; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x, armY); ctx.quadraticCurveTo(x + 10, armY + fall * 0.5, x - 6, armY + fall); ctx.stroke();
        ctx.fillStyle = HOT; ctx.beginPath(); ctx.arc(x - 6, armY + fall, 11, 0, 7); ctx.fill(); }
      ctx.restore();
      txt(ctx, 'X', armX1 + 70, armY + 40, 110, C.coral, 'center', s.droop * s.fall);
    }
    // supports
    if (s.sup > 0) {
      const fallA = s.snap;
      for (let k = 0; k < 5; k++) { const x = armX0 + 14 + k * 36, top = armY + 4, h = (by - top) * clamp(s.sup * 1.4 - k * 0.08);
        ctx.save(); ctx.translate(x, by); ctx.rotate(fallA * (0.6 + k * 0.15)); ctx.translate(fallA * 120, fallA * 30); ctx.globalAlpha = 1 - fallA * 0.9;
        ctx.strokeStyle = hexA('#9FE8DF', 0.85); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -h); ctx.stroke();
        ctx.lineWidth = 3; for (let yy = 20; yy < h; yy += 40) { ctx.beginPath(); ctx.moveTo(-14, -yy); ctx.lineTo(14, -yy - 20); ctx.stroke(); }
        ctx.restore(); }
    }
    // nozzle above
    const nx = s.sup > 0 ? lerp(armX0 + 20, armX1 - 20, (Math.sin(t * 4) + 1) / 2) : armX0 + 40 + 120 * s.armTry, ny = armY - (ARM1 - ARM0) * lh * s.armP - 40;
    ctx.fillStyle = '#273449'; rr(ctx, nx - 70, ny - 190, 140, 120, 14); ctx.fill();
    ctx.fillStyle = HOT; ctx.beginPath(); ctx.moveTo(nx - 30, ny - 70); ctx.lineTo(nx + 30, ny - 70); ctx.lineTo(nx, ny); ctx.closePath(); ctx.fill();
    bloom(ctx, nx, ny, 140, HOT, 0.6);
    ctx.restore();
  }

  // ---------- G: finale cards ----------
  function finale(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, 540, 800);
    room(ctx, t, 0.7);
    ctx.fillStyle = 'rgba(8,14,26,0.6)'; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    const cards = [['ROCKET PARTS', C.coral, s.a1], ['HEARING AIDS', C.violet, s.a2], ['HOUSES', HOT, s.a3]];
    cards.forEach(([name, col, a], k) => {
      if (a <= 0) return; const x = 190 + k * 300, y = 760, p = settle(a);
      ctx.save(); ctx.globalAlpha = clamp(a * 3); ctx.translate(x, y + (1 - p) * 80);
      rr(ctx, -130, -230, 260, 400, 28); ctx.fillStyle = C.badge; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.shadowColor = col; ctx.shadowBlur = 24; ctx.stroke(); ctx.shadowBlur = 0;
      bloom(ctx, 0, -50, 200, col, 0.3);
      if (k === 0) { // engine bell
        ctx.fillStyle = '#C9D2DE'; rr(ctx, -30, -180, 60, 60, 8); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-26, -120); ctx.lineTo(26, -120); ctx.quadraticCurveTo(40, -20, 80, 40); ctx.lineTo(-80, 40); ctx.quadraticCurveTo(-40, -20, -26, -120); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(15,27,45,0.35)'; ctx.lineWidth = 3; for (let yy = -110; yy < 40; yy += 14) { const ww = lerp(26, 80, (yy + 120) / 160); ctx.beginPath(); ctx.moveTo(-ww, yy); ctx.lineTo(ww, yy); ctx.stroke(); }
        bloom(ctx, 0, 80, 120, C.coral, 0.6 + 0.2 * Math.sin(t * 20));
      } else if (k === 1) { // hearing aid
        ctx.strokeStyle = '#E8C9B4'; ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, -60, 70, Math.PI * 1.1, Math.PI * 2.2); ctx.stroke();
        ctx.fillStyle = '#E8C9B4'; ctx.beginPath(); ctx.ellipse(-50, 30, 30, 40, 0.4, 0, 7); ctx.fill();
        ctx.strokeStyle = 'rgba(15,27,45,0.3)'; ctx.lineWidth = 2; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(0, -60, 56 + i * 5, Math.PI * 1.15, Math.PI * 2.1); ctx.stroke(); }
      } else { // layered concrete house
        for (let i = 0; i < 9; i++) { ctx.fillStyle = mix('#9AA6B8', '#C9D2DE', (i % 2) * 0.5); rr(ctx, -90, 40 - (i + 1) * 18, 180, 15, 7); ctx.fill(); }
        ctx.fillStyle = '#0B1424'; rr(ctx, -20, -40, 40, 80, 6); ctx.fill(); ctx.fillStyle = HOT; ctx.fillRect(40, -90, 30, 30);
        ctx.fillStyle = '#6E7A8E'; ctx.beginPath(); ctx.moveTo(-110, -122); ctx.lineTo(0, -200); ctx.lineTo(110, -122); ctx.closePath(); ctx.fill();
      }
      txt(ctx, name, 0, 120, 30, C.white, 'center', 1);
      ctx.restore();
    });
    ctx.restore();
  }

  function draw(ctx, t) {
    const X = (k, d = 0.4) => seg(t, L(k) - d, L(k) + 0.1);
    const aB = X(2), aC = X(4), aD = X(8), aE = X(9), aF = X(10), aG = X(12);
    if (aB < 1) workshop(ctx, t, { z: lerp(1.0, 1.1, ease(seg(t, 0, L(2)))), cy: lerp(820, 800, seg(t, 0, L(2))),
      prog: 0.55 * ease(seg(t, E('builds') - 0.3, E('layer0') + 1.2)), monitor: seg(t, E('model') - 0.5, E('model')), mood: 'o', point: t > E('model') - 0.2, moon: 0 });
    layerN(ctx, aB * (1 - aC), c => slicer(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(2) - 0.4, L(3)))),
      cut: ease(seg(t, E('cuts') - 0.2, E('hundreds') + 0.4)), blade: seg(t, E('cuts') - 0.3, E('hundreds') + 0.3), split: ease(seg(t, E('pancakes') - 0.5, E('pancakes') + 0.6)) * (1 - 0.6 * seg(t, L(3) - 0.3, L(3) + 0.4)),
      count: ease(seg(t, E('hundreds') - 0.2, E('pancakes'))), countA: seg(t, E('hundreds') - 0.3, E('hundreds')) * (1 - seg(t, L(3) - 0.3, L(3))),
      pull: seg(t, L(3) - 0.1, E('fifth')), measure: seg(t, E('fifth') - 0.3, E('fifth')) }), 0);
    layerN(ctx, aC * (1 - aD), c => {
      const l1 = ease(seg(t, E('traces') - 0.3, L(6) - 0.1)), l2 = ease(seg(t, E('next') - 0.2, L(8) - 0.3));
      const lift = ease(seg(t, E('lifts') - 0.1, E('lifts') + 0.5));
      nozzle(c, t, { z: lerp(1.12, 1.0, out(seg(t, L(4) - 0.4, L(5)))) + 0.05 * seg(t, L(6), L(8)), heat: ease(seg(t, E('nozzle4'), E('degrees') + 0.3)), thermo: ease(seg(t, E('two') - 0.6, E('degrees'))),
        feed: t > E('thread') - 0.3 ? 1 : 0, layers: [l1, l2], cool: [ease(seg(t, E('cools') - 0.2, E('seconds') + 0.6)), ease(seg(t, L(8) - 1.2, L(8)))],
        cur: t > E('next') - 0.2 ? 1 : 0, lift: t > E('next') - 0.2 ? 0 : lift, toStart: seg(t, E('melts') - 0.4, E('traces') - 0.3), liftArrow: seg(t, E('lifts') - 0.2, E('lifts') + 0.4) * (1 - seg(t, E('top'), E('top') + 0.3)) });
    }, 1);
    layerN(ctx, aD * (1 - aE), c => honey(c, t, { z: lerp(1.1, 1.0, out(seg(t, L(8) - 0.4, L(9)))), solid: 1 - seg(t, E('solid'), E('honeycomb')), hex: lerp(0, 1.3, ease(seg(t, E('honeycomb') - 0.3, E('honeycomb') + 1.0))) }), 2);
    layerN(ctx, aE * (1 - aF), c => overhang(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(9) - 0.4, L(10)))),
      armTry: seg(t, L(9), E('nothing') + 0.6), droop: seg(t, E('nothing') - 0.3, E('nothing')) * (1 - seg(t, E('scaffolding') - 0.3, E('scaffolding'))), fall: ease(seg(t, E('nothing') - 0.1, E('overhangs'))),
      sup: ease(seg(t, E('scaffolding') - 0.4, E('scaffolding') + 0.8)), armP: ease(seg(t, E('scaffolding') + 0.3, E('snap') - 0.2)), snap: ease(seg(t, E('snap') - 0.05, E('snap') + 0.6)) }), 3);
    layerN(ctx, aF * (1 - aG), c => {
      const night = seg(t, L(10), L(12));
      workshop(c, t, { z: lerp(1.15, 1.0, out(seg(t, L(10) - 0.4, L(11)))), cy: 800, prog: ease(seg(t, L(10), L(12) - 0.4)), clock: seg(t, L(10) - 0.4, L(10) + 0.2), spin: ease(seg(t, L(10), L(12))) * 3,
        sit: true, sleepy: t > E('evening') && t < E('days') + 0.3, mood: t > E('days') ? 'o' : 'flat', moon: night });
    }, 4);
    layerN(ctx, aG, c => finale(c, t, { z: lerp(1.08, 1.0, out(seg(t, L(12) - 0.4, L(12) + 3))), a1: seg(t, E('rocket') - 0.3, E('rocket') + 0.3), a2: seg(t, E('hearing') - 0.3, E('hearing') + 0.3), a3: seg(t, E('concrete') - 0.3, E('concrete') + 0.3) }), 5);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const off = (k, a) => a * (1 - seg(t, L(k) - 0.25, L(k)));
    const on = (e, d = 0.15) => seg(t, E(e) - d, E(e) + 0.2);
    const till = e => 1 - seg(t, E(e) - 0.4, E(e) - 0.2);
    badge(ctx, 540, 1460, 'BUILT, NOT CARVED', C.amber, on('builds') * till('layer0'), 48);
    badge(ctx, 540, 1460, 'ONE LAYER AT A TIME', C.cyan, off(1, on('layer0')), 44);
    badge(ctx, 540, 1460, '3D MODEL', C.cyan, off(2, on('model')), 50);
    badge(ctx, 540, 1460, 'SLICER', C.violet, on('slicer') * till('hundreds'), 50);
    badge(ctx, 540, 1460, 'HUNDREDS OF LAYERS', C.cyan, off(3, on('hundreds')), 44);
    badge(ctx, 540, 1460, 'A FIFTH OF A MILLIMETRE', C.amber, off(4, on('fifth')), 40);
    badge(ctx, 540, 1460, 'ABOUT 200 DEGREES', C.amber, off(5, on('two')), 46);
    badge(ctx, 540, 1460, 'MELTS', C.coral, on('melts') * till('outline'), 50);
    badge(ctx, 540, 1460, 'FIRST LAYER', C.teal, off(6, on('outline')), 48);
    badge(ctx, 540, 1460, 'COOLS IN SECONDS', C.teal, off(7, on('cools')), 46);
    badge(ctx, 540, 1460, 'UP ONE LAYER', C.cyan, off(8, on('lifts')), 48);
    badge(ctx, 540, 1460, 'NOT SOLID', C.white, on('solid') * till('honeycomb'), 48);
    badge(ctx, 540, 1460, 'HONEYCOMB', C.amber, on('honeycomb') * till('strong'), 50);
    badge(ctx, 540, 1460, 'STRONG · LIGHT · CHEAP', C.teal, off(9, on('strong')), 42);
    badge(ctx, 540, 1460, "CAN'T PRINT ON AIR", C.coral, on('nothing') * till('scaffolding'), 44);
    badge(ctx, 540, 1460, 'SCAFFOLDING', C.teal, on('scaffolding') * till('snap'), 48);
    badge(ctx, 540, 1460, 'SNAP IT OFF', C.amber, off(10, on('snap')), 48);
    badge(ctx, 540, 1460, 'HOUR AFTER HOUR', C.amber, off(11, on('hour')), 48);
    badge(ctx, 540, 1460, 'AN EVENING', C.cyan, on('evening') * till('days'), 48);
    badge(ctx, 540, 1460, 'OR DAYS', C.coral, off(12, on('days')), 50);
    badge(ctx, 540, 1460, 'CONCRETE HOUSES', C.amber, on('concrete'), 46);
  }
  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15; return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
