/* ============================================================================
   VEH.rover: a two-seat lunar roving vehicle (Apollo LRV-like), 3.1 x 2.3 x 1.6 m (antenna up)
   ----------------------------------------------------------------------------
   VEH.rover({ x, z, th, legs | path, speed, accel, decel, t0,   motion (VK.drive)
               col, foil, gravity (m/s^2, default 1.62), rough (m), crew (true: two suited figures),
               dust (0..1), ground(x,z), showSeats })
   Life: open wire wheels roll; four-wheel steering from the path curvature; a soft, barely damped
   suspension that floats over bumps in low gravity; rooster tails of dust thrown off the wheels
   in clean ballistic arcs (no air: the dust does not billow, it falls); the dish antenna sways.
   Seats: commander, pilot (left / right), rearPallet, dishMount.
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css } = SE;
  const TAU = Math.PI * 2;

  VEH.rover = function (o) {
    o = Object.assign({ col: '#9a9a9c', foil: '#b08a3a', gravity: 1.62, rough: 0.09, crew: true, dust: 1, x: 0, z: 9, th: 0 }, o || {});
    const ground = o.ground || VK.worldGround;   // engine-v3: the set's own ground unless the scene gives one
    const WR = 0.41, WB = 2.29, TR = 1.83, FA = WB / 2, RA = -WB / 2;
    const col = o.col, dark = '#2a2a2e', webbing = '#6a6e74';
    const parts = [];
    const P = (name, opt) => { const p = VK.part(name, Object.assign({ col }, opt)); parts.push(p); return p; };
    const rod = (name, pts, w, c, opt) => { const r = VK.rod(name, pts, w, Object.assign({ col: c || col, rimK: 0.7 }, opt || {})); parts.push(r); return r; };
    /* ---- chassis: a flat deck in three sections, with the electronics box and the battery ---- */
    const deck = P('deck', { sky: 0.25, veil: 0.15 });
    VK.plate(deck, [[1.5, -0.55], [1.5, 0.55], [-1.45, 0.55], [-1.45, -0.55]], 0.4, 0.46);
    const fwd = P('fwdBox', { col: o.foil, rimK: 0.8, sky: 0.3, metal: true });
    VK.box(fwd, [1.22, 0.6, 0], 0.5, 0.28, 1.0, { tf: 0.92 });
    const pallet = P('pallet', { col: '#7a7a7e', rimK: 0.8, sky: 0.2 });
    VK.box(pallet, [-1.3, 0.62, 0], 0.4, 0.34, 1.0);
    const tool = P('tools', { col: dark, rimK: 0.5 });
    VK.box(tool, [-1.32, 0.88, 0.2], 0.3, 0.18, 0.4);
    /* ---- seats (tube frames + webbing) and the hand controller post ---- */
    for (const s of [-1, 1]) {
      const pan = P('seat' + s, { col: webbing, rimK: 0.6, sky: 0.15 });
      VK.box(pan, [-0.25, 0.6, s * 0.32], 0.46, 0.05, 0.44);
      const back = P('back' + s, { col: webbing, rimK: 0.7 });
      VK.box(back, [-0.52, 0.86, s * 0.32], 0.05, 0.5, 0.44, { ts: -0.07 });
      rod('seatFrame' + s, [[-0.02, 0.46, s * 0.54], [-0.02, 0.6, s * 0.54], [-0.5, 0.6, s * 0.54], [-0.58, 1.1, s * 0.54]], 0.03);
    }
    rod('post', [[0.45, 0.46, 0], [0.45, 0.95, 0]], 0.05, dark);
    const console_ = P('console', { col: '#5a5a60', rimK: 0.8, sky: 0.2 });
    VK.box(console_, [0.5, 1.02, 0], 0.16, 0.26, 0.42, { ts: -0.04 });
    /* ---- dish antenna (an open umbrella on a mast), camera, low-gain whip ---- */
    rod('mast', [[1.32, 0.6, -0.38], [1.3, 1.62, -0.38]], 0.045, '#7a7a7e');
    const dish = P('dish', { on: 'dish', col: '#d8d4cc', rimK: 1, sky: 0.3, two: true, veil: 0.1 });
    { const rings = []; for (const [u, rad] of [[0, 0.04], [0.1, 0.24], [0.2, 0.42], [0.27, 0.5]]) rings.push(VK.ring(0, 0, 0, rad, rad, 14).map((q) => [q[1], u, q[2]])); VK.loft(dish, rings, { cap0: false, cap1: false }); }
    rod('camMast', [[1.42, 0.6, 0.3], [1.44, 1.12, 0.3]], 0.035, '#7a7a7e');
    const camBox = P('tvcam', { col: '#d0ccc4', rimK: 0.9, sky: 0.25 });
    VK.box(camBox, [1.5, 1.18, 0.3], 0.26, 0.14, 0.14);
    rod('whip', [[1.25, 0.6, 0.42], [1.2, 1.9, 0.46]], 0.018, '#c8c4bc');
    /* ---- wheels (open wire mesh) and fenders ---- */
    const wheels = [[FA, TR / 2, 1], [FA, -TR / 2, 1], [RA, TR / 2, -1], [RA, -TR / 2, -1]].map(([f, r, steer]) => ({ f, r, R: WR, steer }));
    wheels.forEach((wh, i) => {
      VK.spokedWheel(parts, i, { R: WR, half: 0.11, inner: 0.3, tyre: '#a8a8a6', rim: '#8a8a8c', hubR: 0.1, spokes: 12, n: 22 });
      const fen = P('fender' + i, { col: '#8c8a84', rimK: 0.9, sky: 0.3, bias: -0.1 });
      const outer = [], inner = [];
      for (let k = 0; k <= 8; k++) { const a = lerp(0.45, 2.7, k / 8); outer.push([wh.f + Math.cos(a) * (WR + 0.08), WR + Math.sin(a) * (WR + 0.08)]); inner.push([wh.f + Math.cos(a) * (WR + 0.055), WR + Math.sin(a) * (WR + 0.055)]); }
      VK.slab(fen, outer.concat(inner.reverse()), wh.r - 0.14, wh.r + 0.14);
      rod('arm' + i, [[wh.f * 0.7, 0.42, Math.sign(wh.r) * 0.55], [wh.f, WR, wh.r * 0.92]], 0.05, '#6a6a6e');
    });
    /* ---- crew: two suited figures (the engine's rig), hands on the controller / on the frame ---- */
    if (o.crew) {
      const suit = { top: '#d6d2ca', legs: '#ccc8c0', feet: '#8a8680', skin: '#d6d2ca', hairStyle: 'hood', hood: '#e0dcd4', sleeves: 'long', rimK: 0.9 };
      parts.push(VK.rider('commander', { seat: [-0.27, 0.66, -0.32], feet: [[0.28, 0.46, -0.4], [0.3, 0.46, -0.2]], grips: [[0.42, 0.92, -0.08], [0.0, 0.66, -0.52]], lean: 0.06, bend: 0.06, body: { height: 1.8, bulk: 1.35, head: 1.25 }, look: suit, kneeOut: 0.1 }));
      parts.push(VK.rider('pilot', { seat: [-0.27, 0.66, 0.32], feet: [[0.28, 0.46, 0.2], [0.3, 0.46, 0.4]], grips: [[0.0, 0.66, 0.1], [0.0, 0.66, 0.54]], lean: 0.04, bend: 0.06, turn: -0.25, body: { height: 1.78, bulk: 1.35, head: 1.25 }, look: suit, kneeOut: 0.1 }));
    }
    /* ---- motion: soft, barely damped springs in low gravity ---- */
    const motion = VK.drive(o, o.duration || 12);
    const gK = Math.sqrt(o.gravity / 9.81);
    const sim = VK.wheeledSim({
      motion, wheels, wheelbase: WB, track: TR, hz: 1.5 * gK + 0.25, zeta: 0.16, rough: o.rough, bumpScale: 0.8, ground, pitchK: 0.03, rollK: 0.03, idle: 0,
      post(cur, m, dt, st) {   // the dish mast sways after bumps (lightly damped)
        const a = st.dish || (st.dish = [0, 0, 0, 0]);
        const w = TAU * 1.4, z = 0.06;
        const fx = -(cur.pv || 0) * 0.9 - m.a * 0.02, fz = -(st.rv || 0) * 0.9;
        a[1] += (w * w * (fx * 0.05 - a[0]) - 2 * z * w * a[1]) * dt; a[0] += a[1] * dt;
        a[3] += (w * w * (fz * 0.05 - a[2]) - 2 * z * w * a[3]) * dt; a[2] += a[3] * dt;
        cur.dish = [a[0], a[2]];
      },
    });
    const frames = (S) => {
      const root = VK.pose([S.x, 0, S.z], S.th, 0, 0);
      const body = VK.pose([S.x, S.heave, S.z], S.th, S.pitch, S.roll);
      const F = VK.wheelFrames({ root, body }, root, S, wheels);
      let d = VK.at(body, [1.3, 1.62, -0.38]); d = VK.rot(VK.rot(d, 'R', -0.5 + (S.dish ? S.dish[0] : 0)), 'F', S.dish ? S.dish[1] : 0);
      F.dish = d;
      return F;
    };
    /* ---- rooster tails: grains thrown off the wheel tops, ballistic (no air) ---- */
    const h1 = (i, s) => { const v = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v); };
    const tailSrc = (wi) => (te, i) => {
      const m = motion(te), sp = Math.abs(m.v); const k = smooth(0.5, 3, sp) * o.dust; if (k <= 0.01) return null;
      const wh = wheels[wi], c = Math.cos(m.th), s = Math.sin(m.th);
      const a = 0.9 + h1(i, wi) * 0.9;   // leaves the tread behind the top of the wheel
      const f = wh.f - Math.sin(a) * WR * 0.4, u = 0.15 + Math.cos(a - 0.9) * WR * 0.9;
      const x = m.x + c * f + s * wh.r, z = m.z + s * f - c * wh.r;
      const vb = sp * (0.55 + h1(i, wi + 3) * 0.4), vu = sp * (0.35 + h1(i, wi + 5) * 0.35), vs = (h1(i, wi + 7) - 0.5) * sp * 0.3;
      return { p: [x, u, z], v: [c * (m.v - vb) + s * vs, vu, s * (m.v - vb) - c * vs], a: k * (0.5 + 0.5 * h1(i, wi + 9)), size: 0.6 + h1(i, wi + 11) * 0.8, col: [0.62, 0.58, 0.54], colK: 0.75 };
    };
    const drawTails = (ctx, cam, st, mirror, S, back) => {
      if (mirror || !o.dust) return;
      const dv = cam.toCam(S.x, 0, S.z)[2];
      for (let wi = 0; wi < 4; wi++) {
        const keep = (p, age) => p[1] > 0.012 && (cam.toCam(p[0], p[1], p[2])[2] > dv) === back;
        VK.puffs(ctx, cam, st, mirror, { t: S.t, dt: 1 / 140, life: 2.6, seed: 3 + wi, src: tailSrc(wi), r0: 0.022, grow: 0.015, growLin: 0.03, drag: 0.0001, sink: o.gravity / 2, turb: 0.0, wind: [0, 0], a0: 0.55, col: '#9a948c', lit: '#f0e8dc', glow: 0.5, keep, hard: 0.85, fadePow: 0.7, fadeIn: 0.02 });
      }
    };
    const prop = VK.prop({
      name: 'rover', layer: 'near', parts, sim, frames, ground, cullR: 5,
      seats: { commander: [-0.27, 0.66, -0.32], pilot: [-0.27, 0.66, 0.32], rearPallet: [-1.3, 0.8, 0], dishMount: [1.3, 1.62, -0.38] },
      opts: { lightsOn: false, showSeats: o.showSeats },
      before(ctx, cam, st, mirror, S) { drawTails(ctx, cam, st, mirror, S, true); },
      after(ctx, cam, st, mirror, S) { drawTails(ctx, cam, st, mirror, S, false); },
      contact(ctx, cam, S, D) {
        VK.footprint(ctx, cam, D.F.root, -1.5, 1.55, -0.6, 0.6, ground, 0.45, 0.3);
        wheels.forEach((wh, i) => VK.contactBlob(ctx, cam, VK.ap(D.F.root, [wh.f, 0, wh.r]), ground, 0.24, 0.85));
      },
    });
    prop.size = { L: 3.1, W: 2.3, H: 1.9 };
    prop.motion = motion;
    return prop;
  };

  /* a lunar light moment for the shore-dawn set: black sky, hard white sun, no air glow */
  VEH.moonPalette = function (pal) {
    const o = {}, K = [0.012, 0.012, 0.018];
    for (const k in pal) o[k] = SE.mix(pal[k], K, 0.94);
    o.cloudLit = K; o.cloudShade = K; o.cloudRim = [0, 0, 0]; o.mist = K; o.mistSun = K; o.zenith = K;
    Object.assign(o, {
      sun: [1, 0.97, 0.92], glow: [0.05, 0.05, 0.055], rim: [0.98, 0.96, 0.92], sunG: [0.95, 0.93, 0.9], amb: [0.2, 0.2, 0.23],
      horizon: [0.02, 0.02, 0.028], horizonSun: [0.06, 0.06, 0.065], low: [0.015, 0.015, 0.022], lowSun: [0.04, 0.04, 0.045],
      upper: [0.05, 0.05, 0.06], veil: [0.05, 0.05, 0.07], smokeSun: [0.95, 0.93, 0.9], smoke: [0.3, 0.3, 0.32],
    });
    return o;
  };
})();
