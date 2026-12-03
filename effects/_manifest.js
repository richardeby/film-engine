/* Load order for the effects library (engine/fx.js must already be loaded). Each entry becomes a
   parser-blocking <script>, so every effect kind exists before the scene script calls FX.make.
   Each module calls FX.define(kind, factory); see effects/EFFECTS.md for the kinds and SETS.md for
   how a scene uses them. To add an effect: write effects/<name>.js and add one line here. */
(function () {
  const files = [
    'effects/muzzle-flash.js', 'effects/tracer.js', 'effects/impact.js', 'effects/explosion.js',
    'effects/grade.js', 'effects/fire.js', 'effects/smoke.js', 'effects/rain.js', 'effects/snow.js',
    'effects/lightning.js', 'effects/fog.js', 'effects/beam.js', 'effects/sparks.js', 'effects/flare.js',
    // staging props from the effects lab (oil drum, crate, a butt-to-muzzle rifle): FXP.drum / .crate / .rifle
    'engine/fx-props.js',
  ];
  for (const f of files) document.write('<script src="' + f + '" onerror="(window.MISSING_MODULES=window.MISSING_MODULES||[]).push(\'' + f + '\')"><\/script>');
})();
