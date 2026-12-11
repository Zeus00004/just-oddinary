// Scene module: "What really happens when you delete a file" — sets: home desk, night library.
const SCENE = (() => {
  const L = i => TL.lines[i].start;
  const tIn = L(1) - 0.3, tOut = L(9) - 0.3;
  const HEAD = ['Deleted… or not?', 'A giant library', 'Books + a catalog', 'Hit delete', 'Card torn, space freed', 'Still on the shelf', 'Overwritten = gone', 'Delete vs wipe', 'SSDs and TRIM', 'Wipe it'];
  const LAP = [600, 900];

  let OFF = null, OC = null;
  function layer(ctx, a, fn) {
    if (a <= 0) return; if (a >= 1) { fn(ctx); return; }
    if (!OFF) { OFF = document.createElement('canvas'); OFF.width = W; OFF.height = H; OC = OFF.getContext('2d'); }
    OC.setTransform(1, 0, 0, 1, 0, 0); OC.clearRect(0, 0, W, H); fn(OC);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; ctx.drawImage(OFF, 0, 0); ctx.restore();
  }

  // ---------- desk set ----------
  function desk(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, s.cy);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.sh); g.addColorStop(0.5, C.bg0); g.addColorStop(1, C.bg1);
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    // window with city
    const wx = 130, wy = 420, ww = 300, wh = 360;
    const sky = ctx.createLinearGradient(0, wy, 0, wy + wh); sky.addColorStop(0, '#081226'); sky.addColorStop(1, '#1A2C4C');
    ctx.fillStyle = sky; ctx.fillRect(wx, wy, ww, wh);
    ctx.fillStyle = '#0A1324'; [[0, 230, 70], [70, 190, 60], [130, 250, 50], [180, 170, 70], [250, 220, 50]].forEach(([x, y, w]) => ctx.fillRect(wx + x, wy + y, w, wh - y));
    ctx.fillStyle = hexA(C.amber, 0.8); [[20, 260], [90, 210], [100, 260], [200, 200], [210, 240], [265, 250]].forEach(([x, y]) => ctx.fillRect(wx + x, wy + y, 10, 12));
    ctx.strokeStyle = C.slate; ctx.lineWidth = 14; ctx.strokeRect(wx, wy, ww, wh); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.stroke();
    bloom(ctx, 280, 600, 420, '#6FA8DC', 0.12);
    // shelf with plant
    ctx.fillStyle = C.slate; ctx.fillRect(640, 560, 300, 14);
    [[660, 70, C.coral], [700, 90, C.violet], [740, 60, C.teal]].forEach(([x, h, c]) => { ctx.fillStyle = mix(c, C.bg0, 0.45); ctx.fillRect(x, 560 - h, 32, h); });
    ctx.fillStyle = '#1E2C40'; rr(ctx, 850, 510, 50, 50, 8); ctx.fill(); ctx.fillStyle = mix(C.teal, C.bg0, 0.4); ctx.beginPath(); ctx.ellipse(875, 495, 40, 28, 0, 0, 7); ctx.fill();
    // floor
    ctx.fillStyle = '#0B1524'; ctx.fillRect(-600, 1180, W + 1200, 900);
    // desk lamp + glow
    const lamp = s.lamp ?? 0.6;
    bloom(ctx, 860, 860, 420, C.amber, 0.4 * lamp);
    // desk
    rr(ctx, 300, 980, 720, 26, 8); ctx.fillStyle = C.slate2; ctx.fill();
    ctx.fillStyle = '#1A2638'; ctx.fillRect(330, 1006, 22, 174); ctx.fillRect(968, 1006, 22, 174);
    ctx.fillStyle = '#1E2C40'; ctx.fillRect(850, 960, 50, 20); ctx.fillRect(870, 860, 8, 100);
    ctx.beginPath(); ctx.moveTo(830, 870); ctx.lineTo(920, 870); ctx.lineTo(895, 810); ctx.lineTo(855, 810); ctx.fillStyle = mix('#3A4458', C.amber, lamp); ctx.fill();
    // laptop
    ctx.save(); ctx.translate(LAP[0], LAP[1]);
    rr(ctx, -150, 70, 300, 14, 6); ctx.fillStyle = '#2A3850'; ctx.fill();
    rr(ctx, -135, -110, 270, 180, 12); ctx.fillStyle = '#121C2B'; ctx.fill();
    rr(ctx, -125, -100, 250, 160, 6); ctx.fillStyle = '#183A4A'; ctx.fill();
    if (s.screen) s.screen(ctx);
    ctx.restore();
    bloom(ctx, LAP[0], LAP[1] - 20, 260, C.teal, 0.3);
    if (s.figure) s.figure(ctx);
    ctx.restore();
  }
  function fileIcon(ctx, x, y, a, col = C.white, ghost = false) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a;
    ctx.beginPath(); ctx.moveTo(x - 22, y - 30); ctx.lineTo(x + 10, y - 30); ctx.lineTo(x + 22, y - 18); ctx.lineTo(x + 22, y + 30); ctx.lineTo(x - 22, y + 30); ctx.closePath();
    if (ghost) { ctx.setLineDash([6, 5]); ctx.strokeStyle = C.cyan; ctx.lineWidth = 3; ctx.shadowColor = C.cyan; ctx.shadowBlur = 12; ctx.stroke(); }
    else { ctx.fillStyle = col; ctx.fill(); ctx.fillStyle = '#183A4A'; ctx.fillRect(x - 12, y - 6, 24, 4); ctx.fillRect(x - 12, y + 4, 24, 4); ctx.fillRect(x - 12, y + 14, 16, 4); }
    ctx.restore();
  }
  function trashIcon(ctx, x, y, open) {
    ctx.fillStyle = hexA(C.white, 0.85); rr(ctx, x - 22, y - 14, 44, 50, 6); ctx.fill();
    ctx.save(); ctx.translate(x - 26, y - 20); ctx.rotate(-open * 0.6); ctx.fillRect(0, -6, 52, 8); ctx.restore();
  }

  // ---------- library ----------
  const SHELF_Y = [600, 790, 980];
  const BOOKS = (() => {
    const r = mulberry(8), out = [], cols = [C.coral, C.violet, C.teal, C.mustard, '#5D7BA8'];
    for (let s = 0; s < 3; s++) {
      let x = 130;
      while (x < 930) {
        const w = 30 + Math.floor(r() * 26), h = 120 + Math.floor(r() * 45);
        if (x + w > 950) break;
        out.push({ s, x, w, h, c: mix(cols[Math.floor(r() * 5)], C.bg0, 0.35 + r() * 0.2), lean: r() < 0.08 ? 0.12 : 0 });
        x += w + 4 + (r() < 0.12 ? 30 : 0);
      }
    }
    return out;
  })();
  const HERO = BOOKS.findIndex(b => b.s === 1 && b.x > 500);   // "our" file
  const GHOSTS = [3, 9, 22, HERO + 4, 40].filter(i => i < BOOKS.length && i !== HERO);

  function book(ctx, b, o = {}) {
    const y = SHELF_Y[b.s];
    ctx.save(); ctx.globalAlpha = o.a ?? 1;
    ctx.translate(b.x + b.w / 2, y); ctx.rotate(b.lean);
    if (o.ghost) {
      ctx.setLineDash([8, 6]); ctx.strokeStyle = hexA(o.ghostCol || C.cyan, 0.8); ctx.lineWidth = 3; ctx.strokeRect(-b.w / 2, -b.h, b.w, b.h);
    } else {
      rr(ctx, -b.w / 2, -b.h, b.w, b.h, 4); ctx.fillStyle = o.col || b.c; ctx.fill();
      ctx.fillStyle = hexA(C.white, 0.18); ctx.fillRect(-b.w / 2 + 5, -b.h + 16, b.w - 10, 5); ctx.fillRect(-b.w / 2 + 5, -30, b.w - 10, 5);
      if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = 30; ctx.strokeStyle = o.glow; ctx.lineWidth = 4; ctx.strokeRect(-b.w / 2, -b.h, b.w, b.h); }
    }
    ctx.restore();
  }

  function library(ctx, t, s) {
    ctx.save(); camera(ctx, s.z, s.cx, s.cy, s.px || 0);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, C.sh); g.addColorStop(0.5, '#132236'); g.addColorStop(1, C.bg1);
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, H + 1200);
    // hanging lamps
    for (const x of [300, 780]) {
      ctx.strokeStyle = '#05080E'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, 300); ctx.lineTo(x, 380); ctx.stroke();
      bloom(ctx, x, 400, 380, C.amber, 0.38 * (s.lamps ?? 1));
      ctx.beginPath(); ctx.moveTo(x - 40, 405); ctx.lineTo(x + 40, 405); ctx.lineTo(x + 20, 375); ctx.lineTo(x - 20, 375); ctx.fillStyle = mix('#3A4458', C.amber, s.lamps ?? 1); ctx.fill();
    }
    // bookcase
    rr(ctx, 100, 410, 880, 620, 10); ctx.fillStyle = '#1B2A40'; ctx.fill();
    ctx.fillStyle = '#121E30'; ctx.fillRect(120, 425, 840, 590);
    for (const y of SHELF_Y) { ctx.fillStyle = C.slate2; ctx.fillRect(110, y, 860, 16); ctx.fillStyle = hexA(C.amber, 0.12); ctx.fillRect(110, y, 860, 3); }
    // books
    BOOKS.forEach((b, i) => { const o = s.bookStyle ? s.bookStyle(i, b) : {}; if (o !== null) book(ctx, b, o); });
    if (s.shelfOver) s.shelfOver(ctx);
    // floor
    const fl = ctx.createLinearGradient(0, 1030, 0, 1400); fl.addColorStop(0, '#162337'); fl.addColorStop(1, '#080F1B');
    ctx.fillStyle = fl; ctx.fillRect(-600, 1030, W + 1200, 900);
    ctx.fillStyle = hexA(C.amber, 0.06); ctx.beginPath(); ctx.ellipse(540, 1120, 420, 60, 0, 0, 7); ctx.fill();
    // catalog cabinet
    if (s.cabinet ?? 1) {
      ctx.save(); ctx.globalAlpha = s.cabinet ?? 1;
      rr(ctx, 110, 1000, 230, 180, 10); ctx.fillStyle = '#5A3E2B'; ctx.fill();
      for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
        rr(ctx, 124 + c * 70, 1014 + r * 54, 62, 46, 5); ctx.fillStyle = '#6E4D35'; ctx.fill();
        ctx.fillStyle = C.amber; ctx.fillRect(147 + c * 70, 1034 + r * 54, 16, 6);
      }
      ctx.restore();
    }
    if (s.figure) s.figure(ctx);
    ctx.restore();
  }
  function card(ctx, x, y, a, torn = 0, rot = 0) {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(rot);
    const half = (k, dx, dy, r) => {
      ctx.save(); ctx.translate(dx, dy); ctx.rotate(r);
      ctx.beginPath();
      if (k < 0) { ctx.moveTo(-90, -55); ctx.lineTo(2, -55); ctx.lineTo(-8, -20); ctx.lineTo(6, 10); ctx.lineTo(-4, 55); ctx.lineTo(-90, 55); }
      else { ctx.moveTo(2, -55); ctx.lineTo(90, -55); ctx.lineTo(90, 55); ctx.lineTo(-4, 55); ctx.lineTo(6, 10); ctx.lineTo(-8, -20); }
      ctx.closePath(); ctx.fillStyle = '#E9E2CF'; ctx.fill();
      ctx.fillStyle = hexA('#7A6A55', 0.8);
      for (let i = 0; i < 4; i++) ctx.fillRect(k < 0 ? -76 : 12, -36 + i * 20, k < 0 ? 70 : 60, 5);
      ctx.restore();
    };
    const sp = out(torn);
    half(-1, -sp * 60, sp * 120, -sp * 0.5); half(1, sp * 60, sp * 150, sp * 0.6);
    ctx.restore();
  }

  function draw(ctx, t) {
    // ---------- desk (open + close) ----------
    const deskA = 1 - seg(t, tIn - 0.05, tIn + 0.3), deskB = seg(t, tOut - 0.05, tOut + 0.35);
    const drawDesk = (end) => desk(ctx, t, {
      z: end ? lerp(1.12, 1.0, out(seg(t, tOut, tOut + 1))) : lerp(1, 1.05, seg(t, 0, tIn)) * (1 + Math.pow(seg(t, tIn - 0.5, tIn + 0.3), 2.2) * 3.5),
      cx: end ? 540 : lerp(540, LAP[0], ease(seg(t, tIn - 0.5, tIn + 0.2))), cy: end ? 960 : lerp(960, LAP[1] - 20, ease(seg(t, tIn - 0.5, tIn + 0.2))),
      lamp: end ? 0.6 + 0.4 * seg(t, E('wipe') - 0.3, E('wipe') + 0.3) : 0.6,
      screen: c => {
        if (!end) {
          const p = ease(seg(t, E('deleted') - 0.6, E('deleted') + 0.1));
          trashIcon(c, 70, 10, Math.sin(Math.PI * p));
          fileIcon(c, lerp(-60, 70, p), lerp(-10, 10, p) - Math.sin(Math.PI * p) * 40, 1 - seg(t, E('deleted'), E('deleted') + 0.15));
          fileIcon(c, -60, -10, seg(t, E('still') - 0.2, E('still') + 0.2), null, true);
        } else {
          c.fillStyle = C.cyan; c.font = `800 34px ${FONT}`; c.textAlign = 'center'; c.fillText('WIPE', 0, 0);
          meter(c, -90, 20, 180, ease(seg(t, E('wipe') - 0.3, TL.duration - 0.3)), C.cyan, 1);
        }
      },
      figure: c => figure(c, 400, 1180, { pose: 'sit', face: 1, body: C.coral, rim: C.teal, rimSide: 1, t, look: 1,
        mood: end ? 'smile' : (t > E('still') - 0.1 ? 'o' : 'flat'), armL: [40, 0], armR: [35, -5] })
    });
    if (t < tIn + 0.35) {
      layer(ctx, 1, c => {
        const save = ctx; drawDeskTo(c);
        function drawDeskTo(cc) { const o = ctx; ctx = cc; drawDesk(false); ctx = o; }
        c.setTransform(1, 0, 0, 1, 0, 0);
        badge(c, 640, 600, 'DELETED', C.coral, seg(t, E('deleted') - 0.15, E('deleted') + 0.2) * (1 - seg(t, tIn - 0.5, tIn - 0.2)), 46);
        badge(c, 640, 720, 'STILL THERE', C.cyan, seg(t, E('still') - 0.2, E('still') + 0.15) * (1 - seg(t, tIn - 0.5, tIn - 0.2)), 46);
      });
      if (deskA < 1) { ctx.save(); ctx.globalAlpha = 1 - deskA; ctx.fillStyle = C.sh; ctx.fillRect(0, 0, W, H); ctx.restore(); }
    }
    // ---------- library ----------
    const libA = seg(t, tIn - 0.05, tIn + 0.3) * (1 - seg(t, tOut - 0.05, tOut + 0.3));
    if (libA > 0) layer(ctx, libA, c => {
      const enter = 1 - out(seg(t, tIn - 0.05, tIn + 0.8));
      const heroShown = t >= E('files') - 0.3;
      const ghostHero = t >= E('invisible') - 0.2 && t < E('new') - 0.1;
      const torch = seg(t, E('recovery') - 0.4, E('recovery'));
      const overwrite = ease(seg(t, E('new') - 0.2, E('shelved') + 0.2));
      const split = t >= L(7) - 0.2 && t < L(8) - 0.2 ? ease(seg(t, L(7) - 0.2, L(7) + 0.3)) * (1 - seg(t, L(8) - 0.5, L(8) - 0.2)) : 0;
      const trimX = lerp(60, 1020, ease(seg(t, E('trim') - 0.2, L(9) - 0.6)));
      const libZoom = t < L(3) ? 1.0 + 0.04 * seg(t, L(1), L(3)) : (t < L(7) ? lerp(1.04, 1.22, ease(seg(t, L(3), L(3) + 1.2))) : lerp(1.22, 1.0, ease(seg(t, L(7) - 0.3, L(7) + 0.5))));
      const focus = t < L(3) ? [540, 860] : (t < L(7) ? [lerp(540, 560, 1), 860] : [540, 860]);
      library(c, t, {
        z: libZoom * (1 + 0.25 * enter), cx: focus[0] + Math.sin(t * 0.3) * 15, cy: focus[1],
        lamps: t > L(8) - 0.2 ? 0.75 : 1,
        cabinet: 1,
        bookStyle: (i, b) => {
          const shelfIn = seg(t, E('shelves') - 0.5 + b.s * 0.15, E('shelves') + b.s * 0.15);
          const base = t < L(2) ? 1 : 0.4 + 0.6 * shelfIn;
          if (i === HERO) {
            if (!heroShown) return { a: 1 };
            if (t >= E('new') - 0.2) return { a: 1 - overwrite };
            if (ghostHero) {
              const lit = torch > 0 ? torch : 0;
              return lit > 0.5 ? { glow: C.amber, a: 1 } : { ghost: true, a: 1 };
            }
            return { glow: C.amber, a: 1 };
          }
          if (GHOSTS.includes(i) && t > L(8) - 0.3) {
            if (trimX > b.x + b.w / 2) return null;
            return { ghost: true, ghostCol: C.violet, a: 1 };
          }
          if (split > 0 && b.x > 540) {
            const p = seg(t, E('wiping') - 0.3, L(8) - 0.3) * 1.0;
            const k = (b.x - 560) / 400 + b.s * 0.0;
            return { a: base, col: p > k ? mix(b.c, C.amber, 0.6) : b.c };
          }
          const dim = 1 - 0.55 * seg(t, E('catalog'), E('catalog') + 0.6) * (1 - seg(t, L(7) - 0.4, L(7) - 0.1));
          return { a: base * dim };
        },
        shelfOver: cc => {
          if (heroShown && t < E('new') + 0.3) {
            const b = BOOKS[HERO], on = ghostHero ? torch : 1;
            bloom(cc, b.x + b.w / 2, SHELF_Y[b.s] - b.h / 2, 160, C.amber, 0.45 * on * seg(t, E('files') - 0.3, E('files') + 0.2));
            book(cc, b, ghostHero && torch < 0.5 ? { ghost: true } : { glow: C.amber, col: mix(C.amber, '#5A3E2B', 0.35) });
          }
          // new book sliding in over the hero
          if (overwrite > 0 && t < L(7) - 0.2) {
            const b = BOOKS[HERO];
            book(cc, { ...b, w: b.w + 6, h: b.h + 6, lean: 0 }, { col: C.teal, glow: C.cyan, a: overwrite });
            cc.save(); cc.globalAlpha = 1 - overwrite; cc.restore();
          }
          if (split > 0) {
            cc.save(); cc.globalAlpha = split;
            cc.fillStyle = 'rgba(5,9,16,0.35)'; cc.fillRect(100, 410, 440, 620);
            cc.strokeStyle = hexA(C.cyan, 0.5); cc.lineWidth = 4; cc.setLineDash([16, 14]); cc.beginPath(); cc.moveTo(540, 400); cc.lineTo(540, 1180); cc.stroke(); cc.setLineDash([]);
            cc.restore();
          }
          // TRIM robot
          if (t > E('trim') - 0.4 && t < L(9)) {
            const y = SHELF_Y[1] + 20, bob = Math.sin(t * 9) * 4;
            ion(cc, trimX, y - 40 + bob, 32, { body: C.mustard, t, look: 1 });
            cc.strokeStyle = C.ink; cc.lineWidth = 5; cc.beginPath(); cc.moveTo(trimX, y - 72 + bob); cc.lineTo(trimX, y - 95 + bob); cc.stroke();
            bloom(cc, trimX, y - 98 + bob, 40, C.cyan, 0.8);
            cc.strokeStyle = hexA(C.cyan, 0.5); cc.lineWidth = 4;
            for (let k = 0; k < 3; k++) { cc.beginPath(); cc.moveTo(trimX - 50 - k * 22, y - 40 - k * 8 + bob); cc.lineTo(trimX - 80 - k * 22, y - 40 - k * 8 + bob); cc.stroke(); }
          }
        },
        figure: cc => {
          // librarian
          const lx = t < L(3) ? 420 : lerp(420, 330, ease(seg(t, L(3), L(3) + 1)));
          const tearing = t > E('tears') - 0.4 && t < L(5);
          figure(cc, lx, 1180, { body: C.violet, rim: C.amber, rimSide: -1, t, look: tearing ? 0 : (t > E('files') ? 1 : 0), mood: t > E('tears') ? 'flat' : 'smile',
            armL: tearing ? [200, 250] : [110, 95], armR: tearing ? [-20, -80] : [60, 90], step: t > L(3) && t < L(3) + 1 ? t * 8 : 0 });
          // recovery character with torch
          if (t > L(5) + 0.4 && t < L(7) - 0.2) {
            const a = seg(t, L(5) + 0.4, L(5) + 0.9);
            cc.save(); cc.globalAlpha = a;
            const f = figure(cc, 840, 1180, { body: C.teal, rim: C.cyan, rimSide: 1, t, look: -1, mood: torch > 0.5 ? 'smile' : 'o', armL: [110, 95], armR: [200, 200] });
            if (torch > 0) {
              const hb = BOOKS[HERO], tx = hb.x + hb.w / 2, ty = SHELF_Y[hb.s] - hb.h / 2;
              const grd = cc.createLinearGradient(f.hand[0], f.hand[1], tx, ty); grd.addColorStop(0, hexA(C.amber, 0.5 * torch)); grd.addColorStop(1, hexA(C.amber, 0.08 * torch));
              cc.fillStyle = grd; cc.beginPath(); cc.moveTo(f.hand[0], f.hand[1]); cc.lineTo(tx - 90, ty - 110); cc.lineTo(tx + 90, ty + 110); cc.closePath(); cc.fill();
            }
            cc.restore();
          }
        }
      });
      c.setTransform(1, 0, 0, 1, 0, 0);
      // torn card
      const cardA = seg(t, E('catalog') - 0.3, E('catalog')) * (1 - seg(t, L(5) - 0.2, L(5) + 0.2));
      if (t < L(5) + 0.2) card(c, 260, 860 - 60 * cardA, cardA, seg(t, E('tears') - 0.1, E('tears') + 0.5), -0.08);
      if (t >= E('catalog') - 0.3 && t < L(3)) arrow(c, 350, 830, 560, 760, seg(t, E('lives') - 0.4, E('lives')));
      // badges
      const hb = BOOKS[HERO];
      const z = (x, y) => [x, y];
      badge(c, 700, 470, 'FILES', C.amber, seg(t, E('files') - 0.15, E('files') + 0.2) * (1 - seg(t, L(3) - 0.3, L(3))), 44);
      badge(c, 260, 720, 'CATALOG', C.cyan, seg(t, E('catalog') - 0.15, E('catalog') + 0.2) * (1 - seg(t, L(3) - 0.3, L(3))), 42);
      badge(c, 700, 470, 'DELETE', C.coral, seg(t, E('delete') - 0.15, E('delete') + 0.2) * (1 - seg(t, L(4) - 0.2, L(4))), 48);
      badge(c, 700, 580, 'NOT SHREDDED', C.cyan, seg(t, E('shred') - 0.15, E('shred') + 0.2) * (1 - seg(t, L(4) - 0.2, L(4))), 40);
      badge(c, 700, 470, 'FREE SPACE', C.cyan, seg(t, E('free') - 0.15, E('free') + 0.2) * (1 - seg(t, L(5) - 0.2, L(5))), 46);
      badge(c, 700, 470, 'INVISIBLE', C.amber, seg(t, E('invisible') - 0.15, E('invisible') + 0.2) * (1 - seg(t, E('recovery') - 0.2, E('recovery'))), 46);
      badge(c, 700, 470, 'RECOVERABLE', C.amber, seg(t, E('recovery') - 0.15, E('recovery') + 0.2) * (1 - seg(t, L(6) - 0.2, L(6))), 44);
      badge(c, 700, 470, 'OVERWRITTEN', C.coral, seg(t, E('shelved') - 0.15, E('shelved') + 0.2) * (1 - seg(t, L(7) - 0.3, L(7) - 0.1)), 44);
      // split badges
      if (split > 0) {
        c.save(); c.globalAlpha = split;
        badge(c, 300, 470, 'INSTANT', C.cyan, seg(t, E('instant') - 0.15, E('instant') + 0.2), 44);
        badge(c, 760, 470, 'TAKES FOREVER', C.amber, seg(t, E('forever') - 0.15, E('forever') + 0.2), 38);
        meter(c, 650, 540, 220, seg(t, E('wiping') - 0.3, L(8) - 0.3) * 0.35, C.amber, seg(t, E('wiping') - 0.3, E('wiping')));
        card(c, 300, 760, 1, out(seg(t, E('instant') - 0.2, E('instant') + 0.2)), 0);
        c.restore();
      }
      badge(c, 540, 470, 'SSD', C.cyan, seg(t, E('ssds') - 0.15, E('ssds') + 0.2) * (1 - seg(t, E('trim') - 0.3, E('trim') - 0.1)), 46);
      badge(c, 540, 470, 'TRIM', C.cyan, seg(t, E('trim') - 0.15, E('trim') + 0.2) * (1 - seg(t, L(9) - 0.4, L(9) - 0.1)), 54);
    });
    // ---------- desk again ----------
    if (deskB > 0) layer(ctx, deskB, c => {
      const o = ctx; ctx = c; drawDesk(true); ctx = o;
      c.setTransform(1, 0, 0, 1, 0, 0);
      badge(c, 640, 560, "DON'T JUST DELETE", C.amber, seg(t, E('gone') + 0.3, E('gone') + 0.6) * (1 - seg(t, E('wipe') - 0.3, E('wipe') - 0.1)), 38);
      badge(c, 640, 560, 'WIPE IT', C.cyan, seg(t, E('wipe') - 0.15, E('wipe') + 0.2), 56);
    });
  }

  function headline(t) {
    let i = 0; for (let k = 0; k < TL.lines.length; k++) if (t >= TL.lines[k].start - 0.15) i = k;
    const st = TL.lines[i].start - 0.15;
    return { text: HEAD[i], a: seg(t, st, st + 0.35) };
  }
  return { draw, headline };
})();
