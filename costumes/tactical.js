/* ============================================================================
   COSTUME: tactical  -  fatigues, a plate carrier with pouches, a helmet or a cap,
   boots and gloves, in three schemes: desert, woodland and black.
   ----------------------------------------------------------------------------
   Painted like the space suit (costumes/_cloth.js): every limb and the torso carry
   a backlit form in three values, folds at the knees, elbows and waist, and soft
   camouflage patches under the shading (none for black). The carrier is a band
   round the chest with faceted front and back plates, three magazine pouches and a
   radio pouch; shoulder straps; a belt with pouches; knee pads; boot tops; glove cuffs.
   The head hook paints the face under a helmet (a cut-away dome with a cover seam,
   a night-vision mount and a chin strap) or a cap with a bill.
   look options (all optional; the scheme fills in the rest):
     camo:     'desert' | 'woodland' | 'black'
     headgear: 'helmet' | 'cap' | 'none'
     top, legs (fatigues), vest (carrier), pouch, helmet (helmet or cap colour),
     feet (boots), skin (gloves), face (skin of the face), hair, patches: [3 colours] | null
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css } = SE;
  const V = SE.FIG.V;
  const TAU = Math.PI * 2;

  const SCHEMES = {
    desert: { top: '#9a8462', legs: '#927e5e', vest: '#7c6a4e', pouch: '#706048', helmet: '#86724f', feet: '#4e4034', skin: '#4a4034', patches: ['#76624a', '#a89474', '#5c4c3a'] },
    woodland: { top: '#566046', legs: '#505a42', vest: '#464e3a', pouch: '#4e5640', helmet: '#465040', feet: '#2a2624', skin: '#2c2a26', patches: ['#343c2c', '#6a5e44', '#242220'] },
    black: { top: '#2c2c30', legs: '#2a2a2e', vest: '#1e1e22', pouch: '#26262a', helmet: '#222226', feet: '#1a1a1c', skin: '#1e1e20', patches: null },
  };

  LIB.registerCostume('tactical', {
    label: 'Tactical gear',
    about: 'Fatigues, a plate carrier with pouches, a helmet or a cap, boots and gloves; schemes desert, woodland, black (look.camo).',
    deps: { costumes: ['_cloth'] },
    look: { camo: 'desert', headgear: 'helmet', sleeves: 'long', hairStyle: 'short', hair: '#1c1612', face: '#8a5a40', skirt: null, belt: null, rimK: 1.0 },
    /* a little bulk: the carrier on the chest, boots, gloves. The scheme's colours go under the
       actor's own look here (the costume look cannot depend on look.camo, the actor's look can) */
    body(B, o) {
      if (o) {
        const lk = o.look || {}, sc = SCHEMES[lk.camo || 'desert'] || SCHEMES.desert;
        o.look = Object.assign({}, sc, lk);
      }
      const k = (f, m) => { B[f] *= m; };
      k('wThigh', 1.08); k('wKnee', 1.12); k('wCalf', 1.06); k('wAnkle', 1.3);
      k('wArm', 1.06); k('wElbow', 1.08); k('wWrist', 1.12); k('wHand', 1.12);
      k('tChestA', 1.1); k('tChestB', 1.22); k('tShA', 1.04); k('tShB', 1.12); k('tWaistA', 1.05); k('tWaistB', 1.1);
      k('heel', 1.15); k('toe', 1.08); k('ankleH', 1.12);
    },
    motion: { springHz: 3.0, move: { arms: 0.8 } },
    catalog: { set: 'desert-dusk' },

    parts(F) {
      const K = LIB.costumes._cloth.kit(F);
      const { S, look, pr, H, L } = F;
      const out = [];
      const fc = S.fc;
      const patches = look.patches;
      /* soft camouflage patches inside a shape (painted under the shading) */
      const camo = (ctx, shape, seed, n) => {
        if (!patches) return;
        const P = shape.pts, ws = shape.ws, m = P.length;
        for (let i = 0; i < n; i++) {
          const h1 = SE.noise1(seed * 3.7 + i * 1.91), h2 = SE.noise1(seed * 5.3 + i * 2.73), h3 = SE.noise1(seed * 1.3 + i * 4.1);
          const u = h1 * (m - 1), j = Math.min(Math.floor(u), m - 2), f = u - j;
          const x = lerp(P[j][0], P[j + 1][0], f), y = lerp(P[j][1], P[j + 1][1], f), w = lerp(ws[j], ws[j + 1], f);
          const tx = P[j + 1][0] - P[j][0], ty = P[j + 1][1] - P[j][1], tl = Math.hypot(tx, ty) || 1;
          const off = (h2 - 0.5) * 1.4 * w;
          ctx.fillStyle = css(L.shade(patches[i % 3], 1.0)); ctx.globalAlpha = 0.5;
          ctx.beginPath(); ctx.ellipse(x - ty / tl * off, y + tx / tl * off, w * lerp(0.35, 0.7, h3), w * lerp(0.2, 0.4, h2), Math.atan2(ty, tx) + (h3 - 0.5), 0, TAU); ctx.fill();
        }
        ctx.globalAlpha = 1;
      };
      /* the torso: camo, form, the carrier band, the belt, the waist folds */
      const tor = K.torso();
      out.push(K.part(tor, tor.d - 0.0004, (ctx) => {
        camo(ctx, tor, 31, 5);
        K.form(ctx, tor, look.top, { darkA: 0.75, light: 1.08, lightA: 0.38 });
        K.creases(ctx, tor, 1, 2, look.top, { spacing: 0.3, len: 0.7, sag: 0.16, darkA: 0.45, litA: 0.3 });
        K.ring(ctx, tor, 1.5, 3.05, look.vest, { k: 0.9, rim: 0.5, wk: 1.1 });
        K.ring(ctx, tor, 0.72, 0.98, SE.mix(SE.hex(look.vest), [0.1, 0.1, 0.1], 0.4), { k: 0.85, rim: 0.4, wk: 1.07 });
      }));
      // the plates: faceted boxes front and back (the far one mostly hidden by the body)
      const frontC = V.madd(V.madd(S.chest, fc.F, 0.07 * H), fc.U, -0.035 * H);
      const backC = V.madd(V.madd(S.chest, fc.F, -0.08 * H), fc.U, -0.02 * H);
      const facing = pr(frontC)[2] < pr(S.chest)[2];
      if (facing) {
        // three magazine pouches across the front, a smaller one above
        for (const s of [-0.055, 0, 0.055]) {
          const c = V.madd(V.madd(frontC, fc.R, s * H), V.madd([0, 0, 0], fc.F, 0.028 * H), 1);
          const cc = V.madd(c, fc.U, -0.055 * H);
          out.push(K.box(cc, fc.R, fc.U, fc.F, 0.022 * H, 0.036 * H, 0.014 * H, look.pouch, { kind: 'pouch', dBias: -0.004, rim: 0.4 }));
        }
        const ad = V.madd(V.madd(frontC, fc.F, 0.03 * H), fc.U, 0.04 * H);
        out.push(K.box(ad, fc.R, fc.U, fc.F, 0.045 * H, 0.02 * H, 0.011 * H, look.pouch, { kind: 'pouch', dBias: -0.004, rim: 0.4 }));
      }
      // a radio pouch on the left side, an antenna
      const rad = V.madd(V.madd(V.madd(S.chest, fc.R, -0.12 * H), fc.U, -0.02 * H), fc.F, -0.02 * H);
      out.push(K.box(rad, fc.R, fc.U, fc.F, 0.018 * H, 0.045 * H, 0.026 * H, look.pouch, { kind: 'pouch', dBias: -0.001, rim: 0.4 }));
      // shoulder straps: from the front plate over the shoulder to the back plate
      for (const sd of [-1, 1]) {
        const sh = sd < 0 ? S.shL : S.shR;
        const a = pr(V.madd(V.madd(frontC, fc.R, sd * 0.06 * H), fc.U, 0.1 * H)), b = pr(V.madd(sh, fc.U, 0.012 * H)), c = pr(V.madd(V.madd(backC, fc.R, sd * 0.06 * H), fc.U, 0.11 * H));
        const strap = F.chaikin(F.ribbon([a, b, c], [0.018 * H * a[3], 0.02 * H * b[3], 0.018 * H * c[3]], 0.4, 0.4), 1);
        out.push({ d: Math.min(a[2], b[2]) - 0.0015, kind: 'strap', draw(ctx) { SE.Paint.rim(ctx, F.pathOf([strap]), css(L.shade(look.vest, 0.85)), F.rimC, F.ox, F.oy, F.ra * 0.6); } });
      }
      // belt pouches at the hips
      for (const sd of [-1, 1]) {
        const bp = V.madd(V.madd(V.madd(S.pel, fc.R, sd * 0.1 * H), fc.U, 0.03 * H), fc.F, 0.01 * H);
        out.push(K.box(bp, fc.R, fc.U, fc.F, 0.02 * H, 0.028 * H, 0.026 * H, look.pouch, { kind: 'pouch', dBias: -0.001, rim: 0.4 }));
      }
      // legs: camo, form, folds at the knee and the hip, knee pads, boot tops
      for (let i = 0; i < 2; i++) {
        const lg = K.limb('leg', i);
        out.push(K.part(lg, lg.d - 0.0004, (ctx) => {
          camo(ctx, lg, 11 + i * 7, 5);
          K.form(ctx, lg, look.legs, { light: 1.08, lightA: 0.38 });
          K.creases(ctx, lg, 2, 2, look.legs, { spacing: 0.5, sag: 0.3 });
          K.creases(ctx, lg, 0, 2, look.legs, { spacing: 0.45, shift: 0.8, len: 0.6, sag: 0.25, darkA: 0.4, litA: 0.3 });
          K.ring(ctx, lg, 1.15, 1.45, look.legs, { k: 0.8, rim: 0.3, wk: 1.12 });   // a cargo pocket's flap
          K.ring(ctx, lg, 1.88, 2.28, '#2e2c2a', { k: 0.9, rim: 0.6, wk: 1.14 });    // the knee pad
          K.ring(ctx, lg, 3.35, 4.0, look.feet, { k: 0.95, rim: 0.5, wk: 1.08 });     // the boot top
        }));
        // arms: camo, form, folds at the elbow, the glove cuff
        const am = K.limb('arm', i);
        out.push(K.part(am, am.d - 0.0004, (ctx) => {
          camo(ctx, am, 21 + i * 5, 4);
          K.form(ctx, am, look.top, { light: 1.08, lightA: 0.38 });
          K.creases(ctx, am, 2, 2, look.top, { spacing: 0.5, sag: 0.28 });
          K.ring(ctx, am, 2.72, 3.0, look.skin, { k: 0.9, rim: 0.6, wk: 1.05 });
        }));
      }
      return out;
    },

    /* the head: the face under a helmet or a cap */
    head(ctx, P, h) {
      const F = P.kit, { S, B, look, pr, H, cam, col, rimC, ox, oy, ra, L } = F;
      const fh = S.fh;
      const rl = Math.hypot(ox, oy) || 1, lx = ox / rl, ly = oy / rl;
      const toCam = V.norm(V.sub([cam.x, cam.y, cam.z], S.head));
      const front = V.dot(fh.F, toCam);
      const headPath = F.pathOf([F.ellipsePts(h.hc[0], h.hc[1], h.rx, h.ry, h.ang, 24)]);
      // the head: hair and nape at the back, the face where it turns toward us
      SE.Paint.rim(ctx, headPath, col(look.hair), rimC, ox, oy, ra);
      const fv = smooth(-0.45, 0.2, front);
      if (fv > 0.01) {
        const fo = pr(V.madd(S.head, fh.F, B.headW)), dn = pr(V.madd(S.head, fh.U, -B.headR * 0.25));
        const cx = h.hc[0] + (fo[0] - h.hc[0]) * 0.55 + (dn[0] - h.hc[0]) * 0.6, cy = h.hc[1] + (fo[1] - h.hc[1]) * 0.55 + (dn[1] - h.hc[1]) * 0.6;
        ctx.save(); headPath(ctx); ctx.clip(); ctx.translate(-ox, -oy);
        ctx.fillStyle = col(look.face); ctx.globalAlpha = clamp(fv * 1.6, 0, 1);
        F.pathOf([F.ellipsePts(cx, cy, h.rx * (0.62 + 0.25 * fv), h.ry * 0.8, h.ang, 20)])(ctx); ctx.fill();
        ctx.restore(); ctx.globalAlpha = 1;
      }
      const side = Math.hypot(pr(V.madd(S.head, fh.F, B.headW))[0] - h.hc[0], pr(V.madd(S.head, fh.F, B.headW))[1] - h.hc[1]) / Math.max(h.rx, 1e-3);
      if (side > 0.35 && fv > 0.05) {   // nose and jaw in profile
        const nb = pr(V.madd(V.madd(S.head, fh.F, B.headW * 1.1), fh.U, -B.headR * 0.12));
        const ch = pr(V.madd(V.madd(S.head, fh.F, B.headW * 0.78), fh.U, -B.headR * 0.72));
        const nt = pr(V.madd(V.madd(S.head, fh.F, B.headW * 0.86), fh.U, B.headR * 0.12));
        const nm = pr(V.madd(V.madd(S.head, fh.F, B.headW * 0.86), fh.U, -B.headR * 0.32));
        const poly = [[nt[0], nt[1]], [nb[0], nb[1]], [nm[0], nm[1]], [ch[0], ch[1]], [h.hc[0] + (ch[0] - h.hc[0]) * 0.4, h.hc[1] + (ch[1] - h.hc[1]) * 0.6]];
        SE.Paint.rim(ctx, F.pathOf([F.chaikin(poly, 1)]), col(look.face), rimC, ox, oy, ra * 0.9);
      }
      const gear = look.headgear || 'helmet';
      if (gear === 'none') return;
      /* a dome over the head: points on a sphere above a rim line that dips at the back and sides */
      const helmet = gear === 'helmet';
      const R = (helmet ? 1.28 : 1.1) * B.headW;
      const c3 = V.madd(V.madd(S.head, fh.U, (helmet ? 0.2 : 0.3) * B.headR), fh.F, -0.03 * B.headW);
      const dome = [];
      for (let i = 0; i < 18; i++) {
        const a = i / 18 * TAU;
        const rimEl = helmet ? lerp(0.02, -0.28, (1 - Math.cos(a)) / 2) : lerp(0.18, 0.02, (1 - Math.cos(a)) / 2);
        for (const e of [rimEl, lerp(rimEl, 1.2, 0.35), lerp(rimEl, 1.2, 0.7), 1.45]) {
          const ce = Math.cos(e), se = Math.sin(e);
          const d = V.add(V.add(V.mul(fh.F, ce * Math.cos(a)), V.mul(fh.R, ce * Math.sin(a))), V.mul(fh.U, se));
          dome.push(pr(V.madd(c3, d, R * (helmet ? lerp(1.0, 0.94, Math.max(se, 0)) : 1))));
        }
      }
      // the cap's bill: a flattened tongue out in front, a little down
      let bill = null;
      if (!helmet) {
        bill = [];
        for (let i = -4; i <= 4; i++) {
          const a = i / 4 * 1.05, d = V.add(V.mul(fh.F, Math.cos(a)), V.mul(fh.R, Math.sin(a)));
          bill.push(pr(V.madd(V.madd(c3, d, R * 0.98), fh.U, 0.04 * B.headR)));
          bill.push(pr(V.madd(V.madd(V.madd(c3, d, R * 0.98), fh.F, 0.055 * H * Math.cos(a * 0.8)), fh.U, -0.01 * H)));
        }
      }
      const hull = F.chaikin(FILM.hull(dome), 1);
      const hp = F.pathOf([hull]);
      const gc = look.helmet;
      if (bill && front > -0.3) {   // the bill behind the crown when it points away; in front otherwise
        const bp = F.pathOf([F.chaikin(FILM.hull(bill), 1)]);
        SE.Paint.rim(ctx, bp, col(gc, 0.75), rimC, ox, oy, ra * 0.8);
      }
      SE.Paint.rim(ctx, hp, col(gc, 0.95), rimC, ox * 1.1, oy * 1.1, ra);
      ctx.save(); hp(ctx); ctx.clip(); ctx.translate(-ox * 1.1, -oy * 1.1); hp(ctx); ctx.clip(); ctx.translate(ox * 1.1, oy * 1.1);
      const cc = pr(c3), rr = R * cc[3];
      // a shadow plane down the side away from the light, a sky-lit crown
      ctx.fillStyle = col(gc, 0.62); ctx.globalAlpha = 0.8;
      ctx.beginPath(); ctx.arc(cc[0], cc[1], rr * 1.4, 0, TAU); ctx.arc(cc[0] - lx * rr * 0.42, cc[1] - ly * rr * 0.42, rr * 1.05, 0, TAU, true); ctx.fill();
      ctx.fillStyle = css(mix(L.shade(gc, 1.3), L.upper, 0.3)); ctx.globalAlpha = 0.5;
      const top = pr(V.madd(c3, fh.U, R * 0.9));
      ctx.beginPath(); ctx.ellipse(top[0] + lx * rr * 0.1, top[1] + rr * 0.1, rr * 0.6, rr * 0.28, h.ang, 0, TAU); ctx.fill();
      ctx.globalAlpha = 1;
      // the cover's seam over the crown, the rail, the mount at the front
      ctx.strokeStyle = col(gc, 0.6); ctx.lineWidth = Math.max(0.6, 0.006 * H * cc[3]); ctx.globalAlpha = 0.6; ctx.lineCap = 'round';
      ctx.beginPath();
      for (let i = 0; i <= 8; i++) { const e = lerp(-0.1, Math.PI + 0.1, i / 8); const d = V.add(V.mul(fh.F, Math.cos(e)), V.mul(fh.U, Math.sin(e))); const q = pr(V.madd(c3, d, R * 1.0)); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }
      ctx.stroke(); ctx.globalAlpha = 1;
      if (helmet && front > -0.2) {
        const m0 = pr(V.madd(V.madd(c3, fh.F, R * 0.98), fh.U, R * 0.05));
        ctx.fillStyle = col('#2a2a2c', 0.8); ctx.beginPath(); ctx.ellipse(m0[0], m0[1], rr * 0.2, rr * 0.13, h.ang, 0, TAU); ctx.fill();
      }
      ctx.restore();
      if (bill && front <= -0.3) { const bp = F.pathOf([F.chaikin(FILM.hull(bill), 1)]); SE.Paint.rim(ctx, bp, col(gc, 0.75), rimC, ox, oy, ra * 0.8); }
      // the chin strap, seen from the front and the side
      if (helmet && front > -0.4) {
        for (const sd of [-1, 1]) {
          const a = pr(V.madd(V.madd(c3, fh.R, sd * R * 0.92), fh.U, -R * 0.18)), b = pr(V.madd(V.madd(S.head, fh.F, B.headW * 0.55), fh.U, -B.headR * 0.85));
          ctx.strokeStyle = col('#2a2622', 0.8); ctx.lineWidth = Math.max(0.6, 0.006 * H * cc[3]); ctx.globalAlpha = 0.85;
          ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.globalAlpha = 1;
        }
      }
    },
    shadow(seg, S, B) {
      seg([V.madd(S.chest, S.fc.F, -0.08 * B.H), V.madd(S.chest, S.fc.F, 0.08 * B.H)], 0.2 * B.H);
      seg([S.neck, V.madd(S.head, S.fh.U, 0.05 * B.H)], 0.16 * B.H);
    },
  });
})();
