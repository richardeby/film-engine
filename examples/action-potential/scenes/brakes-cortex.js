/* scenes/brakes-cortex.js: THE BRAKES GO SOFT.
   A close-up of the frozen walker's glass head (the same hallway, the alarm still pulsing red behind), the brain big
   enough to read: the front of the brain (prefrontal cortex) is the brake on the amygdala, and strong stress weakens it
   (Arnsten 2009: the stress chemicals from the brainstem take the prefrontal cortex offline and free the amygdala).
     56 "The front of your brain? That's the brakes."   "front": the prefrontal cortex lights cool blue; "brakes": three
                                                         brake lines reach down from it and clamp the amygdala: the red
                                                         shrinks under the pads, held
     57 "Stress hits hard enough, the brakes go soft."  "Stress hits hard enough": waves of hot orange rise from the
                                                         brainstem, one per word, and the blue drains out of the front;
                                                         "the brakes go soft": the lines sag like rubber, the pads slip
                                                         off, and the amygdala flares and swells
   The heartbeat (b.hit) pulses the red. The lyrics sit on the right (the skeleton's); the head fills the left half.
   Shared helpers come from AP.pkgD (scenes/amygdala-alarm.js). */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit, TAU = Math.PI * 2, W = 1280, H = 720;
  const RED = '#ff2a3d', BLUE = '#5fb4ff';

  let C = null;
  const onF = (s) => Math.round(s * 24) / 24;
  const cues = (b) => C || (C = {
    front: onF(b.cue(56, 'front')), brain: onF(b.cue(56, 'brain')), brakes: onF(b.cue(56, 'brakes')),
    stress: onF(b.cue(57, 'stress')), hits: onF(b.cue(57, 'hits')), hard: onF(b.cue(57, 'hard')), enough: onF(b.cue(57, 'enough')),
    brakes2: onF(b.cue(57, 'brakes')), go: onF(b.cue(57, 'go')), soft: onF(b.cue(57, 'soft')),
  });

  /* the brake lines (brain units): from the front of the brain down to pads on the amygdala */
  const LINES = [
    { from: [62, -52], to: [40, 15], n: [-0.2, -1] },
    { from: [86, -30], to: [58, 14], n: [0.6, -0.8] },
    { from: [98, -2], to: [66, 28], n: [1, -0.1] },
  ];

  AP.scenes['brakes-cortex'] = {
    draw(ctx, b) {
      const D = AP.pkgD, c = cues(b), t = b.t;
      // story levels
      const front = K.smooth(K.seg(t, c.front - 0.1, c.front + 0.5));                 // the front of the brain lights
      const clamp = K.ease.back(K.seg(t, c.brakes - 0.15, c.brakes + 0.35));           // the brakes reach down and hold
      const waves = [c.stress, c.hits, c.hard, c.enough];
      let stress = 0;
      waves.forEach((w, i) => { stress = Math.max(stress, (0.3 + 0.2 * i) * K.smooth(K.seg(t, w, w + 0.35))); });
      const soft = K.smooth(K.seg(t, c.brakes2 - 0.1, c.soft + 0.35));                 // the brakes go soft
      const hold = clamp * (1 - soft);
      const heat = K.clamp(0.55 - 0.35 * hold + 0.25 * stress + 0.6 * soft);          // the amygdala's alarm
      const beat = 0.4 + 0.6 * b.hit;

      // ---- the setting: the hallway behind the head, near-black, the alarm's red from above-left
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#14060f'], [0.6, '#260b22'], [1, '#30102a']]); ctx.fillRect(-40, -40, W + 80, H + 80);
      for (let k = -1; k < 22; k++) { ctx.fillStyle = k % 2 ? 'rgba(255,170,220,0.025)' : 'rgba(0,0,0,0.06)'; ctx.fillRect(k * 70 - 20 + 6 * Math.sin(t * 0.2), 0, 35, H); }
      // the window behind the head (far, soft), the moon, the doorway on the right with the shadow still in it
      ctx.save(); K.rr(ctx, 140, 70, 330, 300, 14); ctx.clip();
      ctx.fillStyle = K.lin(ctx, 0, 70, 0, 370, [[0, '#070b24'], [1, '#1d2f6a']]); ctx.fillRect(140, 70, 330, 300);
      D.skyline(ctx, { x0: 130, x1: 480, base: 372, hMin: 50, hMax: 150, col: '#0a0f26', seed: 44, t, lit: '#ffcf7a', litA: 0.5, winA: 0.25 });
      ctx.restore();
      ctx.strokeStyle = '#120510'; ctx.lineWidth = 16; K.rr(ctx, 140, 70, 330, 300, 14); ctx.stroke();
      ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(305, 70); ctx.lineTo(305, 370); ctx.stroke();
      ctx.fillStyle = '#060104'; K.rr(ctx, 860, 120, 220, 640, 10); ctx.fill();
      ctx.fillStyle = 'rgba(7,1,8,0.85)'; ctx.beginPath(); ctx.ellipse(940, 300, 150, 230, -0.1, 0, TAU); ctx.fill();
      // the alarm's light on every heard beat, and a cone falling past the head
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = K.rad(ctx, 120, -40, 0, 900, [[0, K.rgba(RED, 0.55 * beat)], [0.5, K.rgba(RED, 0.18 * beat)], [1, K.rgba(RED, 0)]]); ctx.fillRect(-40, -40, W + 80, H + 80);
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, K.rgba(RED, 0.3 * beat)], [1, K.rgba(RED, 0)]]);
      K.poly(ctx, [[60, -20], [180, -20], [560, H + 20], [-200, H + 20]]); ctx.fill();
      ctx.restore();
      K.field(ctx, { seed: 61, n: 30, t, x0: -60, y0: 0, w: 760, h: 720, vx: 5, vy: -7, col: '#ff9aa8', alpha: 0.35, size: [0.8, 2.4], wobble: 14 });

      // ---- the walker's shoulders and the glass head, close (a slow breathing drift, as if handheld)
      const bx = 252 + 4 * Math.sin(t * 0.6), by = 350 + 3 * Math.sin(t * 1.9) * (1 - 0.5 * soft);
      ctx.save();
      ctx.fillStyle = K.lin(ctx, 60, 0, 520, 0, [[0, '#4a2f86'], [1, '#6a40aa']]);
      ctx.beginPath(); D.spline(ctx, [[-60, H + 40], [-30, 640], [140, 612], [300, 636], [420, 690], [470, H + 40]], true); ctx.fill();
      ctx.fillStyle = '#e0a582'; K.rr(ctx, bx - 52, by + 228, 104, 90, 40); ctx.fill();
      ctx.restore();
      const R = 272, hp = [bx, by];
      const s = R / 128;   // brain units -> px inside the head
      const pfcCol = K.mixHex(K.mixHex('#40305e', BLUE, front), '#6a5a7a', 0.75 * Math.max(stress * 0.6, soft));
      const pfcA = 0.25 + 0.6 * front * (1 - 0.6 * soft);
      D.glassHead(ctx, hp, R, {
        t, alpha: 0.94, top: '#e9a9e2', mid: '#c582cc', bot: '#874a9e', sulcus: '#6a2a7a', edge: '#ffd6f4', stem: '#a8528e', cere: '#c96aae',
        pfc: { col: pfcCol, a: pfcA },
        amy: { col: K.mixHex('#ff7a90', RED, heat), a: 0.7 + 0.3 * heat, s: 1.15 + 0.55 * heat + 0.12 * b.hit * heat - 0.25 * hold },
        thal: { col: '#ffd34d', a: 0.25 },
      }, {
        rimLight: { col: '#ff6a80', a: 0.3 + 0.35 * beat, a0: 2.3, a1: 4.1 },
        inside: (bc) => inside(bc, b, c, { front, hold, stress, soft, heat, waves, clamp }),
      });
      K.vignette(ctx, 0.6, W, H, '6,0,10');
    },
  };

  /* inside the head, in brain units: the outline of the front pulsing on "front", the brake lines and pads, the stress
     waves from the brainstem */
  function inside(c, b, cc, S) {
    const D = AP.pkgD, t = b.t;
    // "the front of your brain": a bright edge runs round the prefrontal region
    if (S.front > 0.01) {
      c.save(); D.cerebrumPath(c); c.clip();
      D.pfcPath(c); c.strokeStyle = K.rgba('#bfe4ff', 0.9 * S.front * (1 - 0.7 * S.soft)); c.lineWidth = 3; c.setLineDash([8, 6]); c.lineDashOffset = -t * 20; c.stroke();
      c.restore();
      const pulse = K.bump(t, cc.front + 0.15, 0.4);
      if (pulse > 0.01) K.glow(c, 78, -26, 70, '#7fc4ff', 0.6 * pulse);
    }
    // the stress: hot orange waves rising from the brainstem, one per word, washing over the front
    for (let i = 0; i < S.waves.length; i++) {
      const u = (t - S.waves[i]) / 1.1;
      if (u < 0 || u > 1) continue;
      const r = 20 + 170 * K.ease.out(u);
      c.strokeStyle = K.rgba('#ff8a3d', 0.75 * (1 - u)); c.lineWidth = 9 * (1 - u) + 2;
      c.beginPath(); c.arc(-14, 80, r, -Math.PI * 0.95, -Math.PI * 0.05); c.stroke();
    }
    if (S.stress > 0.01) {
      for (let k = 0; k < 26; k++) {
        const u = K.fract(t * 0.55 + K.hash(k, 3)), a = -Math.PI * (0.2 + 0.6 * K.hash(k, 5));
        const x = -14 + Math.cos(a) * (10 + 150 * u) + 6 * Math.sin(t * 3 + k), y = 80 + Math.sin(a) * (10 + 130 * u);
        K.dot(c, x, y, 5 + 4 * K.hash(k, 7), '#ffb347', 0.6 * S.stress * (1 - u));
      }
    }
    // the brakes: three lines from the front of the brain, each ending in a pad on the amygdala
    const reach = K.ease.out(K.seg(t, cc.brakes - 0.4, cc.brakes + 0.1));
    if (reach > 0.01) {
      LINES.forEach((L, i) => {
        // straight and taut while they hold; on "go soft" they sag and wobble, and the pads drift away
        const sag = S.soft * (24 + 8 * i) + 3 * S.stress * Math.sin(t * 9 + i);
        const off = S.soft * (14 + 6 * i);
        const to = [L.to[0] + L.n[0] * off - 4 * S.soft, L.to[1] + L.n[1] * off + 10 * S.soft];
        const mid = [(L.from[0] + to[0]) / 2 + sag * 0.4, (L.from[1] + to[1]) / 2 + sag];
        const wob = (u) => S.soft * 5 * Math.sin(u * 14 + t * 7 + i);
        const pts = [];
        for (let k = 0; k <= 16; k++) {
          const u = k / 16 * reach, x = (1 - u) * (1 - u) * L.from[0] + 2 * (1 - u) * u * mid[0] + u * u * to[0];
          const y = (1 - u) * (1 - u) * L.from[1] + 2 * (1 - u) * u * mid[1] + u * u * to[1];
          pts.push([x + wob(u), y + wob(u + 1)]);
        }
        const col = K.mixHex('#8fd0ff', '#8a7a9a', S.soft);
        K.trace(c, pts, { col: '#1a1240', width: 12, alpha: 0.7 });
        K.trace(c, pts, { col, glow: S.soft < 0.5 ? BLUE : null, blur: 12, width: 7.5, alpha: 0.95, core: S.soft < 0.5 ? '#e8f6ff' : null });
        if (reach > 0.95) {
          // the pad: a rounded block across the line's end, pressing (squeezes on each beat while it holds)
          const e = pts[pts.length - 1], p0 = pts[pts.length - 3], ang = Math.atan2(e[1] - p0[1], e[0] - p0[0]);
          const press = S.hold * (1 + 0.12 * b.hit);
          c.save(); c.translate(e[0], e[1]); c.rotate(ang + Math.PI / 2);
          c.globalAlpha *= 1 - 0.55 * S.soft;
          const pw = 30 * (0.85 + 0.15 * press);
          c.fillStyle = K.mixHex('#d8f0ff', '#9a8aa8', S.soft); K.rr(c, -pw / 2, -7, pw, 12, 5); c.fill();
          c.strokeStyle = '#2a4a8a'; c.lineWidth = 2; c.stroke();
          c.fillStyle = K.mixHex('#5fb4ff', '#7a6a8a', S.soft); K.rr(c, -pw / 2 + 3, 1, pw - 6, 4, 2); c.fill();
          c.restore();
        }
      });
      // where the pads hold, the red is pressed down: a cool ring round the almond
      if (S.hold > 0.05) {
        c.save(); c.strokeStyle = K.rgba('#9fd6ff', 0.6 * S.hold); c.lineWidth = 2.5; c.setLineDash([4, 5]); c.lineDashOffset = t * 10;
        c.beginPath(); c.ellipse(D.BR.amy[0], D.BR.amy[1], 26, 18, -0.35, 0, TAU); c.stroke(); c.restore();
      }
    }
    // the freed alarm: hot rings off the amygdala once the brakes are soft, one per heard beat
    if (S.soft > 0.05) {
      for (let k = 0; k < 2; k++) {
        const u = K.fract((t - cc.soft) / 0.434 - k * 0.5);
        c.strokeStyle = K.rgba('#ff4a5e', 0.7 * S.soft * (1 - u)); c.lineWidth = 4 * (1 - u) + 1;
        c.beginPath(); c.ellipse(D.BR.amy[0], D.BR.amy[1], 16 + 50 * u, 11 + 34 * u, -0.35, 0, TAU); c.stroke();
      }
    }
  }
})();
