/* STAGE: helpers for the moves-lab staging scenes (not part of the moves library).
   - STAGE.box({x, z, w, d, h, col, y0, depthBias, stone}): an axis-aligned block drawn in the engine's
     backlit gouache (rim-lit silhouette, sky light on the top, shaded sides, cast shadow).
     Walls, low walls, ledges, crates, tables and seats are boxes. box.top(x, z) gives its height.
   - STAGE.coverSpot(box, face, u, low): where to stand with the back to a box face.
   - STAGE.looks: costumes.  STAGE.who(name, x, z, th, look, extra): a cast entry.
   - STAGE.film({duration, cast, props, follow, cam, ...}): FILM.make with one side-on shot whose
     camera trucks with the followed actors (operator lag), and the move log closed after the run. */
(function () {
  'use strict';
  const V = FIG.V, { clamp, lerp, smooth, css, Paint } = SE;
  const STAGE = {};
  STAGE.box = function (o) {
    const b = Object.assign({ y0: 0, col: '#5e4c44', d: 0.4, depthBias: 0 }, o);
    b.kind = 'box'; b.layer = 'near';
    b.x0 = b.x - b.w / 2; b.x1 = b.x + b.w / 2; b.z0 = b.z - b.d / 2; b.z1 = b.z + b.d / 2; b.y1 = b.y0 + b.h;
    b.top = () => b.y1;
    b.inside = (x, z, m) => x > b.x0 - (m || 0) && x < b.x1 + (m || 0) && z > b.z0 - (m || 0) && z < b.z1 + (m || 0);
    b.depth = (cam) => cam.toCam(b.x, 0, b.z)[2];
    b.draw = function (ctx, cam, st, mirror) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const P = (x, y, z) => cam.p(x, y, z, mirror);
      const c = [[b.x0, b.y0, b.z0], [b.x1, b.y0, b.z0], [b.x1, b.y0, b.z1], [b.x0, b.y0, b.z1], [b.x0, b.y1, b.z0], [b.x1, b.y1, b.z0], [b.x1, b.y1, b.z1], [b.x0, b.y1, b.z1]].map((q) => P(q[0], q[1], q[2]));
      const hull = FILM.hull(c);
      const k = cam.pk(b.x, b.y1, b.z)[3];
      const cp = P(b.x, b.y0 + b.h * 0.6, b.z);
      let lx = st.sunXY[0] - cp[0], ly = st.sunXY[1] - cp[1]; const ll = Math.hypot(lx, ly) || 1; lx /= ll; ly /= ll;
      const rw = clamp(0.016 * k, 0.8, 3.2);
      const path = FIG.pathOf([hull]);
      Paint.rim(ctx, path, css(st.shade(b.col, 0.74)), css(st.pal.rim), lx * rw, ly * rw, st.rimA * 0.85);
      ctx.save(); path(ctx); ctx.clip();
      const face = (ids, col, a) => { ctx.globalAlpha = a === undefined ? 1 : a; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(c[ids[0]][0], c[ids[0]][1]); for (const i of ids.slice(1)) ctx.lineTo(c[i][0], c[i][1]); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1; };
      if (cam.x < b.x0) face([0, 3, 7, 4], css(st.shade(b.col, 0.86)));
      if (cam.x > b.x1) face([1, 2, 6, 5], css(st.shade(b.col, 0.66)));
      if (cam.y > b.y1) {
        face([4, 5, 6, 7], css(st.shade(b.col, 1.08)));
        face([4, 5, 6, 7], css(st.pal.upper), 0.16);
      }
      // weathering: seeded dabs on the front face, lighter toward the top
      const rr = SE.rng(b.seed || Math.round(b.x * 37 + b.z * 11 + 5));
      for (let i = 0; i < Math.round(18 * b.w * b.h); i++) {
        const x = lerp(b.x0 + 0.04, b.x1 - 0.04, rr()), y = lerp(b.y0 + 0.04, b.y1 - 0.04, rr()), q = P(x, y, b.z0);
        ctx.fillStyle = css(st.shade(rr() < 0.5 ? '#3a302e' : '#9a8470', 0.8), 0.1 + 0.1 * rr());
        ctx.beginPath(); ctx.ellipse(q[0], q[1], (0.05 + rr() * 0.12) * k, (0.02 + rr() * 0.05) * k, (rr() - 0.5) * 0.4, 0, Math.PI * 2); ctx.fill();
      }
      { const a = P(b.x, b.y1, b.z0), c2 = P(b.x, b.y0, b.z0); const gg = ctx.createLinearGradient(0, a[1], 0, c2[1]);
        gg.addColorStop(0, css(st.pal.upper, 0.12)); gg.addColorStop(0.5, css(st.pal.upper, 0.0)); ctx.fillStyle = gg; ctx.fillRect(-10, a[1], 3000, c2[1] - a[1]); }
      // stone courses or planks on the front face
      ctx.strokeStyle = css(st.shade(b.col, 0.42), 0.62); ctx.lineWidth = Math.max(0.7, 0.014 * k);
      const rows = Math.max(1, Math.round(b.h / (b.course || 0.28)));
      for (let i = 1; i < rows; i++) {
        const y = b.y0 + b.h * i / rows;
        const p0 = P(b.x0, y, b.z0), p1 = P(b.x1, y, b.z0);
        ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
        const n = Math.max(1, Math.round(b.w / 0.5));
        for (let j = 0; j < n; j++) {
          const x = b.x0 + b.w * (j + (i % 2 ? 0.5 : 0.0) + 0.25) / n;
          if (x <= b.x0 + 0.05 || x >= b.x1 - 0.05) continue;
          const q0 = P(x, y, b.z0), q1 = P(x, y + b.h / rows, b.z0);
          ctx.beginPath(); ctx.moveTo(q0[0], q0[1]); ctx.lineTo(q1[0], q1[1]); ctx.stroke();
        }
      }
      // ground veil at the foot
      const g0 = P(b.x, b.y0, b.z0), g1 = P(b.x, b.y1, b.z0);
      const lg = ctx.createLinearGradient(0, g1[1], 0, g0[1]);
      lg.addColorStop(0, css(st.pal.veil, 0)); lg.addColorStop(1, css(st.pal.veil, 0.3));
      ctx.fillStyle = lg; ctx.fillRect(-10, g1[1], 3000, g0[1] - g1[1] + 4);
      ctx.restore();
    };
    b.shadow = function (ctx, cam, sd, tanE) {
      ctx.fillStyle = '#000';
      const L = b.h / tanE, q = [];
      for (const [x, z] of [[b.x0, b.z0], [b.x1, b.z0], [b.x1, b.z1], [b.x0, b.z1]]) { q.push(cam.p(x, b.y0, z)); q.push(cam.p(x + sd[0] * L, b.y0, z + sd[2] * L)); }
      const h = FILM.hull(q);
      ctx.beginPath(); ctx.moveTo(h[0][0], h[0][1]); for (const p of h) ctx.lineTo(p[0], p[1]); ctx.closePath(); ctx.fill();
    };
    return b;
  };
  /* cover spot on a box face: face 'front' (-z), 'back' (+z), 'left' (-x), 'right' (+x);
     u = 0..1 along the face (left to right as seen from outside); returns {x, z, th, low, corner}
     where th faces away from the wall and corner is the screen side of the nearer edge */
  STAGE.coverSpot = function (b, face, u, gap) {
    const g = gap === undefined ? 0.15 : gap;
    let x, z, th;
    if (face === 'front') { x = lerp(b.x0, b.x1, u); z = b.z0 - g; th = -Math.PI / 2; }
    else if (face === 'back') { x = lerp(b.x1, b.x0, u); z = b.z1 + g; th = Math.PI / 2; }
    else if (face === 'left') { x = b.x0 - g; z = lerp(b.z1, b.z0, u); th = Math.PI; }
    else { x = b.x1 + g; z = lerp(b.z0, b.z1, u); th = 0; }
    return { x, z, th, low: b.h < 1.25, h: b.h, box: b, face };
  };
  /* engine-v3: the bounds of any {x, z, w, d, h} prop (a rock, a crate) as a box, so it can be cover:
     MOVES.takeCover({ spot: STAGE.coverSpot(STAGE.boxOf(rock), 'front', 0.5) }) */
  STAGE.boxOf = function (o) {
    const d = o.d || o.w * 0.8, y0 = o.y0 || 0;
    return { x: o.x, z: o.z, w: o.w, d, h: o.h, x0: o.x - o.w / 2, x1: o.x + o.w / 2, z0: o.z - d / 2, z1: o.z + d / 2, y0, y1: y0 + o.h, top: () => y0 + o.h };
  };
  STAGE.looks = {
    soldier: { top: '#4a5240', legs: '#30342c', feet: '#1e1c1c', skin: '#7a4c34', hair: '#141012', hairStyle: 'short', belt: '#5c4a30', sleeves: 'long', sleeve: '#444c3a' },
    guard: { top: '#5a4048', legs: '#2e2a30', feet: '#1e1a1c', skin: '#835438', hair: '#1c1614', hairStyle: 'short', belt: '#8a6a4a', sleeves: 'long' },
    scout: { top: '#3a4a5c', legs: '#2c2c34', feet: '#1e1c20', skin: '#6a4430', hair: '#141012', hairStyle: 'tail', belt: '#c4b494', sleeves: 'long' },
    civ: { top: '#8a3e36', legs: '#3a3038', skin: '#7a4c34', hair: '#1a1416', hairStyle: 'tail', belt: '#c8b89a', sleeves: 'short' },
    civ2: { top: '#3e6a66', legs: '#3a3038', skin: '#835438', hair: '#1c1614', hairStyle: 'long', belt: '#c8b89a', sleeves: 'long' },
    civ3: { top: '#6a4a3a', legs: '#3a3038', skin: '#6a4430', hair: '#141012', hairStyle: 'wrap', wrap: '#c4b494', sleeves: 'short', belt: '#3a2a24', skirt: 'tunic', skirtCol: '#5a3e32' },
  };
  STAGE.who = (name, x, z, th, look, extra) => Object.assign({ name, x, z, th: th || 0, body: { height: 1.74 }, look: Object.assign({}, STAGE.looks[look] || look || STAGE.looks.civ) }, extra || {});
  /* one side-on shot; the camera trucks with the mean root x of `follow` (lagging like an operator) */
  STAGE.film = function (o) {
    const cam = Object.assign({ y: 1.35, dz: 6.4, F: 1100, py: 330, lead: 0, x: null, lag: 0.5 }, o.cam || {});
    const follow = o.follow || (o.cast || []).map((c) => c.name);
    const zMid = o.zMid || ((o.cast || []).reduce((s, c) => s + c.z, 0) / Math.max(1, (o.cast || []).length));
    const set = Object.assign({ z0: 15.5, palU: 0.6, posts: false, boats: true, tuftZ0: zMid + 1.4, tuftZ1: 14.2, tuftN: 30 }, o.set || {});
    return FILM.make({
      duration: o.duration, set, ground: o.ground, props: o.props || [], cast: o.cast,
      shots: [{ start: 0, end: o.duration, at: 0, cam: (sceneT, W) => {
        const x = cam.x !== null ? cam.x : W.camX(sceneT);
        const c = { x, y: cam.y, z: zMid - cam.dz, yaw: cam.yaw || 0, F: cam.F, py: cam.py };
        if (o.shake) c.shake = o.shake(sceneT);
        return c;
      } }],
      init(W, r) {
        MOVES.closeLog(W);
        W.camX = FILM.smoothTrack(W, (fi) => { let s = 0; for (const n of follow) s += W.get(n).frames[Math.min(fi, W.sceneFrames)].root.x; return s / follow.length + cam.lead; }, cam.lag, 1.0);
        if (o.init) o.init(W, r);
      },
      drawGround: o.drawGround, drawOver: o.drawOver,
    });
  };
  window.STAGE = STAGE;
})();
