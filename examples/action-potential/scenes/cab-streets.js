/* scenes/cab-streets.js: THE CAB DRIVERS' STREETS.
   A night city seen from above. A cab drives its route and the streets light up gold behind it, one after another,
   faster and faster (learning the city street by street). Then the view pulls out: every lit street sits inside a
   seahorse, the hippocampus, and its back half swells to hold them.
     69 "London cab drivers learned twenty-five thousand streets,"  close on the cab; streets light as it passes and
                                                                     all over the map; "25,000" pops in on "twenty-five"
                                                                     (a sung number)
     70 "and the back of the hippocampus grew to fit what it keeps,"  on "and the back" the view pulls out and the map
                                                                     outside the seahorse falls dark; on "grew" the back
                                                                     of the seahorse swells (Maguire et al. 2000: the
                                                                     rear hippocampus is larger in London taxi drivers;
                                                                     Woollett and Maguire 2011: it grew in trainees who
                                                                     qualified) and the new room fills with streets
   No signs, no names, no logos: the cab is a generic rounded car with a roof light. Lyrics: bottom left. */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit, TAU = Math.PI * 2, W = 1280, H = 720;
  const SC = 3.85, CX = 860, CY = 252;      // the seahorse on screen: scale (units -> px) and centre
  const T0 = 194.084;

  let C = null;
  const onF = (s) => Math.round(s * 24) / 24;
  const cues = (b) => C || (C = {
    london: onF(b.cue(69, 'london')), cab: onF(b.cue(69, 'cab')), twenty: onF(b.cue(69, 'twenty-five')), streets: onF(b.cue(69, 'streets')),
    and: onF(b.cue(70, 'and')), back: onF(b.cue(70, 'back')), hippo: onF(b.cue(70, 'hippocampus')), grew: onF(b.cue(70, 'grew')), keeps: onF(b.cue(70, 'keeps')),
  });

  /* ---------- the seahorse's outline (screen px), chunky, with the back half grown by g (0..1) */
  const SEA = () => AP.pkgD.SEA;
  const toScr = ([x, y]) => [CX + (x + 6) * SC, CY + (y - 8) * SC];
  function outline(g) {
    const sp = AP.pkgD.sample(SEA(), 7).map(toScr);
    const n = sp.length, L = [], R = [];
    const wAt = (s) => {
      const w = s < 0.08 ? 18 + 40 * s : s < 0.2 ? 21 - 30 * (s - 0.08) : s < 0.45 ? 17 + 18 * Math.sin((s - 0.2) / 0.25 * Math.PI) : Math.max(2, 17 * (1 - (s - 0.45) / 0.55) + 1.5);
      const grow = 1 + 0.32 * g * K.smooth((s - 0.32) / 0.2);          // the back (the body's lower half and the tail)
      return 1.55 * w * grow * SC;
    };
    for (let i = 0; i < n; i++) {
      const a = sp[Math.max(0, i - 1)], z = sp[Math.min(n - 1, i + 1)];
      const dx = z[0] - a[0], dy = z[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, w = wAt(i / (n - 1)) / 2;
      L.push([sp[i][0] + nx * w, sp[i][1] + ny * w]); R.push([sp[i][0] - nx * w, sp[i][1] - ny * w]);
    }
    return { poly: L.concat(R.reverse()), spine: sp };
  }
  const headC = () => toScr([5, -45]);
  const inPoly = (p, poly) => {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if ((yi > p[1]) !== (yj > p[1]) && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  };
  const inSea = (p, O) => inPoly(p, O.poly) || Math.hypot(p[0] - headC()[0], p[1] - headC()[1]) < 19 * 1.55 * SC / 2 + 8;
  const area = (P) => { let s = 0; for (let i = 0, j = P.length - 1; i < P.length; j = i++) s += (P[j][0] - P[i][0]) * (P[j][1] + P[i][1]); return s; };
  const orient = (P) => (area(P) < 0 ? P.slice().reverse() : P);
  function seaPath(ctx, O) {
    const h = headC(), rh = 19 * 1.55 * SC / 2 + 8, parts = [O.poly];
    parts.push(Array.from({ length: 28 }, (_, k) => [h[0] + rh * Math.cos(k / 28 * TAU), h[1] + rh * Math.sin(k / 28 * TAU)]));
    // the snout: a rounded bar from the head, tipped down a little
    const a = 0.38, ca = Math.cos(a), sa = Math.sin(a), sn = [[0, -0.36], [1, -0.36], [1.08, 0], [1, 0.36], [0, 0.36]].map(([u, v]) => [rh * 0.6 + u * rh * 1.35, v * rh * 0.62]);
    parts.push(sn.map(([x, y]) => [h[0] + x * ca - y * sa, h[1] + x * sa + y * ca]));
    // the crown: three bumps on top of the head
    for (let k = 0; k < 3; k++) { const cx = h[0] - rh * 0.45 + k * rh * 0.42, cy = h[1] - rh * 0.92 - (k === 1 ? rh * 0.18 : 0); parts.push(Array.from({ length: 14 }, (_, i) => [cx + rh * 0.3 * Math.cos(i / 14 * TAU), cy + rh * 0.3 * Math.sin(i / 14 * TAU)])); }
    ctx.beginPath();
    for (const P of parts.map(orient)) { P.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); }
  }

  /* ---------- the city (a constant, made once): streets, the river, the cab's route */
  let M = null;
  const map = () => M || (M = (() => {
    const r = K.rng(2511), streets = [];
    // main roads: long winding lines across the map
    for (let i = 0; i < 9; i++) {
      const a = r() * TAU, cx = 200 + r() * 1000, cy = 60 + r() * 560, L = 900 + r() * 500;
      const pts = [];
      for (let k = 0; k <= 10; k++) {
        const u = k / 10 - 0.5;
        pts.push([cx + Math.cos(a) * L * u + 40 * Math.sin(k * 1.3 + i), cy + Math.sin(a) * L * u + 40 * Math.cos(k * 1.1 + i * 2)]);
      }
      streets.push({ pts, w: 7, main: true });
    }
    // side streets branch off the main roads (and off each other), crooked, the way an old city grows
    const mains = streets.slice();
    for (const m of mains) {
      const pl = AP.pkgD.sample(m.pts, 4);
      for (let k = 2; k < pl.length - 2; k += 1) {
        if (r() < 0.25) continue;
        const p = pl[k], q = pl[k + 1], a0 = Math.atan2(q[1] - p[1], q[0] - p[0]) + (r() < 0.5 ? 1 : -1) * (Math.PI / 2 + (r() - 0.5) * 0.5);
        const L = 50 + r() * 110, bend = (r() - 0.5) * 0.7;
        const e = [p[0] + Math.cos(a0) * L * 0.55, p[1] + Math.sin(a0) * L * 0.55], f = [e[0] + Math.cos(a0 + bend) * L * 0.45, e[1] + Math.sin(a0 + bend) * L * 0.45];
        streets.push({ pts: [p, e, f], w: 3.4, main: false });
        if (r() < 0.6) {
          const a1 = a0 + (r() < 0.5 ? 1 : -1) * Math.PI / 2, L2 = 30 + r() * 60;
          streets.push({ pts: [e, [e[0] + Math.cos(a1) * L2, e[1] + Math.sin(a1) * L2]], w: 2.6, main: false });
        }
      }
    }
    for (let i = 0; i < 160; i++) {
      const x = -80 + r() * 1440, y = -60 + r() * 840, a = r() * TAU, L = 30 + r() * 60, bend = (r() - 0.5) * 0.8;
      streets.push({ pts: [[x, y], [x + Math.cos(a) * L * 0.5, y + Math.sin(a) * L * 0.5], [x + Math.cos(a + bend) * L, y + Math.sin(a + bend) * L]], w: 2.6, main: false });
    }
    streets.forEach((s, i) => { s.mid = s.pts[Math.floor(s.pts.length / 2)]; s.h = K.hash(i, 77); });
    // the cab's route: down the seahorse's body, street by street (a zig-zag of short legs along its spine)
    const sp = AP.pkgD.sample(SEA(), 2).map(toScr);
    const route = [sp[0]];
    for (let k = 1; k < sp.length; k++) {
      const p = route[route.length - 1], q = sp[k];
      route.push(k % 2 ? [q[0], p[1]] : [p[0], q[1]]); route.push(q);
    }
    // its streets, lit as the cab drives them
    streets.push({ pts: route, w: 6, main: true, route: true });
    const river = [[-120, 520], [160, 470], [420, 560], [700, 470], [900, 380], [1080, 440], [1400, 360]];
    return { streets, route, river };
  })());

  /* the cab's place along its route at time t (constant speed) */
  const cabAt = (t, Mm) => {
    const u = K.clamp((t - T0 + 0.25) / 3.6);
    const p = AP.pkgD.along(Mm.route, u);
    return p;
  };

  AP.scenes['cab-streets'] = {
    draw(ctx, b) {
      const D = AP.pkgD, c = cues(b), t = b.t, Mm = map();
      const grow = K.ease.out(K.seg(t, c.grew - 0.1, c.grew + 0.5));
      const O = outline(grow), O0 = outline(0);
      const pull = K.ease.inOut(K.seg(t, c.and - 0.05, c.hippo + 0.1));    // the view pulls out to the seahorse
      const cab = cabAt(t, Mm);
      // the view: close on the cab, then the whole seahorse
      const z = K.lerp(2.1, 1, pull);
      const F = [K.lerp(cab.x, 640, pull), K.lerp(cab.y, 360, pull)], P = [K.lerp(660, 640, pull), K.lerp(270, 360, pull)];
      // the night ground
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#1c1040'], [0.6, '#2a1a55'], [1, '#3a2470']]); ctx.fillRect(-40, -40, W + 80, H + 80);
      ctx.save(); ctx.translate(P[0], P[1]); ctx.scale(z, z); ctx.translate(-F[0], -F[1]);
      // blocks: a faint texture of city blocks (rounded patches) and parks
      const rb = K.rng(91);
      for (let i = 0; i < 90; i++) {
        const x = -100 + rb() * 1480, y = -80 + rb() * 880, w = 40 + rb() * 90, h = 30 + rb() * 70;
        ctx.fillStyle = i % 9 === 0 ? 'rgba(60,140,110,0.25)' : 'rgba(130,100,200,0.12)'; K.rr(ctx, x, y, w, h, 10); ctx.fill();
      }
      // the river
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = '#18306e'; ctx.lineWidth = 46; ctx.beginPath(); D.spline(ctx, Mm.river, false); ctx.stroke();
      ctx.strokeStyle = 'rgba(127,211,255,0.25)'; ctx.lineWidth = 3; ctx.setLineDash([18, 22]); ctx.lineDashOffset = -t * 30; ctx.beginPath(); D.spline(ctx, Mm.river, false); ctx.stroke(); ctx.setLineDash([]);
      // streets: dim everywhere; inside the seahorse they light up gold, one after another
      for (const s of Mm.streets) { ctx.strokeStyle = s.main ? 'rgba(190,170,255,0.32)' : 'rgba(170,150,240,0.2)'; ctx.lineWidth = s.w; D.line(ctx, s.pts); ctx.stroke(); }
      const lit = [];
      for (const s of Mm.streets) {
        if (s.route) continue;
        const ins = inSea(s.mid, O0), insG = !ins && inSea(s.mid, O);
        if (!ins && !insG) continue;
        // when it lights: near the cab's route first, then everywhere, faster and faster; the grown room on "grew"
        const d = Math.hypot(s.mid[0] - CX, s.mid[1] - CY) / 300;
        const on = insG ? c.grew + 0.05 + 0.35 * s.h : T0 + 0.2 + 3.0 * Math.pow(s.h, 1.6) * (0.55 + 0.45 * d);
        const a = K.smooth(K.seg(t, on, on + 0.18));
        if (a > 0.01) lit.push([s, a, t - on]);
      }
      ctx.save(); ctx.shadowColor = '#ffb347'; ctx.shadowBlur = 10;
      for (const [s, a, age] of lit) {
        ctx.strokeStyle = K.rgba(age < 0.3 ? '#fff3c4' : '#ffd36b', a); ctx.lineWidth = s.w + (age < 0.3 ? 2 : 0); D.line(ctx, s.pts); ctx.stroke();
      }
      ctx.restore();
      // the reveal: everything falls dark, then the inside of the seahorse is lit again; its outline glows
      if (pull > 0.01) {
        ctx.fillStyle = K.rgba('#140a30', 0.84 * pull); ctx.fillRect(-400, -400, W + 800, H + 800);
        ctx.save(); seaPath(ctx, O); ctx.clip();
        ctx.fillStyle = K.rgba('#3a2470', 0.9 * pull); ctx.fillRect(-400, -400, W + 800, H + 800);
        ctx.fillStyle = K.rgba('#b07cff', 0.25 * pull); ctx.fillRect(-400, -400, W + 800, H + 800);
        for (const s2 of Mm.streets) { ctx.strokeStyle = 'rgba(200,180,255,0.3)'; ctx.lineWidth = s2.w; D.line(ctx, s2.pts); ctx.stroke(); }
        ctx.shadowColor = '#ffb347'; ctx.shadowBlur = 10;
        for (const [s2, a] of lit) { ctx.strokeStyle = K.rgba('#ffd36b', a); ctx.lineWidth = s2.w; D.line(ctx, s2.pts); ctx.stroke(); }
        ctx.restore();
      }
      // the route the cab has driven, bright behind it
      const done = D.part(Mm.route, 0, K.clamp((t - T0 + 0.25) / 3.6));
      K.trace(ctx, done, { col: '#ffe08a', glow: '#ffb347', blur: 16, width: 7, alpha: 0.95, core: '#fff8e0' });
      // the cab (top-down): a rounded body, a glowing roof light, headlight beams
      ctx.save(); ctx.translate(cab.x, cab.y); ctx.rotate(cab.ang);
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = K.lin(ctx, 16, 0, 90, 0, [[0, 'rgba(255,240,190,0.6)'], [1, 'rgba(255,240,190,0)']]); K.poly(ctx, [[16, -7], [16, 7], [90, 24], [90, -24]]); ctx.fill();
      ctx.restore();
      ctx.fillStyle = 'rgba(0,0,0,0.4)'; K.rr(ctx, -17, -9, 38, 22, 7); ctx.fill();
      ctx.fillStyle = '#20202c'; K.rr(ctx, -19, -11, 38, 22, 8); ctx.fill();
      ctx.fillStyle = '#3c3c52'; K.rr(ctx, -9, -8, 18, 16, 5); ctx.fill();
      ctx.fillStyle = '#9fd8ff'; K.rr(ctx, 7, -7, 6, 14, 2); ctx.fill();
      ctx.save(); ctx.shadowColor = '#ffb347'; ctx.shadowBlur = 14; ctx.fillStyle = '#ffd36b'; K.rr(ctx, -4, -3, 8, 6, 2); ctx.fill(); ctx.restore();
      ctx.restore();
      if (pull > 0.01) {
        ctx.save(); seaPath(ctx, O);
        ctx.strokeStyle = K.rgba('#ffe6a8', 0.9 * pull); ctx.lineWidth = 4; ctx.shadowColor = '#ffd36b'; ctx.shadowBlur = 20; ctx.stroke();
        ctx.restore();
        // the eye and the crown, so the shape reads as the seahorse from the verse's start
        const h = headC();
        ctx.fillStyle = K.rgba('#fff1c9', pull); ctx.beginPath(); ctx.arc(h[0] + 8, h[1] - 8, 12, 0, TAU); ctx.fill();
        ctx.fillStyle = K.rgba('#2a1a55', pull); ctx.beginPath(); ctx.arc(h[0] + 10, h[1] - 9, 7, 0, TAU); ctx.fill();
        ctx.fillStyle = K.rgba('#ffffff', pull); ctx.beginPath(); ctx.arc(h[0] + 12.5, h[1] - 11.5, 2.4, 0, TAU); ctx.fill();

        if (grow > 0.01) {
          const tail = O.spine[Math.floor(O.spine.length * 0.7)];
          K.glow(ctx, tail[0], tail[1], 260, '#ffb347', 0.45 * grow * (0.8 + 0.2 * b.hit));
          // growth rings pushing out from the back
          for (let k = 0; k < 2; k++) {
            const u = K.fract((t - c.grew) / 0.6 - k * 0.5);
            ctx.strokeStyle = K.rgba('#ffe08a', 0.6 * grow * (1 - u)); ctx.lineWidth = 3;
            ctx.beginPath(); ctx.ellipse(tail[0], tail[1], 60 + 160 * u, 50 + 120 * u, 0, 0, TAU); ctx.stroke();
          }
        }
      }
      ctx.restore();
      // the sung number, on "twenty-five" (top left, clear of the words and the seahorse)
      const n = K.seg(t, c.twenty - 0.02, c.twenty + 0.2);
      if (n > 0) {
        const BP = window.BLUEPRINT, pop = 1 + 0.25 * (1 - K.ease.out(n)) + 0.04 * b.beat.kick;
        ctx.save(); ctx.translate(290, 150); ctx.scale(pop, pop);
        ctx.font = BP.font(118, 900); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.globalAlpha = K.clamp(n * 3);
        ctx.shadowColor = 'rgba(255,170,40,0.95)'; ctx.shadowBlur = 30; ctx.fillStyle = '#ffd36b'; ctx.fillText('25,000', 0, 0);
        ctx.shadowBlur = 0; ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.strokeText('25,000', 0, 0);
        ctx.restore();
      }
      K.field(ctx, { seed: 97, n: 30, t, vx: 4, vy: -8, col: '#fff1c9', alpha: 0.3, size: [0.8, 2], wobble: 12 });
      K.vignette(ctx, 0.5, W, H, '12,4,36');
    },
  };
})();
