/* ============================================================================
   COSTUME HELPER: _armour  -  shared painting for armour (mail, plate, helmets).
   Not an outfit (the catalog skips names that start with _). Uses _cloth and _period.
       const AK = LIB.costumes._armour.kit(F);
   AK.mail(ctx, shape, colour)    inside a K.part: rows of small ring arcs (mail) over the shape
   AK.shine(ctx, shape, colour, k) inside a K.part: a bright streak down the light side (polished steel)
   AK.device(kind, colour)        -> a part: a heraldic device on the chest (front or back, whichever faces
                                     the camera): 'cross' | 'chevron' | 'pale' | 'bend' | 'saltire'
   AK.helm(kind, colour, o)       -> parts over the head: 'nasal' (conical, a nasal bar) | 'kettle'
                                     (dome and wide brim) | 'sallet' (rounded, a tail, a dark visor slit
                                     with a lit lower edge). The face stays open below the helmet.
   AK.pauldrons(colour)           -> parts: plate shoulders
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, mix, css } = SE;
  const V = SE.FIG.V;
  const TAU = Math.PI * 2;
  LIB.registerCostume('_armour', {
    label: 'armour painter (helper)',
    about: 'Shared painting for armour: mail rings, polished plate, surcoat devices and helmets.',
    deps: { costumes: ['_cloth', '_period'] },
    kit(F) {
      const PK = LIB.costumes._period.kit(F), K = PK.K;
      const { S, B, look, pr, H, kC, L, col, rimC, ox, oy, ra } = F;
      const rl = Math.hypot(ox, oy) || 1, lx = ox / rl, ly = oy / rl;
      const AK = { PK, K };
      const bbox = (poly) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const p of poly) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); } return [x0, y0, x1, y1]; };
      AK.mail = (ctx, sh, c) => {
        const b = bbox(sh.poly), sp = Math.max(1.7, 0.011 * H * kC);
        if ((b[2] - b[0]) * (b[3] - b[1]) / (sp * sp) > 4000) return;
        ctx.lineWidth = Math.max(0.5, sp * 0.22);
        ctx.strokeStyle = css(L.shade(c, 0.45)); ctx.globalAlpha = 0.42;
        ctx.beginPath();
        let row = 0;
        for (let y = b[1]; y <= b[3] + sp; y += sp * 0.62, row++) {
          for (let x = b[0] + (row % 2) * sp * 0.5; x <= b[2] + sp; x += sp) { ctx.moveTo(x + sp * 0.42, y); ctx.arc(x, y, sp * 0.42, 0, Math.PI); }
        }
        ctx.stroke();
        // the lit tops of the rings on the side toward the light
        ctx.strokeStyle = css(mix(L.shade(c, 1.6), L.rim, 0.3)); ctx.globalAlpha = 0.18;
        ctx.beginPath(); row = 0;
        for (let y = b[1]; y <= b[3] + sp; y += sp * 0.62, row++) {
          for (let x = b[0] + (row % 2) * sp * 0.5; x <= b[2] + sp; x += sp) { ctx.moveTo(x + sp * 0.3, y - sp * 0.1); ctx.arc(x, y - sp * 0.1, sp * 0.3, -0.2, -Math.PI + 0.2, true); }
        }
        ctx.stroke(); ctx.globalAlpha = 1;
      };
      AK.shine = (ctx, sh, c, k) => {
        const pts = sh.pts, ws = sh.ws;
        ctx.lineCap = 'round';
        for (const [off, wk, a, ck] of [[0.45, 0.5, 0.35, 1.5], [0.55, 0.22, 0.4 * (k || 1), 2.2]]) {
          ctx.strokeStyle = css(mix(L.shade(c, ck), L.rim, 0.35)); ctx.globalAlpha = a; ctx.lineWidth = Math.max(0.7, ws[1] * wk);
          ctx.beginPath();
          pts.forEach((p, j) => { const x = p[0] + lx * ws[j] * off, y = p[1] + ly * ws[j] * off; if (j) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
          ctx.stroke();
        }
        // the sky on the upper surfaces
        ctx.globalAlpha = 0.16; ctx.strokeStyle = css(L.upper || L.rim); ctx.lineWidth = Math.max(0.7, ws[0] * 0.5);
        ctx.beginPath(); ctx.moveTo(pts[0][0] - ws[0] * 0.5, pts[0][1]); ctx.lineTo(pts[0][0] + ws[0] * 0.5, pts[0][1]); ctx.stroke();
        ctx.globalAlpha = 1;
      };
      /* a point on the torso surface facing the camera: s across (x of H), t up from the chest (x of H) */
      const toCamC = V.norm(V.sub([F.cam.x, F.cam.y, F.cam.z], S.chest));
      const faceC = V.dot(S.fc.F, toCamC), sgn = faceC >= 0 ? 1 : -1;
      const onChest = (s, t) => pr(V.madd(V.madd(V.madd(S.chest, S.fc.R, s * H * sgn), S.fc.U, t * H), S.fc.F, sgn * 0.075 * H));
      AK.device = (kind, c) => {
        const tor = K.torso();
        return K.part(tor, tor.d - 0.0042, (ctx) => {
          ctx.fillStyle = col(c, 0.95);
          const poly = (q) => { ctx.beginPath(); q.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill(); };
          const w = 0.016;
          if (kind === 'cross') { poly([onChest(-w, 0.12), onChest(w, 0.12), onChest(w, -0.2), onChest(-w, -0.2)]); poly([onChest(-0.1, 0.03), onChest(0.1, 0.03), onChest(0.1, 0.0), onChest(-0.1, 0.0)]); }
          else if (kind === 'chevron') { poly([onChest(-0.12, -0.08), onChest(0, 0.03), onChest(0.12, -0.08), onChest(0.12, -0.04), onChest(0, 0.07), onChest(-0.12, -0.04)]); }
          else if (kind === 'pale') { poly([onChest(-0.03, 0.14), onChest(0.03, 0.14), onChest(0.03, -0.22), onChest(-0.03, -0.22)]); }
          else if (kind === 'bend') { poly([onChest(-0.12, 0.1), onChest(-0.08, 0.13), onChest(0.12, -0.12), onChest(0.08, -0.15)]); }
          else if (kind === 'saltire') { poly([onChest(-0.12, 0.1), onChest(-0.09, 0.12), onChest(0.12, -0.12), onChest(0.09, -0.14)]); poly([onChest(0.12, 0.1), onChest(0.09, 0.12), onChest(-0.12, -0.12), onChest(-0.09, -0.14)]); }
        });
      };
      AK.helm = (kind, c, o) => {
        o = o || {};
        const fh = S.fh;
        const hc = pr(S.head), kH = hc[3];
        const hu = pr(V.madd(S.head, fh.U, B.headR));
        const ang = Math.atan2(hu[0] - hc[0], -(hu[1] - hc[1]));
        const rx = B.headW * kH * 1.12, ry = B.headR * kH * 1.05;
        const cx = hc[0] + (hu[0] - hc[0]) * 0.2, cy = hc[1] + (hu[1] - hc[1]) * 0.2;
        const toCam = V.norm(V.sub([F.cam.x, F.cam.y, F.cam.z], S.head));
        const face = V.dot(fh.F, toCam), side = V.dot(fh.R, toCam);
        const rox = ox * Math.cos(-ang) - oy * Math.sin(-ang), roy = ox * Math.sin(-ang) + oy * Math.cos(-ang);
        const rlx = rox / (Math.hypot(rox, roy) || 1);
        const parts = [];
        parts.push({ d: hc[2] - 0.017, kind: 'helm', draw(ctx) {
          ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
          const shell = (cc) => {
            cc.beginPath();
            if (kind === 'nasal') { cc.moveTo(-rx, ry * 0.12); cc.quadraticCurveTo(-rx * 1.02, -ry * 0.7, 0, -ry * 1.22); cc.quadraticCurveTo(rx * 1.02, -ry * 0.7, rx, ry * 0.12); cc.closePath(); }
            else if (kind === 'kettle') { cc.ellipse(0, ry * 0.05, rx * 1.75, ry * 0.3, 0, 0, TAU); cc.moveTo(rx * 0.95, 0); cc.ellipse(0, -ry * 0.12, rx * 0.95, ry * 0.88, 0, Math.PI, TAU); }
            else {   // sallet: rounded crown sweeping back into a tail
              const bk = -Math.sign(side || 1) * (1 - Math.abs(face)) ;
              cc.moveTo(-rx * 1.02, ry * 0.3); cc.quadraticCurveTo(-rx * 1.08, -ry * 0.95, 0, -ry * 1.02); cc.quadraticCurveTo(rx * 1.08, -ry * 0.95, rx * 1.02, ry * 0.3);
              cc.quadraticCurveTo(rx * (1.02 + 0.5 * Math.max(0, bk)), ry * 0.55, rx * (0.9 + 0.6 * Math.max(0, bk)), ry * 0.62);
              cc.lineTo(-rx * (0.9 + 0.6 * Math.max(0, -bk)), ry * 0.62);
              cc.quadraticCurveTo(-rx * (1.02 + 0.5 * Math.max(0, -bk)), ry * 0.55, -rx * 1.02, ry * 0.3); cc.closePath();
            }
          };
          SE.Paint.rim(ctx, shell, col(c, 1.05), rimC, rox * 1.1, roy * 1.1, Math.min(1, ra * 1.25));
          ctx.save(); shell(ctx); ctx.clip();
          // polished steel: a shade plane away from the light, a hard highlight streak, the sky on the crown
          ctx.fillStyle = col(c, 0.55); ctx.globalAlpha = 0.55;
          ctx.beginPath(); ctx.ellipse(-rlx * rx * 0.75, ry * 0.1, rx * 0.8, ry * 1.4, 0, 0, TAU); ctx.fill();
          ctx.globalAlpha = 0.55; ctx.fillStyle = css(mix(L.shade(c, 2.0), L.rim, 0.45));
          ctx.beginPath(); ctx.ellipse(rlx * rx * 0.45, -ry * 0.35, rx * 0.14, ry * 0.55, rlx * 0.3, 0, TAU); ctx.fill();
          ctx.globalAlpha = 0.22; ctx.fillStyle = css(L.upper || L.rim);
          ctx.beginPath(); ctx.ellipse(0, -ry * 0.9, rx * 0.7, ry * 0.3, 0, 0, TAU); ctx.fill();
          // the brow band
          ctx.globalAlpha = 0.8; ctx.fillStyle = col(o.band || c, 0.75);
          if (kind === 'nasal') ctx.fillRect(-rx * 1.1, ry * -0.06, rx * 2.2, ry * 0.18);
          if (kind === 'sallet' && face > -0.3) {
            // the visor slit: dark, with a lit lower edge so the face opening reads
            ctx.globalAlpha = clamp((face + 0.3) * 2, 0, 1);
            const vw = rx * (0.5 + 0.45 * Math.abs(face)), vx = side * rx * 0.25;
            ctx.fillStyle = css(SE.hex('#120e10')); ctx.fillRect(vx - vw, ry * 0.02, vw * 2, ry * 0.13);
            ctx.fillStyle = css(mix(L.shade(c, 2.0), L.rim, 0.5)); ctx.fillRect(vx - vw, ry * 0.15, vw * 2, Math.max(0.7, ry * 0.05));
          }
          ctx.restore();
          if (kind === 'kettle') {
            // the brim's lit edge
            ctx.globalAlpha = Math.min(1, ra * 1.2); ctx.strokeStyle = rimC; ctx.lineWidth = Math.max(0.7, ry * 0.07);
            ctx.beginPath(); ctx.ellipse(0, ry * 0.05, rx * 1.75, ry * 0.3, 0, Math.PI * 0.05, Math.PI * 0.95); ctx.stroke();
          }
          ctx.restore(); ctx.globalAlpha = 1;
        } });
        if (kind === 'nasal' && face > -0.25) {
          // the nasal bar down the nose, in 3D so it turns with the head
          const a = pr(V.madd(V.madd(S.head, fh.F, B.headW * 1.0), fh.U, B.headR * 0.12));
          const b = pr(V.madd(V.madd(S.head, fh.F, B.headW * 1.08), fh.U, -B.headR * 0.42));
          parts.push({ d: hc[2] - 0.0175, kind: 'nasal', draw(ctx) {
            ctx.globalAlpha = clamp((face + 0.25) * 3, 0, 1); ctx.lineCap = 'round';
            ctx.strokeStyle = col(c, 0.9); ctx.lineWidth = Math.max(0.9, rx * 0.2);
            ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
            ctx.strokeStyle = css(mix(L.shade(c, 2.0), L.rim, 0.5)); ctx.lineWidth = Math.max(0.5, rx * 0.06);
            ctx.beginPath(); ctx.moveTo(a[0] + lx * rx * 0.08, a[1] + ly * rx * 0.08); ctx.lineTo(b[0] + lx * rx * 0.08, b[1] + ly * rx * 0.08); ctx.stroke();
            ctx.globalAlpha = 1;
          } });
        }
        return parts;
      };
      AK.pauldrons = (c) => {
        const out = [];
        for (const i of [0, 1]) {
          const sh = S.arms[i].sh, p = pr(V.madd(sh, S.fc.U, 0.012 * H)), q = pr(V.vlerp(sh, S.arms[i].el, 0.35));
          const r = 0.062 * H * p[3];
          const ang = Math.atan2(q[1] - p[1], q[0] - p[0]);
          out.push({ d: Math.min(p[2], q[2]) - 0.006, kind: 'pauldron', draw(ctx) {
            const shape = (cc) => { cc.beginPath(); cc.ellipse((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, r * 1.05, r * 0.82, ang, 0, TAU); };
            SE.Paint.rim(ctx, shape, col(c, 1.0), rimC, ox, oy, ra);
            ctx.save(); shape(ctx); ctx.clip();
            ctx.globalAlpha = 0.5; ctx.fillStyle = css(mix(L.shade(c, 1.9), L.rim, 0.4));
            ctx.beginPath(); ctx.ellipse((p[0] + q[0]) / 2 + lx * r * 0.4, (p[1] + q[1]) / 2 + ly * r * 0.4, r * 0.35, r * 0.2, ang, 0, TAU); ctx.fill();
            ctx.globalAlpha = 0.6; ctx.strokeStyle = col(c, 0.5); ctx.lineWidth = Math.max(0.6, r * 0.08);
            for (const k of [0.25, 0.55]) { ctx.beginPath(); ctx.ellipse((p[0] + q[0]) / 2 + Math.cos(ang) * r * k, (p[1] + q[1]) / 2 + Math.sin(ang) * r * k, r * 0.95, r * 0.7, ang, -1.2, 1.2); ctx.stroke(); }
            ctx.restore(); ctx.globalAlpha = 1;
          } });
        }
        return out;
      };
      void lerp;
      return AK;
    },
  });
})();
