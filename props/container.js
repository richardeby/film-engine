/* ============================================================================
   PROP: container  -  a stack of ISO shipping containers (1 to 5 tiers).
   ----------------------------------------------------------------------------
   Painted, not rendered: every visible face is a gouache wash graded by the
   real light on it (the set's ambient plus every effect light, a sodium mast
   or a car's lamps, measured at the face's two ends), darker at the foot and
   paler at the top where the fog glow catches it; then the corrugation as
   uneven dark strokes with a lit edge beside each, the corner posts and rails,
   rust streaks running down from the top rail, rust creeping up from the
   bottom rail, sun-faded patches, the doors (two leaves, four locking bars,
   handles, hinges), an optional stencilled line name in worn letters, and a
   rim of the key light along the top edge and the silhouette edge toward it.
   Local frame: x along the container's length, z across it, y up; yaw turns
   it (0 = length along world x; Math.PI / 2 = length along world z).
   Options (placed: {prop: 'container', x, z, yaw, ...}):
     len (12.19 = 40 ft; 6.06 = 20 ft), w (2.44), h (2.59; 2.9 = high cube)
     tiers (1..5), cols (one css colour or one per tier; default: picked from
                       the yard palette by seed), wear (0..1 rust and fade),
     seed, doors (+1: doors at the +x end, -1: at the -x end, 0: none),
     marks (text per tier or one text for the bottom tier, null for none),
     markCol, sort ('center' | 'far' | 'near': which footprint point sets the
                       depth order; 'far' suits stacks that line an aisle the
                       camera looks down), reflect (false: not in wet ground),
     shadowH (1.4: height of the stack that throws the cast shadow; the set's
                       shadow runs toward the lens, so a full-height shadow
                       would black out the foreground)
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, css, mix } = SE;
  const TAU = Math.PI * 2;
  const H1 = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123; return s - Math.floor(s); };
  const H2 = (a, b) => H1(a * 17.31 + b * 113.7);
  const YARD = ['#8a3424', '#2c4a6e', '#3a5c44', '#76746c', '#b4622a', '#a8a498', '#5c2830', '#2c5a5e', '#9c8436', '#6a3a2a', '#3a3e5a', '#9a4a2c'];
  const FONT = '"Bahnschrift", "Arial Narrow", Arial, sans-serif';
  const RUST = SE.hex('#6a3620'), RUST2 = SE.hex('#8a4a26');

  const lin3 = (c) => SE.toLin(typeof c === 'string' ? SE.hex(c) : c);
  const srgb = (l) => SE.toSRGB([Math.min(l[0], 4), Math.min(l[1], 4), Math.min(l[2], 4)]);

  /* effect light on a face point with normal n (the same falloff the engine uses for figures) */
  function fxAt(st, p, n) {
    const out = [0, 0, 0];
    for (const L of st.fxLights || []) {
      if (L.far) continue;
      const dx = L.p[0] - p[0], dy = L.p[1] - p[1], dz = L.p[2] - p[2], dd = dx * dx + dy * dy + dz * dz;
      let f = 1 / (1 + dd / (L.r * L.r)); f *= f;
      const lam = Math.max(0, (n[0] * dx + n[1] * dy + n[2] * dz) / Math.sqrt(dd + 1e-4));
      const k = f * (0.12 + 0.88 * lam);
      out[0] += L.c[0] * k; out[1] += L.c[1] * k; out[2] += L.c[2] * k;
    }
    return out;
  }

  function make(o) {
    const yaw = o.yaw || 0, X = [Math.cos(yaw), 0, -Math.sin(yaw)], Z = [Math.sin(yaw), 0, Math.cos(yaw)];
    const hl = o.len / 2, hw = o.w / 2, h = o.h, nT = Math.max(1, Math.min(5, o.tiers | 0 || 1));
    const seed = o.seed === undefined ? Math.round(Math.abs(o.x * 7.3 + o.z * 3.1)) : o.seed;
    const cols = [], marks = [], jit = [];
    for (let i = 0; i < nT; i++) {
      const c = Array.isArray(o.cols) ? o.cols[i % o.cols.length] : (o.cols || o.col);
      cols.push(SE.hex(c || YARD[Math.floor(H2(seed, i * 3.7 + 1) * YARD.length) % YARD.length]));
      marks.push(Array.isArray(o.marks) ? o.marks[i] || null : (i === 0 ? o.marks || null : null));
      jit.push([(H2(seed, i + 11) - 0.5) * 0.12, (H2(seed, i + 23) - 0.5) * 0.08]);
    }
    const doors = o.doors === undefined ? 1 : o.doors;
    const wear = clamp(o.wear === undefined ? 0.5 : o.wear, 0, 1);
    /* rasterize the stencil font once, before any frame (as the neon street does for its signs) */
    if (typeof document !== 'undefined' && marks.some(Boolean)) {
      const c = document.createElement('canvas'); c.width = 128; c.height = 64; const x = c.getContext('2d');
      x.font = `700 40px ${FONT}`; for (const m of marks) if (m) { x.fillText(m, 2, 50); x.measureText(m); }
    }
    const W0 = (a, c, b, tier) => {   // local (along, up, across) -> world, with the tier's small offset
      const j = tier === undefined ? [0, 0] : jit[tier];
      return [o.x + X[0] * (a + j[0]) + Z[0] * (b + j[1]), (o.y || 0) + c, o.z + X[2] * (a + j[0]) + Z[2] * (b + j[1])];
    };
    const corners = [[-hl, -hw], [hl, -hw], [hl, hw], [-hl, hw]].map((q) => W0(q[0], 0, q[1]));

    /* one face of one container: s runs along the face (0..Lf), c up (0..h) */
    function paintFace(ctx, cam, st, mirror, F, tier, top, shared) {
      const pk = (s, c) => { const w = [F.p0[0] + F.e[0] * s, F.p0[1] + c, F.p0[2] + F.e[2] * s]; return cam.pk(w[0], w[1], w[2], mirror); };
      const wp = (s, c) => [F.p0[0] + F.e[0] * s, F.p0[1] + c, F.p0[2] + F.e[2] * s];
      const Lf = F.L, alb = lin3(cols[tier]);
      /* clip the face to the part in front of the lens (depth is linear along s at a fixed height) */
      const NEAR = 0.35, dA = cam.toCam(F.p0[0], 0, F.p0[2])[2], dB = cam.toCam(F.p0[0] + F.e[0] * Lf, 0, F.p0[2] + F.e[2] * Lf)[2];
      if (dA < NEAR && dB < NEAR) return;
      let s0c = 0, s1c = Lf;
      if (dA < NEAR) s0c = Lf * (NEAR - dA) / (dB - dA);
      if (dB < NEAR) s1c = Lf * (NEAR - dA) / (dB - dA);
      const q = [pk(s0c, 0), pk(s1c, 0), pk(s1c, h), pk(s0c, h)];
      if (q.some((p) => p[2] < NEAR * 0.9)) return;
      const inS = (s) => s >= s0c && s <= s1c;
      const k = Math.max(q[0][3], q[1][3]);
      const poly = (c2) => { c2.beginPath(); c2.moveTo(q[0][0], q[0][1]); for (let i = 1; i < 4; i++) c2.lineTo(q[i][0], q[i][1]); c2.closePath(); };
      const amb = shared.amb, haze = shared.haze;
      const colAt = (s, c, kk) => {
        const fx = fxAt(st, wp(s, c), F.n);
        const l = [alb[0] * (amb[0] * kk + fx[0] * 1.15), alb[1] * (amb[1] * kk + fx[1] * 1.15), alb[2] * (amb[2] * kk + fx[2] * 1.15)];
        const w = wp(s, c), dc = cam.toCam(w[0], w[1], w[2])[2];
        const nearK = 0.5 + 0.5 * SE.smooth(1.0, 9.0, dc);   // the stack beside the lens falls into the dark
        const sc = srgb(l.map((v) => v * nearK)), hk = shared.hk;
        return mix(mix(sc, shared.veil, 0.08), haze, hk);
      };
      /* the wash: graded along the face by the light at each end and the middle */
      const cA = colAt(s0c + 0.4, h * 0.6, 1.0), cM = colAt((s0c + s1c) / 2, h * 0.6, 1.0), cB = colAt(s1c - 0.4, h * 0.6, 1.0);
      const gA = pk(s0c, h * 0.5), gB = pk(s1c, h * 0.5);
      ctx.save(); poly(ctx); ctx.clip();
      { const g = ctx.createLinearGradient(gA[0], gA[1], gB[0], gB[1]); g.addColorStop(0, css(cA)); g.addColorStop(0.5, css(cM)); g.addColorStop(1, css(cB)); ctx.fillStyle = g; poly(ctx); ctx.fill(); }
      /* paler at the top (the fog glow), dark at the foot (the ground and the stack below shade it) */
      { const t0 = pk((s0c + s1c) / 2, h), b0 = pk((s0c + s1c) / 2, 0); const g = ctx.createLinearGradient(t0[0], t0[1], b0[0], b0[1]);
        const up = mix(shared.upper, shared.haze, 0.3);
        g.addColorStop(0, css(up, top ? 0.2 : 0.1)); g.addColorStop(0.35, css(up, 0)); g.addColorStop(0.7, css([0, 0, 0], 0)); g.addColorStop(1, css([0, 0, 0], tier === 0 ? 0.42 : 0.26));
        ctx.fillStyle = g; poly(ctx); ctx.fill(); }
      if (!mirror) {
        const hs = seed * 7.1 + tier * 13.3 + F.id * 3.7;
        const pxM = k;   // pixels per metre at the near end
        /* sun-faded patches: big soft paler blots */
        for (let j = 0; j < 3; j++) {
          const s = H2(hs, j + 40) * Lf, c = (0.3 + 0.5 * H2(hs, j + 41)) * h, r = (0.5 + 1.4 * H2(hs, j + 42));
          if (!inS(s)) continue;
          const p = pk(s, c); if (p[2] < 0.2) continue;
          const rr = r * p[3];
          if (rr < 2) continue;
          const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], rr);
          const fc = mix(cM, shared.upper, 0.5);
          g.addColorStop(0, css(fc, 0.16 * (0.4 + wear))); g.addColorStop(1, css(fc, 0));
          ctx.fillStyle = g; ctx.fillRect(p[0] - rr, p[1] - rr * 1.6, rr * 2, rr * 3.2);
        }
        /* corrugation: a dark stroke and a lit edge per rib, uneven like a brush */
        const pitch = F.kind === 'side' ? 0.28 : 0.2, n = Math.floor(Lf / pitch);
        const dk = mix(cM, [0, 0, 0], 0.55), lt = mix(cM, mix(shared.upper, shared.rim, 0.35), 0.45);
        const wD = 0.05 * pxM, wL = 0.028 * pxM;
        const drawRibs = F.kind !== 'door' && wD > 0.25;
        if (drawRibs) {
          ctx.lineCap = 'butt';
          for (let i = Math.max(1, Math.ceil(s0c / pitch)); i < n && i * pitch <= s1c; i++) {
            const s = i * pitch, a = pk(s, 0.17), b = pk(s, h - 0.12);
            const hv = H2(hs, i);
            const ww = Math.max(0.45, 0.05 * a[3]);
            const al = clamp(0.34 * (0.55 + 0.6 * hv) * Math.min(1, 0.05 * a[3] / 0.9), 0, 0.5);
            ctx.strokeStyle = css(dk, al); ctx.lineWidth = ww;
            ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
            if (0.028 * a[3] > 0.6) {
              const a2 = pk(s + pitch * 0.42, 0.18), b2 = pk(s + pitch * 0.42, h - 0.14 - 0.3 * hv);
              ctx.strokeStyle = css(lt, 0.2 * (0.5 + hv)); ctx.lineWidth = Math.max(0.5, 0.028 * a2[3]);
              ctx.beginPath(); ctx.moveTo(a2[0], a2[1]); ctx.lineTo(b2[0], b2[1]); ctx.stroke();
            }
          }
        }
        /* doors: two leaves, four locking bars with handles, hinges, the header */
        if (F.kind === 'door' && s0c === 0 && s1c === Lf) {
          const mid = Lf / 2;
          const seam = [pk(mid, 0.1), pk(mid, h - 0.1)];
          ctx.strokeStyle = css(mix(cM, [0, 0, 0], 0.7), 0.8); ctx.lineWidth = Math.max(0.7, 0.03 * k);
          ctx.beginPath(); ctx.moveTo(seam[0][0], seam[0][1]); ctx.lineTo(seam[1][0], seam[1][1]); ctx.stroke();
          // door panel ribs (horizontal pressings)
          for (let i = 1; i < 5; i++) {
            const c = 0.2 + (h - 0.4) * i / 5;
            for (const [s0, s1] of [[0.18, mid - 0.06], [mid + 0.06, Lf - 0.18]]) {
              const a = pk(s0, c), b = pk(s1, c);
              ctx.strokeStyle = css(dk, 0.3); ctx.lineWidth = Math.max(0.5, 0.05 * k);
              ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
            }
          }
          const barC = mix(mix(cM, [0.7, 0.68, 0.62], 0.45), shared.rim, 0.12);
          for (const s of [0.32, mid - 0.3, mid + 0.3, Lf - 0.32]) {
            const a = pk(s, 0.08), b = pk(s, h - 0.06);
            ctx.strokeStyle = css(barC, 0.75); ctx.lineWidth = Math.max(0.6, 0.035 * k);
            ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
            const hh = pk(s, 1.15), he = pk(s + (s < mid ? 0.16 : -0.16), 1.0);
            ctx.lineWidth = Math.max(0.6, 0.04 * k); ctx.beginPath(); ctx.moveTo(hh[0], hh[1]); ctx.lineTo(he[0], he[1]); ctx.stroke();
          }
          ctx.fillStyle = css(mix(cM, [0, 0, 0], 0.6), 0.9);
          for (const s of [0.05, Lf - 0.05]) for (const c of [0.45, 1.3, 2.15].map((v) => v * h / 2.59)) {
            const p = pk(s, c); const r = Math.max(0.6, 0.06 * p[3]);
            ctx.fillRect(p[0] - r, p[1] - r * 1.4, r * 2, r * 2.8);
          }
        }
        /* rust: streaks running down from the top rail, and rust creeping up from the bottom rail */
        if (wear > 0.02) {
          const ns = Math.round((F.kind === 'side' ? 10 : 3) * (0.3 + wear));
          for (let j = 0; j < ns; j++) {
            const s = (0.1 + 0.8 * H2(hs, j + 60)) * Lf; if (!inS(s)) continue; const len = (0.25 + 1.5 * Math.pow(H2(hs, j + 61), 1.6)) * h * 0.55, wdt = 0.04 + 0.14 * H2(hs, j + 62);
            const a = pk(s - wdt, h - 0.1), b = pk(s + wdt, h - 0.1), c = pk(s + wdt * 0.2, h - 0.1 - len);
            const rc = mix(cM, mix(RUST, RUST2, H2(hs, j + 63)), 0.55);
            const g = ctx.createLinearGradient(a[0], a[1], c[0], c[1]);
            const al = (0.3 + 0.35 * H2(hs, j + 64)) * (0.35 + 0.75 * wear);
            g.addColorStop(0, css(rc, al)); g.addColorStop(1, css(rc, 0));
            ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.closePath(); ctx.fill();
          }
          // the bottom: an uneven band of rust
          const nb = 14; ctx.beginPath();
          const b0 = pk(s0c, 0); ctx.moveTo(b0[0], b0[1]);
          for (let i = 0; i <= nb; i++) { const s = s0c + (s1c - s0c) * i / nb, c = 0.12 + (0.1 + 0.5 * Math.pow(H2(hs, i + 80), 2)) * wear * h * 0.4; const p = pk(s, c); ctx.lineTo(p[0], p[1]); }
          const b1 = pk(s1c, 0); ctx.lineTo(b1[0], b1[1]); ctx.closePath();
          ctx.fillStyle = css(mix(cM, RUST, 0.6), 0.45 * (0.3 + wear)); ctx.fill();
        }
        /* the stencilled line name, letter by letter (each letter its own affine map onto the face) */
        const mk = marks[tier];
        if (mk && F.kind === 'side') {
          const nL = mk.length, lh = 0.95 * h / 2.59, lw = Math.min(0.82, (Lf * 0.62) / nL), s0 = Lf / 2 - lw * nL / 2, cmid = h * 0.56;
          const mc = SE.hex(o.markCol || '#d8d2c2');
          const lc = mix(mix(colAt(Lf / 2, cmid, 1.0), [0, 0, 0], 0), mc, 0.62);
          ctx.fillStyle = css(mix(lc, shared.haze, shared.hk * 0.5), 0.8 - 0.45 * wear);
          /* read left to right from outside: flip when the face's s axis runs the other way */
          const flip = (F.e[0] * -F.n[2] + F.e[2] * F.n[0]) < 0 ? -1 : 1;
          for (let i = 0; i < nL; i++) {
            const s = s0 + lw * ((flip > 0 ? i : nL - 1 - i) + 0.5);
            if (!inS(s - lw * 0.5) || !inS(s + lw * 0.5)) continue;
            const O = pk(s - flip * lw * 0.5, cmid + lh / 2), U = pk(s + flip * lw * 0.5, cmid + lh / 2), V = pk(s - flip * lw * 0.5, cmid - lh / 2);
            if (O[2] < 0.3 || Math.abs(U[0] - O[0]) < 1.2) continue;
            ctx.save();
            ctx.setTransform((U[0] - O[0]) / 100, (U[1] - O[1]) / 100, (V[0] - O[0]) / 100, (V[1] - O[1]) / 100, O[0], O[1]);
            ctx.font = `700 92px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(mk[i], 50, 54);
            ctx.restore();
          }
          // worn: scratches of the face colour through the letters
          const s0p = pk(s0, cmid), s1p = pk(s0 + lw * nL, cmid);
          ctx.strokeStyle = css(cM, 0.5); ctx.lineWidth = Math.max(0.5, 0.03 * k);
          for (let j = 0; j < 6; j++) {
            const u = H2(hs, j + 90), v = H2(hs, j + 91);
            if (!inS(s0 + lw * nL * u) || !inS(s0 + lw * nL * u + 0.3)) continue;
            const a = pk(s0 + lw * nL * u, cmid - lh * 0.5 + lh * v), b = pk(s0 + lw * nL * u + 0.3, cmid - lh * 0.5 + lh * v - 0.12);
            ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
          }
          void s0p; void s1p;
        }
      }
      /* corner posts and rails: darker bands at the ends, the foot and the top */
      {
        const dk2 = css(mix(cM, [0, 0, 0], 0.5), 0.55);
        ctx.fillStyle = dk2;
        for (const [sA, sB] of [[0, 0.16], [Lf - 0.16, Lf]]) { if (!inS(sA) || !inS(sB)) continue; const a = pk(sA, 0), b = pk(sB, 0), c = pk(sB, h), d = pk(sA, h); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.closePath(); ctx.fill(); }
        for (const [cA2, cB2] of [[0, 0.15], [h - 0.1, h]]) { const a = pk(s0c, cA2), b = pk(s1c, cA2), c = pk(s1c, cB2), d = pk(s0c, cB2); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.closePath(); ctx.fill(); }
      }
      ctx.restore();
      /* the top rail catches the glow (all tiers: the stack reads as boxes, not one slab) */
      {
        const a = pk(s0c, h), b = pk(s1c, h);
        const lc = mix(mix(cM, shared.upper, 0.5), shared.rim, top ? 0.35 : 0.12);
        ctx.strokeStyle = css(lc, top ? 0.75 : 0.4); ctx.lineWidth = Math.max(0.6, 0.035 * Math.min(a[3], b[3]) * (top ? 1.4 : 1));
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      }
    }

    function draw(ctx, cam, st, mirror, fi, W) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const pal = st.pal;
      const shared = {
        amb: SE.toLin(pal.amb).map((v) => v * (o.ambK || 0.66)), veil: pal.veil, upper: pal.upper, rim: pal.rim,
        haze: pal.haze || pal.horizon || [0.2, 0.2, 0.25], hk: st.hazeK ? clamp(st.hazeK(o.x, o.z), 0, 0.95) : 0,
      };
      for (let t = 0; t < nT; t++) {
        const y0 = (o.y || 0) + t * h, top = t === nT - 1;
        const faces = [];
        // the two long sides and the two ends; outward normals
        const P = (a, b) => { const w = W0(a, 0, b, t); w[1] = y0; return w; };
        const defs = [
          { p0: P(hl, -hw), p1: P(-hl, -hw), n: [-Z[0], 0, -Z[2]], kind: 'side', id: 0 },
          { p0: P(-hl, hw), p1: P(hl, hw), n: [Z[0], 0, Z[2]], kind: 'side', id: 1 },
          { p0: P(hl, hw), p1: P(hl, -hw), n: [X[0], 0, X[2]], kind: doors === 1 ? 'door' : 'end', id: 2 },
          { p0: P(-hl, -hw), p1: P(-hl, hw), n: [-X[0], 0, -X[2]], kind: doors === -1 ? 'door' : 'end', id: 3 },
        ];
        for (const F of defs) {
          const cx = (F.p0[0] + F.p1[0]) / 2, cz = (F.p0[2] + F.p1[2]) / 2;
          if (F.n[0] * (cam.x - cx) + F.n[2] * (cam.z - cz) <= 0) continue;
          const dx = F.p1[0] - F.p0[0], dz = F.p1[2] - F.p0[2], L = Math.hypot(dx, dz);
          F.e = [dx / L, 0, dz / L]; F.L = L;
          faces.push(F);
        }
        for (const F of faces) paintFace(ctx, cam, st, mirror, F, t, top, shared);
        // the roof, when the camera is above it
        if (cam.y > y0 + h + 0.05 && !mirror) {
          const r = [P(-hl, -hw), P(hl, -hw), P(hl, hw), P(-hl, hw)].map((w) => cam.pk(w[0], y0 + h, w[2], mirror));
          if (r.every((p) => p[2] > 0.15)) {
            const alb = lin3(cols[t]), fx = fxAt(st, [o.x, y0 + h, o.z], [0, 1, 0]);
            const u = SE.toLin(pal.upper);
            const l = [alb[0] * (shared.amb[0] * 0.8 + u[0] * 0.8 + fx[0]), alb[1] * (shared.amb[1] * 0.8 + u[1] * 0.8 + fx[1]), alb[2] * (shared.amb[2] * 0.8 + u[2] * 0.8 + fx[2])];
            ctx.fillStyle = css(mix(srgb(l), shared.haze, shared.hk));
            ctx.beginPath(); r.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill();
          }
        }
      }
      /* the rim: the key light along the silhouette edge toward it, top to bottom of the stack */
      if (!mirror && st.rimA > 0.01) {
        const Lt = st.lightAt(o.x, (o.y || 0) + nT * h * 0.6, o.z);
        const sc = corners.map((w) => cam.pk(w[0], (o.y || 0) + nT * h * 0.5, w[2]));
        if (sc.every((p) => p[2] > 0.2)) {
          let best = 0;
          for (let i = 1; i < 4; i++) if ((sc[i][0] - sc[best][0]) * Math.sign(Lt.lx || 1) > 0) best = i;
          const w = corners[best], a = cam.pk(w[0], (o.y || 0) + 0.2, w[2]), b = cam.pk(w[0], (o.y || 0) + nT * h, w[2]);
          ctx.strokeStyle = css(mix(pal.rim, [1, 1, 1], 0.1), clamp(st.rimA * 0.5 * Math.abs(Lt.lx) + 0.08, 0, 0.6));
          ctx.lineWidth = Math.max(0.7, 0.04 * b[3]); ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(a[0] - Math.sign(Lt.lx) * 0.5, a[1]); ctx.lineTo(b[0] - Math.sign(Lt.lx) * 0.5, b[1]); ctx.stroke();
        }
      }
    }

    const footR = Math.hypot(hl, hw);
    return {
      kind: 'container', o, x: o.x, z: o.z, h: nT * h, layer: 'near', depthBias: o.depthBias || 0,
      cullR: footR + 2, reflectNear: o.reflect !== false,
      depth(cam) {
        const ds = corners.map((w) => cam.toCam(w[0], 0, w[2])[2]);
        if (o.sort === 'far') return Math.max(...ds) - 0.3;
        if (o.sort === 'near') return Math.min(...ds) + 0.3;
        return cam.toCam(o.x, 0, o.z)[2];
      },
      draw,
      shadow(ctx, cam, sd, tanE, fi, W) {
        const G = LIB.shadowKit(ctx, cam, LIB.poseAt(o.x, o.y || 0, o.z, yaw), sd, tanE, (W && W.ground) || (() => 0));
        const sh = Math.min(nT * h, o.shadowH === undefined ? 1.4 : o.shadowH);
        G.hull([[-hl, 0, -hw], [hl, 0, -hw], [hl, 0, hw], [-hl, 0, hw], [-hl, sh, -hw], [hl, sh, -hw], [hl, sh, hw], [-hl, sh, hw]]);
      },
      contact(ctx, cam) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        const e = 0.35, pts = [[-hl - e, -hw - e], [hl + e, -hw - e], [hl + e, hw + e], [-hl - e, hw + e]].map((q) => W0(q[0], 0, q[1])).map((w) => cam.pk(w[0], o.y || 0, w[2]));
        if (pts.some((p) => p[2] < 0.15)) return;
        ctx.fillStyle = '#000'; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill();
      },
      /* a box for cover (STAGE.boxOf-style bounds) */
      bounds: { x: o.x, z: o.z, w: Math.abs(X[0]) > 0.5 ? o.len : o.w, d: Math.abs(X[0]) > 0.5 ? o.w : o.len, h: nT * h },
    };
  }

  LIB.registerProp('container', {
    label: 'Shipping container',
    about: 'A stack of ISO containers: graded gouache faces lit by the set and every effect light, corrugation, rails, doors with locking bars, rust streaks, faded paint and a stencilled line name.',
    defaults: { len: 12.19, w: 2.44, h: 2.59, tiers: 1, wear: 0.5, doors: 1, sort: 'center' },
    make(o) { return make(o); },
    YARD,
    catalog: {
      set: 'docks-night', at: { x: -8.0, z: 21.5 },
      o: { yaw: 0.3, tiers: 2, cols: ['#8a3424', '#2c4a6e'], marks: ['HALVOR', null], wear: 0.6, len: 12.19, sort: 'center' },
      cam: { x: -6.5, y: 1.7, z: 11.0, yaw: -0.12, F: 860, py: 400 },
    },
  });
})();
