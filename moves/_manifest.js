/* Load order for the moves library: the runtime, the weapon props (rifle, pistol; they also register
   with LIB), every move module, then the staging helpers. Each entry becomes a parser-blocking
   <script>, so they run in this order before the scene. To add a move: write moves/<name>.js (it calls
   MOVES.def) and add one line here. A missing file is skipped (it is listed in window.MISSING_MODULES). */
(function () {
  const files = [
    'moves/_core.js',
    'moves/_grip.js',   // [moves2-lab] held props that follow the hand's rotation (opt-in: follow: true)
    'props/rifle.js', 'props/pistol.js',
    // 1. stealth and action
    'moves/sneak.js', 'moves/crouch-walk.js', 'moves/go-prone.js', 'moves/crawl.js', 'moves/rise-from-prone.js',
    'moves/take-cover.js', 'moves/peek.js', 'moves/aim.js', 'moves/fire.js', 'moves/reload.js', 'moves/throw.js',
    'moves/punch-combo.js', 'moves/kick.js', 'moves/dodge.js',
    'moves/takedown.js', 'moves/drag-body.js',
    // 2. people and drama
    'moves/_drama.js',
    'moves/point.js', 'moves/wave.js', 'moves/beckon.js', 'moves/look-around.js', 'moves/startle.js',
    'moves/talk.js', 'moves/listen.js', 'moves/argue.js', 'moves/hand-over.js', 'moves/help-up.js',
    'moves/sit.js', 'moves/stand-up.js', 'moves/sit-talk.js', 'moves/pick-up.js', 'moves/set-down.js',
    'moves/kneel.js', 'moves/salute.js',
    // 3. moving through places
    'moves/_places.js',
    'moves/jump.js', 'moves/vault.js', 'moves/climb-ladder.js', 'moves/climb-ledge.js',
    'moves/fall.js', 'moves/collapse.js', 'moves/stumble.js', 'moves/run-panic.js',
    // [moves2-lab] melee round 2 (sword cuts, thrust, parry, shield block, strike) and the hit reaction
    'moves/melee2.js', 'moves/hit.js', 'moves/crawl-low.js',
    // staging helpers (boxes, walls, ladders, chairs, looks, cameras) for the test scenes
    'scenes/_stage.js',
  ];
  for (const f of files) document.write('<script src="' + f + '" onerror="(window.MISSING_MODULES=window.MISSING_MODULES||[]).push(\'' + f + '\')"><\/script>');
})();
