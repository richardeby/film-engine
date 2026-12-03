/* [explain-lab] a review page for the explain pieces: one piece per frame (0 brain, 1 x-ray, 2 neuron, 3 axon,
   4 synapse, 5 network). Not a film; render stills of frames 0-5. */
(function () {
  const F = FLAT, EX = EXPLAIN, C = F.C, W = 1280, H = 720;
  const net = EX.network.make({ seed: 5, n: 120, box: [0.02, 0.0, 0.99, 0.66], inside: EX.brain.inside, k: 3 });
  window.SCENE = {
    explain: true, fps: 24, duration: 6 / 24,
    draw(ctx, t, frame) {
      F.ground(ctx, W, H, t, {});
      if (frame === 0 || frame === 1) {
        const V = F.view(0.45, 0.42, 520);
        EX.brain.drawHead(ctx, V, { t, eyeGlow: frame === 0 ? 1 : 0 });
        EX.brain.draw(ctx, V, frame === 0 ? { t, light: { pfc: 1, ofc: 1, occipital: 1 }, visual: 0.8 } : { t, xray: 1, deep: { hippocampus: 1, amygdala: 1 } });
        if (frame === 0) {
          const a = EX.brain.anchor('pfc', V); F.callout(ctx, { x: a[0], y: a[1], lx: 60, ly: 90, side: 'right', text: 'prefrontal cortex', sub: 'plans and decides', p: 1, t });
          const b = EX.brain.anchor('ofc', V); F.callout(ctx, { x: b[0], y: b[1], lx: 40, ly: 600, side: 'right', text: 'orbitofrontal cortex', p: 1, t, color: C.coral });
          const c = EX.brain.anchor('occipital', V); F.callout(ctx, { x: c[0], y: c[1], lx: 1240, ly: 120, side: 'left', text: 'occipital lobe', p: 1, t });
        } else {
          const a = EX.brain.anchor('hippocampus', V); F.callout(ctx, { x: a[0], y: a[1], lx: 1240, ly: 560, side: 'left', text: 'hippocampus', sub: 'forms new memories', p: 1, t });
          const b = EX.brain.anchor('amygdala', V); F.callout(ctx, { x: b[0], y: b[1], lx: 60, ly: 650, side: 'right', text: 'amygdala', p: 1, t, color: C.coral });
        }
      } else if (frame === 2) {
        const V = F.view(160, 0, 1.15);
        const o = { t: 3, inputs: EX.neuron.pickLeaves(6).map((leaf, i) => ({ leaf, t0: 1.6 + i * 0.12, dur: 1.2 })), fire: 2.95, dt: 0.4 };
        EX.neuron.draw(ctx, V, o);
      } else if (frame === 3) {
        const V = F.view(700, 0, 1.6);
        EX.neuron.draw(ctx, V, { t: 4.1, fire: 2.95, dt: 0.4 });
      } else if (frame === 4) {
        const V = F.view(0, 0, 1);
        EX.synapse.draw(ctx, V, { t: 2.2, arrive: 0.5 });
      } else {
        const V = F.view(0.5, 0.33, 1150);
        EX.network.draw(ctx, V, net, { t: 2.5, cascades: [{ at: [0.15, 0.25], t0: 1.0, speed: 0.25, depth: 5 }, { at: [0.9, 0.38], t0: 1.8, speed: 0.25, depth: 5 }] });
      }
      F.vignette(ctx, W, H, 0.5);
    },
  };
})();
