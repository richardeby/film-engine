/* ============================================================================
   VEH.motorbike: a standard / scrambler motorcycle, 2.1 x 0.8 x 1.1 m (wheelbase 1.42 m)
   ----------------------------------------------------------------------------
   VEH.motorbike({ x, z, th, legs | path, speed, accel, decel, t0,   motion (VK.drive)
                   col, wear, lights, rider (true | false | {look, body}), footDown (true: the rider
                   puts a foot down when stopped), ground(x,z), rough, showSeats })
   Life: see-through spoked wheels that roll (spokes smear to a disc at speed), the bike leans into
   turns (lean = atan(v^2 k / g), sprung at 2.2 Hz), pitches on the brakes, and settles onto the
   rider's left foot when it stops; exhaust puffs; headlamp and tail lamp.
   The rider is the engine's own figure rig, seated on the attachment points (seat, pegs, grips).
   Seats / attachments: rider, pillion, pegL, pegR, gripL, gripR, footDownL.
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css } = SE;
  const TAU = Math.PI * 2;

  /* a see-through spoked wheel: tyre ring (tread + sidewall annuli), metal rim, hub, spokes */
  VK.spokedWheel = function (parts, i, o) {
    o = Object.assign({ R: 0.33, half: 0.055, inner: 0.255, tyre: '#26232a', rim: '#8a8a90', hubR: 0.06, spokes: 18, n: 22 }, o);
    const t = VK.part('tyre' + i, { on: 'wheel' + i, col: o.tyre, rimK: 0.55, sky: 0.06, veil: 0.1, depthAt: [0, 0, 0] });
    const ring = (rad, h, ph) => { const out = []; for (let k = 0; k < o.n; k++) { const a = (k + (ph || 0)) / o.n * TAU; out.push([Math.cos(a) * rad, Math.sin(a) * rad, h]); } return out; };
    const A = ring(o.R, -o.half), B = ring(o.R, o.half), Ai = ring(o.inner, -o.half), Bi = ring(o.inner, o.half);
    for (let k = 0; k < o.n; k++) {
      const j = (k + 1) % o.n;
      VK.face(t, [A[k], A[j], B[j], B[k]], [0, 0, 0], { tag: 'tread' });
      VK.face(t, [A[k], A[j], Ai[j], Ai[k]], null, { out: [0, 0, -1], col: '#1e1c22' });
      VK.face(t, [B[k], B[j], Bi[j], Bi[k]], null, { out: [0, 0, 1], col: '#1e1c22' });
    }
    parts.push(t);
    const hub = VK.part('hub' + i, {
      on: 'wheel' + i, col: o.rim, rimK: 0.2, sky: 0, veil: 0, metal: true, depthAt: [0, 0, 0], bias: -0.003,
      detail(ctx, Q, D) {
        const w = Math.abs(D.o.S.v || 0) / o.R, blur = smooth(4, 12, w), k = D.k;
        const sc = css(D.L.metal(o.rim, VK.ad(D.fr, [0, 0, 1]), 0.9));
        // spokes (crossing, both flanges) fade into a faint disc at speed
        ctx.strokeStyle = sc; ctx.lineWidth = Math.max(0.5, 0.006 * k); ctx.globalAlpha = 0.75 * (1 - blur * 0.85);
        for (let s = 0; s < o.spokes; s++) {
          const a = s / o.spokes * TAU, side = s % 2 ? 1 : -1, a2 = a + side * 0.35;
          const p0 = Q(Math.cos(a) * o.hubR, Math.sin(a) * o.hubR, side * 0.035), p1 = Q(Math.cos(a2) * (o.inner - 0.012), Math.sin(a2) * (o.inner - 0.012), 0);
          ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
        }
        ctx.globalAlpha = 1;
        if (blur > 0.01) {
          const pts = []; for (let s = 0; s < 24; s++) { const a = s / 24 * TAU; pts.push(Q(Math.cos(a) * o.inner, Math.sin(a) * o.inner, 0)); }
          ctx.fillStyle = sc; ctx.globalAlpha = 0.16 * blur; ctx.beginPath(); VK.tracePoly(ctx, pts); ctx.fill(); ctx.globalAlpha = 1;
        }
        // the metal rim just inside the tyre
        const rr = []; for (let s = 0; s < 24; s++) { const a = s / 24 * TAU; rr.push(Q(Math.cos(a) * (o.inner - 0.006), Math.sin(a) * (o.inner - 0.006), 0)); }
        ctx.strokeStyle = sc; ctx.lineWidth = Math.max(0.8, 0.02 * k); ctx.beginPath(); VK.tracePoly(ctx, rr); ctx.stroke();
      },
    });
    VK.cyl(hub, [0, 0, 0], 'r', o.hubR, 0.05, 10);
    parts.push(hub);
  };

  VEH.motorbike = function (o) {
    o = Object.assign({ col: '#8a2a22', wear: 0.2, lights: true, rider: true, footDown: true, rough: 0.02, x: 0, z: 9, th: 0 }, o || {});
    const ground = o.ground || VK.worldGround;   // engine-v3: the set's own ground unless the scene gives one
    const WB = 1.42, FA = 0.71, RA = -0.71, RF = 0.33, RR = 0.325;
    const col = o.col, dark = '#1e1c20', metal = '#7a7a80', engine = '#46464a';
    const parts = [];
    const P = (name, opt) => { const p = VK.part(name, Object.assign({ col }, opt)); parts.push(p); return p; };
    const rod = (name, pts, w, c, opt) => { const r = VK.rod(name, pts, w, Object.assign({ col: c || dark, rimK: 0.6 }, opt || {})); parts.push(r); return r; };
    /* ---- tank, seat, side panel, engine, exhaust, frame, forks, bars, lamps, fenders ---- */
    const tank = P('tank', { sky: 0.3, veil: 0.2, rimK: 1 });
    VK.loft(tank, [[0.44, 0.94, 0.06, 0.09], [0.34, 0.97, 0.1, 0.15], [0.14, 0.985, 0.115, 0.165], [-0.06, 0.955, 0.1, 0.15], [-0.17, 0.915, 0.06, 0.1]].map(([f, cu, ru, rr]) => VK.ring(f, cu, 0, ru, rr, 12, 2.4)));
    const seat = P('seat', { col: '#201c1e', rimK: 0.8, sky: 0.12 });
    VK.slab(seat, [[-0.15, 0.84], [-0.15, 0.9], [-0.35, 0.905], [-0.76, 0.92], [-0.84, 0.89], [-0.84, 0.84]], -0.125, 0.125, { inset: (f, u) => (u > 0.895 ? 0.03 : 0) });
    const side = P('sidePanel', { col: dark, rimK: 0.4, sky: 0.05 });
    VK.slab(side, [[-0.15, 0.6], [-0.15, 0.86], [-0.62, 0.87], [-0.42, 0.6]], -0.1, 0.1);
    const eng = P('engine', {
      col: engine, rimK: 0.6, sky: 0.12, metal: false,
      detail(ctx, Q, D) {   // cylinder fins
        ctx.strokeStyle = css(D.st.shade('#101012', 1), 0.7); ctx.lineWidth = Math.max(0.6, 0.012 * D.k);
        for (const s of [-1, 1]) for (let j = 0; j < 6; j++) { const u = 0.5 + j * 0.035; const a = Q(0.22, u, s * 0.165), b = Q(-0.02, u, s * 0.165); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      },
    });
    VK.box(eng, [0.05, 0.47, 0], 0.46, 0.4, 0.33, { tf: 0.9 });
    const cover = P('cover', { col: metal, metal: true, rimK: 0.5, bias: -0.02 });
    VK.cyl(cover, [0.0, 0.38, 0.17], 'r', 0.11, 0.02, 12, { cap0: false });
    rod('header', [[0.26, 0.5, 0.1], [0.3, 0.36, 0.13], [0.15, 0.27, 0.16], [-0.3, 0.31, 0.17], [-0.6, 0.38, 0.18]], 0.05, metal, { metal: true });
    const muff = P('muffler', { col: metal, metal: true, rimK: 0.8, sky: 0.2 });
    VK.cyl(muff, [-0.78, 0.42, 0.18], 'f', [0.05, 0.06], 0.22, 10);
    rod('downtube', [[0.5, 0.95, 0], [0.32, 0.3, 0]], 0.045);
    rod('backbone', [[0.5, 0.98, 0], [-0.18, 0.88, 0]], 0.04);
    rod('rail', [[-0.18, 0.86, 0], [-0.86, 0.89, 0]], 0.035);
    for (const s of [-1, 1]) {
      rod('swing' + s, [[-0.14, 0.36, s * 0.1], [RA, RR, s * 0.1]], 0.04);
      rod('shock' + s, [[-0.6, 0.37, s * 0.12], [-0.47, 0.86, s * 0.12]], 0.05, metal, { metal: true });
      rod('fork' + s, [[FA, RF, s * 0.085], [0.53, 0.99, s * 0.085]], 0.045, metal, { metal: true });
    }
    rod('bars', [[0.43, 1.085, -0.38], [0.49, 1.035, -0.16], [0.52, 1.01, 0], [0.49, 1.035, 0.16], [0.43, 1.085, 0.38]], 0.028, dark);
    const head = P('headlamp', { col: '#3a3a40', metal: true, rimK: 0.8 });
    VK.cyl(head, [0.64, 0.93, 0], 'f', 0.088, 0.065, 12, { capOpt1: { emit: [1, 0.95, 0.82] } });
    const tail = P('taillamp', { col: '#5a1a1a', rimK: 0.3 });
    VK.box(tail, [-0.87, 0.9, 0], 0.04, 0.05, 0.1, { faces: { back: { emit: [1, 0.18, 0.1] } } });
    const fender = (name, fc, uc, R, a0, a1) => {
      const p = P(name, { rimK: 0.9, sky: 0.25 });
      const outer = [], inner = [];
      for (let k = 0; k <= 8; k++) { const a = lerp(a0, a1, k / 8); outer.push([fc + Math.cos(a) * (R + 0.05), uc + Math.sin(a) * (R + 0.05)]); inner.push([fc + Math.cos(a) * (R + 0.03), uc + Math.sin(a) * (R + 0.03)]); }
      VK.slab(p, outer.concat(inner.reverse()), -0.065, 0.065);
    };
    fender('fFender', FA, RF, RF, 0.35, 2.4);
    fender('rFender', RA, RR, RR, 1.0, 2.75);
    /* ---- wheels ---- */
    const wheels = [{ f: FA, r: 0, R: RF, steer: false }, { f: RA, r: 0, R: RR, steer: false }];
    VK.spokedWheel(parts, 0, { R: RF });
    VK.spokedWheel(parts, 1, { R: RR, half: 0.065 });
    /* ---- motion: lean into turns, settle on the rider's foot when stopped ---- */
    const motion = VK.drive(o, o.duration || 12);
    const stopK = (S) => smooth(0.9, 0.05, Math.abs(S.v));
    const sim = VK.wheeledSim({
      motion, wheels, wheelbase: WB, track: 0, hz: 2.0, zeta: 0.45, rough: o.rough, ground, pitchK: 0.008, lean: true, idle: 0.6,
      post(cur, m, dt, st) {   // parked lean onto the left foot
        const k = smooth(0.9, 0.05, Math.abs(m.v));
        const tgt = o.footDown && o.rider ? -0.085 * k : 0;
        st.park = st.park === undefined ? tgt : st.park + (tgt - st.park) * Math.min(1, dt * 4);
        cur.roll += st.park;
      },
    });
    const frames = (S) => {
      const body = VK.pose([S.x, S.heave, S.z], S.th, S.pitch, S.roll);
      const F = { body, root: VK.pose([S.x, 0, S.z], S.th, 0, 0) };
      wheels.forEach((wh, i) => { F['wheel' + i] = VK.rot(VK.at(body, [wh.f, wh.R, 0]), 'R', S.spin[i]); });
      return F;
    };
    /* ---- the rider ---- */
    if (o.rider) {
      const ro = typeof o.rider === 'object' ? o.rider : {};
      const pegs = [[-0.04, 0.37, -0.2], [-0.04, 0.37, 0.2]];
      parts.push(VK.rider('rider', {
        on: 'body', seat: [-0.38, 0.9, 0], grips: [[0.43, 1.085, -0.36], [0.43, 1.085, 0.36]], feet: pegs, lean: 0.42, bend: 0.22, nod: -0.12, kneeOut: 0.35,
        body: ro.body || { height: 1.76, bulk: 1.05 }, look: ro.look || { top: '#3a3430', legs: '#2a2a32', hood: '#2c2c30' }, bias: -0.05,
        feetFn: (S) => {   // the left foot leaves its peg for the ground as the bike stops
          const k = o.footDown ? smooth(1.4, 0.3, Math.abs(S.v)) : 0, g = [-0.02, 0.02, -0.46];
          const lift = Math.sin(Math.PI * k) * 0.12;
          return [[lerp(pegs[0][0], g[0], k), lerp(pegs[0][1], g[1], k) + lift, lerp(pegs[0][2], g[2], k)], pegs[1]];
        },
      }));
    }
    /* ---- exhaust ---- */
    const exSrc = (te) => { const m = motion(te), c = Math.cos(m.th), s = Math.sin(m.th); return { p: [m.x - c * 1.0 + s * 0.18, 0.42, m.z - s * 1.0 - c * 0.18], v: [-c * (0.8 + m.v * 0.25), 0.1, -s * (0.8 + m.v * 0.25)], a: 0.6 + 0.4 * smooth(0, 2, Math.abs(m.a)) }; };
    const prop = VK.prop({
      name: 'motorbike', layer: 'near', parts, sim, frames, ground, cullR: 4,
      seats: { rider: [-0.38, 0.9, 0], pillion: [-0.7, 0.92, 0], pegL: [-0.04, 0.37, -0.2], pegR: [-0.04, 0.37, 0.2], gripL: [0.43, 1.085, -0.36], gripR: [0.43, 1.085, 0.36], footDownL: [-0.02, 0.0, -0.46] },
      opts: { wear: o.wear, lightsOn: o.lights, showSeats: o.showSeats },
      before(ctx, cam, st, mirror, S) {
        if (mirror) return;
        VK.puffs(ctx, cam, st, mirror, { t: S.t, dt: 1 / 30, life: 1.4, seed: 4, src: exSrc, r0: 0.04, grow: 0.14, rise: 0.25, drag: 2, a0: 0.13, col: '#6a6478', wind: [-0.3, 0.1] });
      },
      after(ctx, cam, st, mirror, S, D) {
        if (o.lights && !mirror) {
          VEH.lampGlow(ctx, cam, st, D.F.body, [[0.71, 0.93, 0]], [1, 0.93, 0.78], 0.45, [1, 0, 0], 0.8);
          VEH.lampGlow(ctx, cam, st, D.F.body, [[-0.89, 0.9, 0]], [1, 0.18, 0.1], 0.25, [-1, 0, 0], 0.7);
        }
      },
      contact(ctx, cam, S, D) {
        for (const wh of wheels) VK.contactBlob(ctx, cam, VK.ap(D.F.root, [wh.f, 0, 0]), ground, 0.14, 0.9);
        VK.footprint(ctx, cam, D.F.root, -0.8, 0.7, -0.18, 0.18, ground, 0.35, 0.25);
      },
    });
    prop.size = { L: 2.1, W: 0.8, H: 1.1 };
    prop.motion = motion;
    return prop;
  };

})();
