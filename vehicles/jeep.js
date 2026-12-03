/* ============================================================================
   VEH.jeep: an open-top military utility jeep (Willys-like), 3.35 x 1.6 x 1.55 m
   ----------------------------------------------------------------------------
   VEH.jeep({ x, z, th, legs | path, speed, accel, decel, t0,      motion (see VK.drive)
              col, wear (0..1 dirt), lights (bool), windshield ('up' | 'down'),
              dust (0..1), ground(x,z), rough (m), showSeats, driver (engine-v3: true | {look, body}) })
   Life: wheels roll (spin = distance / radius), front wheels steer from the path
   curvature, the sprung body pitches on acceleration and braking, rolls out of
   turns and bounces over the terrain bumps (spring-damper, 1.6 Hz), the radio
   whip sways, a dust trail rises from the rear wheels on dry ground, exhaust.
   Seats (world frames via prop.attach(name)): driver, passenger, rearLeft,
   rearRight, hood, tow.
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css } = SE;
  const TAU = Math.PI * 2;

  VEH.jeep = function (o) {
    o = Object.assign({ col: '#5d6a3c', wear: 0.45, lights: false, windshield: 'up', dust: 1, rough: 0.05, x: 0, z: 9, th: 0 }, o || {});
    const ground = o.ground || VK.worldGround;   // engine-v3: the set's own ground unless the scene gives one
    const WR = 0.36, WB = 2.04, TR = 1.24, FA = WB / 2, RA = -WB / 2;
    const col = o.col, dark = '#2c2a26', canvas = '#4a4a36', tyre = '#26232a', steel = '#3a3a38';
    const parts = [];
    const P = (name, opt) => { const p = VK.part(name, Object.assign({ col }, opt)); parts.push(p); return p; };
    const mud = (ctx, oo, x0, y0, x1, y1) => {
      const g = ctx.createLinearGradient(0, y1, 0, y1 - (y1 - y0) * 0.55);
      g.addColorStop(0, css(oo.L.st.shade('#6a5238', 0.9), 0.55 * oo.wear)); g.addColorStop(1, css(oo.L.st.shade('#6a5238', 0.9), 0));
      ctx.fillStyle = g; ctx.fillRect(x0 - 2, y0 - 2, x1 - x0 + 4, y1 - y0 + 4);
    };
    /* ---- the tub: two side walls with the door dip and rear arch, rear wall, floor, wheel humps, firewall ---- */
    const arch = [];
    for (let i = 0; i <= 10; i++) { const a = Math.PI * (1 - i / 10); arch.push([RA + Math.cos(a) * 0.43, Math.max(0.5, WR + Math.sin(a) * 0.45)]); }
    const sideProf = [[-1.64, 0.50]].concat(arch.filter((q, i) => i > 0 && i < 10), [[-0.58, 0.50], [0.47, 0.50], [0.47, 1.02], [0.36, 1.0], [0.25, 0.86], [-0.05, 0.76], [-0.4, 0.78], [-0.6, 0.92], [-0.66, 0.99], [-1.64, 0.99]]);
    for (const s of [-1, 1]) {
      const w = P('wall' + s, { dirt: mud, sky: 0.12, veil: 0.2 });
      VK.slab(w, sideProf, s < 0 ? -0.69 : 0.63, s < 0 ? -0.63 : 0.69);
    }
    const rear = P('rearWall', { dirt: mud });
    VK.box(rear, [-1.61, 0.745, 0], 0.06, 0.49, 1.26);
    const floor = P('floor', { col: dark, rimK: 0.3, sky: 0 });
    VK.box(floor, [-0.6, 0.52, 0], 2.06, 0.06, 1.26);
    for (const s of [-1, 1]) { const h = P('hump' + s, { col, k: 0.9, rimK: 0.6 }); VK.box(h, [RA, 0.66, s * 0.5], 0.8, 0.3, 0.26); }
    const fire = P('firewall', { col, k: 0.85 });
    VK.box(fire, [0.43, 0.79, 0], 0.07, 0.48, 1.26);
    /* ---- hood, grille, fenders, bumpers ---- */
    const hood = P('hood', {
      dirt: mud, sky: 0.18,
      detail(ctx, Q, D) {   // grille slots and the headlamps on the front face, a hood seam
        const k = D.k; const cf = D.faces.find((f) => f.F.tag === 'edge3' || f.F.tag === 'front');
        const camF = [Math.sin(D.cam.yaw), 0, Math.cos(D.cam.yaw)];
        const front = VK.V.dot(D.fr.F, camF) < 0;   // grille faces the camera
        ctx.lineCap = 'round';
        if (front) {
          ctx.strokeStyle = css(D.st.shade('#101012', 0.8), 0.85); ctx.lineWidth = Math.max(0.8, 0.035 * k);
          for (let i = -4; i <= 4; i++) { const a = Q(1.615, 0.88, i * 0.07), b = Q(1.615, 0.68, i * 0.07); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
          for (const s of [-1, 1]) {
            const pts = []; for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; pts.push(Q(1.62, 0.84 + Math.sin(a) * 0.085, s * 0.36 + Math.cos(a) * 0.085)); }
            ctx.fillStyle = o.lights ? 'rgba(255,236,190,0.95)' : css(D.st.shade('#2a2a30', 1.1));
            ctx.beginPath(); VK.tracePoly(ctx, pts); ctx.fill();
            ctx.strokeStyle = css(D.st.shade(col, 1.3), 0.9); ctx.lineWidth = Math.max(0.7, 0.02 * k); ctx.stroke();
          }
        }
        ctx.strokeStyle = css(D.st.shade(col, 0.55), 0.45); ctx.lineWidth = Math.max(0.6, 0.012 * k);
        for (const s of [-1, 1]) { const a = Q(0.5, 1.022, s * 0.3), b = Q(1.55, 0.985, s * 0.3); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      },
    });
    VK.slab(hood, [[0.47, 0.62], [1.6, 0.62], [1.6, 0.93], [1.56, 0.985], [0.47, 1.025]], -0.45, 0.45, { inset: (f, u) => (u > 0.9 ? 0.035 : 0) });
    for (const s of [-1, 1]) {
      const fd = P('fender' + s, { dirt: mud, bias: -0.25, sky: 0.2 });
      VK.slab(fd, [[0.47, 0.78], [0.47, 0.86], [1.3, 0.86], [1.66, 0.6], [1.66, 0.55], [1.3, 0.8]], s < 0 ? -0.8 : 0.44, s < 0 ? -0.44 : 0.8);
    }
    const bump = P('bumper', { col: steel, k: 0.9, rimK: 0.55 });
    VK.box(bump, [1.74, 0.5, 0], 0.11, 0.14, 1.56);
    for (const s of [-1, 1]) { const rb = P('rearBump' + s, { col: steel }); VK.box(rb, [-1.7, 0.52, s * 0.52], 0.1, 0.1, 0.26); }
    const frame = P('chassis', { col: '#24222a', rimK: 0.15, sky: 0, veil: 0 });
    VK.box(frame, [0.05, 0.42, 0], 3.3, 0.12, 0.9);
    /* ---- windshield (frame + two panes) ---- */
    const up = o.windshield !== 'down';
    const wsBase = 1.02, wsH = up ? 0.5 : 0.04, wsLean = up ? 0.09 : 0.62;
    const wsTop = (r) => [0.44 - wsLean, wsBase + (up ? wsH : 0.06), r];
    const glass = P('glass', { col: '#30343a', two: true, rimK: 0, sky: 0, veil: 0, bias: 0.02, alpha: 0.55 });
    if (up) for (const s of [-1, 1]) VK.face(glass, [[0.45, wsBase + 0.04, s * 0.03], [0.45, wsBase + 0.04, s * 0.62], [0.45 - wsLean * 0.92, wsBase + wsH - 0.04, s * 0.62], [0.45 - wsLean * 0.92, wsBase + wsH - 0.04, s * 0.03]], null, { glass: true, two: true, out: [1, 0.15, 0] });
    if (up) {
      parts.push(VK.rod('wsL', [[0.45, wsBase, -0.66], wsTop(-0.66)], 0.05, { col }));
      parts.push(VK.rod('wsR', [[0.45, wsBase, 0.66], wsTop(0.66)], 0.05, { col }));
      parts.push(VK.rod('wsT', [wsTop(-0.66), wsTop(0.66)], 0.05, { col }));
      parts.push(VK.rod('wsM', [[0.45, wsBase, 0], wsTop(0)], 0.035, { col }));
    }
    /* ---- seats, steering wheel ---- */
    for (const s of [-1, 1]) {
      const c = P('seat' + s, { col: canvas, rimK: 0.6, sky: 0.1 });
      VK.box(c, [-0.22, 0.66, s * 0.3], 0.46, 0.12, 0.42);
      const b = P('back' + s, { col: canvas, rimK: 0.7 });
      VK.box(b, [-0.5, 0.92, s * 0.3], 0.09, 0.44, 0.42, { ts: -0.06 });
    }
    const bench = P('bench', { col: canvas, rimK: 0.6 });
    VK.box(bench, [-1.15, 0.86, 0], 0.4, 0.1, 1.0);
    parts.push(VK.rod('column', [[0.4, 0.86, -0.3], [0.12, 1.06, -0.3]], 0.04, { col: dark }));
    const swPts = []; for (let i = 0; i <= 16; i++) { const a = i / 16 * TAU; swPts.push([0.12 + Math.sin(a) * 0.06, 1.06 + Math.sin(a) * 0.17, -0.3 + Math.cos(a) * 0.19]); }
    parts.push(VK.rod('wheelRing', swPts, 0.03, { col: dark, cap: 0.5 }));
    /* engine-v3: an optional driver (the engine's own figure, seated, hands on the wheel at ten and two,
       feet on the pedals), as the motorbike's rider: driver: true | { look, body } */
    if (o.driver) {
      const dv = typeof o.driver === 'object' ? o.driver : {};
      parts.push(VK.rider('driver', {
        on: 'body', seat: [-0.27, 0.72, -0.3], grips: [[0.16, 1.18, -0.43], [0.16, 1.18, -0.17]], feet: [[0.3, 0.56, -0.42], [0.33, 0.56, -0.2]],
        lean: 0.1, bend: 0.12, nod: 0.04, kneeOut: 0.1, bias: dv.bias === undefined ? 0.02 : dv.bias,
        body: dv.body || { height: 1.76, bulk: 1.05 }, look: dv.look || { top: '#4a5240', legs: '#30342c', hood: null, hairStyle: 'short', hair: '#141012', sleeves: 'long' },
      }));
    }
    /* ---- spare wheel, jerry can, tail lights, radio whip ---- */
    const spare = P('spare', { col: tyre, rimK: 0.8, sky: 0.08, veil: 0.1 });
    VK.cyl(spare, [-1.76, 0.76, 0.32], 'f', WR, 0.1, 18, { capOpt: { col: tyre } });
    const spHub = P('spareHub', { col, k: 1.05, bias: -0.01, sky: 0.1, veil: 0 });
    VK.cyl(spHub, [-1.77, 0.76, 0.32], 'f', 0.19, 0.1, 14, { cap1: false, sides: false });
    const can = P('jerry', { col: '#4c5634', dirt: mud });
    VK.box(can, [-1.75, 0.76, -0.42], 0.16, 0.46, 0.34);
    for (const s of [-1, 1]) { const tl = P('tail' + s, { col: '#5a2020', rimK: 0.3, sky: 0, veil: 0 }); VK.box(tl, [-1.655, 0.86, s * 0.56], 0.04, 0.07, 0.1, { faces: { back: { emit: [1, 0.25, 0.18] } } }); }
    const whip = VK.rod('whip', null, [0.022, 0.012, 0.008, 0.006], { col: '#2a2a2a', rimK: 0.5 });
    whip.ptsFn = (S) => {
      const base = [-1.5, 0.98, -0.66], Lw = 2.3, b = S && S.ant ? S.ant[0] : 0;
      const pts = [base]; for (let i = 1; i <= 6; i++) { const u = i / 6, a = b * u * u; pts.push([base[0] - Math.sin(a) * Lw * u - 0.04 * u, base[1] + Math.cos(a) * Lw * u, base[2] - 0.02 * u]); }
      return pts;
    };
    whip.w = [0.022, 0.016, 0.012, 0.01, 0.008, 0.006, 0.005];
    parts.push(whip);
    /* ---- wheels: tyre + painted rim with lug nuts ---- */
    const wheels = [[FA, TR / 2, true], [FA, -TR / 2, true], [RA, TR / 2, false], [RA, -TR / 2, false]].map(([f, r, steer]) => ({ f, r, R: WR, steer }));
    wheels.forEach((wh, i) => {
      const t = P('tyre' + i, { on: 'wheel' + i, col: tyre, rimK: 0.55, sky: 0.08, veil: 0.12, bias: 0.0, depthAt: [0, 0, 0] });
      VK.cyl(t, [0, 0, 0], 'r', WR, 0.1, 20, { capOpt: { col: '#1e1c22' } });
      const out = Math.sign(wh.r);
      const hub = P('hub' + i, {
        on: 'wheel' + i, col, k: 0.62, rimK: 0.25, sky: 0.06, veil: 0.1, bias: -0.002 * 1, depthAt: [0, 0, Math.sign(wh.r) * 0.11],
        detail(ctx, Q, D) {
          const w = Math.abs(D.o.S.v) / WR, blur = smooth(5, 14, w);
          const k = D.k;
          ctx.fillStyle = css(D.st.shade('#141414', 1), 0.9 * (1 - blur));
          for (let j = 0; j < 5; j++) { const a = j / 5 * TAU; const q = Q(Math.cos(a) * 0.095, Math.sin(a) * 0.095, out * 0.112); ctx.beginPath(); ctx.arc(q[0], q[1], Math.max(0.7, 0.017 * k), 0, TAU); ctx.fill(); }
          const c = Q(0, 0, out * 0.115);
          ctx.fillStyle = css(D.st.shade(col, 0.6), 0.9); ctx.beginPath(); ctx.arc(c[0], c[1], Math.max(0.8, 0.045 * k * Math.abs(VK.V.dot(D.fr.R, [Math.sin(D.cam.yaw), 0, Math.cos(D.cam.yaw)]))) , 0, TAU); ctx.fill();
          if (blur > 0.01) {   // the lugs smear into a ring at speed
            const ring = []; for (let j = 0; j < 20; j++) { const a = j / 20 * TAU; ring.push(Q(Math.cos(a) * 0.095, Math.sin(a) * 0.095, out * 0.112)); }
            ctx.strokeStyle = css(D.st.shade('#141414', 1), 0.45 * blur); ctx.lineWidth = Math.max(0.7, 0.03 * k);
            ctx.beginPath(); VK.tracePoly(ctx, ring); ctx.stroke();
          }
        },
      });
      VK.cyl(hub, [0, 0, out * 0.01], 'r', 0.175, 0.1, 16, { cap0: out < 0, cap1: out > 0, sides: false });
    });

    /* ---- motion and suspension ---- */
    const motion = VK.drive(o, o.duration || 12);
    const sim = VK.wheeledSim({
      motion, wheels, wheelbase: WB, track: TR, hz: 1.7, zeta: 0.32, rough: o.rough, ground, pitchK: 0.011, rollK: 0.011, idle: 1,
      post(cur, m, dt, st) {   // radio whip: a damped spring driven by the body's motion
        const a = st.whip || (st.whip = [0, 0]);
        const drive = -0.05 * m.a - 0.8 * (cur.pv || 0) + 0.0016 * m.v * m.v * Math.sign(m.v);
        const w = TAU * 1.1, z = 0.08;
        const acc = w * w * (drive * 0.12 - a[0]) - 2 * z * w * a[1] + (cur.hv || 0) * 0.0;
        a[1] += acc * dt; a[0] += a[1] * dt;
        cur.ant = [a[0] + 0.04 * Math.sin(cur.t * 2.3) * smooth(0.5, 4, Math.abs(m.v))];
      },
    });
    const frames = (S) => {
      const root = VK.pose([S.x, 0, S.z], S.th, 0, 0);
      const body = VK.pose([S.x, S.heave, S.z], S.th, S.pitch, S.roll);
      const F = { root, body };
      wheels.forEach((wh, i) => {
        const c = VK.ap(root, [wh.f, 0, wh.r]); c[1] = S.gy[i] + WR;
        let fr = { o: c, F: root.F, U: root.U, R: root.R };
        if (wh.steer) fr = VK.rot(fr, 'U', S.steer);
        F['wheel' + i] = VK.rot(fr, 'R', S.spin[i]);
      });
      return F;
    };
    /* ---- dust and exhaust ---- */
    const dustSrc = (side) => (te) => {
      const m = motion(te); const sp = Math.abs(m.v);
      const a = smooth(0.8, 7, sp) * o.dust; if (a <= 0.01) return null;
      const c = Math.cos(m.th), s = Math.sin(m.th);
      const x = m.x + c * (RA - 0.25) + s * side * TR / 2, z = m.z + s * (RA - 0.25) - c * side * TR / 2;
      return { p: [x, 0.12, z], v: [c * m.v * 0.55 + s * side * 0.5, 0.8 + 0.25 * sp / 8, s * m.v * 0.55 - c * side * 0.5], a, size: 0.8 + 0.4 * smooth(2, 9, sp) };
    };
    const exhSrc = (te) => { const m = motion(te); const c = Math.cos(m.th), s = Math.sin(m.th); return { p: [m.x + c * -1.6 + s * 0.45, 0.4, m.z + s * -1.6 - c * 0.45], v: [-c * (m.v * 0.2 + 0.8), 0.15, -s * (m.v * 0.2 + 0.8)], a: 0.5 + 0.5 * smooth(0, 1.5, Math.abs(m.a)) }; };
    const drawDust = (ctx, cam, st, mirror, S, back) => {
      if (mirror) return;
      const dv = cam.toCam(S.x, 0, S.z)[2];
      const keep = (p) => (cam.toCam(p[0], p[1], p[2])[2] > dv) === back;
      for (const side of [-1, 1]) VK.puffs(ctx, cam, st, mirror, { t: S.t, dt: 1 / 24, life: 4.6, seed: side * 3 + 1, src: dustSrc(side), r0: 0.16, grow: 0.34, growLin: 0.1, rise: 0.12, riseFall: 0.6, drag: 1.1, a0: 0.42, col: '#a48c72', lit: st.pal.smokeSun, wind: [-0.12, 0.1], turb: 0.55, keep, floor: 0.05, hard: 0.74, billow: true, fadePow: 1.25 });
      VK.puffs(ctx, cam, st, mirror, { t: S.t, dt: 1 / 30, life: 1.3, seed: 9, src: exhSrc, r0: 0.05, grow: 0.16, rise: 0.3, drag: 2, a0: 0.12, col: '#6a6478', wind: [-0.4, 0.1], keep });
    };
    const prop = VK.prop({
      name: 'jeep', layer: 'near', parts, sim, frames, ground, cullR: 6,
      seats: { driver: [-0.24, 0.72, -0.3], passenger: [-0.24, 0.72, 0.3], rearLeft: [-1.15, 0.91, -0.32], rearRight: [-1.15, 0.91, 0.32], hood: [1.0, 1.0, 0], tow: [-1.8, 0.45, 0] },
      opts: { wear: o.wear, lightsOn: o.lights, showSeats: o.showSeats },
      before(ctx, cam, st, mirror, S) { drawDust(ctx, cam, st, mirror, S, true); },
      after(ctx, cam, st, mirror, S) {
        drawDust(ctx, cam, st, mirror, S, false);
        if (o.lights && !mirror) VEH.lampGlow(ctx, cam, st, this_.F.body, [[1.63, 0.84, -0.36], [1.63, 0.84, 0.36]], [1, 0.93, 0.78], 0.5, [1, 0, 0]);
      },
      contact(ctx, cam, S, D) {
        VK.footprint(ctx, cam, D.F.root, -1.6, 1.7, -0.62, 0.62, ground, 0.5, 0.3);
        wheels.forEach((wh, i) => { const c = VK.ap(D.F.root, [wh.f, 0, wh.r]); VK.contactBlob(ctx, cam, c, ground, 0.2, 0.85); });
      },
    });
    const this_ = prop;
    prop.size = { L: 3.45, W: 1.6, H: 1.55 };
    prop.motion = motion;
    return prop;
  };

  /* headlamp / tail-lamp glow: additive halos facing the lamp's direction (shared by the lit vehicles) */
  VEH.lampGlow = function (ctx, cam, st, fr, pts, rgb, size, dirLocal, strength) {
    const camF = [Math.sin(cam.yaw), 0, Math.cos(cam.yaw)];
    const d = VK.ad(fr, dirLocal);
    const facing = clamp(-VK.V.dot(d, camF), 0, 1);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    for (const p of pts) {
      const w = VK.ap(fr, p), q = cam.pk(w[0], w[1], w[2]); if (q[2] < 0.3) continue;
      const r = size * q[3] * (0.35 + 0.65 * facing);
      const a = (strength || 1) * (0.25 + 0.75 * facing);
      const g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r);
      g.addColorStop(0, css(rgb, 0.9 * a)); g.addColorStop(0.12, css(rgb, 0.5 * a)); g.addColorStop(0.4, css(rgb, 0.12 * a)); g.addColorStop(1, css(rgb, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, TAU); ctx.fill();
    }
    ctx.restore();
  };
})();
