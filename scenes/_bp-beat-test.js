/* [enginefilm-lab] Checks the beat API with FILM-RECIPE.md's own example beat, on the fake timing: frame k shows film
   time cue("n2", "engine") + (k - 4) x 0.25 s, so frames 0..8 run from 1 s before the cue word to 1 s after it.
   The gear should draw on, then flood with colour from the cue word over 0.8 s. Not part of the film. */
(function () {
  'use strict';
  const BP = window.BLUEPRINT, EX = window.EXPLAIN;
  let P = null, EF = null;
  const example = {   // copied from FILM-RECIPE.md section 3
    draw(ctx, b) {
      BP.drawOn(ctx, (c) => EX.icons.draw(c, { ox: 0, oy: 0, s: 1 }, 'gear', { x: 640, y: 330, size: 220, p: 1, labels: false }),
        { line: b.local(0.2, 1.6), fill: b.after('n2', 'engine', 0.8) });
    },
  };
  window.SCENE = {
    explain: true, fps: 24, duration: 9 / 24,
    scripts: ['scenes/enginefilm/plan.js'],
    prepare: () => BP.boot(window.SCENE).then(() => { EF = window.ENGINEFILM; P = EF.make('enginefilm-fake'); }),
    draw(ctx, t, frame) {
      const cue = P.cue('n2', 'engine'), ft = cue + (Math.round(frame) - 4) * 0.25;
      const b = EF.context(P, 'engine', ft);
      BP.sheet(ctx, 1280, 720, { tint: b.tint });
      example.draw(ctx, b);
      BP.text(ctx, `film ${ft.toFixed(2)} s  ·  local ${b.lt.toFixed(2)} s  ·  cue "engine" at ${cue.toFixed(2)} s  ·  after = ${b.after('n2', 'engine', 0.8).toFixed(2)}`, 40, 680, { size: 20, weight: 500, color: BP.C.inkSoft });
    },
  };
})();
