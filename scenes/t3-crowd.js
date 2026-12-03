/* Staging test 3: a crowd walks past and splits around an obstacle (a big rock), then
   reacts to an event (a splash out on the water): heads turn, some stop, some slow,
   a few step back. One wide shot with a slow operator pan that follows the crowd. */
(function () {
  'use strict';
  const EV = { x: 6.5, z: 23, t: 5.3 };
  const rock = FILM.rock({ x: -1.0, z: 10.0, w: 2.7, d: 2.0, h: 0.95, seed: 5, col: '#a6825c' });
  // spray from the splash (drawn over the water, mirrored)
  const spray = {
    x: EV.x, z: EV.z, layer: 'mid', reflect: true,
    depth(cam) { return cam.depthXZ(this.x, this.z); },
    draw(ctx, cam, st, mirror) {
      const t = st.sceneT - EV.t; if (t < 0 || t > 1.6) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const r = SE.rng(77);
      for (let i = 0; i < 46; i++) {
        const a = (r() - 0.5) * 1.6, v = 3 + r() * 4.5, vx = Math.sin(a) * v * 0.5, vy = Math.cos(a) * v;
        const y = vy * t - 4.9 * t * t; if (y < -0.05) continue;
        const x = this.x + vx * t, z = this.z + (r() - 0.5) * 0.6;
        const p = cam.pk(x, y, z, mirror);
        ctx.fillStyle = SE.css(SE.mix(st.pal.rim, '#ffffff', 0.4), 0.55 * (1 - t / 1.6));
        ctx.beginPath(); ctx.arc(p[0], p[1], Math.max(0.7, 0.05 * p[3]), 0, Math.PI * 2); ctx.fill();
      }
      // the white column of the splash
      const h = Math.max(0, 2.2 * Math.sin(Math.min(t / 0.9, 1) * Math.PI)) * (1 - t / 1.6);
      if (h > 0.02) { const b0 = cam.pk(this.x, 0, this.z, mirror), b1 = cam.pk(this.x, h, this.z, mirror); ctx.fillStyle = SE.css(SE.mix(st.pal.rim, '#ffffff', 0.5), 0.5); ctx.beginPath(); ctx.ellipse(b0[0], (b0[1] + b1[1]) / 2, 0.35 * b0[3], Math.abs(b1[1] - b0[1]) / 2 + 1, 0, 0, Math.PI * 2); ctx.fill(); }
    },
  };
  window.SCENE = FILM.make({
    duration: 7.5,
    set: { name: 'shore-dawn', z0: 16.0, palU: 0.62, tufts: true, tuftZ0: 3.5, tuftZ1: 6.2, tuftN: 30 },
    crowd: { n: 26, seed: 31, x0: -11.5, x1: -3.6, z0: 7.0, z1: 13.0, stagger: 1.0, duration: 9.2, obstacles: [{ x: -1.0, z: 10.0, rx: 1.5, rz: 1.2 }], event: EV },
    props: [rock, spray],
    rings: (t) => [EV.x, EV.z, EV.t, 2.2, EV.x + 0.6, EV.z + 0.4, EV.t + 0.25, 1.2, -6.0, 30.0, 2.4, 1.0, 9.0, 70.0, 5.0, 1.0],
    shots: [{
      start: 0, end: 7.5, at: 1.5,
      cam: (sceneT, W) => ({ x: W.camX(sceneT), y: 2.5, z: -1.5, yaw: -0.02, F: 1000, py: 280 }),
    }],
    init(W) {
      W.camX = FILM.smoothTrack(W, (fi) => {
        let sx = 0, n = 0;
        for (const A of W.actors) { const S = A.frames[fi]; if (S.root.x > -9 && S.root.x < 9) { sx += S.root.x; n++; } }
        return n ? Math.max(-2.0, Math.min(2.0, sx / n * 0.35 - 0.2)) : 0;
      }, 0.25, 1.0, 36);
    },
  });
})();
