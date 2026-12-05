/* The FIGURE demos use the Action Potential example's song, independent of &video.
   Reuse the public music-video skeleton's AP interface and initialization. */
(function () {
  'use strict';
  const AP = window.AP = window.AP || {};
  const VIDEO = 'examples/action-potential';
  const script = (src) => new Promise((ok, no) => {
    if (document.querySelector('script[src="' + src + '"]')) return ok();
    const s = document.createElement('script');
    s.src = src; s.onload = ok;
    s.onerror = () => no(new Error('song: could not load ' + src));
    document.body.appendChild(s);
  });
  let pending;
  const load = () => pending || (pending = (async () => {
    // Loading the skeleton must not replace the demo's SCENE.
    const defer = window.AP_DEFER_SCENE;
    window.AP_DEFER_SCENE = true;
    try { await script('scenes/musicvideo.js'); }
    finally { window.AP_DEFER_SCENE = defer; AP.load = load; }
    AP.VIDEO = VIDEO;
    for (const src of [VIDEO + '/timeline.js', 'scenes/musicvideo/kit.js', VIDEO + '/plan.js']) await script(src);
    for (const src of AP.SCENE_FILES) await script(src);
    await window.BLUEPRINT.ready();
    AP.init();
    AP.loaded = true;
  })());
  AP.load = load;
})();
