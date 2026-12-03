/* ============================================================================
   COSTUME: winter  -  a quilted parka with the hood up and a fur ruff round the
   face, snow trousers, big boots, goggles and mittens.
   ----------------------------------------------------------------------------
   Painted with costumes/_cloth.js: backlit forms in three values; the parka's quilted
   channels as soft folds round the body and the sleeves; a parka skirt below the hips
   (the core's tunic); bulky trouser folds at the knee; boot tops and mitten cuffs.
   The head hook paints the hood over the head, the face deep in the opening, goggles
   with a cold glint, and the ruff as tufts of fur whose tips catch the rim light.
   look options: parka (coat), legs (trousers), feet (boots), skin (mittens), fur (ruff),
     goggles (lens tint), face (skin of the face), hood: true | false (false: a knit cap)
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css } = SE;
  const V = SE.FIG.V;
  const TAU = Math.PI * 2;

  LIB.registerCostume('winter', {
    label: 'Winter gear',
    about: 'A quilted parka with a fur-lined hood, snow trousers, boots, goggles and mittens.',
    deps: { costumes: ['_cloth'] },
    look: { parka: '#4e5c6c', top: '#4e5c6c', legs: '#34363e', feet: '#2a2420', skin: '#3a3030', fur: '#a0907c', goggles: '#d89a48', face: '#7a5038',
      sleeves: 'long', hairStyle: 'short', hair: '#1c1612', skirt: 'tunic', belt: null, hood: true, rimK: 1.0 },
    body(B, o) {
      if (o && o.look && o.look.parka && !o.look.top) o.look = Object.assign({}, o.look, { top: o.look.parka, skirtCol: o.look.parka });
      const k = (f, m) => { B[f] *= m; };
      k('wThigh', 1.22); k('wKnee', 1.3); k('wCalf', 1.22); k('wAnkle', 1.7);
      k('wArm', 1.32); k('wElbow', 1.32); k('wWrist', 1.4); k('wHand', 1.4);
      k('tHipA', 1.22); k('tHipB', 1.25); k('tWaistA', 1.3); k('tWaistB', 1.35); k('tChestA', 1.25); k('tChestB', 1.35); k('tShA', 1.15); k('tShB', 1.3); k('tNeck', 1.9);
      k('heel', 1.3); k('toe', 1.18); k('ball', 1.1); k('ankleH', 1.2);
      k('stanceHalf', 1.1);
    },
    motion: { springHz: 2.7, springZeta: 0.7, move: { arms: 0.6, width: 1.08 } },
    catalog: { set: 'pass-night' },

    parts(F) {
      const K = LIB.costumes._cloth.kit(F);
      const { S, look, pr, H } = F;
      const out = [];
      const coat = look.parka || look.top;
      const tor = K.torso();
      out.push(K.part(tor, tor.d - 0.0004, (ctx) => {
        K.form(ctx, tor, coat, { darkA: 0.75, light: 1.12, lightA: 0.45 });
        K.creases(ctx, tor, 1, 3, coat, { spacing: 0.55, len: 0.95, sag: 0.12, darkA: 0.5, litA: 0.35 });   // quilted channels
        K.creases(ctx, tor, 3, 2, coat, { spacing: 0.5, len: 0.9, sag: 0.1, darkA: 0.45, litA: 0.3 });
      }));
      for (let i = 0; i < 2; i++) {
        const lg = K.limb('leg', i);
        out.push(K.part(lg, lg.d - 0.0004, (ctx) => {
          K.form(ctx, lg, look.legs, { light: 1.1, lightA: 0.42 });
          K.creases(ctx, lg, 2, 3, look.legs, { spacing: 0.45, sag: 0.32 });
          K.creases(ctx, lg, 3, 2, look.legs, { spacing: 0.5, len: 0.8, sag: 0.3, darkA: 0.4, litA: 0.25 });
          K.ring(ctx, lg, 3.25, 4.0, look.feet, { k: 0.95, rim: 0.55, wk: 1.12 });   // the boot shaft
          K.ring(ctx, lg, 3.25, 3.4, '#5a5048', { k: 0.9, rim: 0.4, wk: 1.16 });     // its padded collar
        }));
        const am = K.limb('arm', i);
        out.push(K.part(am, am.d - 0.0004, (ctx) => {
          K.form(ctx, am, coat, { light: 1.12, lightA: 0.45 });
          K.creases(ctx, am, 1, 2, coat, { spacing: 0.6, sag: 0.25, darkA: 0.45, litA: 0.3 });
          K.creases(ctx, am, 2, 2, coat, { spacing: 0.5, sag: 0.3 });
          K.ring(ctx, am, 2.6, 3.0, look.skin, { k: 0.9, rim: 0.6, wk: 1.08 });      // the mitten cuff
        }));
      }
      return out;
    },

    head(ctx, P, h) {
      const F = P.kit, { S, B, look, pr, H, cam, col, rimC, ox, oy, ra, L } = F;
      const fh = S.fh;
      const rl = Math.hypot(ox, oy) || 1, lx = ox / rl, ly = oy / rl;
      const toCam = V.norm(V.sub([cam.x, cam.y, cam.z], S.head));
      const front = V.dot(fh.F, toCam);
      const coat = look.parka || look.top;
      const hooded = look.hood !== false;
      // the hood (or a knit cap): a dome round the head that comes down the back and the sides
      const R = (hooded ? 1.42 : 1.12) * B.headW;
      const c3 = V.madd(V.madd(S.head, fh.U, (hooded ? 0.05 : 0.25) * B.headR), fh.F, (hooded ? -0.1 : -0.03) * B.headW);
      const dome = [];
      for (let i = 0; i < 20; i++) {
        const a = i / 20 * TAU, back = (1 - Math.cos(a)) / 2;
        const e0 = hooded ? lerp(-0.25, -0.95, back) : lerp(0.15, -0.05, back);
        for (const e of [e0, lerp(e0, 1.3, 0.4), lerp(e0, 1.3, 0.75), 1.5]) {
          const ce = Math.cos(e), se = Math.sin(e);
          const d = V.add(V.add(V.mul(fh.F, ce * Math.cos(a) * (hooded ? 0.92 : 1)), V.mul(fh.R, ce * Math.sin(a))), V.mul(fh.U, se));
          dome.push(pr(V.madd(c3, d, R)));
        }
      }
      const hull = F.chaikin(FILM.hull(dome), 1), hp = F.pathOf([hull]);
      SE.Paint.rim(ctx, hp, col(hooded ? coat : '#3a3a44', 0.95), rimC, ox * 1.1, oy * 1.1, ra);
      const cc = pr(c3), rr = R * cc[3];
      ctx.save(); hp(ctx); ctx.clip(); ctx.translate(-ox * 1.1, -oy * 1.1); hp(ctx); ctx.clip(); ctx.translate(ox * 1.1, oy * 1.1);
      ctx.fillStyle = col(hooded ? coat : '#3a3a44', 0.6); ctx.globalAlpha = 0.8;
      ctx.beginPath(); ctx.arc(cc[0], cc[1], rr * 1.5, 0, TAU); ctx.arc(cc[0] - lx * rr * 0.4, cc[1] - ly * rr * 0.4, rr * 1.08, 0, TAU, true); ctx.fill();
      ctx.fillStyle = css(mix(L.shade(hooded ? coat : '#3a3a44', 1.3), L.upper, 0.3)); ctx.globalAlpha = 0.45;
      const top = pr(V.madd(c3, fh.U, R * 0.85));
      ctx.beginPath(); ctx.ellipse(top[0], top[1] + rr * 0.12, rr * 0.55, rr * 0.25, h.ang, 0, TAU); ctx.fill();
      ctx.globalAlpha = 1;
      // a seam down the middle of the hood
      ctx.strokeStyle = col(coat, 0.55); ctx.lineWidth = Math.max(0.6, 0.006 * H * cc[3]); ctx.globalAlpha = 0.55; ctx.lineCap = 'round';
      ctx.beginPath(); for (let i = 0; i <= 8; i++) { const e = lerp(0.2, Math.PI - 0.1, i / 8); const d = V.add(V.mul(fh.F, Math.cos(e)), V.mul(fh.U, Math.sin(e))); const q = pr(V.madd(c3, d, R)); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); } ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.restore();
      // the face opening: the face in shadow, goggles, the fur ruff round it
      const vis = smooth(-0.35, 0.15, front);
      const oc = V.madd(V.madd(c3, fh.F, R * 0.86), fh.U, -0.18 * B.headR);
      const ring = [];
      for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; ring.push(V.madd(V.madd(oc, fh.R, Math.cos(a) * B.headW * 0.78), fh.U, Math.sin(a) * B.headR * 0.95)); }
      const rp = ring.map(pr);
      if (vis > 0.02) {
        ctx.globalAlpha = clamp(vis * 1.5, 0, 1);
        const op = F.pathOf([F.chaikin(rp, 1)]);
        ctx.fillStyle = col(look.face, 0.7); op(ctx); ctx.fill();
        ctx.save(); op(ctx); ctx.clip();
        // goggles: a strap-wide band, two dark lenses holding a cold reflection of the sky
        const gA = pr(V.madd(V.madd(oc, fh.R, -B.headW * 0.62), fh.U, 0.2 * B.headR)), gB = pr(V.madd(V.madd(oc, fh.R, B.headW * 0.62), fh.U, 0.2 * B.headR));
        const gw = 0.36 * B.headR * cc[3];
        ctx.lineCap = 'round'; ctx.strokeStyle = col('#1a1a1e', 0.9); ctx.lineWidth = gw * 1.25;
        ctx.beginPath(); ctx.moveTo(gA[0], gA[1]); ctx.lineTo(gB[0], gB[1]); ctx.stroke();
        const lc = SE.hex(look.goggles);
        const gg = ctx.createLinearGradient(0, gA[1] - gw, 0, gA[1] + gw);
        gg.addColorStop(0, css(mix(SE.scale(lc, 0.25), L.upper, 0.5))); gg.addColorStop(0.5, css(SE.scale(lc, 0.55))); gg.addColorStop(1, css(SE.scale(lc, 0.2)));
        ctx.strokeStyle = gg; ctx.lineWidth = gw * 0.8;
        ctx.beginPath(); ctx.moveTo(gA[0] + (gB[0] - gA[0]) * 0.08, gA[1] + (gB[1] - gA[1]) * 0.08); ctx.lineTo(gB[0] - (gB[0] - gA[0]) * 0.08, gB[1] - (gB[1] - gA[1]) * 0.08); ctx.stroke();
        // the glint toward the light
        const gx = (gA[0] + gB[0]) / 2 + lx * (gB[0] - gA[0]) * 0.3, gy = (gA[1] + gB[1]) / 2 - gw * 0.2;
        ctx.fillStyle = css(mix(L.rim, [1, 1, 1], 0.4), 0.8); ctx.beginPath(); ctx.ellipse(gx, gy, Math.max(0.8, gw * 0.35), Math.max(0.5, gw * 0.14), 0, 0, TAU); ctx.fill();
        ctx.restore(); ctx.globalAlpha = 1;
      }
      if (hooded) {
        // the ruff: tufts of fur round the opening, darker at the root, their tips catching the light
        const fur = look.fur, n = rp.length;
        const cen = pr(oc);
        const k = cc[3];
        const tuft = (i, len, w, colr, alpha) => {
          const p = rp[i], dx = p[0] - cen[0], dy = p[1] - cen[1], dl = Math.hypot(dx, dy) || 1;
          const wob = SE.noise1(i * 1.7 + 3.1) - 0.5;
          const q = [p[0] + dx / dl * len * (0.8 + 0.5 * SE.noise1(i * 2.3)) + wob * len * 0.6, p[1] + dy / dl * len * (0.8 + 0.5 * SE.noise1(i * 2.3)) + wob * len * 0.3];
          ctx.globalAlpha = alpha; ctx.fillStyle = colr;
          SE.Paint.taper(ctx, [[p[0] - dx / dl * len * 0.3, p[1] - dy / dl * len * 0.3], [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], q], w, w * 0.15);
        };
        const len = 0.05 * H * k, w = Math.max(1, 0.03 * H * k);
        const fv = clamp(0.35 + vis, 0, 1);
        for (let i = 0; i < n; i++) tuft(i, len, w, col(fur, 0.8), fv);
        for (let i = 0; i < n; i += 1) {
          const p = rp[i], dx = p[0] - cen[0], dy = p[1] - cen[1], dl = Math.hypot(dx, dy) || 1;
          const facing = (dx / dl) * lx + (dy / dl) * ly;
          if (facing > 0.1) tuft(i, len * 0.8, w * 0.5, css(mix(L.rim, SE.hex(fur), 0.3)), fv * ra * facing);
        }
        ctx.globalAlpha = 1;
      }
    },
    shadow(seg, S, B) {
      seg([S.neck, V.madd(S.head, S.fh.U, 0.04 * B.H)], 0.2 * B.H);
      seg([S.pel, V.madd(S.pel, [0, -1, 0], 0.12 * B.H)], 0.24 * B.H);
    },
  });
})();
