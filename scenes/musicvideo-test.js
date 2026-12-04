/* scenes/musicvideo-test.js: play ONE scene of a music video over a time range, with the film's own camera, light
   pulse, cuts and lyric layer, so a scene can be tested alone (MUSIC-VIDEO.md).

   index.html?scene=musicvideo-test&video=examples/action-potential&id=axon
                       the scene's whole range in the plan (first to last shot)
   index.html?scene=musicvideo-test&video=examples/action-potential&id=axon&from=49.8&to=57
                       a film-time range (seconds): every shot in it plays this scene
   &lyrics=0  hides the words     &debug=1  adds the timing readout     no &id: the plan's first scene

   Frame 0 is the range's first frame (film time = from + frame / 24), e.g.
     python -I scripts/render.py stills "musicvideo-test&id=axon&from=49.8&to=57" out 0 24 48 */
(function () {
  'use strict';
  const q = new URLSearchParams(location.search);
  const num = (k) => (q.has(k) && q.get(k) !== '' ? +q.get(k) : NaN);
  const test = { id: q.get('id') || '', from: num('from'), to: num('to') };
  window.AP_DEFER_SCENE = true;   // scenes/musicvideo.js defines AP but leaves window.SCENE to us
  const load = (src) => new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = src; s.onload = () => ok(); s.onerror = () => no(new Error('musicvideo-test: could not load ' + src));
    document.body.appendChild(s);
  });
  const sc = window.SCENE = {
    explain: true, fps: 24, duration: 1,
    async prepare() {
      await load('scenes/musicvideo.js');
      const real = window.AP.makeScene({ test });
      await real.prepare();
      if (!window.AP.scenes[test.id]) console.warn('musicvideo-test: no scene "' + test.id + '" registered (placeholder shown)');
      sc.duration = real.duration; sc.draw = real.draw; sc.info = real.info; sc.shots = real.shots;
      window.SCENE = sc;
    },
    draw() {},
  };
})();
