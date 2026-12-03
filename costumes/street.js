/* ============================================================================
   COSTUME: street  -  city street clothes: a jacket, a hoodie or a long coat
   over jeans, with an optional hat. One costume, the garment is a look option.
   look options (all colours are parameters):
     garment   'jacket' (default) | 'hoodie' | 'coat' | 'tee'
     top       the garment's colour (torso and sleeves)
     shirt     what shows at an open front and the collar (jacket, coat)
     legs      jeans or trousers;  feet  shoes;  belt  a coat belt (coat) or null
     coat      the long coat's tails (defaults to top)
     hood      hood UP: the head is painted in this colour with the face showing (hoodie);
               without it the hood lies down behind the neck
     hat       null | 'fedora' | 'beanie';  hatCol  its colour (and band: the fedora's band)
   Variants used in the city scenes (any colours work):
     jacket : { garment: 'jacket', top: '#4a3a34', shirt: '#9a9284', legs: '#2c3650' }
     hoodie : { garment: 'hoodie', top: '#3a4450', hood: '#3a4450', legs: '#26262c' }
     coat   : { garment: 'coat', top: '#5a4a3a', belt: '#3a2e24', hat: 'fedora', hatCol: '#2e2a2a' }
   The long coat's tails swing with the body's hem lag (like the robe) and its collar stands up.
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, css } = SE;
  const V = SE.FIG.V;
  const TAU = Math.PI * 2;

  LIB.registerCostume('street', {
    label: 'Street clothes',
    about: 'Jacket, hoodie (hood up or down) or long coat over jeans; optional fedora or beanie. Colours are parameters.',
    look: { garment: 'jacket', top: '#4a3a34', shirt: '#9a9284', legs: '#2c3650', feet: '#18161a', skin: '#7a4c34', hair: '#141012', hairStyle: 'short', sleeves: 'long', skirt: null, belt: null, hat: null, hatCol: '#2a2626' },
    body(B) { B.tChestB *= 1.05; B.tShA *= 1.03; },
    catalog: { set: 'neon-street', looks: [
      { garment: 'jacket', top: '#5a4038', shirt: '#9a9284', legs: '#2c3650' },
      { garment: 'hoodie', top: '#3a4a60', hood: '#3a4a60', legs: '#26262c', feet: '#d8d4cc' },
      { garment: 'coat', top: '#5a4a3a', belt: '#3a2e24', legs: '#24242a', hat: 'fedora', hatCol: '#2e2a2a' },
      { garment: 'hoodie', top: '#6a3a4a', legs: '#2c3650', hat: 'beanie', hatCol: '#2a3a3a', feet: '#e0dcd4', hairStyle: 'long' },
    ] },
    parts(F) {
      const { S, B, look, pr, H, col, rimC, ox, oy, ra, chaikin, ribbon, pathOf } = F;
      const out = [];
      const g = look.garment || 'jacket';
      const fc = S.fc, fp = S.fp;
      const camP = [F.cam.x, F.cam.y, F.cam.z];
      const facing = V.dot(fc.F, V.norm(V.sub(camP, S.chest)));   // + when the chest faces the lens
      const dT = (F.slices[0][2] + F.slices[2][2]) / 2;
      const fill = (poly, c, k, rk) => (ctx) => SE.Paint.rim(ctx, pathOf([poly]), col(c, k === undefined ? 1 : k), rimC, ox, oy, ra * (rk === undefined ? 1 : rk));
      /* the long coat's tails: from the waist to mid-calf, swinging with the hem lag */
      if (g === 'coat') {
        const lag = V.sub(S.hem, S.hemRest);
        const top = V.madd(S.pel, fp.U, 0.07 * H);
        const hemL = V.vlerp(S.legs[0].knee, S.legs[0].ankle, 0.42), hemR = V.vlerp(S.legs[1].knee, S.legs[1].ankle, 0.42);
        const hc = V.add(V.vlerp(hemL, hemR, 0.5), V.mul(lag, 0.9));
        const pts = [top, V.vlerp(top, hc, 0.45), hc].map(pr);
        const hL = pr(hemL), hR = pr(hemR);
        const ws = (j, nx, ny) => {
          if (j === 0) return F.tw(0, nx, ny) * 1.08;
          const spread = Math.abs((hR[0] - hL[0]) * nx + (hR[1] - hL[1]) * ny) * 0.5;
          const base = F.tw(0, nx, ny) * 1.1;
          const want = Math.max(base * (j === 1 ? 1.06 : 1.16), spread + B.wCalf * pts[j][3] * 1.45);
          return j === 1 ? lerp(base * 1.05, want, 0.55) : want;
        };
        const poly = chaikin(ribbon(pts, ws, 0.5, 0.12), 2);
        const cc = look.coat || look.top;
        out.push({ d: dT - 0.003, kind: 'coat', draw(ctx) {
          fill(poly, cc, 1, 0.9)(ctx);
          ctx.save(); pathOf([poly])(ctx); ctx.clip();
          ctx.strokeStyle = col(cc, 0.5); ctx.globalAlpha = 0.55; ctx.lineWidth = Math.max(0.7, 0.006 * H * pts[0][3]);
          // folds from the waist, and the front opening when the coat faces the lens
          for (const f of [-0.4, 0.35]) { const a = pts[0], c = pts[2]; const nx = -(c[1] - a[1]), ny = c[0] - a[0], nl = Math.hypot(nx, ny) || 1, w = 0.07 * H * pts[1][3]; ctx.beginPath(); ctx.moveTo(a[0] + nx / nl * w * f * 0.5, a[1] + ny / nl * w * f * 0.5); ctx.quadraticCurveTo(pts[1][0] + nx / nl * w * f, pts[1][1] + ny / nl * w * f, c[0] + nx / nl * w * f * 1.5, c[1] + ny / nl * w * f * 1.5); ctx.stroke(); }
          if (facing > 0.2) { ctx.globalAlpha = 0.8 * smooth(0.2, 0.6, facing); ctx.strokeStyle = col(cc, 0.35); ctx.lineWidth = Math.max(0.8, 0.01 * H * pts[0][3]); ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[2][0], pts[2][1]); ctx.stroke(); }
          ctx.restore(); ctx.globalAlpha = 1;
        } });
      }
      /* the front of the torso: an open jacket or coat shows a strip of shirt; the hoodie's pocket */
      if (facing > 0.05 && (g === 'jacket' || g === 'coat' || g === 'hoodie')) {
        const up = (p, k) => V.madd(p, fc.U, k * H), fw = (p, k) => V.madd(p, fc.F, k * H);
        const k = smooth(0.05, 0.45, facing);
        if (g === 'hoodie') {
          const a = fw(V.madd(S.waist, fp.U, -0.005 * H), 0.075), b = fw(V.madd(S.pel, fp.U, 0.035 * H), 0.072);
          const pts = [V.madd(a, fc.R, -0.075 * H), V.madd(a, fc.R, 0.075 * H), V.madd(b, fc.R, 0.1 * H), V.madd(b, fc.R, -0.1 * H)].map(pr);
          out.push({ d: dT - 0.004, kind: 'pocket', draw(ctx) { ctx.globalAlpha = 0.85 * k; ctx.fillStyle = col(look.top, 0.6); ctx.beginPath(); pts.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1; } });
        } else {
          const n0 = fw(up(S.chest, 0.035), 0.08), n1 = fw(S.waist, 0.085), n2 = fw(V.madd(S.pel, fp.U, 0.03 * H), 0.075);
          const strip = [n0, n1, n2].map(pr);
          const ws = strip.map((p, j) => (j === 0 ? 0.03 : 0.012) * H * p[3] * k);
          const poly = chaikin(ribbon(strip, ws, 0.3, 0.3), 1);
          out.push({ d: dT - 0.004, kind: 'front', draw(ctx) { ctx.fillStyle = col(look.shirt || '#9a9284', 0.9); pathOf([poly])(ctx); ctx.fill(); } });
        }
      }
      /* collars: a jacket collar, the coat's stand-up collar, the hoodie's hood lying down */
      {
        const up = (p, k) => V.madd(p, fc.U, k * H), fw = (p, k) => V.madd(p, fc.F, k * H);
        if (g === 'jacket' || g === 'coat') {
          const hi = g === 'coat' ? 0.06 : 0.03;
          const ring = [fw(up(S.shL, 0.015), 0.02), fw(up(S.neck, hi), -0.035), fw(up(S.shR, 0.015), 0.02)].map(pr);
          const ws = ring.map((p, j) => (j === 1 ? (g === 'coat' ? 0.034 : 0.022) : 0.018) * H * p[3]);
          const poly = chaikin(ribbon(ring, ws, 0.8, 0.8), 2);
          out.push({ d: dT - 0.002, kind: 'collar', draw: fill(poly, g === 'coat' ? (look.coat || look.top) : look.top, 1.1, 1) });
        } else if (g === 'hoodie' && !look.hood) {
          const c3 = fw(up(S.neck, 0.02), -0.06);
          const c = pr(c3), rx = 0.075 * H * c[3], ry = 0.05 * H * c[3];
          out.push({ d: c[2] + 0.004, kind: 'hood-down', draw: fill(F.ellipsePts(c[0], c[1], rx, ry, 0, 18), look.top, 1, 1) });
        }
        if (g === 'hoodie' && look.hood) {
          // the hood up: a peaked shell round the head, a little bigger than it, open at the face
          const hc3 = V.madd(V.madd(S.head, S.fh.U, 0.012 * H), S.fh.F, -0.012 * H);
          const pts = [];
          for (let i = 0; i < 16; i++) {
            const a = i / 16 * TAU;
            for (const e of [-0.6, 0, 0.55, 1.0]) {
              const rr = Math.cos(e * Math.PI / 2) * 0.072 * H, yy = Math.sin(e * Math.PI / 2) * 0.078 * H;
              pts.push(pr(V.madd(V.madd(V.madd(hc3, S.fh.F, Math.cos(a) * rr * 1.05), S.fh.R, Math.sin(a) * rr), S.fh.U, yy)));
            }
          }
          pts.push(pr(V.madd(V.madd(hc3, S.fh.F, -0.085 * H), S.fh.U, 0.03 * H)));   // the hood's peak at the back
          const hull = chaikin(FILM.hull(pts), 1);
          out.push({ d: pr(S.head)[2] + 0.002, kind: 'hood-up', draw: fill(hull, look.hood, 0.95, 1) });
        }
      }
      /* hats */
      if (look.hat === 'fedora' || look.hat === 'beanie') {
        const fh = S.fh, hcol = look.hatCol || '#2a2626';
        const base = V.madd(S.head, fh.U, B.headR * (look.hat === 'fedora' ? 0.42 : 0.08));
        const ring = (c3, rF, rR, n) => { const q = []; for (let i = 0; i < n; i++) { const a = i / n * TAU; q.push(pr(V.madd(V.madd(c3, fh.F, Math.cos(a) * rF), fh.R, Math.sin(a) * rR))); } return q; };
        const dH = pr(S.head)[2] - 0.02;
        if (look.hat === 'fedora') {
          const brim = chaikin(FILM.hull(ring(base, 0.15 * H / 1.75, 0.13 * H / 1.75, 20).concat(ring(V.madd(base, fh.U, 0.012 * H), 0.148 * H / 1.75, 0.128 * H / 1.75, 20))), 1);
          const crownPts = ring(V.madd(base, fh.U, 0.005 * H), 0.095 * H / 1.75, 0.085 * H / 1.75, 14).concat(ring(V.madd(base, fh.U, 0.06 * H), 0.082 * H / 1.75, 0.07 * H / 1.75, 14));
          crownPts.push(pr(V.madd(base, fh.U, 0.067 * H)));
          const crown = chaikin(FILM.hull(crownPts), 1);
          const band = ring(V.madd(base, fh.U, 0.012 * H), 0.096 * H / 1.75, 0.086 * H / 1.75, 14).concat(ring(V.madd(base, fh.U, 0.022 * H), 0.094 * H / 1.75, 0.084 * H / 1.75, 14));
          const bandH = FILM.hull(band);
          out.push({ d: dH, kind: 'hat', draw(ctx) {
            fill(brim, hcol, 0.9, 1)(ctx);
            fill(crown, hcol, 1.0, 1)(ctx);
            ctx.fillStyle = col(look.band || '#141212', 0.8); ctx.beginPath(); bandH.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); ctx.fill();
          } });
        } else {
          const pts = ring(base, B.headW * 1.08, B.headW * 1.08, 16).concat(ring(V.madd(base, fh.U, B.headR * 0.55), B.headW * 0.92, B.headW * 0.92, 16));
          pts.push(pr(V.madd(base, fh.U, B.headR * 1.02)));
          const cap = chaikin(FILM.hull(pts), 1);
          out.push({ d: dH, kind: 'hat', draw: fill(cap, hcol, 1, 1) });
        }
      }
      return out;
    }
  });
})();
