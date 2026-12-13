/* EXPLAIN.matter.draw(ctx,V,{state:'all'|'solid'|'liquid'|'gas', temperature:300,
   p:1,t:0,labels:true,highlight:'solid'|'liquid'|'gas',alpha})
   Temperature in kelvin, clamped 0..1000. particles(state,t,temperature) returns
   18 deterministic positions in a 280x340 box. Kinetic teaching schematic:
   prescribed liquid paths and noninteracting reflecting gas; no phase solver.
   Temperature changes motion, never silently changes the selected phase. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, K = EX.chemKit, C = F.C;
  const temp = v => F.clamp(K.finite(v, 300), 0, 1000);
  const reflect = (x, extent) => { const q = F.mod(x, 2 * extent); return q <= extent ? q : 2 * extent - q; };
  function particles(state, time = 0, temperature = 300) {
    const t = K.finite(time), speed = Math.sqrt(temp(temperature) / 300), out = [], random = F.rng(101);
    for (let i = 0; i < 18; i++) {
      let x, y, vx = 0, vy = 0;
      if (state === 'solid') {
        x = 51 + (i % 6) * 35 + 2.3 * speed * Math.sin(t * 7.3 + i * 1.9);
        y = 238 + Math.floor(i / 6) * 35 + 2.3 * speed * Math.cos(t * 8.1 + i * 2.7);
      } else if (state === 'liquid') {
        const inner = i < 6, j = inner ? i : i - 6, count = inner ? 6 : 12, r = inner ? 35 : 70;
        const angularSpeed = (inner ? 0.35 : -0.21) * speed, a = j / count * F.TAU + angularSpeed * t;
        x = 140 + r * Math.cos(a); y = 244 + r * Math.sin(a);
        vx = -r * Math.sin(a) * angularSpeed; vy = r * Math.cos(a) * angularSpeed;
      } else {
        const a = random() * F.TAU, v = (46 + random() * 30) * speed;
        vx = Math.cos(a) * v; vy = Math.sin(a) * v;
        x = 13 + reflect(20 + (i % 3) * 100 + vx * t, 254);
        y = 13 + reflect(12 + Math.floor(i / 3) * 53 + vy * t, 314);
      }
      out.push({ x, y, vx, vy });
    }
    return out;
  }
  function draw(ctx, V, o = {}) {
    const clock = F.clamp(K.time(o), 0, 16);
    o = Object.assign({}, o, { p: 1, t: 0 });
    if (!K.enter(ctx, V, o)) return;
    const temperature = temp(o.temperature), states = ['solid', 'liquid', 'gas'];
    const shown = states.includes(o.state) ? [o.state] : states;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (K.heading(ctx, 'States of matter · particle motion', o)));
    const descriptions = { solid: 'Vibrate in place', liquid: 'Slide past neighbours', gas: 'Fast and far apart' };
    shown.forEach((state, j) => { return window.EXPLAIN.parts.part(ctx, String(state), 'group', () => {
      const x = shown.length === 1 ? 500 : 105 + j * 395, y = 175, p = window.EXPLAIN.parts.progress(K.stage(o, j, shown.length));
      const start = 1.2 + j * 4.5, end = start + 3.6;
      // not yet in EXPLAIN.motion/kit: the existing temperature-dependent particle
      // model supplies liquid sliding and wall reflection; solid displacement
      // is enlarged sixfold so two vibrations remain visible at page size.
      const position = time => {
        const u = F.smooth(F.seg(time, start, end)), rest = particles(state, 16, temperature)[0];
        if (state === 'solid') return [x + rest.x + 13.8 * Math.sqrt(temperature / 300) * Math.sin(u * F.TAU * 2), y + rest.y];
        const q = particles(state, 16 - (state === 'gas' ? 7.2 : 3.6) * (1 - u), temperature)[0];
        return [x + q.x, y + q.y];
      };
      window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (K.panel(ctx, x - 20, y - 15, 320, 380, p, C.navy)));
      const border = window.EXPLAIN.parts.hot(null, o.highlight === state) ? C.coral : C.blueLt;
      window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (K.stroke(ctx, [[x, y], [x, y + 340], [x + 280, y + 340], [x + 280, y]], border, 3, F.ease.out(p))));
      if (state === 'liquid') window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (K.panel(ctx, x + 2, y + 150, 276, 188, p, F.mixHex(C.navy, C.teal, 0.14))));
      if (state === 'solid') {
        for (let row = 0; row < 3; row++) window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (K.stroke(ctx, [[x + 51, y + 238 + row * 35], [x + 226, y + 238 + row * 35]], C.tealDk, 2, p)));
        for (let col = 0; col < 6; col++) window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (K.stroke(ctx, [[x + 51 + col * 35, y + 238], [x + 51 + col * 35, y + 308]], C.tealDk, 2, p)));
      }
      // Keep the original 16 s arrangement; only the selected particle travels.
      particles(state, 16, temperature).forEach((rest, i) => { return window.EXPLAIN.parts.part(ctx, String('particle-' + i), 'group', () => {
        const b = window.EXPLAIN.parts.progress(K.stage(o, i, 18));
        const point = i === 0 ? position(clock) : [x + rest.x, y + rest.y];
        const q = { x: point[0] - x, y: point[1] - y };
        if (state === 'gas' && temperature > 0) {
          const prior = particles(state, 15.95, temperature)[i];
          window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (K.stroke(ctx, [[x + prior.x, y + prior.y], [x + rest.x, y + rest.y]], C.blueLt, 6, .25 * b)));
        }
        if (i === 0 && clock >= start && clock < end) return;
        window.EXPLAIN.parts.leaf(ctx, "disc", 'mark', () => (K.disc(ctx, x + q.x, y + q.y, 11 * F.ease.back(b), state === 'gas' ? C.blueLt : C.tealLt, F.ease.out(b))));
        window.EXPLAIN.parts.leaf(ctx, "disc", 'mark', () => (K.disc(ctx, x + q.x - 3, y + q.y - 3, 2.6 * F.ease.back(b), C.text, 0.55)));
      }); });
      EX.motion.mover(ctx, clock, { start, end, position });
      EX.motion.arrival(ctx, F.seg(clock, end, end + .3), [x - 15, 532, 310, 54]);
       {
        window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, state[0].toUpperCase() + state.slice(1), x + 140, 134, p, { align: 'center', color: C.tealLt })));
        if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-descriptions-state", 'label', () => (K.label(ctx, descriptions[state], x + 140, 570, p, { align: 'center', size: 36 })));
      }
    }); });
    window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (K.stroke(ctx, [[395, 622], [1010, 622]], C.blue, 10, K.progress(o))));
    const tx = F.lerp(395, 1010, temperature / 1000);
    window.EXPLAIN.parts.leaf(ctx, "disc", 'mark', () => (K.disc(ctx, tx, 622, 12 * F.ease.back(K.progress(o)), C.amber)));
     window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, temperature + ' K', 165, 634, window.EXPLAIN.parts.progress(K.stage(o)), { color: C.amber })));
    window.EXPLAIN.parts.leaf(ctx, "label-schematic-motion-temperature-alone-does-not-select-the-phase", 'label', () => (K.note(ctx, 'Schematic motion; temperature alone does not select the phase.', o)));
    ctx.restore(); return { temperature, states: shown };
  }
  K.publish('matter', { draw, particles });
})();
