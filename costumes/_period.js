/* ============================================================================
   COSTUME HELPER: _period  -  shared painting for the period (pre-modern) clothes.
   Not an outfit (the catalog skips names that start with _). Uses _cloth's kit.
   A costume names it in deps: { costumes: ['_cloth', '_period'] } and in parts(F):
       const PK = LIB.costumes._period.kit(F);
   PK.skirtShape()               -> {pts, ws, poly, d}: the core's skirt / robe shape (same maths as figure.js)
   PK.capeShape()                -> {pts, ws, poly, d} or null: the core cape (look.cape)
   PK.body(o)                    -> parts: form shading and folds on torso, sleeves, legs, skirt
                                    o = {top, legs, skirt, sleeves, boots, cuff, hem, belt, beltK}
   PK.neckline(colour, kind)     -> a part: the skin (or shirt) at the neck opening, 'v' | 'round'
   PK.frontBand(colour, w)       -> a part: a trim band down the centre front (a robe's opening)
   PK.drape(o)                   -> a part: a shawl, scarf or cowl over the shoulders
                                    o = {col, front: 0..1 (how far the ends hang), back, width}
   PK.hoodShell(colour)          -> a part behind the head: the hood's crown and its peak
   PK.hat(kind, colour, o)       -> a part over the head: 'cap' | 'turban' | 'brim'
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css } = SE;
  const V = SE.FIG.V;
  const TAU = Math.PI * 2;
  LIB.registerCostume('_period', {
    label: 'period clothes painter (helper)',
    about: 'Shared painting for period clothes: skirts, capes, drapes, hoods and hats.',
    deps: { costumes: ['_cloth'] },
    kit(F) {
      const K = LIB.costumes._cloth.kit(F);
      const { S, B, look, pr, H, kC, L, col, rimC, ox, oy, ra } = F;
      const PK = { K };
      const rl = Math.hypot(ox, oy) || 1, lx = ox / rl, ly = oy / rl;
      const sp = F.slices, tw = F.tw;
      const dT = (sp[0][2] + sp[2][2]) / 2;
      /* the core skirt (figure.js FIG.draw), rebuilt */
      PK.skirtShape = () => {
        if (!look.skirt) return null;
        const robe = look.skirt === 'robe';
        const hemL = robe ? V.vlerp(S.legs[0].knee, S.legs[0].ankle, 0.82) : V.vlerp(S.legs[0].hip, S.legs[0].knee, 1.05);
        const hemR = robe ? V.vlerp(S.legs[1].knee, S.legs[1].ankle, 0.82) : V.vlerp(S.legs[1].hip, S.legs[1].knee, 1.05);
        const lag = V.sub(S.hem, S.hemRest);
        const hc = V.add(V.vlerp(hemL, hemR, 0.5), V.mul(lag, robe ? 1 : 0.6));
        const top = V.madd(S.pel, S.fp.U, 0.03 * H);
        const pts = [top, V.vlerp(top, hc, 0.45), hc].map(pr);
        const hL = pr(hemL), hR = pr(hemR);
        const wsf = (j, nx, ny) => {
          if (j === 0) return tw(0, nx, ny) * 1.02;
          const spread = Math.abs((hR[0] - hL[0]) * nx + (hR[1] - hL[1]) * ny) * 0.5;
          const base = tw(0, nx, ny) * (robe ? 1.08 : 1.0);
          const want = Math.max(base * (j === 1 ? 1.05 : 1.12), spread + B.wCalf * pts[j][3] * (robe ? 1.5 : 1.25));
          return j === 1 ? lerp(base * 1.04, want, 0.55) : want;
        };
        const poly = F.chaikin(F.ribbon(pts, wsf, 0.5, 0.18), 2);
        const ws = pts.map((p, j) => { const a = pts[Math.max(j - 1, 0)], b = pts[Math.min(j + 1, 2)]; let tx = b[0] - a[0], ty = b[1] - a[1]; const tl = Math.hypot(tx, ty) || 1; return wsf(j, -ty / tl, tx / tl); });
        return { pts, ws, poly, d: dT - 0.003, seed: 41, hemL: hL, hemR: hR };
      };
      PK.capeShape = () => {
        if (!S.capeL) return null;
        const Lp = S.capeL.map(pr), Rp = S.capeR.map(pr);
        const poly = F.chaikin(Lp.concat(Rp.slice().reverse()), 2);
        const pts = Lp.map((p, i) => [(p[0] + Rp[i][0]) / 2, (p[1] + Rp[i][1]) / 2, (p[2] + Rp[i][2]) / 2, p[3]]);
        const ws = Lp.map((p, i) => Math.hypot(p[0] - Rp[i][0], p[1] - Rp[i][1]) / 2 + 1);
        return { pts, ws, poly, d: dT + 0.08, seed: 51 };
      };
      /* folds that hang from a gathered waist down a skirt: long soft strokes, dark grooves and lit ridges */
      PK.hangFolds = (ctx, sh, base, n, o) => {
        o = o || {};
        const a = sh.pts[0], b = sh.pts[sh.pts.length - 1];
        const nx = -(b[1] - a[1]), ny = b[0] - a[0], nl = Math.hypot(nx, ny) || 1;
        const wTop = sh.ws[0], wBot = sh.ws[sh.ws.length - 1];
        ctx.lineCap = 'round';
        for (let i = 0; i < n; i++) {
          const f = (i + 0.5) / n * 2 - 1 + (SE.noise1(i * 3.7 + (o.seed || 0)) - 0.5) * 0.25;
          const x0 = a[0] + nx / nl * wTop * f * 0.7, y0 = a[1] + ny / nl * wTop * f * 0.7;
          const x1 = b[0] + nx / nl * wBot * f * 0.95, y1 = b[1] + ny / nl * wBot * f * 0.95;
          const mx = (x0 + x1) / 2 + nx / nl * wBot * 0.05 * f, my = (y0 + y1) / 2 + ny / nl * wBot * 0.05 * f;
          const lw = Math.max(0.7, 0.007 * H * kC * (o.wk || 1));
          ctx.strokeStyle = css(L.shade(base, 0.5)); ctx.globalAlpha = o.darkA || 0.5; ctx.lineWidth = lw * 1.4;
          ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(mx, my, x1, y1); ctx.stroke();
          ctx.strokeStyle = css(mix(L.shade(base, 1.35), L.rim, 0.2)); ctx.globalAlpha = o.litA || 0.35; ctx.lineWidth = lw * 0.8;
          ctx.beginPath(); ctx.moveTo(x0 + lx * lw * 1.6, y0 + ly * lw * 1.6); ctx.quadraticCurveTo(mx + lx * lw * 1.6, my + ly * lw * 1.6, x1 + lx * lw * 1.6, y1 + ly * lw * 1.6); ctx.stroke();
        }
        ctx.globalAlpha = 1;
      };
      /* a band along the bottom of a skirt (a hem trim) */
      PK.hemBand = (ctx, sh, base, wk) => {
        const hb = [sh.hemL, sh.pts[2], sh.hemR];
        const w = Math.max(1, (wk || 0.022) * H * kC);
        ctx.strokeStyle = css(L.shade(base, 0.95)); ctx.lineWidth = w; ctx.lineCap = 'round';
        // the hem curve: a little below the shape's end, following its width
        const c = sh.pts[2], a = sh.pts[0];
        const tx = c[0] - a[0], ty = c[1] - a[1], tl = Math.hypot(tx, ty) || 1, nx = -ty / tl, ny = tx / tl, wb = sh.ws[2];
        ctx.beginPath(); ctx.moveTo(c[0] - nx * wb * 1.1 - tx / tl * w * 0.6, c[1] - ny * wb * 1.1 - ty / tl * w * 0.6);
        ctx.quadraticCurveTo(c[0] + tx / tl * wb * 0.25, c[1] + ty / tl * wb * 0.25, c[0] + nx * wb * 1.1 - tx / tl * w * 0.6, c[1] + ny * wb * 1.1 - ty / tl * w * 0.6); ctx.stroke();
        void hb;
      };
      PK.body = (o) => {
        const out = [];
        const tor = K.torso();
        out.push(K.part(tor, tor.d - 0.0004, (ctx) => {
          K.form(ctx, tor, o.top, { darkA: 0.75, lightA: 0.16, light: 1.05 });
          K.creases(ctx, tor, 1, o.beltK ? 3 : 2, o.top, { spacing: 0.3, len: 0.7, sag: 0.2, darkA: 0.45, litA: 0.3 });
          if (o.belt) K.ring(ctx, tor, 0.92, 1.12, o.belt, { k: 0.85, rim: 0.4, wk: 1.08 });
        }));
        const sk = PK.skirtShape();
        if (sk) out.push(K.part(sk, sk.d - 0.0004, (ctx) => {
          K.form(ctx, sk, o.skirt || o.top, { darkA: 0.7, lightA: 0.16, light: 1.05 });
          PK.hangFolds(ctx, sk, o.skirt || o.top, look.skirt === 'robe' ? 5 : 4, { seed: 3 });
          if (o.hem) PK.hemBand(ctx, sk, o.hem);
        }));
        for (let i = 0; i < 2; i++) {
          const lg = K.limb('leg', i);
          out.push(K.part(lg, lg.d - 0.0004, (ctx) => {
            K.form(ctx, lg, o.legs, { lightA: 0.14, light: 1.05 });
            K.creases(ctx, lg, 2, 2, o.legs, { spacing: 0.5, sag: 0.3, darkA: 0.4, litA: 0.25 });
            if (o.boots) K.ring(ctx, lg, 3.2, 3.95, o.boots, { k: 0.8, rim: 0.5, wk: 1.1 });
          }));
          const am = K.limb('arm', i);
          if (look.sleeves !== 'none') out.push(K.part(am, am.d - 0.0004, (ctx) => {
            K.form(ctx, am, o.sleeves || o.top, { lightA: 0.16, light: 1.05 });
            K.creases(ctx, am, 2, 2, o.sleeves || o.top, { spacing: 0.5, sag: 0.28, darkA: 0.45, litA: 0.3 });
            if (o.cuff) K.ring(ctx, am, 2.6, 2.95, o.cuff, { k: 0.9, rim: 0.5, wk: o.cuffW || 1.15 });
          }));
        }
        return out;
      };
      /* the neck opening, only when the chest faces the camera */
      PK.neckline = (c, kind) => {
        const fc = S.fc;
        const toCam = V.norm(V.sub([F.cam.x, F.cam.y, F.cam.z], S.chest));
        const face = V.dot(fc.F, toCam);
        if (face < 0.1) return null;
        const top = V.madd(V.madd(S.chest, fc.U, 0.05 * H), fc.F, 0.03 * H);
        const lo = V.madd(top, fc.U, kind === 'v' ? -0.075 * H : -0.035 * H);
        const l = V.madd(top, fc.R, -0.035 * H), r = V.madd(top, fc.R, 0.035 * H);
        const pts = [l, lo, r].map(pr);
        return { d: pr(S.chest)[2] - 0.0042, kind: 'neck', draw(ctx) {
          ctx.globalAlpha = clamp((face - 0.1) * 3, 0, 1);
          ctx.fillStyle = col(c, 0.9);
          ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
          if (kind === 'v') ctx.lineTo(pts[1][0], pts[1][1]); else ctx.quadraticCurveTo(pts[1][0], pts[1][1] + (pts[1][1] - pts[0][1]) * 0.6, pts[2][0], pts[2][1]);
          ctx.lineTo(pts[2][0], pts[2][1]); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
        } };
      };
      /* a trim band down the centre front (robe opening), from the neck to the hem */
      PK.frontBand = (c, w) => {
        const fc = S.fc;
        const toCam = V.norm(V.sub([F.cam.x, F.cam.y, F.cam.z], S.chest));
        const face = V.dot(fc.F, toCam);
        if (face < 0.15) return null;
        const sk = PK.skirtShape();
        const a = pr(V.madd(V.madd(S.chest, fc.U, 0.045 * H), fc.F, 0.035 * H)), b = pr(V.madd(S.waist, S.fw.F, 0.05 * H));
        const pts = [[a[0], a[1]], [b[0], b[1]]];
        if (sk) pts.push([sk.pts[2][0], sk.pts[2][1]]);
        const wpx = (w || 0.02) * H * kC;
        const poly = F.chaikin(F.ribbon(pts, pts.map((_, j) => wpx * (j === 0 ? 0.7 : 1)), 0.2, 0.2), 1);
        return { d: Math.min(dT - 0.0035, pr(S.chest)[2] - 0.004), kind: 'band', draw(ctx) {
          ctx.globalAlpha = clamp((face - 0.15) * 3, 0, 1);
          SE.Paint.rim(ctx, F.pathOf([poly]), css(mix(L.shade(c, 1.0), SE.hex(c), 0.25)), rimC, ox, oy, ra * 0.6);
          ctx.globalAlpha = 1;
        } };
      };
      /* a drape over the shoulders: ends hang down the front (front) and down the back (back) */
      PK.drape = (o) => {
        const fc = S.fc;
        const lag = V.sub(S.hem, S.hemRest), sw = V.mul(lag, 0.4);
        const up = (p, k) => V.madd(p, fc.U, k * H), fwd = (p, k) => V.madd(p, fc.F, k * H);
        const fr = o.front === undefined ? 0.6 : o.front, wd = o.width || 1;
        const neckB = fwd(up(S.neck, 0.01), -0.05);
        const shL = fwd(up(S.shL, 0.03), -0.01), shR = fwd(up(S.shR, 0.03), -0.01);
        const endL = V.add(fwd(up(S.shL, -0.08 - 0.22 * fr), 0.06), sw), endR = V.add(fwd(up(S.shR, -0.09 - 0.22 * fr), 0.06), sw);
        const midL = V.add(fwd(up(S.shL, -0.06), 0.065), V.mul(sw, 0.3)), midR = V.add(fwd(up(S.shR, -0.06), 0.065), V.mul(sw, 0.3));
        const drape = [endL, midL, shL, neckB, shR, midR, endR].map(pr);
        const ws = drape.map((p, j) => (j === 3 ? 0.04 : j === 0 || j === 6 ? 0.032 * wd : 0.05 * wd) * H * p[3]);
        const poly = F.chaikin(F.ribbon(drape, ws, 0.8, 0.8), 2);
        const d = Math.min(pr(S.chest)[2], (drape[1][2] + drape[5][2]) / 2) - 0.0062;
        const shape = { pts: drape, ws, poly, d, seed: 61 };
        return { d, kind: 'drape', draw(ctx) {
          SE.Paint.rim(ctx, F.pathOf([poly]), col(o.col, 0.85), rimC, ox, oy, ra);
          ctx.save(); F.pathOf([poly])(ctx); ctx.clip(); ctx.translate(-ox, -oy); F.pathOf([poly])(ctx); ctx.clip(); ctx.translate(ox, oy);
          K.form(ctx, shape, o.col, { darkA: 0.6, lightA: 0.2, light: 1.08, streaks: false });
          ctx.restore(); ctx.globalAlpha = 1;
        } };
      };
      /* the hood: a crown behind the head, peaked at the back, a little bigger than the head */
      PK.hoodShell = (c) => {
        const fh = S.fh;
        const hc = pr(S.head), kH = hc[3];
        const back = pr(V.madd(V.madd(S.head, fh.F, -B.headW * 0.9), fh.U, B.headR * 0.55));
        const peak = pr(V.madd(V.madd(S.head, fh.F, -B.headW * 1.45), fh.U, -B.headR * 0.1));
        const nk = pr(V.madd(V.madd(S.neck, fh.F, -0.02 * H), fh.U, -0.01 * H));
        const rx = B.headW * kH * 1.32, ry = B.headR * kH * 1.22;
        const hu = pr(V.madd(S.head, fh.U, B.headR));
        const ang = Math.atan2(hu[0] - hc[0], -(hu[1] - hc[1]));
        const shell = F.ellipsePts(hc[0] + (back[0] - hc[0]) * 0.18, hc[1] + (back[1] - hc[1]) * 0.18 - ry * 0.05, rx, ry, ang, 22);
        const tail = [[back[0], back[1]], [peak[0], peak[1]], [nk[0], nk[1]]];
        return { d: hc[2] - 0.0135 + 0.006, kind: 'hood', draw(ctx) {
          const path = F.pathOf([F.chaikin(FILM.hull(shell.concat(tail)), 1)]);
          SE.Paint.rim(ctx, path, col(c, 0.9), rimC, ox * 1.1, oy * 1.1, ra);
          ctx.save(); path(ctx); ctx.clip();
          ctx.fillStyle = col(c, 0.6); ctx.globalAlpha = 0.6;
          ctx.beginPath(); ctx.ellipse(hc[0] - lx * rx * 0.3, hc[1] - ly * ry * 0.3 + ry * 0.2, rx * 0.95, ry * 0.9, 0, 0, TAU); ctx.fill();
          ctx.restore(); ctx.globalAlpha = 1;
        } };
      };
      /* a hat over the head: 'cap' (a soft felt cap), 'turban' (wound cloth), 'brim' (a wide straw brim) */
      PK.hat = (kind, c, o) => {
        o = o || {};
        const fh = S.fh;
        const hc = pr(S.head), kH = hc[3];
        const hu = pr(V.madd(S.head, fh.U, B.headR));
        const ang = Math.atan2(hu[0] - hc[0], -(hu[1] - hc[1]));
        const cx = hc[0] + (hu[0] - hc[0]) * 0.55, cy = hc[1] + (hu[1] - hc[1]) * 0.55;
        const rx = B.headW * kH, ry = B.headR * kH;
        return { d: hc[2] - 0.016, kind: 'hat', draw(ctx) {
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
          const shape = (cc) => {
            cc.beginPath();
            if (kind === 'turban') { cc.ellipse(0, -ry * 0.08, rx * 1.18, ry * 0.68, 0, 0, TAU); }
            else if (kind === 'brim') { cc.ellipse(0, ry * 0.05, rx * 2.1, ry * 0.3, 0, 0, TAU); cc.moveTo(rx * 0.8, 0); cc.ellipse(0, -ry * 0.2, rx * 0.85, ry * 0.55, 0, 0, TAU); }
            else { cc.moveTo(-rx * 1.05, ry * 0.2); cc.quadraticCurveTo(-rx * 1.1, -ry * 0.75, 0, -ry * 0.82); cc.quadraticCurveTo(rx * 1.15, -ry * 0.7, rx * 1.05, ry * 0.2); cc.closePath(); }
          };
          const rox = ox * Math.cos(-ang) - oy * Math.sin(-ang), roy = ox * Math.sin(-ang) + oy * Math.cos(-ang);
          SE.Paint.rim(ctx, shape, col(c, 0.95), rimC, rox, roy, ra);
          ctx.save(); shape(ctx); ctx.clip();
          if (kind === 'turban') {
            ctx.strokeStyle = col(c, 0.55); ctx.lineWidth = Math.max(0.6, ry * 0.12); ctx.globalAlpha = 0.6;
            for (const k of [-0.35, 0.0, 0.3]) { ctx.beginPath(); ctx.moveTo(-rx * 1.2, ry * (k + 0.25)); ctx.quadraticCurveTo(0, ry * (k - 0.25), rx * 1.2, ry * (k + 0.05)); ctx.stroke(); }
          } else {
            ctx.fillStyle = col(c, 0.6); ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.ellipse(0, ry * 0.15, rx * 1.3, ry * 0.25, 0, 0, TAU); ctx.fill();
          }
          if (o.band) { ctx.globalAlpha = 0.9; ctx.fillStyle = col(o.band, 0.9); ctx.fillRect(-rx * 1.2, ry * 0.02, rx * 2.4, ry * 0.16); }
          ctx.restore(); ctx.restore(); ctx.globalAlpha = 1;
        } };
      };
      return PK;
    },
  });
})();
