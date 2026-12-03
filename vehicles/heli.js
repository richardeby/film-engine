/* ============================================================================
   VEH.heli: a medium transport helicopter (Huey-like), fuselage 12.9 m, rotor 14.6 m
   ----------------------------------------------------------------------------
   VEH.heli({ x, z, th, v0, legs | path, speed, decel, ...   ground track (see VK.drive)
              alt: [[t, metres], ...]                         height of the skids over the ground
              rotor: [[t, rev/s], ...] (default 5.2)          main rotor speed (spin-up / wind-down)
              col, wear, lights (beacon + nav lights), doors ('open' | 'closed'),
              dust (0..1, dry ground), ground(x,z), showSeats })
   Life: main and tail rotor blur discs with blade streaks (real blades below ~1.2 rev/s),
   nose-down to accelerate, flare to brake, bank into turns, a hover wobble, skids
   that squash on touchdown; downwash throws a ring of dust and bends the grass
   (prop.windAt, read by the engine's grass tufts); a blinking beacon.
   Seats: pilot, copilot, cabin1..cabin4, doorLeft, doorRight (sitting on the sill, legs out).
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css } = SE;
  const TAU = Math.PI * 2;

  const keyed = (keys, def) => (t) => {
    if (!keys) return def;
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 0; i < keys.length - 1; i++) {
      const a = keys[i], b = keys[i + 1];
      if (t <= b[0]) { const u = (t - a[0]) / (b[0] - a[0]); return lerp(a[1], b[1], SE.easeInOut(u)); }
    }
    return keys[keys.length - 1][1];
  };
  VEH.keyed = keyed;

  /* a spinning rotor drawn as a blur disc with blade streaks (or real blades when slow) */
  VEH.rotorPart = function (name, on, R, chord, nBlades, axis, colr, opt) {
    opt = opt || {};
    return VK.part(name, Object.assign({
      kind: 'custom', on, depthAt: [0, 0, 0], col: colr, noShadow: true,
      draw(ctx, cam, st, mirror, fr, o, L) {
        const S = o.S; const rps = S[opt.rpsKey || 'rps'] || 0, ang = S[opt.angKey || 'rot'] || 0;
        // the rotor plane: axis 'u' (main) or 'r' (tail); local circle coordinates (a, b)
        const P = (a, b) => { const w = axis === 'u' ? VK.ap(fr, [a, 0, b]) : VK.ap(fr, [a, b, 0]); return cam.pk(w[0], w[1], w[2], mirror); };
        const blade = css(L.col(colr, axis === 'u' ? [0, -1, 0] : fr.R, 0.8));
        const n = 56;
        const ring = []; for (let i = 0; i < n; i++) { const a = i / n * TAU; ring.push(P(Math.cos(a) * R, Math.sin(a) * R)); }
        if (ring.some((q) => q[2] < 0.3)) return null;
        const blurK = smooth(0.8, 2.2, rps);
        let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const q of ring) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
        // the disc (seen edge-on it thins to a line)
        if (blurK > 0.01) {
          ctx.fillStyle = blade; ctx.globalAlpha = 0.2 * blurK * (opt.discK || 1);
          ctx.beginPath(); VK.tracePoly(ctx, ring); ctx.fill();
          // tip path: a faint ring catching the light
          ctx.globalAlpha = 0.3 * blurK; ctx.strokeStyle = blade; ctx.lineWidth = Math.max(0.7, 0.06 * ring[0][3]);
          ctx.beginPath(); VK.tracePoly(ctx, ring); ctx.stroke();
          // blade streaks: a fan behind each blade, fading back
          for (let b = 0; b < nBlades; b++) {
            const th = ang + b * TAU / nBlades;
            for (let s = 0; s < 4; s++) {
              const a0 = th - (s + 1) * 0.16, a1 = th - s * 0.16;
              const pts = [];
              for (let k = 0; k <= 5; k++) { const a = lerp(a1, a0, k / 5); pts.push(P(Math.cos(a) * R, Math.sin(a) * R)); }
              for (let k = 5; k >= 0; k--) { const a = lerp(a1, a0, k / 5); pts.push(P(Math.cos(a) * R * 0.14, Math.sin(a) * R * 0.14)); }
              ctx.globalAlpha = (0.5 - s * 0.11) * blurK; ctx.fillStyle = blade;
              ctx.beginPath(); VK.tracePoly(ctx, pts); ctx.fill();
            }
          }
        }
        if (blurK < 0.99) {   // real blades
          ctx.globalAlpha = 1 - blurK;
          for (let b = 0; b < nBlades; b++) {
            const th = ang + b * TAU / nBlades, c = Math.cos(th), s = Math.sin(th), hc = chord / 2;
            const pts = [P(c * 0.3 - s * hc, s * 0.3 + c * hc), P(c * R - s * hc, s * R + c * hc), P(c * R + s * hc, s * R - c * hc), P(c * 0.3 + s * hc, s * 0.3 - c * hc)];
            ctx.fillStyle = blade; ctx.beginPath(); VK.tracePoly(ctx, pts); ctx.fill();
            ctx.strokeStyle = blade; ctx.lineWidth = 1.2; ctx.stroke();
          }
        }
        ctx.globalAlpha = 1;
        return [x0, y0, x1, y1];
      },
    }, opt.part || {}));
  };

  VEH.heli = function (o) {
    o = Object.assign({ col: '#535a3c', wear: 0.3, lights: true, doors: 'open', dust: 1, x: -20, z: 20, th: 0 }, o || {});
    const ground = o.ground || VK.worldGround;   // engine-v3: the set's own ground unless the scene gives one
    const col = o.col, dark = '#1c1a20', blade = '#2a2a2c';
    const parts = [];
    const P = (name, opt) => { const p = VK.part(name, Object.assign({ col }, opt)); parts.push(p); return p; };
    /* ---- fuselage: a loft of rounded sections, glazed nose ---- */
    const SQ = 3.2, M = 16;
    const RINGS = [[3.78, 1.30, 0.28, 0.30], [3.5, 1.38, 0.70, 0.68], [3.0, 1.52, 0.98, 0.92], [2.25, 1.6, 1.08, 1.0], [1.0, 1.62, 1.08, 1.02], [-1.3, 1.62, 1.08, 1.02], [-2.1, 1.8, 0.86, 0.82], [-2.8, 2.05, 0.52, 0.5]];
    const rings = RINGS.map(([f, cu, ru, rr]) => VK.ring(f, cu, 0, ru, rr, M, SQ));
    const fus = P('fuselage', {
      sky: 0.16, veil: 0.24, depthAt: [0.5, 1.6, 0],
      detail(ctx, Q, D) {   // panel seams and the side windows; the doorway is its own part
        const k = D.k;
        ctx.strokeStyle = css(D.st.shade(col, 0.55), 0.4); ctx.lineWidth = Math.max(0.6, 0.012 * k);
        for (const f of [2.25, -1.3]) { const a = Q(f, 2.55, 0.5), b = Q(f, 0.62, 0.9); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      },
    });
    VK.loft(fus, rings, {
      quad(k, i) {
        const a = (i + 0.5) / M * TAU, s = Math.sin(a), c = Math.cos(a);
        if (k <= 1 && s > -0.05) return { glass: true, tint: '#1c2230' };          // windscreen
        if (k === 2 && s > 0.15) return { glass: true, tint: '#1c2230' };          // cockpit side and roof windows
        if (k === 1 && s < -0.35 && Math.abs(c) > 0.2) return { glass: true, tint: '#1c2230' };   // chin bubbles
        return null;
      },
    });
    const sideR = (f, u) => { // the fuselage half-width at (f, u), for things fitted to the skin
      let i = 0; while (i < RINGS.length - 2 && RINGS[i + 1][0] > f) i++;
      const A = RINGS[i], B = RINGS[i + 1], t = clamp((A[0] - f) / (A[0] - B[0]), 0, 1);
      const cu = lerp(A[1], B[1], t), ru = lerp(A[2], B[2], t), rr = lerp(A[3], B[3], t);
      const y = clamp(Math.abs((u - cu) / ru), 0, 0.999);
      return rr * Math.pow(1 - Math.pow(y, SQ), 1 / SQ);
    };
    /* ---- tail boom, fin, stabiliser, engine house, exhaust, mast ---- */
    const boom = P('boom', { sky: 0.18, depthAt: [-5.5, 2.2, 0] });
    VK.loft(boom, [VK.ring(-2.6, 2.05, 0, 0.5, 0.48, 10, 2.6), VK.ring(-5.5, 2.2, 0, 0.32, 0.3, 10, 2.4), VK.ring(-8.5, 2.35, 0, 0.19, 0.17, 10, 2.2)], { cap0: false });
    const fin = P('fin', { sky: 0.2, bias: -0.01 });
    VK.slab(fin, [[-7.7, 2.2], [-8.55, 2.25], [-9.1, 3.95], [-8.68, 4.0], [-8.05, 2.95]], -0.07, 0.07);
    const stab = P('stab', { rimK: 0.8 });
    VK.box(stab, [-6.3, 2.28, 0], 0.62, 0.06, 2.7, { tf: 0.8 });
    const house = P('house', { sky: 0.22 });
    VK.box(house, [-0.05, 2.92, 0], 2.9, 0.62, 1.25, { tf: 0.88, tw: 0.82, ts: -0.1 });
    const exh = P('exhaust', { col: '#2e2a2a', rimK: 0.7 });
    VK.cyl(exh, [-1.7, 2.98, 0], 'f', [0.2, 0.17], 0.32, 10, { capOpt0: { col: '#0c0a0c' } });
    const mast = P('mast', { col: '#3a3a3a', rimK: 0.6, sky: 0 });
    VK.cyl(mast, [0.25, 3.42, 0], 'u', 0.11, 0.22, 8);
    const hub = P('hub', { on: 'rotor', col: '#2e2e30', rimK: 0.8 });
    VK.box(hub, [0, 0.02, 0], 0.5, 0.14, 0.5);
    VK.box(hub, [0, 0.18, 0], 0.16, 0.24, 0.16);
    /* ---- doorways (open sliders show the dark cabin) and the slid-back doors ---- */
    const open = o.doors === 'open';
    for (const s of [-1, 1]) {
      const door = P('doorway' + s, { col: '#14121a', k: 0.55, rimK: 0, sky: 0, veil: 0, bias: -0.05, seam: 0 });
      const pts = [];
      const f0 = -1.15, f1 = 0.95, u0 = 0.72, u1 = 2.28;
      for (let i = 0; i <= 6; i++) { const u = lerp(u0, u1, i / 6); pts.push([f1, u, s * (sideR(f1, u) + 0.012)]); }
      for (let i = 6; i >= 0; i--) { const u = lerp(u0, u1, i / 6); pts.push([f0, u, s * (sideR(f0, u) + 0.012)]); }
      VK.face(door, pts, null, { out: [0, 0, s], hide: () => !open });
      const panel = P('slider' + s, { k: 1.0, rimK: 0.9, bias: -0.08, dirt: null });
      const pf0 = open ? -2.0 : f0, pf1 = open ? -0.05 : f1;
      const pp = [];
      for (let i = 0; i <= 6; i++) { const u = lerp(u0 - 0.02, u1 + 0.02, i / 6); pp.push([pf1, u, s * (sideR(-1.0, u) + 0.06)]); }
      for (let i = 6; i >= 0; i--) { const u = lerp(u0 - 0.02, u1 + 0.02, i / 6); pp.push([pf0, u, s * (sideR(-1.0, u) + 0.06)]); }
      const pfc = VK.face(panel, pp, null, { out: [0, 0, s] });
      panel.detail = (ctx, Q, D) => {   // a window in the slid door
        const a = (pf0 + pf1) / 2; const w = []; for (const [df, du] of [[-0.38, 1.55], [0.38, 1.55], [0.38, 2.05], [-0.38, 2.05]]) w.push(Q(a + df, du, s * (sideR(-1.0, du) + 0.065)));
        ctx.fillStyle = css(D.L.glass(VK.ad(D.fr, [0, 0, s]), '#1c2230')); ctx.beginPath(); VK.tracePoly(ctx, w); ctx.fill();
      };
    }
    /* ---- skids and cross tubes ---- */
    for (const s of [-1, 1]) {
      parts.push(VK.rod('skid' + s, [[-1.95, 0.05, s * 1.2], [1.9, 0.05, s * 1.2], [2.3, 0.15, s * 1.2], [2.48, 0.36, s * 1.2]], 0.095, { col: '#3a3a36', rimK: 0.9 }));
      for (const f of [1.15, -1.0]) parts.push(VK.rod('cross' + s + f, [[f, 0.62, s * 0.55], [f, 0.52, s * 1.02], [f, 0.3, s * 1.18], [f, 0.06, s * 1.2]], 0.085, { col: '#3a3a36', rimK: 0.8 }));
    }
    /* ---- rotors ---- */
    parts.push(VEH.rotorPart('mainRotor', 'rotor', 7.3, 0.53, 2, 'u', blade, {
      part: { bias: (cam, fr, mirror) => ((mirror ? -cam.y : cam.y) < fr.o[1] ? 6 : -6) },
    }));
    parts.push(VEH.rotorPart('tailRotor', 'trotor', 1.3, 0.22, 2, 'r', blade, { rpsKey: 'trps', angKey: 'trot', discK: 1.3, part: { bias: -0.3 } }));

    /* ---- motion: ground track + keyed height + attitude springs ---- */
    const motion = VK.drive(o, o.duration || 12);
    const altAt = keyed(o.alt, 0);
    const rpsAt = keyed(o.rotor, 5.2);
    const frames = [];
    const ss = { p: 0, pv: 0, r: 0, rv: 0, rot: 0, trot: 0, sq: 0, sqv: 0, init: false };
    const sim = {
      step(t, W, dt) {
        const m = motion(t), alt = altAt(t), rps = rpsAt(t);
        const air = smooth(0.05, 0.8, alt);
        const pT = air * clamp(-0.55 * Math.atan(m.a / 9.81) - 0.009 * m.v, -0.3, 0.32);
        const rT = air * clamp(-0.8 * Math.atan(m.v * m.v * m.kappa / 9.81), -0.5, 0.5);
        if (!ss.init) { ss.p = pT; ss.r = rT; ss.init = true; }
        const w = TAU * 0.75, z = 0.75;
        ss.pv += (w * w * (pT - ss.p) - 2 * z * w * ss.pv) * dt; ss.p += ss.pv * dt;
        ss.rv += (w * w * (rT - ss.r) - 2 * z * w * ss.rv) * dt; ss.r += ss.rv * dt;
        // skids squash on touchdown (spring on the contact)
        const touch = alt < 0.02 ? 1 : 0;
        const sqT = touch * 0.0;
        const descent = (altAt(t) - altAt(t + dt)) / dt;
        if (touch && !ss.touched) { ss.sqv = -Math.max(descent, 0.4) * 0.9; ss.touched = true; }
        const ws = TAU * 2.4;
        ss.sqv += (ws * ws * (sqT - ss.sq) - 2 * 0.35 * ws * ss.sqv) * dt; ss.sq += ss.sqv * dt;
        ss.rot += TAU * rps * dt; ss.trot += TAU * rps * 5.3 * dt;
        const wob = air * smooth(0, 3, rps);
        ss.cur = {
          t, x: m.x, z: m.z, th: m.th + wob * 0.015 * (SE.noise1(t * 0.9 + 3) - 0.5), v: m.v, a: m.a, kappa: m.kappa,
          alt: alt + wob * 0.12 * (SE.noise1(t * 0.7) - 0.5) + Math.min(ss.sq, 0) * (touch ? 1 : 0),
          pitch: ss.p + wob * 0.03 * (SE.noise1(t * 1.1 + 7) - 0.5), roll: ss.r + wob * 0.035 * (SE.noise1(t * 1.3 + 11) - 0.5),
          rps, trps: rps * 5.3, rot: ss.rot, trot: ss.trot,
        };
      },
      store(fi) { frames[fi] = ss.cur; },
      frames,
    };
    const framesOf = (S) => {
      const gy = ground(S.x, S.z);
      const body = VK.pose([S.x, gy + S.alt, S.z], S.th, S.pitch, S.roll);
      const rotor = VK.rot(VK.at(body, [0.25, 3.7, 0]), 'U', S.rot);
      const trotor = VK.rot(VK.at(body, [-8.7, 3.15, -0.22]), 'R', S.trot);
      return { body, rotor, trotor, root: VK.pose([S.x, gy, S.z], S.th, 0, 0) };
    };
    /* ---- downwash: a ring of dust thrown out over dry ground ---- */
    const washK = (te) => { const alt = altAt(te), rps = rpsAt(te); return smooth(11, 2, alt) * smooth(2.5, 4.8, rps); };
    const h1 = (i, s) => { const v = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v); };
    const dustSrc = (te, i) => {
      const k = washK(te) * o.dust; if (k <= 0.01) return null;
      const m = motion(te); const alt = altAt(te);
      const a = h1(i, 1) * TAU, rad = 1.5 + h1(i, 2) * (2.5 + alt * 0.25);
      const x = m.x + Math.cos(a) * rad, z = m.z + Math.sin(a) * rad;
      if (o.dryAt && !o.dryAt(x, z)) return null;
      const sp = 4.5 + h1(i, 3) * 4;
      return { p: [x, 0.1, z], v: [Math.cos(a) * sp, 0.5 + h1(i, 4) * 0.8, Math.sin(a) * sp], a: k, size: 0.8 + h1(i, 5) * 0.6 };
    };
    const drawDust = (ctx, cam, st, mirror, S, back) => {
      if (mirror || !o.dust) return;
      const dv = cam.toCam(S.x, 0, S.z)[2];
      const keep = (p) => (cam.toCam(p[0], p[1], p[2])[2] > dv) === back;
      VK.puffs(ctx, cam, st, mirror, { t: S.t, dt: 1 / 70, life: 2.4, seed: 5, src: dustSrc, r0: 0.25, grow: 0.5, growLin: 0.25, rise: 0.25, riseFall: 0.5, drag: 1.0, a0: 0.42, col: '#a48c72', lit: st.pal.smokeSun, wind: [-0.25, 0.05], turb: 0.8, keep, floor: 0.1, hard: 0.7, billow: true, fadePow: 1.3 });
    };
    const prop = VK.prop({
      name: 'heli', layer: 'near', parts, sim, frames: framesOf, ground, cullR: 12,
      seats: {
        pilot: [2.35, 1.12, 0.45], copilot: [2.35, 1.12, -0.45], cabin1: [0.3, 1.0, 0.5], cabin2: [0.3, 1.0, -0.5], cabin3: [-0.6, 1.0, 0.5], cabin4: [-0.6, 1.0, -0.5],
        doorRight: { p: [0.0, 0.66, 0.98] }, doorLeft: { p: [0.0, 0.66, -0.98] },
      },
      opts: { wear: o.wear, lightsOn: o.lights, showSeats: o.showSeats },
      before(ctx, cam, st, mirror, S) { drawDust(ctx, cam, st, mirror, S, true); },
      after(ctx, cam, st, mirror, S, D) {
        drawDust(ctx, cam, st, mirror, S, false);
        if (o.lights && !mirror) {
          const blink = (S.t * 1.1) % 1 < 0.18 ? 1 : 0.12;
          VEH.lampGlow(ctx, cam, st, D.F.body, [[-0.6, 3.26, 0]], [1, 0.25, 0.18], 0.9 * blink, [0, 1, 0], 1);
          VEH.lampGlow(ctx, cam, st, D.F.body, [[0.9, 1.0, 1.0]], [0.4, 1, 0.55], 0.35, [0, 0, 1], 0.8);
          VEH.lampGlow(ctx, cam, st, D.F.body, [[0.9, 1.0, -1.0]], [1, 0.3, 0.25], 0.35, [0, 0, -1], 0.8);
        }
      },
      contact(ctx, cam, S, D) {
        const k = 1 - smooth(0.05, 1.5, S.alt);
        if (k > 0.01) for (const s of [-1, 1]) {
          const a = VK.ap(D.F.root, [-1.9, 0, s * 1.2]), b = VK.ap(D.F.root, [1.9, 0, s * 1.2]);
          const pa = cam.pk(a[0], 0, a[2]), pb = cam.pk(b[0], 0, b[2]);
          if (pa[2] < 0.3 || pb[2] < 0.3) continue;
          ctx.globalAlpha = 0.8 * k; ctx.strokeStyle = '#000'; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1, 0.12 * pa[3]);
          ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke(); ctx.globalAlpha = 1;
        }
        const k2 = 1 - smooth(0.5, 6, S.alt);
        if (k2 > 0.01) VK.footprint(ctx, cam, D.F.root, -2.4, 3.2, -1.3, 1.3, ground, 0.35 * k2, 0.6 + S.alt * 0.2);
      },
      windAt(w, x, z, t, W, prop) {   // downwash: grass is pushed out from under the rotor
        const m = motion(t), k = washK(t); if (k <= 0.01) return w;
        const dx = x - m.x, dz = z - m.z, d = Math.hypot(dx, dz);
        const fall = Math.exp(-Math.pow(Math.max(d - 2.5, 0) / 6.5, 2));
        const flutter = 0.5 * Math.sin(t * 23 + x * 3.1 + z * 1.7) + 0.35 * Math.sin(t * 37 + x * 5.3);
        return w - Math.sign(dx || 1) * k * fall * (3.2 + flutter);
      },
    });
    prop.size = { L: 12.9, W: 2.6, H: 4.0, rotor: 14.6 };
    prop.motion = motion; prop.altAt = altAt;
    return prop;
  };
})();
