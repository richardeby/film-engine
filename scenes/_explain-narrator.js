/* [explain-lab] the narrator piece on its own: talks (a stand-in envelope from s03's first sentence), points at the
   brain's prefrontal cortex, then presents. 6 s. */
(function () {
  const F = FLAT, EX = EXPLAIN, C = F.C, W = 1280, H = 720, fps = 24;
  const env = EX.narrator.envelopeFor('Different regions do different jobs. Behind your forehead, the prefrontal cortex plans and decides.', 0.3, 5.6, fps, 6);
  const V = F.view(0.45, 0.33, 520);
  window.SCENE = {
    explain: true, fps, duration: 6,
    draw(ctx, t) {
      F.ground(ctx, W, H, t, { lx: 900 });
      const target = F.pt([0.95 - 0.8, 0.24], F.view(0.45 - 0.45, 0.33, 520));
      EX.brain.draw(ctx, { ox: 610, oy: 150, s: 560 }, { t, light: { pfc: F.ease.out(F.seg(t, 1.6, 2.3)) } });
      const pfc = EX.brain.anchor('pfc', { ox: 610, oy: 150, s: 560 });
      const pose = t < 1.5 ? ['idle', 'idle', 1] : t < 3.6 ? ['point', 'idle', F.seg(t, 1.5, 2.1)] : ['present', 'point', F.seg(t, 3.6, 4.2)];
      EX.narrator.draw(ctx, 300, 640, 300, { t, mouth: EX.narrator.mouthAt(env, fps, t), pose: pose[0], from: pose[1], p: pose[2], target: pfc, look: t < 3.6 ? pfc : [640, 360] });
      F.callout(ctx, { x: pfc[0], y: pfc[1], lx: 760, ly: 620, side: 'right', text: 'prefrontal cortex', p: F.seg(t, 2.0, 2.9), t });
      F.vignette(ctx, W, H, 0.5);
      void target;
    },
  };
})();
