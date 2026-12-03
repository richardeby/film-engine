/* ============================================================================
   COSTUME: space-suit  -  a bulky pressure suit: thick limbs, boots and gloves,
   a life-support backpack, joint bearings, a chest control unit, ID stripes, and
   a helmet whose gold visor hides the face completely.
   Space pass (space-lab, 2026-11-25): painted, not flat. Every limb and the torso
   carry a backlit form in three values (a shadow plane just inside the rim, the
   suit colour, a lighter fill plane on the far side), bellows folds at the knees
   and elbows, folds at the hips and waist, painted bearings, cuffs and boot tops;
   the backpack and chest unit are faceted boxes with lit, sky and shade planes;
   the helmet shell has a shadow plane and a sky-lit cap, and the visor holds a
   painted reflection: black sky over the sunlit ground behind the camera, the
   horizon line, and a highlight on the edge toward the light.
   Motion: heavier (slower, more damped springs, small arm swing, wide stance).
   On a low-gravity set (moon-surface) the set's lope applies on top.
   look options: top/legs (suit cloth), feet (boots), skin (gloves), stripe (ID
   colour on arms and legs, or null), visor (visor tint), pack (backpack colour).
   Uses the shared painter costumes/_cloth.js (deps).
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css } = SE;
  const V = SE.FIG.V;
  const TAU = Math.PI * 2;

  LIB.registerCostume('space-suit', {
    label: 'Space suit',
    about: 'Bulky pressure suit painted in planes: folds at the joints, a faceted backpack and chest unit, a helmet whose gold visor holds a painted reflection; heavy motion.',
    deps: { costumes: ['_cloth'] },
    look: { top: '#dedad2', legs: '#d8d4ca', feet: '#8a867e', skin: '#b4aea2', sleeves: 'long', hairStyle: 'bald', skirt: null, belt: null, stripe: '#b8402e', visor: '#c89a3c', pack: '#cfcac0', rimK: 1.0 },
    /* the suit adds bulk to the painted widths (the skeleton keeps the wearer's proportions) */
    body(B) {
      const k = (f, m) => { B[f] *= m; };
      k('wThigh', 1.32); k('wKnee', 1.7); k('wCalf', 1.42); k('wAnkle', 2.3);
      k('wArm', 1.38); k('wElbow', 1.65); k('wWrist', 1.9); k('wHand', 1.45);
      k('tHipA', 1.22); k('tHipB', 1.3); k('tWaistA', 1.3); k('tWaistB', 1.35); k('tChestA', 1.25); k('tChestB', 1.4); k('tShA', 1.18); k('tShB', 1.35); k('tNeck', 2.3);
      k('heel', 1.25); k('toe', 1.12); k('ball', 1.08); k('ankleH', 1.15);
      k('stanceHalf', 1.22);
    },
    motion: { springHz: 2.4, springZeta: 0.74, move: { arms: 0.5, width: 1.1, kick: 0.3 } },
    catalog: { set: 'moon-surface' },

    parts(F) {
      const K = LIB.costumes._cloth.kit(F);
      const { S, look, pr, H } = F;
      const out = [];
      const fc = S.fc;
      // the backpack: a faceted box on the back, with vents and a strap line
      const bc = V.madd(V.madd(S.chest, fc.F, -0.125 * H), fc.U, -0.01 * H);
      out.push(K.box(bc, fc.R, fc.U, fc.F, 0.125 * H, 0.17 * H, 0.06 * H, look.pack, { kind: 'pack', dBias: 0.001, round: 1, detail(ctx, g) {
        ctx.strokeStyle = css(F.L.shade('#3a3a40', 0.7)); ctx.globalAlpha = 0.55; ctx.lineWidth = Math.max(0.6, 0.006 * H * F.kC); ctx.lineCap = 'round';
        for (const u of [-0.4, -0.25, 0.3]) {
          const a = pr(V.madd(V.madd(V.madd(bc, fc.U, u * 0.17 * H), fc.R, -0.1 * H), fc.F, -0.06 * H)), b = pr(V.madd(V.madd(V.madd(bc, fc.U, u * 0.17 * H), fc.R, 0.1 * H), fc.F, -0.06 * H));
          ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
        }
        ctx.globalAlpha = 1;
      } }));
      // the chest control unit (only when the chest faces us)
      const cb = V.madd(V.madd(S.chest, fc.F, 0.085 * H), fc.U, -0.05 * H);
      if (pr(cb)[2] < pr(S.chest)[2]) out.push(K.box(cb, fc.R, fc.U, fc.F, 0.075 * H, 0.045 * H, 0.025 * H, '#76767c', { kind: 'chestbox', dBias: -0.004, rim: 0.6, detail(ctx) {
        // two painted dials
        for (const s of [-0.035, 0.03]) { const q = pr(V.madd(V.madd(cb, fc.F, 0.026 * H), fc.R, s * H)); ctx.fillStyle = css(mix(F.L.shade('#b84030', 1.3), F.L.rim, 0.2)); ctx.beginPath(); ctx.arc(q[0], q[1], Math.max(0.6, 0.009 * H * q[3]), 0, TAU); ctx.fill(); }
      } }));
      // the torso: form, the waist folds
      const tor = K.torso();
      out.push(K.part(tor, tor.d - 0.0004, (ctx) => {
        K.form(ctx, tor, look.top, { darkA: 0.7 });
        K.creases(ctx, tor, 1, 2, look.top, { spacing: 0.35, len: 0.75, sag: 0.18, darkA: 0.45, litA: 0.35 });
      }));
      // legs: stripe, form, bellows at the knee, folds at the hip, the boot top
      for (let i = 0; i < 2; i++) {
        const lg = K.limb('leg', i);
        out.push(K.part(lg, lg.d - 0.0004, (ctx) => {
          if (look.stripe) K.ring(ctx, lg, 0.62, 0.9, look.stripe, { k: 1.0, rim: 0, wk: 1.1 });
          K.form(ctx, lg, look.legs);
          K.creases(ctx, lg, 2, 3, look.legs, { spacing: 0.48, sag: 0.3 });
          K.creases(ctx, lg, 0, 2, look.legs, { spacing: 0.45, shift: 0.7, len: 0.65, sag: 0.25, darkA: 0.4, litA: 0.3 });
          K.ring(ctx, lg, 3.45, 3.62, '#9a968e', { k: 0.95, rim: 0.5 });
        }));
        // arms: shoulder bearing, stripe, form, bellows at the elbow, the glove cuff
        const am = K.limb('arm', i);
        out.push(K.part(am, am.d - 0.0004, (ctx) => {
          if (look.stripe) K.ring(ctx, am, 0.62, 0.92, look.stripe, { k: 1.0, rim: 0, wk: 1.1 });
          K.form(ctx, am, look.top);
          K.ring(ctx, am, 0.12, 0.3, '#9a9aa0', { k: 0.85, rim: 0.6 });
          K.creases(ctx, am, 2, 3, look.top, { spacing: 0.5, sag: 0.28 });
          K.ring(ctx, am, 2.72, 2.95, '#7c7c84', { k: 0.85, rim: 0.6 });
        }));
      }
      return out;
    },

    /* the helmet replaces the head: a painted shell, and a gold visor that holds a painted reflection */
    head(ctx, P, h) {
      const F = P.kit, { S, look, pr, H, cam, col, rimC, ox, oy, ra, L } = F;
      const fh = S.fh;
      const R = 0.1 * H;   // helmet radius: a bubble about 1.6x the head
      const c3 = V.madd(V.madd(S.head, fh.U, 0.012 * H), fh.F, 0.004 * H);
      const c = pr(c3), rr = R * c[3];
      const circle = (cx, cy, r2) => (cc) => { cc.beginPath(); cc.arc(cx, cy, r2, 0, TAU); };
      const rl = Math.hypot(ox, oy) || 1, lx = ox / rl, ly = oy / rl;
      // the neck bearing under the helmet
      const nr = pr(S.neck);
      ctx.fillStyle = col('#8c8c92', 0.85); ctx.beginPath(); ctx.ellipse(nr[0], nr[1], rr * 0.8, rr * 0.3, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = col('#8c8c92', 0.5); ctx.beginPath(); ctx.ellipse(nr[0], nr[1] + rr * 0.06, rr * 0.8, rr * 0.22, 0, 0, Math.PI); ctx.fill();
      // the shell: rim-lit; inside it a shadow plane just inside the rim and a sky-lit cap
      const shell = circle(c[0], c[1], rr);
      SE.Paint.rim(ctx, shell, col(look.top, 1.0), rimC, ox * 1.1, oy * 1.1, ra);
      ctx.save(); shell(ctx); ctx.clip(); ctx.translate(-ox * 1.1, -oy * 1.1); shell(ctx); ctx.clip(); ctx.translate(ox * 1.1, oy * 1.1);
      ctx.fillStyle = col(look.top, 0.62); ctx.globalAlpha = 0.85;
      ctx.beginPath(); ctx.arc(c[0], c[1], rr * 1.02, 0, TAU); ctx.arc(c[0] - lx * rr * 0.36, c[1] - ly * rr * 0.36, rr * 0.86, 0, TAU, true); ctx.fill();
      ctx.fillStyle = css(mix(L.shade(look.top, 1.3), L.upper, 0.3)); ctx.globalAlpha = 0.55;
      ctx.beginPath(); ctx.ellipse(c[0] + lx * rr * 0.1, c[1] - rr * 0.58, rr * 0.62, rr * 0.3, 0, 0, TAU); ctx.fill();
      ctx.globalAlpha = 1;
      // the visor: a spherical cap facing forward, slightly low; drawn where it faces the camera
      const toCam = V.norm(V.sub([cam.x, cam.y, cam.z], c3));
      const face = V.dot(fh.F, toCam);
      const vis = smooth(-0.62, -0.1, face);
      if (vis > 0.01) {
        const ax = V.norm(V.madd(fh.F, fh.U, -0.18));
        const pts = [];
        const halfW = 1.4, halfH = 0.78;
        for (let i = 0; i < 28; i++) {
          const a = i / 28 * TAU;
          const u = Math.cos(a) * halfW, v = Math.sin(a) * halfH * (Math.sin(a) > 0 ? 1.0 : 0.85);
          let d = V.norm(V.add(V.add(V.mul(ax, Math.cos(Math.hypot(u, v) * 0.85)), V.mul(fh.R, Math.sin(u * 0.85))), V.mul(fh.U, Math.sin(v * 0.85))));
          const q = V.madd(c3, d, R * 1.002);
          // points on the far side fold onto the silhouette
          const toC = V.norm(V.sub([cam.x, cam.y, cam.z], q));
          if (V.dot(d, toC) < 0) { const proj = V.sub(d, V.mul(toCam, V.dot(d, toCam))); d = V.norm(proj); }
          pts.push(pr(V.madd(c3, d, R * 1.002)));
        }
        const vpath = F.pathOf([F.chaikin(pts, 1)]);
        const vc = SE.hex(look.visor);
        const vcen = pr(V.madd(c3, ax, R));
        const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
        const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), vw = x1 - x0, vh = y1 - y0;
        ctx.globalAlpha = clamp(vis * 1.4, 0, 1);
        // the frame round the visor
        ctx.lineWidth = Math.max(0.8, 0.02 * H * c[3]); ctx.strokeStyle = col('#6c6c72', 0.75); vpath(ctx); ctx.stroke();
        ctx.save(); vpath(ctx); ctx.clip();
        const clear = look.visorClear && window.FACE && FACE.wants(look, h.ry, false, L) ? clamp(look.visorClear, 0, 1) : 0;   // [closeup-lab] a clear visor in a close-up shot
        if (clear > 0) {   // [closeup-lab] the face behind the visor (engine/face.js), then the reflection thinned over it
          FACE.draw(ctx, { S, B: F.B, look: Object.assign({}, look, { hairStyle: look.faceHair || 'crop', hair: look.hair || '#1a1210', rimK: 0.8 }), L, cam, ox, oy, ra, rimC, col, hc: h.hc, rx: h.rx, ry: h.ry, ang: h.ang, kH: h.kH, seed: S.seed });   // [closeup-lab]
          ctx.globalAlpha = clamp(vis * 1.4, 0, 1) * (1 - 0.82 * clear);   // [closeup-lab]
        }
        // the reflection: black sky (gold-tinted) over the sunlit ground behind the camera
        ctx.fillStyle = css(SE.scale(vc, 0.08)); ctx.fillRect(x0 - 2, y0 - 2, vw + 4, vh + 4);
        const hy = vcen[1] + vh * 0.06, bowY = vh * 0.22;
        const horizon = () => { ctx.beginPath(); ctx.moveTo(x0 - 2, hy + bowY); ctx.quadraticCurveTo(vcen[0], hy - bowY * 0.6, x1 + 2, hy + bowY); };
        horizon(); ctx.lineTo(x1 + 2, y1 + 2); ctx.lineTo(x0 - 2, y1 + 2); ctx.closePath();
        ctx.fillStyle = css(mix(SE.scale(vc, 0.62), L.rim, 0.22)); ctx.fill();
        // two darker dabs in the reflected ground (craters, rocks), then the bright horizon line
        ctx.fillStyle = css(SE.scale(vc, 0.3), 0.7);
        ctx.beginPath(); ctx.ellipse(vcen[0] - vw * 0.18, hy + vh * 0.24, vw * 0.12, vh * 0.05, 0.1, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.ellipse(vcen[0] + vw * 0.22, hy + vh * 0.32, vw * 0.08, vh * 0.04, -0.1, 0, TAU); ctx.fill();
        ctx.strokeStyle = css(mix(L.rim, [1, 1, 1], 0.3), 0.85); ctx.lineWidth = Math.max(0.7, vh * 0.045); horizon(); ctx.stroke();
        // the edge toward the light catches a hard highlight
        const hx = vcen[0] + lx * vw * 0.3, hyy = y0 + vh * 0.22 + Math.max(ly, 0) * vh * 0.2;
        ctx.fillStyle = css(L.rim, 0.5 * vis); ctx.beginPath(); ctx.ellipse(hx, hyy, vw * 0.2, vh * 0.07, Math.atan2(ly, lx) * 0.15, 0, TAU); ctx.fill();
        ctx.fillStyle = css([1, 0.97, 0.9], 0.9 * vis); ctx.beginPath(); ctx.ellipse(hx + lx * vw * 0.05, hyy, Math.max(0.9, vw * 0.06), Math.max(0.6, vh * 0.03), 0, 0, TAU); ctx.fill();
        ctx.restore();
        ctx.globalAlpha = 1;
      }
      ctx.restore();
    },
    shadow(seg, S, B) {
      seg([V.madd(S.chest, S.fc.F, -0.125 * B.H), V.madd(V.madd(S.chest, S.fc.F, -0.125 * B.H), S.fc.U, -0.17 * B.H)], 0.25 * B.H);
      seg([S.neck, V.madd(S.head, S.fh.U, 0.02 * B.H)], 0.17 * B.H);
    },
  });
})();
