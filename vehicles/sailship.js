/* ============================================================================
   VEH.sailship: an old two-masted square-rigger (brig), hull 25.5 m, 34 m over the bowsprit,
   beam 7.2 m, main truck 24 m above the waterline
   ----------------------------------------------------------------------------
   VEH.sailship({ x, z, th, legs | path, speed, ...   motion on the water (VK.drive), slow
                  hull, band, canvas (sail colour), sails ('set' | 'furled'), wind (0..1.5),
                  sea (swell scale), wake (0..1), showSeats,
                  [places2-lab] storm options, all off by default (the ship is unchanged without them):
                  waves(x, z, t) the set's sea height (the ship rides it and its waterline follows it),
                  pitchK, rollK, rollSpan, spring (Hz): how hard it pitches and rolls on those waves,
                  sails: 'storm' (close-reefed topsails and a storm jib, the rest furled on the yards),
                  grid: [rows, cols] of the sail cloth, reflect (true), lantern (a stern lantern and a lit
                  cabin window at night), spray (0..1: green water and spray thrown off the bow as it plunges) })
   Lives on the water layer ('mid'), mirrored in the water, clipped at the waterline.
   Life: the sails are cloth grids rebuilt every frame: they belly out with the wind, breathe and
   ripple (travelling waves along the leech and foot), glow warm where the low sun is behind them;
   the hull pitches and rolls slowly in the swell and heels to leeward; the pennant streams and
   flaps; a bow wave and a faint wake.  Seats: helm, bow, mainTop (crow's nest), deck.
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css } = SE;
  const TAU = Math.PI * 2;

  VEH.sailship = function (o) {
    o = Object.assign({ hull: '#3a2a24', band: '#8a6c3c', canvas: '#d8ccb0', sails: 'set', wind: 1, sea: 1.3, wake: 1, x: -30, z: 72, th: Math.PI }, o || {});
    const parts = [];
    const P = (name, opt) => { const p = VK.part(name, Object.assign({ col: o.hull }, opt)); parts.push(p); return p; };
    const rod = (name, pts, w, c, opt) => { const r = VK.rod(name, pts, w, Object.assign({ col: c || '#2a201c', rimK: 0.6 }, opt || {})); parts.push(r); return r; };
    /* ---- hull: stations (f, half beam, keel, deck) lofted; a painted band with gun ports ---- */
    const ST = [[-12.6, 2.6, -1.0, 4.4], [-10.5, 3.3, -2.5, 3.7], [-5, 3.65, -2.9, 3.05], [2, 3.6, -2.9, 2.95], [7, 3.1, -2.6, 3.25], [10.8, 1.9, -1.8, 3.7], [12.9, 0.25, 0.2, 4.1]];
    const ring = ([f, b, keel, deck]) => [[f, deck + 0.1, 0], [f, deck, b], [f, (keel + deck) * 0.45, b * 1.04], [f, keel * 0.6, b * 0.82], [f, keel, 0], [f, keel * 0.6, -b * 0.82], [f, (keel + deck) * 0.45, -b * 1.04], [f, deck, -b]];
    const hull = P('hull', {
      sky: 0.12, veil: 0.25, rimK: 1, depthAt: [0, 1.5, 0],
      detail(ctx, Q, D) {   // the ochre band and its gun ports, a wale below
        const k = D.k;
        for (const s of [-1, 1]) {
          const camS = VK.V.dot(D.fr.R, [Math.sin(D.cam.yaw), 0, Math.cos(D.cam.yaw)]) * s; if (camS > 0) continue;
          const band = []; const up = (f) => { const i = ST.findIndex((q) => q[0] >= f); const A = ST[Math.max(0, i - 1)], B = ST[Math.max(0, i)]; const u = B[0] > A[0] ? (f - A[0]) / (B[0] - A[0]) : 0; return [lerp(A[1], B[1], u), lerp(A[3], B[3], u)]; };
          for (let f = -11.5; f <= 10.5; f += 1) { const [b, d] = up(f); band.push(Q(f, d - 0.25, s * (b + 0.02))); }
          for (let f = 10.5; f >= -11.5; f -= 1) { const [b, d] = up(f); band.push(Q(f, d - 0.85, s * (b * 1.01 + 0.02))); }
          ctx.fillStyle = css(D.L.col(o.band, VK.ad(D.fr, [0, 0, s]), 1)); ctx.beginPath(); VK.tracePoly(ctx, band); ctx.fill();
          ctx.fillStyle = css(D.st.shade('#141010', 0.8));
          for (let f = -8; f <= 7; f += 2.5) { const [b, d] = up(f); const c = [Q(f - 0.35, d - 0.4, s * (b + 0.03)), Q(f + 0.35, d - 0.4, s * (b + 0.03)), Q(f + 0.35, d - 0.72, s * (b + 0.03)), Q(f - 0.35, d - 0.72, s * (b + 0.03))]; ctx.beginPath(); VK.tracePoly(ctx, c); ctx.fill(); }
        }
      },
    });
    VK.loft(hull, ST.map(ring), {
      quad(k, i) { if (i === 0 || i === 7) return { col: '#6a5440', k: 0.9 }; if (i >= 3 && i <= 4) return { col: '#201a1a' }; return null; },
      capOpt0: { col: o.hull, k: 0.85 },
    });
    const castle = P('castle', { sky: 0.15, rimK: 1 });
    VK.box(castle, [-10.6, 4.55, 0], 3.6, 1.1, 5.2, { tw: 0.95 });
    /* ---- masts, yards, bowsprit, rigging ---- */
    const MASTS = [{ f: 5.2, top: 22.5, yards: [[8.0, 6.4], [13.2, 5.2], [17.6, 3.9], [20.8, 2.6]] }, { f: -3.2, top: 24.2, yards: [[8.6, 6.8], [14.0, 5.6], [18.6, 4.2], [22.0, 2.8]] }];
    MASTS.forEach((m, mi) => {
      rod('mast' + mi, [[m.f, 2.9, 0], [m.f, m.top * 0.55, 0], [m.f, m.top, 0]], [0.55, 0.42, 0.18], '#4a3a2c', { rimK: 0.8 });
      m.yards.forEach(([u, w], yi) => rod('yard' + mi + yi, [[m.f + 0.35, u, -w], [m.f + 0.35, u, w]], 0.26 - yi * 0.04, '#3a2c22', { rimK: 0.7 }));
      for (const s of [-1, 1]) { rod('shroud' + mi + s, [[m.f - 1.2, 3.2, s * 3.5], [m.f, m.top * 0.55, s * 0.2]], 0.05, '#1e1814', { rimK: 0 }); rod('shroudB' + mi + s, [[m.f + 0.8, 3.2, s * 3.4], [m.f, m.top * 0.55, s * 0.2]], 0.05, '#1e1814', { rimK: 0 }); }
    });
    rod('bowsprit', [[11.5, 3.7, 0], [21.5, 6.8, 0]], [0.38, 0.2], '#4a3a2c', { rimK: 0.8 });
    rod('foreStay', [[MASTS[0].f, MASTS[0].top * 0.92, 0], [21.2, 6.7, 0]], 0.05, '#1e1814', { rimK: 0 });
    rod('mainStay', [[MASTS[1].f, MASTS[1].top * 0.92, 0], [MASTS[0].f, MASTS[0].top * 0.6, 0]], 0.05, '#1e1814', { rimK: 0 });
    rod('backStay', [[MASTS[1].f, MASTS[1].top * 0.95, 0], [-12.2, 4.6, 0]], 0.05, '#1e1814', { rimK: 0 });
    /* ---- sails: cloth grids rebuilt each frame ---- */
    const NR = o.grid ? o.grid[0] : 5, NC = o.grid ? o.grid[1] : 6;   // [places2-lab]
    const sail = (name, corner, opt) => {   // corner(i/NR, j/NC, t) -> [f,u,r]
      const p = VK.part(name, Object.assign({ col: o.canvas, rimK: 0.75, sky: 0.08, veil: 0.12, translucent: 1.25, two: true, seam: 0.7 }, opt || {}));
      p.facesFn = (S) => {
        const t = S ? S.t : 0, G = [];
        for (let i = 0; i <= NR; i++) { const row = []; for (let j = 0; j <= NC; j++) row.push(corner(i / NR, j / NC, t)); G.push(row); }
        const F = VK.gridFaces(G);
        for (const f of F) f.k = 0.92 + 0.12 * Math.sin(f.gj * 1.7 + f.gi);   // seams between cloths
        return F;
      };
      parts.push(p); return p;
    };
    const W0 = () => o.wind;
    const storm = o.sails === 'storm';   // [places2-lab]
    if (storm) MASTS.forEach((m, mi) => m.yards.forEach(([u, w], yi) => { if (yi !== 1) rod('furl' + mi + yi, [[m.f + 0.42, u - 0.18, -w * 0.92], [m.f + 0.42, u - 0.22, 0], [m.f + 0.42, u - 0.18, w * 0.92]], [0.34, 0.5, 0.34], o.canvas, { rimK: 0.75, sky: 0.08 }); }));   // [places2-lab]
    if (o.sails !== 'furled') MASTS.forEach((m, mi) => {
      for (let yi = 0; yi < m.yards.length - 1; yi++) {
        if (storm && yi !== 1) continue;   // [places2-lab]
        const [uTop0, wTop] = m.yards[yi + 1], [uBot, wBot] = m.yards[yi];
        const uTop = storm ? lerp(uTop0, uBot, 0.45) : uTop0;   // [places2-lab]
        const deep = yi === 0 ? 1.0 : 0.75;
        sail('sq' + mi + yi, (a, b, t) => {   // a: 0 top .. 1 foot, b: across
          const u = lerp(uTop - 0.25, uBot + (yi === 0 ? 1.2 : 0.3), a), w = lerp(wTop, wBot * (yi === 0 ? 0.95 : 1), a);
          const r = lerp(-w, w, b);
          const breathe = 1 + 0.07 * Math.sin(t * 0.9 + mi + yi) + 0.05 * SE.noise1(t * 0.6 + mi * 3 + yi);
          const belly = W0() * deep * 1.5 * Math.sin(Math.PI * b) * Math.pow(Math.sin(Math.PI * Math.min(1, a * 0.85 + 0.1)), 0.8) * breathe;
          const ripple = W0() * 0.12 * Math.sin(b * 9 - t * 5.5 + a * 3 + mi) * Math.pow(a, 2) * (yi === 0 ? 1 : 0.6);
          return [m.f + 0.5 + belly + ripple, u, r];
        });
      }
    });
    if (o.sails !== 'furled') {
      // two jibs from the fore stay down to the bowsprit, bellying to leeward (+r)
      [[0.9, 0.6], [0.72, 0.4]].forEach(([hk, lk], ji) => {
        if (storm && ji === 0) return;   // [places2-lab]
        const head = [lerp(MASTS[0].f, 21.2, 1 - hk), lerp(MASTS[0].top * 0.92, 6.7, 1 - hk), 0], tack = [lerp(12, 21.2, lk + 0.2), lerp(3.8, 6.7, lk + 0.2), 0], clew = [MASTS[0].f + 2.6 + ji * 1.5, 4.8 + ji * 1.4, 1.6];
        sail('jib' + ji, (a, b, t) => {   // a: head (0) .. foot (1); b: luff (0) .. leech (1)
          const luff = VK.V.vlerp ? null : null;
          const L = [lerp(head[0], tack[0], a), lerp(head[1], tack[1], a), 0];
          const E = [lerp(head[0], clew[0], a), lerp(head[1], clew[1], a), lerp(head[2], clew[2], a)];
          const p = [lerp(L[0], E[0], b), lerp(L[1], E[1], b), lerp(L[2], E[2], b)];
          const belly = W0() * 1.1 * Math.sin(Math.PI * b) * Math.sin(Math.PI * Math.min(1, a + 0.05)) * (1 + 0.08 * Math.sin(t * 1.3 + ji)) + 0.1 * W0() * Math.sin(a * 8 - t * 6 + ji) * b;
          return [p[0], p[1], p[2] + belly];
        }, { bias: -0.4 });
      });
      // the spanker: a gaff sail abaft the mainmast, bellying to leeward
      if (!storm) sail('spanker', (a, b, t) => {   // [places2-lab]   // a: head (0) .. foot (1); b: luff at the mast (0) .. leech (1)
        const f = lerp(MASTS[1].f - 0.4, -12.2 + a * 0.4, b), u = lerp(lerp(13.5, 4.6, a), lerp(11.2 + 0 * b, 4.9, a), b);
        const belly = W0() * 1.3 * Math.sin(Math.PI * b) * Math.sin(Math.PI * Math.min(1, a * 0.9 + 0.1)) * (1 + 0.06 * Math.sin(t * 1.1)) + 0.1 * W0() * Math.sin(b * 7 - t * 5) * a;
        return [f, u, belly + 0.1];
      });
    }
    /* the pennant at the main truck: streams and flaps */
    const pen = VK.part('pennant', { col: '#a83a2a', rimK: 0.6, sky: 0, veil: 0, two: true, translucent: 0.8 });
    pen.facesFn = (S) => {
      const t = S ? S.t : 0, G = [];
      for (let i = 0; i <= 1; i++) { const row = []; for (let j = 0; j <= 8; j++) { const b = j / 8; row.push([MASTS[1].f - 0.1 + Math.sin(b * 6 - t * 9) * 0.25 * b + 0.2 * b, MASTS[1].top - 0.1 - i * 0.6 * (1 - b * 0.8) - b * 0.5, -b * 4.2 * o.wind - 0.1]); } G.push(row); }
      return VK.gridFaces(G);
    };
    parts.push(pen);
    /* ---- motion ---- */
    const motion = VK.drive(o, o.duration || 12);
    const frames = [];
    const ss = { h: 0, hv: 0, p: 0, pv: 0, r: 0, rv: 0, init: false };
    const sim = {
      step(t, W, dt) {
        const m = motion(t), c = Math.cos(m.th), s = Math.sin(m.th);
        const sw = o.waves ? (df, dr) => o.waves(m.x + c * df + s * dr, m.z + s * df - c * dr, t)   // [places2-lab]
          : (df, dr) => VEH.swell((m.x + c * df + s * dr) * 0.35, (m.z + s * df - c * dr) * 0.35, t * 0.55, o.sea * 2.2);
        const hT = (sw(9, 0) + sw(-9, 0)) / 2;
        const pT = Math.atan2(sw(10, 0) - sw(-10, 0), 20) * (o.pitchK || 1.6);   // [places2-lab]
        const rs = o.rollSpan || 3;   // [places2-lab]
        const rT = Math.atan2(sw(0, -rs) - sw(0, rs), 2 * rs) * (o.rollK || 1.4) + 0.07 * o.wind;   // [places2-lab]
        if (!ss.init) { ss.h = hT; ss.p = pT; ss.r = rT; ss.init = true; }
        const w = TAU * (o.spring || 0.22), z = 0.45;   // [places2-lab]
        for (const [k, tg, kv] of [['h', hT, 'hv'], ['p', pT, 'pv'], ['r', rT, 'rv']]) { ss[kv] += (w * w * (tg - ss[k]) - 2 * z * w * ss[kv]) * dt; ss[k] += ss[kv] * dt; }
        ss.cur = { t, x: m.x, z: m.z, th: m.th, v: m.v, a: m.a, heave: ss.h, pitch: ss.p, roll: ss.r };
        if (o.waves) { ss.cur.water = hT; ss.cur.bowDip = sw(12.5, 0) - (ss.h + Math.sin(ss.p) * 12.5 + 1.2); }   // [places2-lab]
      },
      store(fi) { frames[fi] = ss.cur; },
      frames,
    };
    const framesOf = (S) => ({ body: VK.pose([S.x, S.heave, S.z], S.th, S.pitch, S.roll) });
    const wakeSrc = (kind) => (te, i) => {
      const m = motion(te), sp = Math.abs(m.v); const k = smooth(0.3, 3, sp) * o.wake; if (k < 0.01) return null;
      const c = Math.cos(m.th), s = Math.sin(m.th);
      if (kind === 0) return { p: [m.x - c * 12.5, 0, m.z - s * 12.5], v: [-c * 0.3, 0, -s * 0.3], a: k * 0.6, size: 1.4 };
      const side = kind === 1 ? 1 : -1;
      return { p: [m.x + c * 9 + s * side * 2.6, 0, m.z + s * 9 - c * side * 2.6], v: [s * side * sp * 0.4, 0, -c * side * sp * 0.4], a: k, size: 1.2 };
    };
    const prop = VK.prop({
      name: 'sailship', layer: 'mid', parts, sim, frames: framesOf, clipY: 0, cullR: 30, reflect: o.reflect !== false,   // [places2-lab]
      seats: { helm: [-9.5, 5.1, 0], bow: [11.5, 4.0, 0], mainTop: [MASTS[1].f, MASTS[1].top * 0.55 + 0.4, 0], deck: [0, 3.05, 1.5] },
      opts: { lightsOn: false, showSeats: o.showSeats },
      before(ctx, cam, st, mirror, S) {
        if (o.waves) this.clipY = S.water !== undefined ? S.water - 0.15 : 0;   // [places2-lab]
        if (mirror) return;
        VK.foam(ctx, cam, st, { t: S.t, dt: 1 / 12, life: 9, seed: 3, src: wakeSrc(0), r0: 1.2, grow: 0.35, a0: 0.22, fadePow: 1.3 });
        for (const kind of [1, 2]) VK.foam(ctx, cam, st, { t: S.t, dt: 1 / 12, life: 7, seed: 4 + kind, src: wakeSrc(kind), r0: 0.9, grow: 0.25, a0: 0.25, fadePow: 1.4, drag: 0.25 });
      },
      /* [places2-lab] storm options: the foam where the hull meets the waves, the spray off the bow, the lanterns */
      after(ctx, cam, st, mirror, S, D) {                                                              // [places2-lab]
        if (mirror || !(o.lantern || o.spray) || !D.F || !D.F.body) return;                          // [places2-lab]
        const fr = D.F.body;                                                                            // [places2-lab]
        const W3 = (f, u, r) => [0, 1, 2].map((i) => fr.o[i] + fr.F[i] * f + fr.U[i] * u + fr.R[i] * r);   // [places2-lab]
        const foamC = (a) => css(SE.mix(st.shade('#dfe6ea', 1.5), SE.hex('#9aa8b0'), 0.2), a);      // [places2-lab]
        if (o.spray && S.water !== undefined) {                                                         // [places2-lab]
          // the foam collar: broken white blobs along the waterline hide the clip's straight edge     // [places2-lab]
          const yW = S.water - 0.15, R0 = SE.rng(53);                                                  // [places2-lab]
          for (let f = -12.5; f <= 12.5; f += 0.9) {                                                    // [places2-lab]
            const i = ST.findIndex((q) => q[0] >= f), A = ST[Math.max(0, i - 1)], B = ST[Math.max(0, i)];   // [places2-lab]
            const b = B[0] > A[0] ? lerp(A[1], B[1], (f - A[0]) / (B[0] - A[0])) : A[1];              // [places2-lab]
            for (const sd of [-1, 1]) {                                                                 // [places2-lab]
              const r = sd * b * 1.02, base = W3(f, 0, r), u = Math.abs(fr.U[1]) > 0.2 ? (yW - base[1]) / fr.U[1] : 0;   // [places2-lab]
              const w = W3(f, u, r), q = cam.pk(w[0], yW, w[2]); if (q[2] < 1) continue;               // [places2-lab]
              const rr = Math.max(0.8, (0.25 + 0.45 * R0()) * q[3] * (0.8 + 0.4 * Math.sin(S.t * 3 + f)));  // [places2-lab]
              if (R0() < 0.3) continue;                                                                 // [places2-lab]
              ctx.fillStyle = foamC(0.18 + 0.3 * R0()); ctx.beginPath(); ctx.ellipse(q[0] + (R0() - 0.5) * rr * 2, q[1] + (R0() - 0.3) * rr, rr * 2.6, rr * 0.32, (R0() - 0.5) * 0.3, 0, TAU); ctx.fill();   // [places2-lab]
            }                                                                                           // [places2-lab]
          }                                                                                             // [places2-lab]
          // spray thrown up off the bow when it buries itself, blown downwind (a pure function of the state and t)   // [places2-lab]
          const k = clamp((S.bowDip + 1.2) / 2.2, 0, 1) * o.spray;                                     // [places2-lab]
          if (k > 0.02) {                                                                               // [places2-lab]
            const bow = W3(12.0, 1.0, 0), Rs = SE.rng(97), wd = o.windDir || [1, 0];                    // [places2-lab]
            for (let i = 0; i < 60; i++) {                                                              // [places2-lab]
              const ph = Rs(), life = (S.t * 0.8 + ph) % 1, sd = Rs() < 0.5 ? -1 : 1;                   // [places2-lab]
              const up = (3 + 8 * Rs()) * k, out = 1.5 + 4 * Rs(), dw = 4 + 10 * Rs();                  // [places2-lab]
              const p = [bow[0] + fr.R[0] * sd * out * life + wd[0] * dw * life * life, bow[1] + up * (life * 1.6 - life * life * 1.3), bow[2] + fr.R[2] * sd * out * life + wd[1] * dw * life * life];   // [places2-lab]
              const q = cam.pk(p[0], p[1], p[2]); if (q[2] < 1) continue;                               // [places2-lab]
              const rr = Math.max(0.8, (0.35 + 1.1 * life) * q[3] * (0.6 + 0.6 * Rs()));               // [places2-lab]
              ctx.fillStyle = foamC(k * 0.7 * (1 - life) * (1 - life)); ctx.beginPath(); ctx.ellipse(q[0], q[1], rr * 1.4, rr, Rs() * 3, 0, TAU); ctx.fill();   // [places2-lab]
            }                                                                                           // [places2-lab]
          }                                                                                             // [places2-lab]
        }                                                                                               // [places2-lab]
        if (o.lantern) {                                                                                // [places2-lab]
          for (const [f, u, r, rad] of [[-12.7, 6.2, 0, 0.42], [-12.4, 3.9, 1.9, 0.2], [-12.4, 3.9, -1.9, 0.2]]) {   // [places2-lab]
            const w = W3(f, u, r), q = cam.pk(w[0], w[1], w[2]); if (q[2] < 1) continue;               // [places2-lab]
            const R0 = Math.max(1.5, rad * q[3]);                                                       // [places2-lab]
            const g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], R0 * 2.4);                    // [places2-lab]
            g.addColorStop(0, 'rgba(255,236,170,1)'); g.addColorStop(0.22, 'rgba(255,190,90,0.55)'); g.addColorStop(1, 'rgba(255,150,60,0)');   // [places2-lab]
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(q[0], q[1], R0 * 2.4, 0, TAU); ctx.fill();    // [places2-lab]
          }                                                                                             // [places2-lab]
        }                                                                                               // [places2-lab]
      },                                                                                                // [places2-lab]
    });
    prop.size = { L: 34, W: 7.2, H: 24.2 };
    prop.motion = motion;
    return prop;
  };
})();
