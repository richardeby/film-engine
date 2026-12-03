/* ============================================================================
   VEH.motorboat: a 6.8 m open motorboat (centre console, outboard), beam 2.4 m
   ----------------------------------------------------------------------------
   VEH.motorboat({ x, z, th, legs | path, speed, accel, decel, t0,   motion on the water (VK.drive)
                   col (topsides), deck, bottom, lights, wake (0..1), sea (wave height scale), showSeats })
   Lives on the water layer (layer 'mid'): drawn over the water, mirrored into the water's
   reflection, hull clipped at the waterline every frame (so the waterline follows the bob).
   Life: rides the swell (heave, pitch, roll from the waves under it, springs at 1 Hz), climbs onto
   the plane with speed (bow up, hull lifts), leans into turns; wake = white propwash, a V of
   Kelvin arms spreading out, bow wave, spray; nav lights.  Seats: helm, passenger, bow, stern.
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css } = SE;
  const TAU = Math.PI * 2;

  /* foam patches lying on the water (y = 0): stateless emitter like VK.puffs, flattened by perspective */
  VK.foam = function (ctx, cam, st, o) {
    const n1 = Math.floor(o.t / o.dt), n0 = Math.max(0, Math.ceil((o.t - o.life) / o.dt));
    const white = o.col || [0.86, 0.86, 0.9];
    for (let i = n0; i <= n1; i++) {
      const te = i * o.dt, age = o.t - te; if (age < 0 || age > o.life) continue;
      const S = o.src(te, i); if (!S) continue;
      const hsh = Math.sin(i * 91.7 + (o.seed || 0) * 13.1) * 43758.5; const rnd = hsh - Math.floor(hsh);
      const dr = o.drag || 1.2, kd = (1 - Math.exp(-dr * age)) / dr;
      const x = S.p[0] + S.v[0] * kd, z = S.p[2] + S.v[2] * kd;
      const q = cam.pk(x, 0.005, z); if (q[2] < 0.5) continue;
      const r = (o.r0 + o.grow * age) * (0.75 + 0.5 * rnd) * (S.size || 1);
      const rx = r * q[3], ry = Math.max(0.6, r * q[3] * clamp(cam.y / q[2], 0.04, 1));
      const a = o.a0 * S.a * smooth(0, o.fadeIn || 0.08, age) * Math.pow(1 - age / o.life, o.fadePow || 1.6);
      if (a < 0.004 || rx < 0.3) continue;
      const hz = st.hazeK(x, z);
      const c = mix(mix(white, st.pal.horizonSun || white, 0.25), st.hazeColXZ(x, z), hz * 0.7);
      ctx.save(); ctx.translate(q[0], q[1]); ctx.scale(1, ry / rx);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      g.addColorStop(0, css(c, a)); g.addColorStop(o.hard || 0.55, css(c, a * 0.55)); g.addColorStop(1, css(c, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, TAU); ctx.fill(); ctx.restore();
    }
  };
  /* the swell under a hull (m) */
  VEH.swell = (x, z, t, k) => (k === undefined ? 1 : k) * (0.07 * Math.sin(0.55 * x + 0.2 * z + 1.15 * t) + 0.045 * Math.sin(-0.3 * x + 0.75 * z - 1.5 * t + 1.3) + 0.02 * Math.sin(1.3 * x - 0.9 * z + 2.7 * t));

  VEH.motorboat = function (o) {
    o = Object.assign({ col: '#d6d2c8', deck: '#a8987c', bottom: '#5a2828', lights: true, wake: 1, sea: 1, x: 0, z: 26, th: Math.PI }, o || {});
    const parts = [];
    const P = (name, opt) => { const p = VK.part(name, Object.assign({ col: o.col }, opt)); parts.push(p); return p; };
    /* ---- hull: a deep-V loft, flat transom; deck, topsides and bottom coloured per face ---- */
    const ST = [[-3.25, 1.12, -0.32, 0.62], [-2.0, 1.2, -0.46, 0.64], [0, 1.2, -0.5, 0.68], [1.6, 1.0, -0.42, 0.76], [2.7, 0.56, -0.16, 0.86], [3.4, 0.06, 0.3, 0.92]];
    const ring = ([f, b, keel, deck]) => [[f, deck + 0.04, 0], [f, deck, b], [f, (keel + deck) * 0.18, b * 0.92], [f, keel, 0], [f, (keel + deck) * 0.18, -b * 0.92], [f, deck, -b]];
    const hull = P('hull', {
      sky: 0.18, veil: 0.2, depthAt: [0, 0.3, 0],
      detail(ctx, Q, D) {   // a dark rubbing strake under the gunwale
        ctx.strokeStyle = css(D.st.shade('#2a2a30', 0.9), 0.85); ctx.lineWidth = Math.max(0.8, 0.045 * D.k); ctx.lineCap = 'round';
        for (const s of [-1, 1]) { ctx.beginPath(); ST.slice(0, 5).forEach(([f, b, keel, deck], i) => { const q = Q(f, deck - 0.06, s * (b + 0.01)); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.stroke(); }
      },
    });
    VK.loft(hull, ST.map(ring), {
      quad(k, i) { if (i === 0 || i === 5) return { col: o.deck }; if (i === 2 || i === 3) return { col: o.bottom }; return null; },
      capOpt0: { col: o.col, k: 0.9 },
    });
    /* ---- console with windscreen, seats, outboard, bow rail ---- */
    const con = P('console', { sky: 0.2 });
    VK.box(con, [0.1, 0.98, 0], 0.7, 0.62, 0.8, { tf: 0.85, ts: -0.04 });
    const ws = P('screen', { col: '#30343a', two: true, rimK: 0, sky: 0, veil: 0, alpha: 0.6 });
    VK.face(ws, [[0.48, 1.29, -0.42], [0.48, 1.29, 0.42], [0.3, 1.62, 0.38], [0.3, 1.62, -0.38]], null, { glass: true, two: true, out: [1, 0.5, 0] });
    for (const s of [-1, 1]) { const seat = P('seat' + s, { col: '#e0dcd2', rimK: 0.7 }); VK.box(seat, [-0.75, 0.9, s * 0.35], 0.5, 0.28, 0.5); }
    const ob = P('outboard', { col: '#2c2c30', rimK: 0.9, sky: 0.25 });
    VK.box(ob, [-3.5, 0.98, 0], 0.55, 0.5, 0.42, { tf: 0.8 });
    parts.push(VK.rod('leg', [[-3.45, 0.75, 0], [-3.5, -0.4, 0]], 0.13, { col: '#3a3a3e', rimK: 0.6 }));
    parts.push(VK.rod('rail', [[0.9, 0.95, 0.9], [2.4, 1.15, 0.52], [3.15, 1.2, 0.0], [2.4, 1.15, -0.52], [0.9, 0.95, -0.9]], 0.03, { col: '#b8b8bc', metal: true, rimK: 0.9 }));
    /* ---- motion on the water ---- */
    const motion = VK.drive(o, o.duration || 12);
    const frames = [];
    const ss = { h: 0, hv: 0, p: 0, pv: 0, r: 0, rv: 0, init: false };
    const sim = {
      step(t, W, dt) {
        const m = motion(t), c = Math.cos(m.th), s = Math.sin(m.th), sp = Math.abs(m.v);
        const sw = (df, dr) => VEH.swell(m.x + c * df + s * dr, m.z + s * df - c * dr, t, o.sea);
        const plane = smooth(3, 10, sp);
        const hT = (sw(2, 0) + sw(-2, 0) + sw(0, 1) + sw(0, -1)) / 4 + 0.12 * plane;
        const pT = Math.atan2(sw(2.2, 0) - sw(-2.2, 0), 4.4) + 0.085 * plane + 0.02 * smooth(1, 4, sp) * (1 - plane) - 0.01 * m.a;
        const rT = Math.atan2(sw(0, -1.1) - sw(0, 1.1), 2.2) - 0.55 * Math.atan(m.v * m.v * m.kappa / 9.81);
        if (!ss.init) { ss.h = hT; ss.p = pT; ss.r = rT; ss.init = true; }
        const w = TAU * 1.0, z = 0.38;
        for (const [k, tg, kv] of [['h', hT, 'hv'], ['p', pT, 'pv'], ['r', rT, 'rv']]) { ss[kv] += (w * w * (tg - ss[k]) - 2 * z * w * ss[kv]) * dt; ss[k] += ss[kv] * dt; }
        ss.cur = { t, x: m.x, z: m.z, th: m.th, v: m.v, a: m.a, kappa: m.kappa, heave: ss.h, pitch: ss.p, roll: ss.r };
      },
      store(fi) { frames[fi] = ss.cur; },
      frames,
    };
    const framesOf = (S) => ({ body: VK.pose([S.x, S.heave, S.z], S.th, S.pitch, S.roll) });
    /* ---- wake ---- */
    const wakeSrc = (kind) => (te, i) => {
      const m = motion(te), sp = Math.abs(m.v); const k = smooth(0.6, 6, sp) * o.wake; if (k < 0.01) return null;
      const c = Math.cos(m.th), s = Math.sin(m.th);
      if (kind === 0) return { p: [m.x - c * 3.4, 0, m.z - s * 3.4], v: [-c * 0.8, 0, -s * 0.8], a: k, size: 0.8 + 0.5 * smooth(3, 10, sp) };
      const side = kind === 1 ? 1 : -1;   // Kelvin arms: shed at the shoulders, moving out sideways
      return { p: [m.x - c * 1.0 + s * side * 1.15, 0, m.z - s * 1.0 - c * side * 1.15], v: [s * side * sp * 0.36 - c * 0.2, 0, -c * side * sp * 0.36 - s * 0.2], a: k * 0.85, size: 0.55 };
    };
    const sprayPt = (te, i) => {
      const m = motion(te), sp = Math.abs(m.v); const k = smooth(4, 10, sp) * o.wake; if (k < 0.01) return null;
      const c = Math.cos(m.th), s = Math.sin(m.th), side = i % 2 ? 1 : -1, rr = ((i * 0.618) % 1);
      return { p: [m.x + c * (1.6 + rr) + s * side * 0.9, 0.15, m.z + s * (1.6 + rr) - c * side * 0.9], v: [s * side * (1.5 + rr * 2) + c * sp * 0.3, 1.2 + rr * 1.4, -c * side * (1.5 + rr * 2) + s * sp * 0.3], a: k, col: [0.9, 0.9, 0.94], colK: 0.6 };
    };
    const drawWake = (ctx, cam, st, S) => {
      VK.foam(ctx, cam, st, { t: S.t, dt: 1 / 30, life: 5, seed: 1, src: wakeSrc(0), r0: 0.45, grow: 0.42, a0: 0.42, fadePow: 1.3 });
      for (const kind of [1, 2]) VK.foam(ctx, cam, st, { t: S.t, dt: 1 / 30, life: 4, seed: 2 + kind, src: wakeSrc(kind), r0: 0.3, grow: 0.2, a0: 0.34, fadePow: 1.5, drag: 0.35 });
    };
    const prop = VK.prop({
      name: 'motorboat', layer: 'mid', parts, sim, frames: framesOf, clipY: 0, cullR: 8, reflect: true,
      seats: { helm: [-0.2, 0.75, 0.0], passenger: [-0.75, 1.04, 0.35], bow: [2.2, 0.86, 0], stern: [-2.6, 0.66, 0] },
      opts: { lightsOn: o.lights, showSeats: o.showSeats },
      before(ctx, cam, st, mirror, S) { if (!mirror) drawWake(ctx, cam, st, S); },
      after(ctx, cam, st, mirror, S, D) {
        if (mirror) return;
        // bow wave: foam hugging the hull at the waterline forward
        const sp = Math.abs(S.v), k = smooth(1, 8, sp) * o.wake;
        if (k > 0.02) for (const s of [-1, 1]) {
          const pts = [[3.0, 0, s * 0.3], [2.2, 0, s * 0.95], [1.0, 0, s * 1.3], [-0.6, 0, s * 1.45]].map((p) => { const w = VK.ap(D.F.body, p); return cam.pk(w[0], 0.02, w[2]); });
          if (pts.some((q) => q[2] < 0.5)) continue;
          ctx.strokeStyle = css([0.9, 0.9, 0.94], 0.55 * k); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(1, 0.16 * pts[1][3]);
          ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const q of pts) ctx.lineTo(q[0], q[1]); ctx.stroke();
        }
        VK.puffs(ctx, cam, st, false, { t: S.t, dt: 1 / 60, life: 0.9, seed: 8, src: sprayPt, r0: 0.08, grow: 0.25, sink: 4.9, drag: 0.6, a0: 0.4, col: '#c8ccd4', lit: st.pal.rim, glow: 0.6, wind: [0, 0], turb: 0.2, floor: 0.0, hard: 0.6, fadePow: 1 });
        if (o.lights) {
          VEH.lampGlow(ctx, cam, st, D.F.body, [[1.4, 0.98, 0.95]], [0.4, 1, 0.55], 0.25, [0, 0, 1], 0.8);
          VEH.lampGlow(ctx, cam, st, D.F.body, [[1.4, 0.98, -0.95]], [1, 0.3, 0.25], 0.25, [0, 0, -1], 0.8);
        }
      },
    });
    prop.size = { L: 6.9, W: 2.4, H: 1.65 };
    prop.motion = motion;
    return prop;
  };
})();
