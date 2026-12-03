/* ============================================================================
   VEH.shuttle: a small landing craft / shuttle, 8.0 x 7.4 (span) x 3.7 m
   ----------------------------------------------------------------------------
   VEH.shuttle({ x, z, th, legs | path, speed, decel, ...    ground track (VK.drive)
                 alt: [[t, metres], ...]       height of the landing feet over the ground
                 thrust: [[t, 0..1], ...]      belly thrusters (hover / landing burn)
                 main: [[t, 0..1], ...]        main engines
                 gear: [[t, 0..1], ...]        landing legs (0 stowed, 1 down)
                 col, panel, lights, dust (0..1), ground(x,z), showSeats })
   Life: thruster plumes and nozzle glow that flicker, a warm light pool on the ground under the
   burn, landing legs that unfold, a dust ring blown out by the burn, a drift-and-settle descent
   with a small flare, nav lights.  Seats: pilot, copilot, hatch (side door sill), ramp.
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css } = SE;
  const TAU = Math.PI * 2;

  VEH.shuttle = function (o) {
    o = Object.assign({ col: '#c4c0b4', panel: '#2c2c32', lights: true, dust: 1, x: 0, z: 12, th: 0 }, o || {});
    const ground = o.ground || VK.worldGround;   // engine-v3: the set's own ground unless the scene gives one
    const col = o.col, panel = o.panel;
    const parts = [];
    const P = (name, opt) => { const p = VK.part(name, Object.assign({ col }, opt)); parts.push(p); return p; };
    const BELLY = 1.3;
    /* ---- hull: a flat-bottomed lifting body with a dark heat-shield belly ---- */
    const R = [[4.4, 1.78, 0.1, 0.12], [3.9, 1.82, 0.4, 0.55], [2.9, 1.9, 0.62, 1.05], [1.3, 1.96, 0.7, 1.45], [-1.5, 1.96, 0.7, 1.55], [-3.05, 1.93, 0.62, 1.4]];
    const hull = P('hull', {
      sky: 0.2, veil: 0.3, depthAt: [0.3, 1.9, 0],
      detail(ctx, Q, D) {   // panel lines and a stripe on the upper hull
        const k = D.k;
        ctx.strokeStyle = css(D.st.shade(col, 0.55), 0.45); ctx.lineWidth = Math.max(0.6, 0.012 * k); ctx.lineCap = 'round';
        for (const f of [2.0, 0.4, -1.2]) { ctx.beginPath(); for (let i = 0; i <= 8; i++) { const a = Math.PI * (0.15 + 0.7 * i / 8); const q = Q(f, 1.95 + Math.sin(a) * 0.68, Math.cos(a) * 1.45); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); }
        ctx.strokeStyle = css(D.st.shade('#8a3a2a', 0.9), 0.85); ctx.lineWidth = Math.max(0.8, 0.07 * k);
        for (const s of [-1, 1]) { ctx.beginPath(); const a = Q(3.2, 1.95, s * 0.98), b = Q(-2.8, 1.98, s * 1.42); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      },
    });
    VK.loft(hull, R.map(([f, cu, ru, rr]) => VK.ring(f, cu, 0, ru, rr, 16, 2.6, BELLY)), {
      quad(k, i) { const a = (i + 0.5) / 16 * TAU; return Math.sin(a) < -0.45 ? { col: panel, k: 0.9 } : null; },
      capOpt1: { col: panel },
    });
    const canopy = P('canopy', { sky: 0.1, veil: 0, rimK: 0.9, depthAt: [2.0, 2.5, 0], bias: -0.05 });
    VK.loft(canopy, [[3.15, 2.3, 0.04, 0.2], [2.7, 2.42, 0.2, 0.42], [1.9, 2.5, 0.24, 0.5], [1.2, 2.44, 0.14, 0.42]].map(([f, cu, ru, rr]) => VK.ring(f, cu, 0, ru, rr, 12, 2.4, 2.3)), {
      quad(k, i) { const a = (i + 0.5) / 12 * TAU; return Math.sin(a) > -0.2 ? { glass: true, tint: '#141a26' } : null; },
    });
    for (const s of [-1, 1]) {
      const wing = P('wing' + s, { rimK: 1, sky: 0.25 });
      VK.plate(wing, [[1.1, s * 1.35], [-2.65, s * 1.45], [-3.0, s * 3.7], [-2.3, s * 3.75]], 1.52, 1.64, { dihedral: 0.06, bottom: { col: panel } });
      const fin = P('fin' + s, { rimK: 1, sky: 0.2, bias: -0.02 });
      VK.slab(fin, [[-1.7, 2.45], [-3.0, 2.38], [-3.55, 3.7], [-3.12, 3.74]], s * 0.95 - 0.04, s * 0.95 + 0.04);
    }
    const engines = P('engines', { col: '#8a8884', rimK: 0.7 });
    VK.box(engines, [-3.15, 1.93, 0], 0.4, 0.95, 2.1, { faces: { back: { col: panel } } });
    for (const s of [-1, 1]) {
      const nz = P('nozzle' + s, { col: '#5a5654', metal: true, rimK: 0.8, bias: -0.03 });
      VK.cyl(nz, [-3.6, 1.95, s * 0.55], 'f', [0.43, 0.3], 0.26, 16, { cap1: false, capOpt0: { col: '#1a1416', emit: (S) => (S && S.main > 0.02 ? SE.mix([0.1, 0.06, 0.06], [1, 0.62, 0.3], S.main) : null) } });
    }
    const thr = [[1.6, 0.95], [1.6, -0.95], [-1.7, 0.95], [-1.7, -0.95]];
    thr.forEach(([f, r], i) => { const t = P('thr' + i, { col: '#4a4644', rimK: 0.3, sky: 0 }); VK.cyl(t, [f, BELLY - 0.07, r], 'u', 0.17, 0.08, 10, { capOpt0: { col: '#1a1416', emit: (S) => (S && S.thrust > 0.02 ? SE.mix([0.1, 0.06, 0.06], [1, 0.66, 0.34], S.thrust) : null) }, cap1: false }); });
    /* ---- landing legs: strut + brace (rods that follow the gear state) and a foot pad ---- */
    const legs = [[1.55, 1.15], [1.55, -1.15], [-1.75, 1.2], [-1.75, -1.2]];
    const footAt = (i, g) => { const [f, r] = legs[i], sf = Math.sign(f), sr = Math.sign(r); return [lerp(f + sf * 0.15, f + sf * 0.45, g), lerp(BELLY + 0.05, 0.07, g), lerp(r * 1.05, r + sr * 0.75, g)]; };
    legs.forEach(([f, r], i) => {
      const st = VK.rod('strut' + i, null, 0.11, { col: '#6a6864', rimK: 0.8, metal: true }); st.ptsFn = (S) => [[f, BELLY + 0.05, r], footAt(i, S ? S.gear : 1)]; parts.push(st);
      const br = VK.rod('brace' + i, null, 0.07, { col: '#5a5854', rimK: 0.6 }); br.ptsFn = (S) => { const ft = footAt(i, S ? S.gear : 1); return [[f - Math.sign(f) * 0.5, BELLY + 0.02, r * 0.7], [lerp(f, ft[0], 0.6), lerp(BELLY, ft[1], 0.6), lerp(r, ft[2], 0.6)]]; }; parts.push(br);
      const pad = P('pad' + i, { on: 'pad' + i, col: '#6a6864', rimK: 0.7, sky: 0.2 }); VK.cyl(pad, [0, 0.04, 0], 'u', 0.26, 0.04, 12);
    });
    /* ---- motion ---- */
    const motion = VK.drive(o, o.duration || 12);
    const altAt = VEH.keyed(o.alt, 0), thrustAt = VEH.keyed(o.thrust, 0), mainAt = VEH.keyed(o.main, 0), gearAt = VEH.keyed(o.gear, 1);
    const frames = [];
    const ss = { p: 0, pv: 0, r: 0, rv: 0, init: false, sq: 0, sqv: 0 };
    const sim = {
      step(t, W, dt) {
        const m = motion(t), alt = altAt(t), air = smooth(0.02, 0.6, alt);
        const pT = air * clamp(-0.4 * Math.atan(m.a / 9.81) - 0.004 * m.v, -0.25, 0.25), rT = air * clamp(-0.6 * Math.atan(m.v * m.v * m.kappa / 9.81), -0.4, 0.4);
        if (!ss.init) { ss.p = pT; ss.r = rT; ss.init = true; }
        const w = TAU * 0.6, z = 0.7;
        ss.pv += (w * w * (pT - ss.p) - 2 * z * w * ss.pv) * dt; ss.p += ss.pv * dt;
        ss.rv += (w * w * (rT - ss.r) - 2 * z * w * ss.rv) * dt; ss.r += ss.rv * dt;
        const touch = alt < 0.02;
        if (touch && !ss.touched) { ss.sqv = -Math.max((altAt(t - dt) - alt) / dt, 0.5) * 0.8; ss.touched = true; }
        const ws = TAU * 2.0; ss.sqv += (ws * ws * (0 - ss.sq) - 2 * 0.4 * ws * ss.sqv) * dt; ss.sq += ss.sqv * dt;
        const th = thrustAt(t);
        const wob = air * th;
        ss.cur = {
          t, x: m.x, z: m.z, th: m.th, v: m.v, a: m.a,
          alt: alt + (touch ? Math.min(ss.sq, 0) : 0) + wob * 0.06 * (SE.noise1(t * 1.7) - 0.5),
          pitch: ss.p + wob * 0.012 * (SE.noise1(t * 2.3 + 5) - 0.5), roll: ss.r + wob * 0.016 * (SE.noise1(t * 2.1 + 9) - 0.5),
          thrust: th, main: mainAt(t), gear: gearAt(t),
        };
      },
      store(fi) { frames[fi] = ss.cur; },
      frames,
    };
    const framesOf = (S) => {
      const gy = ground(S.x, S.z);
      const body = VK.pose([S.x, gy + S.alt, S.z], S.th, S.pitch, S.roll);
      const F = { body, root: VK.pose([S.x, gy, S.z], S.th, 0, 0) };
      legs.forEach((l, i) => { F['pad' + i] = VK.at(body, footAt(i, S.gear)); });
      return F;
    };
    /* ---- burn: plumes, nozzle glow, ground light, dust ---- */
    const h1 = (i, s) => { const v = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v); };
    const washK = (te) => smooth(12, 1.5, altAt(te)) * thrustAt(te);
    const dustSrc = (te, i) => {
      const k = washK(te) * o.dust; if (k <= 0.01) return null;
      const m = motion(te), a = h1(i, 1) * TAU, rad = 1.0 + h1(i, 2) * 3.0;
      const sp = 6 + h1(i, 3) * 5;
      return { p: [m.x + Math.cos(a) * rad, 0.1, m.z + Math.sin(a) * rad], v: [Math.cos(a) * sp, 0.4 + h1(i, 4) * 0.7, Math.sin(a) * sp], a: k, size: 0.8 + h1(i, 5) * 0.7 };
    };
    const drawDust = (ctx, cam, st, mirror, S, back) => {
      if (mirror || !o.dust) return;
      const dv = cam.toCam(S.x, 0, S.z)[2];
      const keep = (p) => (cam.toCam(p[0], p[1], p[2])[2] > dv) === back;
      VK.puffs(ctx, cam, st, mirror, { t: S.t, dt: 1 / 80, life: 2.2, seed: 7, src: dustSrc, r0: 0.3, grow: 0.55, growLin: 0.3, rise: 0.3, riseFall: 0.5, drag: 1.05, a0: 0.4, col: '#a48c72', lit: st.pal.smokeSun, wind: [-0.2, 0.05], turb: 0.9, keep, floor: 0.1, hard: 0.7, billow: true, fadePow: 1.3 });
    };
    const flick = (t, i) => 0.82 + 0.18 * SE.noise1(t * 31 + i * 7.3) * (0.7 + 0.3 * Math.sin(t * 57 + i));
    const plume = (ctx, cam, body, p, dir, len, rad, k, t, i) => {   // an additive flame cone along dir (local)
      const a = VK.ap(body, p), e = VK.ap(body, VK.V.madd(p, dir, len * k * flick(t, i)));
      const qa = cam.pk(a[0], a[1], a[2]), qe = cam.pk(e[0], e[1], e[2]); if (qa[2] < 0.3 || qe[2] < 0.3) return;
      const w = rad * qa[3];
      const dx = qe[0] - qa[0], dy = qe[1] - qa[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
      const g = ctx.createLinearGradient(qa[0], qa[1], qe[0], qe[1]);
      g.addColorStop(0, `rgba(255,236,200,${(0.85 * k).toFixed(3)})`); g.addColorStop(0.25, `rgba(255,170,90,${(0.5 * k).toFixed(3)})`); g.addColorStop(1, 'rgba(255,110,60,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(qa[0] + nx * w, qa[1] + ny * w); ctx.lineTo(qe[0] + nx * w * 0.25, qe[1] + ny * w * 0.25); ctx.lineTo(qe[0] - nx * w * 0.25, qe[1] - ny * w * 0.25); ctx.lineTo(qa[0] - nx * w, qa[1] - ny * w); ctx.closePath(); ctx.fill();
      const gg = ctx.createRadialGradient(qa[0], qa[1], 0, qa[0], qa[1], w * 3.2);
      gg.addColorStop(0, `rgba(255,220,170,${(0.7 * k).toFixed(3)})`); gg.addColorStop(1, 'rgba(255,140,70,0)');
      ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(qa[0], qa[1], w * 3.2, 0, TAU); ctx.fill();
    };
    const prop = VK.prop({
      name: 'shuttle', layer: 'near', parts, sim, frames: framesOf, ground, cullR: 10,
      seats: { pilot: [2.35, 1.95, -0.4], copilot: [2.35, 1.95, 0.4], hatch: { p: [0.2, 1.45, 1.42] }, ramp: { p: [-3.3, 1.3, 0] } },
      opts: { lightsOn: true, showSeats: o.showSeats },
      before(ctx, cam, st, mirror, S, D) {
        drawDust(ctx, cam, st, mirror, S, true);
        if (mirror) return;
        // light pool on the ground under the burn
        const k = S.thrust * smooth(14, 1, S.alt);
        if (k > 0.01) {
          const c = cam.pk(S.x, 0.02, S.z); if (c[2] > 0.3) {
            const r = (3.2 + S.alt * 0.25) * c[3];
            ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(c[0], c[1]); ctx.scale(1, Math.max(0.12, (cam.y - 0.02) / c[2] * 0.9));
            const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, `rgba(255,150,80,${(0.42 * k).toFixed(3)})`); g.addColorStop(1, 'rgba(255,120,60,0)');
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill(); ctx.restore();
          }
        }
      },
      after(ctx, cam, st, mirror, S, D) {
        drawDust(ctx, cam, st, mirror, S, false);
        if (mirror) return;
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        if (S.thrust > 0.01) thr.forEach(([f, r], i) => plume(ctx, cam, D.F.body, [f, BELLY - 0.16, r], [0, -1, 0], 2.4 * Math.min(1, S.alt / 2.4 + 0.3), 0.15, S.thrust, S.t, i));
        if (S.main > 0.01) for (const s of [-1, 1]) plume(ctx, cam, D.F.body, [-3.86, 1.95, s * 0.55], [-1, 0, 0], 3.4, 0.36, S.main, S.t, 7 + s);
        ctx.restore();
        if (o.lights) {
          const blink = (S.t * 0.9) % 1 < 0.15 ? 1 : 0.15;
          VEH.lampGlow(ctx, cam, st, D.F.body, [[-2.6, 1.6, 3.72]], [0.4, 1, 0.55], 0.5, [0, 0, 1], 0.9);
          VEH.lampGlow(ctx, cam, st, D.F.body, [[-2.6, 1.6, -3.72]], [1, 0.3, 0.25], 0.5, [0, 0, -1], 0.9);
          VEH.lampGlow(ctx, cam, st, D.F.body, [[-0.5, 2.66, 0]], [1, 0.95, 0.9], 0.9 * blink, [0, 1, 0], 1);
        }
      },
      contact(ctx, cam, S, D) {
        const k = 1 - smooth(0.05, 1.2, S.alt);
        if (k > 0.01) legs.forEach((l, i) => VK.contactBlob(ctx, cam, D.F['pad' + i].o, ground, 0.32, 0.85 * k));
        const k2 = 1 - smooth(1, 8, S.alt);
        if (k2 > 0.01) VK.footprint(ctx, cam, D.F.root, -3.2, 3.8, -1.8, 1.8, ground, 0.3 * k2, 0.8);
      },
    });
    prop.size = { L: 8.0, W: 7.5, H: 3.75 };
    prop.motion = motion;
    return prop;
  };
})();
