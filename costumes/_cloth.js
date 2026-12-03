/* ============================================================================
   COSTUME HELPER: _cloth  -  painted form shading and folds for costumes.
   Not an outfit (the catalog skips names that start with _). A costume names it
   in deps: { costumes: ['_cloth'] } and in parts(F) calls
       const K = LIB.costumes._cloth.kit(F);
   K.limb('leg' | 'arm', i)        -> {pts, ws, poly, d}: the core's own limb shape
   K.torso()                       -> {pts, ws, poly, d}
   K.part(d, fn)                   -> a part drawn at depth d inside the body, rim kept clear
   K.form(ctx, shape, colour, o)   -> a shadow plane down the light side and a lighter plane
                                      on the far side (a backlit form in three values)
   K.creases(ctx, shape, j, n, colour, o) -> n folds across the shape at point j
   K.ring(ctx, shape, j0, j1, colour, o)  -> a hard band (bearing, cuff, boot top)
   K.box(centre, R, U, F, hx, hy, hz, colour, o) -> a faceted box part (packs, chest units)
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css } = SE;
  const V = SE.FIG.V;
  const v3 = {
    sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
    cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
    dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
    norm: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  };
  LIB.registerCostume('_cloth', {
    label: 'cloth painter (helper)',
    about: 'Shared painting for costumes: form shading, folds, rings, faceted boxes.',
    kit(F) {
      const { S, B, pr, H, kC, L, ox, oy, ra, rimC } = F;
      const rl = Math.hypot(ox, oy) || 1, lx = ox / rl, ly = oy / rl;
      const shadeCss = (c, k) => css(L.shade(c, k));
      const K = {};
      /* the core's limb shapes (figure.js FIG.draw), rebuilt so overlays can clip to them */
      K.limb = (kind, i) => {
        if (kind === 'leg') {
          const Lg = S.legs[i];
          const pts = [Lg.hip, V.vlerp(Lg.hip, Lg.knee, 0.42), Lg.knee, V.vlerp(Lg.knee, Lg.ankle, 0.33), Lg.ankle].map(pr);
          const ws = [B.wThigh * 0.95, B.wThigh * 0.82, B.wKnee, B.wCalf, B.wAnkle].map((w, j) => w * pts[j][3]);
          return { pts, ws, poly: F.chaikin(F.ribbon(pts, ws, 1, 0.8), 1), d: (pts[0][2] + pts[2][2] + pts[4][2]) / 3 + 0.002, seed: 11 + i };
        }
        const A = S.arms[i];
        const pts = [A.sh, V.vlerp(A.sh, A.el, 0.5), A.el, A.wr].map(pr);
        const ws = [B.wArm, B.wArm * 0.92, B.wElbow, B.wWrist].map((w, j) => w * pts[j][3] * 1.08);
        return { pts, ws, poly: F.chaikin(F.ribbon(pts, ws, 1, 0.6), 1), d: (pts[0][2] + pts[2][2] + pts[3][2]) / 3 - 0.0012, seed: 21 + i };
      };
      K.torso = () => {
        const sp = F.slices, n = sp.length, ws = [];
        for (let j = 0; j < n; j++) {
          const a = sp[Math.max(j - 1, 0)], b = sp[Math.min(j + 1, n - 1)];
          let tx = b[0] - a[0], ty = b[1] - a[1]; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
          ws.push(F.tw(j, -ty, tx));
        }
        return { pts: sp, ws, poly: F.chaikin(F.ribbon(sp, F.tw, 0.55, 0.45), 2), d: (sp[0][2] + sp[2][2]) / 2, seed: 31 };
      };
      /* a part painted inside a shape (clipped to it, with the rim crescent left clear) */
      K.part = (shape, d, fn) => ({ d, kind: 'cloth', draw(ctx) {
        const path = F.pathOf([shape.poly]);
        ctx.save(); path(ctx); ctx.clip(); ctx.translate(-ox, -oy); path(ctx); ctx.clip(); ctx.translate(ox, oy);
        fn(ctx); ctx.restore(); ctx.globalAlpha = 1;
      } });
      /* per point of a shape: the across-shape normal turned toward the light, and how much the light crosses it */
      const across = (shape) => {
        const P = shape.pts, n = P.length, N = [], A = [], T = [];
        for (let i = 0; i < n; i++) {
          const a = P[Math.max(i - 1, 0)], b = P[Math.min(i + 1, n - 1)];
          let tx = b[0] - a[0], ty = b[1] - a[1]; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
          let nx = -ty, ny = tx; const dl = nx * lx + ny * ly; if (dl < 0) { nx = -nx; ny = -ny; }
          N.push([nx, ny]); A.push(Math.abs(dl)); T.push([tx, ty]);
        }
        return { N, A, T };
      };
      K.across = across;
      /* backlit form in three values: the body colour, a shadow plane down the light side just inside
         the rim, a lighter plane (sky and ground fill) down the far side */
      /* the shape resampled to n points along its length (so plane edges can wobble like a brush edge) */
      const resample = (shape, n) => {
        const P = shape.pts, ws = shape.ws, m = P.length, out = [], ow = [];
        for (let k = 0; k < n; k++) {
          const u = k / (n - 1) * (m - 1), i = Math.min(Math.floor(u), m - 2), f = u - i;
          out.push([lerp(P[i][0], P[i + 1][0], f), lerp(P[i][1], P[i + 1][1], f)]); ow.push(lerp(ws[i], ws[i + 1], f));
        }
        return { pts: out, ws: ow };
      };
      K.form = (ctx, shape, base, o) => {
        o = o || {};
        const sd = (shape.seed || 1) * 7.31;
        const R = resample(shape, 9);
        const { N, A } = across(R), P = R.pts, ws = R.ws;
        const wob = (i, k) => 1 + 0.32 * (SE.noise1(i * 0.9 + sd + k * 13.7) - 0.5) * 2;   // a brush edge, not a ruled one
        const sh = P.map((p, i) => [p[0] + N[i][0] * ws[i] * 0.52 * wob(i, 1), p[1] + N[i][1] * ws[i] * 0.52 * wob(i, 1)]);
        ctx.fillStyle = shadeCss(base, o.dark || 0.64); ctx.globalAlpha = (o.darkA || 0.85);
        F.pathOf([F.chaikin(F.ribbon(sh, ws.map((w, i) => w * (0.2 + 0.36 * A[i]) * wob(i, 2)), 1, 1), 1)])(ctx); ctx.fill();
        const lt = P.map((p, i) => [p[0] - N[i][0] * ws[i] * 0.5 * wob(i, 3), p[1] - N[i][1] * ws[i] * 0.5 * wob(i, 3)]);
        ctx.fillStyle = css(mix(L.shade(base, o.light || 1.22), L.upper, 0.1)); ctx.globalAlpha = o.lightA || 0.6;
        F.pathOf([F.chaikin(F.ribbon(lt, ws.map((w, i) => w * 0.3 * wob(i, 4)), 1, 1), 1)])(ctx); ctx.fill();
        // dry-brush: a few thin streaks along the form, lighter and darker than the paint under them
        if (o.streaks !== false && ws[0] > 2.5) {
          ctx.lineCap = 'round';
          for (let s = 0; s < 3; s++) {
            const h1 = SE.noise1(sd + s * 3.1), h2 = SE.noise1(sd * 1.7 + s * 5.3), off = (h1 - 0.5) * 1.3;
            const a0 = Math.floor(h2 * 4), a1 = Math.min(a0 + 3 + Math.floor(h1 * 3), P.length - 1);
            ctx.strokeStyle = s === 1 ? shadeCss(base, 0.75) : css(mix(L.shade(base, 1.3), L.upper, 0.2)); ctx.globalAlpha = 0.22;
            ctx.lineWidth = Math.max(0.6, ws[a0] * 0.12);
            ctx.beginPath();
            for (let i = a0; i <= a1; i++) { const x = P[i][0] - N[i][0] * ws[i] * off, y = P[i][1] - N[i][1] * ws[i] * off; if (i === a0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
            ctx.stroke();
          }
        }
        ctx.globalAlpha = 1;
      };
      /* folds across a shape around point j: a dark groove and a lit ridge toward the light, bowing
         toward the extremity (a ring round a limb seen from above) */
      K.creases = (ctx, shape, j, n, base, o) => {
        o = o || {};
        const { T } = across(shape), P = shape.pts, ws = shape.ws;
        const p = P[j], w = ws[j], t = T[j], nx = -t[1], ny = t[0];
        const sp = (o.spacing || 0.55) * w, len = o.len || 0.9, sag = (o.sag || 0.32) * w;
        const lw = Math.max(0.7, (o.width || 0.006) * H * kC);
        for (let k = 0; k < n; k++) {
          const u = (k - (n - 1) / 2) * sp + (o.shift || 0) * w;
          const cx = p[0] + t[0] * u, cy = p[1] + t[1] * u;
          const a = [cx - nx * w * len, cy - ny * w * len], b = [cx + nx * w * len, cy + ny * w * len], c = [cx + t[0] * sag, cy + t[1] * sag];
          const curve = (dx, dy) => { ctx.beginPath(); ctx.moveTo(a[0] + dx, a[1] + dy); ctx.quadraticCurveTo(c[0] + dx, c[1] + dy, b[0] + dx, b[1] + dy); };
          ctx.lineCap = 'round';
          ctx.strokeStyle = shadeCss(base, o.dark || 0.5); ctx.globalAlpha = o.darkA || 0.6; ctx.lineWidth = lw * 1.3; curve(0, 0); ctx.stroke();
          ctx.strokeStyle = css(mix(L.shade(base, 1.3), L.rim, 0.25)); ctx.globalAlpha = (o.litA || 0.45); ctx.lineWidth = lw * 0.8;
          curve(lx * lw * 1.3 - t[0] * lw, ly * lw * 1.3 - t[1] * lw); ctx.stroke();
        }
        ctx.globalAlpha = 1;
      };
      /* a hard band across a shape between points j0 and j1 (fractions allowed): bearing, cuff, boot top */
      K.ring = (ctx, shape, u0, u1, base, o) => {
        o = o || {};
        const P = shape.pts, ws = shape.ws;
        const at = (u) => { const i = Math.min(Math.floor(u), P.length - 2), f = u - i; return [lerp(P[i][0], P[i + 1][0], f), lerp(P[i][1], P[i + 1][1], f), lerp(ws[i], ws[i + 1], f)]; };
        const a = at(u0), b = at(u1);
        const poly = F.chaikin(F.ribbon([a, b], [a[2] * (o.wk || 1.06), b[2] * (o.wk || 1.06)], 0.3, 0.3), 1);
        SE.Paint.rim(ctx, F.pathOf([poly]), shadeCss(base, o.k || 0.9), rimC, ox, oy, ra * (o.rim || 0.7));
        // its lower edge in shadow, a lit top edge
        ctx.save(); F.pathOf([poly])(ctx); ctx.clip();
        const dx = b[0] - a[0], dy = b[1] - a[1], dl = Math.hypot(dx, dy) || 1;
        ctx.strokeStyle = shadeCss(base, 0.5); ctx.globalAlpha = 0.7; ctx.lineWidth = Math.max(0.8, dl * 0.45);
        ctx.beginPath(); ctx.moveTo(b[0] - dy / dl * b[2] * 1.2, b[1] + dx / dl * b[2] * 1.2); ctx.lineTo(b[0] + dy / dl * b[2] * 1.2, b[1] - dx / dl * b[2] * 1.2); ctx.stroke();
        ctx.restore(); ctx.globalAlpha = 1;
      };
      /* a faceted box (pack, chest unit): front-facing planes in lit / sky / shade values, rim on the silhouette */
      K.box = (c, R, U, Fw, hx, hy, hz, base, o) => {
        o = o || {};
        const corner = (a, b, e) => V.madd(V.madd(V.madd(c, R, a * hx), U, b * hy), Fw, e * hz);
        const C8 = [];
        for (const a of [-1, 1]) for (const b of [-1, 1]) for (const e of [-1, 1]) C8.push(corner(a, b, e));
        const idx = (a, b, e) => ((a > 0) << 2) | ((b > 0) << 1) | (e > 0);
        const faces = [
          { n: R, v: [idx(1, -1, -1), idx(1, 1, -1), idx(1, 1, 1), idx(1, -1, 1)] }, { n: V.mul(R, -1), v: [idx(-1, -1, -1), idx(-1, -1, 1), idx(-1, 1, 1), idx(-1, 1, -1)] },
          { n: U, v: [idx(-1, 1, -1), idx(-1, 1, 1), idx(1, 1, 1), idx(1, 1, -1)] }, { n: V.mul(U, -1), v: [idx(-1, -1, -1), idx(1, -1, -1), idx(1, -1, 1), idx(-1, -1, 1)] },
          { n: Fw, v: [idx(-1, -1, 1), idx(1, -1, 1), idx(1, 1, 1), idx(-1, 1, 1)] }, { n: V.mul(Fw, -1), v: [idx(-1, -1, -1), idx(-1, 1, -1), idx(1, 1, -1), idx(1, -1, -1)] },
        ];
        const P8 = C8.map(pr), cp = pr(c);
        const cam = F.cam, camP = [cam.x, cam.y, cam.z];
        const vis = [];
        for (const f of faces) {
          const cen = f.v.reduce((s, i) => [s[0] + C8[i][0] / 4, s[1] + C8[i][1] / 4, s[2] + C8[i][2] / 4], [0, 0, 0]);
          if (v3.dot(f.n, v3.sub(camP, cen)) <= 0) continue;
          vis.push({ f, d: cam.toCam(cen[0], cen[1], cen[2])[2] });
        }
        vis.sort((a, b) => b.d - a.d);
        const hull = F.chaikin(FILM.hull(P8), o.round || 0);
        const sunD = L.sunDir || [0, 0.2, 1];
        return { d: cp[2] + (o.dBias || 0), kind: o.kind || 'box', draw(ctx) {
          const hp = F.pathOf([hull]);
          ctx.save(); hp(ctx); ctx.clip();
          ctx.fillStyle = shadeCss(base, 0.9); hp(ctx); ctx.fill();
          ctx.globalAlpha = ra * (o.rim === undefined ? 0.9 : o.rim); ctx.fillStyle = rimC; hp(ctx); ctx.fill(); ctx.globalAlpha = 1;
          ctx.translate(-ox, -oy);
          for (const it of vis) {
            const nn = it.f.n, lit = Math.max(0, v3.dot(nn, sunD)), sky = Math.max(0, nn[1]);
            let col = L.shade(base, 0.92);
            col = mix(col, L.upper, 0.25 * sky);
            col = mix(col, mix(SE.hex(typeof base === 'string' ? base : '#cccccc'), L.rim, 0.3), smooth(0.08, 0.2, lit) * 0.55);
            if (nn === Fw && o.back) col = SE.scale(col, 0.9);
            ctx.fillStyle = css(col);
            ctx.beginPath(); it.f.v.forEach((i, k) => (k ? ctx.lineTo(P8[i][0], P8[i][1]) : ctx.moveTo(P8[i][0], P8[i][1]))); ctx.closePath(); ctx.fill();
          }
          if (o.detail) o.detail(ctx, { C8, P8, vis, corner });
          ctx.restore(); ctx.globalAlpha = 1;
        } };
      };
      return K;
    },
  });
})();
