/* ============================================================================
   VEH.sedan: a four-door saloon car, 4.7 x 1.8 x 1.42 m
   ----------------------------------------------------------------------------
   VEH.sedan({ x, z, th, legs | path, speed, accel, decel, t0,   motion (VK.drive)
               col, wear, lights (headlamps, tail lamps; brake lamps flare when braking),
               wet (0..1: light streaks reflected in a wet road), ground(x,z), rough, showSeats })
   Life: wheels roll and steer, soft suspension (1.3 Hz) with brake dive and body roll,
   headlamp beams and pools on the road, brake lights, wet-road glints (and, with the
   engine's wet sand, a true mirrored reflection via prop.reflectNear).
   Seats: driver, passenger, rearLeft, rearRight, roof, trunk.
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css } = SE;
  const TAU = Math.PI * 2;

  VEH.sedan = function (o) {
    o = Object.assign({ col: '#7a3434', wear: 0.15, lights: true, wet: 1, rough: 0.012, x: 0, z: 9, th: 0 }, o || {});
    const ground = o.ground || VK.worldGround;   // engine-v3: the set's own ground unless the scene gives one
    const WR = 0.32, WB = 2.75, TR = 1.54, FA = WB / 2, RA = -WB / 2;
    const col = o.col, chrome = '#a8a8b0', black = '#18161c';
    const parts = [];
    const P = (name, opt) => { const p = VK.part(name, Object.assign({ col }, opt)); parts.push(p); return p; };
    const archPts = (fc, ra, dir) => { const out = []; for (let i = 1; i < 12; i++) { const a = Math.PI * (dir > 0 ? 1 - i / 12 : i / 12); out.push([fc + Math.cos(a) * ra, Math.max(0.27, WR + Math.sin(a) * ra)]); } return out; };
    /* ---- lower body: side profile with wheel arches, tumblehome at the shoulder ---- */
    const prof = [[-2.28, 0.27], [RA - 0.4, 0.27]].concat(archPts(RA, 0.4, 1), [[RA + 0.4, 0.27], [FA - 0.4, 0.27]], archPts(FA, 0.4, 1), [[FA + 0.4, 0.27], [2.33, 0.27], [2.4, 0.42], [2.39, 0.62], [2.3, 0.74], [1.3, 0.83], [0.78, 0.89], [-1.5, 0.92], [-1.66, 0.93], [-2.2, 0.9], [-2.31, 0.8], [-2.34, 0.5]]);
    const lower = P('lower', {
      sky: 0.2, veil: 0.3, depthAt: [0, 0.6, 0],
      detail(ctx, Q, D) {   // door seams, handles, a crease line
        const k = D.k, rr = 0.9;
        ctx.lineCap = 'round';
        for (const s of [-1, 1]) {
          const camR = VK.V.dot(D.fr.R, [Math.sin(D.cam.yaw), 0, Math.cos(D.cam.yaw)]) * s;
          if (camR > 0) continue;   // this side faces away
          ctx.strokeStyle = css(D.st.shade(col, 0.45), 0.6); ctx.lineWidth = Math.max(0.6, 0.012 * k);
          for (const f of [0.74, -0.36, -1.36]) { const a = Q(f, 0.9, s * rr), b = Q(f + 0.02, 0.34, s * rr); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
          ctx.strokeStyle = css(D.st.shade(col, 1.5), 0.35); ctx.lineWidth = Math.max(0.6, 0.016 * k);
          { const a = Q(2.2, 0.66, s * (rr - 0.01)), b = Q(-2.2, 0.7, s * (rr - 0.01)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
          ctx.strokeStyle = css(D.st.shade(chrome, 1.0), 0.9); ctx.lineWidth = Math.max(0.8, 0.025 * k);
          for (const f of [0.45, -0.62]) { const a = Q(f, 0.78, s * (rr + 0.01)), b = Q(f - 0.16, 0.78, s * (rr + 0.01)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
        }
      },
    });
    VK.slab(lower, prof, -0.9, 0.9, { inset: (f, u) => (u > 0.8 ? 0.06 * smooth(0.8, 0.93, u) : u < 0.36 ? 0.03 : 0) });
    /* ---- the greenhouse: glass sides and screens, body-coloured roof, painted pillars ---- */
    const gh = [[0.8, 0.885], [-0.02, 1.39], [-1.08, 1.41], [-1.8, 0.925]];
    const insetG = (f, u) => 0.07 + 0.13 * clamp((u - 0.89) / 0.52, 0, 1);
    const green = P('greenhouse', {
      sky: 0.22, veil: 0.0, depthAt: [-0.4, 1.15, 0],
      detail(ctx, Q, D) {   // pillars (A, B, C) over the side glass, a chrome window line
        const k = D.k;
        for (const s of [-1, 1]) {
          const camR = VK.V.dot(D.fr.R, [Math.sin(D.cam.yaw), 0, Math.cos(D.cam.yaw)]) * s;
          if (camR > 0.05) continue;
          const R = (f, u) => s * (0.9 - insetG(f, u) + 0.004);
          const poly = (pts) => { const q = pts.map(([f, u]) => Q(f, u, R(f, u))); ctx.beginPath(); VK.tracePoly(ctx, q); ctx.fill(); };
          const nS = VK.ad(D.fr, [0, 0.2, s]);
          ctx.fillStyle = css(D.L.col(col, VK.V.norm(nS), 1, D.prop_x, D.prop_z));
          poly([[0.8, 0.885], [0.62, 0.885], [-0.08, 1.33], [-0.02, 1.39]]);                         // A
          poly([[-0.3, 0.9], [-0.42, 0.9], [-0.44, 1.4], [-0.32, 1.4]]);                              // B
          poly([[-1.8, 0.925], [-1.22, 0.92], [-1.0, 1.36], [-1.08, 1.41]]);                          // C
          poly([[0.62, 0.885], [-1.3, 0.905], [-1.3, 0.94], [0.62, 0.92]]);                           // sill
          ctx.strokeStyle = css(D.st.shade(chrome, 0.9), 0.55); ctx.lineWidth = Math.max(0.6, 0.012 * k);
          const a = Q(0.6, 0.9, R(0.6, 0.9)), b = Q(-1.25, 0.92, R(-1.25, 0.92)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
        }
      },
    });
    VK.slab(green, gh, -0.9, 0.9, {
      inset: insetG, capOpt: { glass: true, tint: '#14161e' },
      edge(i) { if (i === 0 || i === 2) return { glass: true, tint: '#14161e' }; if (i === 3) return false; return null; },
    });
    /* ---- lamps, grille, bumpers, mirrors ---- */
    const lamp = (name, c, L, H, W, face, emit, opt) => { const p = P(name, Object.assign({ col: '#3a3a40', rimK: 0.25, sky: 0, veil: 0 }, opt || {})); const fo = {}; fo[face] = { emit }; VK.box(p, c, L, H, W, { faces: fo }); return p; };
    for (const s of [-1, 1]) {
      lamp('head' + s, [2.36, 0.61, s * 0.62], 0.08, 0.14, 0.34, 'front', [1, 0.95, 0.82]);
      lamp('tail' + s, [-2.31, 0.76, s * 0.62], 0.06, 0.13, 0.36, 'back', [1, 0.16, 0.1], { col: '#5a1a1a' });
    }
    const grille = P('grille', { col: black, rimK: 0.2, sky: 0, veil: 0, bias: -0.01 });
    VK.box(grille, [2.38, 0.56, 0], 0.05, 0.16, 0.8);
    for (const [f, nm] of [[2.42, 'fBump'], [-2.36, 'rBump']]) { const b = P(nm, { col: chrome, k: 0.95, rimK: 0.9, sky: 0.2, metal: true }); VK.box(b, [f, 0.36, 0], 0.12, 0.13, 1.76); }
    for (const s of [-1, 1]) { const m = P('mirror' + s, { rimK: 0.7 }); VK.box(m, [0.62, 1.0, s * 0.98], 0.1, 0.1, 0.16); }
    /* ---- wheels ---- */
    const wheels = [[FA, TR / 2, true], [FA, -TR / 2, true], [RA, TR / 2, false], [RA, -TR / 2, false]].map(([f, r, steer]) => ({ f, r, R: WR, steer }));
    wheels.forEach((wh, i) => VK.wheel(parts, i, { R: WR, half: 0.1, hub: chrome, hubR: 0.62, hubK: 0.85, lugs: 0, spokes: 8, side: Math.sign(wh.r), metal: true }));

    const motion = VK.drive(o, o.duration || 12);
    const sim = VK.wheeledSim({ motion, wheels, wheelbase: WB, track: TR, hz: 1.3, zeta: 0.4, rough: o.rough, ground, pitchK: 0.009, rollK: 0.012, idle: 0.5 });
    const frames = (S) => {
      const root = VK.pose([S.x, 0, S.z], S.th, 0, 0);
      const body = VK.pose([S.x, S.heave, S.z], S.th, S.pitch, S.roll);
      return VK.wheelFrames({ root, body }, root, S, wheels);
    };
    /* ---- lights: beams and pools on the road, glows, brake flare, wet glints ---- */
    const lampsF = [[2.42, 0.61, -0.62], [2.42, 0.61, 0.62]], lampsR = [[-2.36, 0.76, -0.62], [-2.36, 0.76, 0.62]];
    const drawLights = (ctx, cam, st, mirror, S, D) => {
      if (!o.lights) return;
      const body = D.F.body;
      const brake = smooth(-0.3, -1.5, S.a);
      const hw = [1, 0.93, 0.78], red = [1, 0.18, 0.1];
      if (!mirror) {
        // light pools on the road ahead (additive, in the ground plane)
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        for (const s of [-1, 1]) {
          const pts = [[2.6, 0, s * 0.62 - 0.25], [2.6, 0, s * 0.62 + 0.25], [14, 0, s * 0.62 + s * 2.6 + 1.6], [14, 0, s * 0.62 + s * 2.6 - 1.6]].map((p) => { const w = VK.ap(body, p); return cam.pk(w[0], ground(w[0], w[2]) + 0.01, w[2]); });
          if (pts.some((q) => q[2] < 0.3)) continue;
          const a = pts[0], b = VK.ap(body, [12, 0, 0]), bq = cam.pk(b[0], 0, b[2]);
          const g = ctx.createLinearGradient((a[0] + pts[1][0]) / 2, (a[1] + pts[1][1]) / 2, bq[0], bq[1]);
          g.addColorStop(0, css(SE.scale(hw, 0.5), 0.16)); g.addColorStop(0.25, css(SE.scale(hw, 0.4), 0.07)); g.addColorStop(0.7, css(hw, 0.015)); g.addColorStop(1, css(hw, 0));
          ctx.fillStyle = g; ctx.filter = `blur(${Math.max(4, 0.25 * a[3]).toFixed(1)}px)`; ctx.beginPath(); VK.tracePoly(ctx, pts); ctx.fill(); ctx.filter = 'none';
        }
        // wet road: each lamp leaves a vertical streak of light on the ground below it
        if (o.wet > 0) for (const [pts, c, k] of [[lampsF, hw, 0.55], [lampsR, red, 0.5 + 0.4 * brake]]) for (const p of pts) {
          const w = VK.ap(body, p), q = cam.pk(w[0], w[1], w[2]), m = cam.pk(w[0], -w[1], w[2]), gq = cam.pk(w[0], 0, w[2]);
          if (q[2] < 0.3) continue;
          const camF = [Math.sin(cam.yaw), 0, Math.cos(cam.yaw)], dl = VK.ad(body, p[0] > 0 ? [1, 0, 0] : [-1, 0, 0]);
          const facing = clamp(-VK.V.dot(dl, camF) + 0.25, 0, 1);
          // a broken streak: short dashes around the mirror point, fading away from it (ripples in a wet film)
          const wpx = Math.max(1.2, 0.05 * q[3]), y0 = gq[1], span = Math.max(4, (m[1] - gq[1]) * 1.6);
          { const g = ctx.createLinearGradient(0, y0, 0, y0 + span); g.addColorStop(0, css(c, 0)); g.addColorStop(0.3, css(c, 0.12 * k * facing * o.wet)); g.addColorStop(1, css(c, 0));
            ctx.fillStyle = g; ctx.fillRect(q[0] - wpx * 0.6, y0, wpx * 1.2, span); }
          for (let j = 0; j < 9; j++) {
            const u = (j + 0.5) / 9, y = y0 + span * u;
            const a = 0.34 * k * facing * o.wet * Math.sin(Math.PI * Math.min(1, u * 1.25)) * (0.55 + 0.45 * SE.noise1(j * 3.7 + S.t * 2.5 + p[2] * 4));
            if (a < 0.01) continue;
            const wj = wpx * (1.6 + 1.6 * SE.noise1(j * 5.1 + S.t * 3.1 + p[2]));
            ctx.fillStyle = css(c, a);
            ctx.beginPath(); ctx.ellipse(q[0] + (SE.noise1(j * 2.3 + S.t * 1.7) - 0.5) * wpx * 1.5, y, wj, Math.max(0.8, span / 9 * 0.3), 0, 0, TAU); ctx.fill();
          }
        }
        ctx.restore();
      }
      VEH.lampGlow(ctx, cam, st, body, lampsF, hw, 0.9, [1, 0, 0], 1);
      VEH.lampGlow(ctx, cam, st, body, lampsR, red, 0.45 + 0.4 * brake, [-1, 0, 0], 0.7 + 0.6 * brake);
    };
    const prop = VK.prop({
      name: 'sedan', layer: 'near', parts, sim, frames, ground, cullR: 6, reflectNear: o.reflect !== false, night: o.night === undefined ? 0.4 : o.night,
      seats: { driver: [-0.35, 0.62, -0.38], passenger: [-0.35, 0.62, 0.38], rearLeft: [-1.25, 0.62, -0.38], rearRight: [-1.25, 0.62, 0.38], roof: [-0.55, 1.42, 0], trunk: [-2.0, 0.92, 0] },
      opts: { wear: o.wear, lightsOn: o.lights, showSeats: o.showSeats },
      after(ctx, cam, st, mirror, S, D) { drawLights(ctx, cam, st, mirror, S, D); },
      contact(ctx, cam, S, D) {
        VK.footprint(ctx, cam, D.F.root, -2.3, 2.4, -0.85, 0.85, ground, 0.55, 0.22);
        wheels.forEach((wh) => VK.contactBlob(ctx, cam, VK.ap(D.F.root, [wh.f, 0, wh.r]), ground, 0.18, 0.9));
      },
    });
    prop.size = { L: 4.76, W: 1.8, H: 1.42 };
    prop.motion = motion;
    return prop;
  };
})();
