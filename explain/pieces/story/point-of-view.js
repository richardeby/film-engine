/* EXPLAIN.pointOfView.draw(ctx,V,{p,t,labels,alpha,highlight,title,note,
   modes:['first','limited'],names:['A','B']}). One or two modes per artboard;
   other modes: omniscient, second. highlight: mode key or panel index.
   Camera = narrative access metaphor, amber thought bubbles = shown interiority.
   Second person specifies address, not a fixed degree of knowledge. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.story, C = F.C;
  const modes = {
    first: { title: 'First person', pronoun: 'I', caption: 'Character narrates', note: 'One viewpoint shown here.' },
    limited: { title: 'Third limited', pronoun: 'she / he / they', caption: 'One focal mind', note: 'Others seen from outside.' },
    omniscient: { title: 'Third omniscient', pronoun: 'she / he / they', caption: 'May enter many minds', note: 'Access need not be constant.' },
    second: { title: 'Second person', pronoun: 'you', caption: 'Addresses a "you"', note: 'Knowledge scope can vary.' },
  };
  function draw(ctx, V, o) { H.run(ctx, V, o, (s) => {
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, s, 'Point of view: who can tell what?', 'Camera = narrative access. Bubbles = inner thoughts.')));
    const requested = Array.isArray(s.modes) ? s.modes.filter((k) => Object.prototype.hasOwnProperty.call(modes, k)).slice(0, 2) : ['first', 'limited'];
    const list = requested.length ? requested : ['first', 'limited'];
    list.forEach((mode, i) => { return window.EXPLAIN.parts.part(ctx, String(mode), 'card', () => {
      const m = modes[mode], x = list.length === 1 ? 355 : 60 + i * 610, p = window.EXPLAIN.parts.progress(H.st(s, i, list.length)), h = H.hi(s, mode, i);
      window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (H.card(ctx, x, 135, 550, 495, p, i ? C.blue : C.teal, h)));
      const a = [x + 125, 442], b = [x + 412, 442], cam = [x + 255, 287];
      window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (H.camera(ctx, ...cam, p)));
      window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (H.person(ctx, ...a, p, C.teal, s.t, mode !== 'second')));
      window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (H.person(ctx, ...b, p, C.blueLt, s.t + .4, mode === 'omniscient')));
      if (mode === 'first') {
        window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[cam[0] - 30, cam[1] + 30], [a[0], a[1] - 50]], p, C.tealLt)));
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[a[0] + 34, a[1]], [b[0] - 35, b[1]]], p, C.blueLt, 3, [8, 9])));
      } else {
        window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[cam[0] - 12, cam[1] + 30], [a[0], a[1] - 50]], p, mode === 'second' ? C.coral : C.amber)));
        window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, [[cam[0] + 35, cam[1] + 30], [b[0], b[1] - 50]], p, mode === 'omniscient' ? C.amber : C.blueLt, mode === 'omniscient' ? undefined : [8, 9])));
      }
       {
        window.EXPLAIN.parts.leaf(ctx, "label-m-title", 'label', () => (H.text(ctx, m.title, x + 275, 191, p, { size: 42, align: 'center' })));
        window.EXPLAIN.parts.leaf(ctx, "label-m-pronoun", 'label', () => (H.call(ctx, s, cam, x + 235, 241, m.pronoun, p, { color: h ? C.coral : C.tealLt })));
        window.EXPLAIN.parts.leaf(ctx, "label-a-0", 'label', () => (H.text(ctx, mode === 'first' ? 'I' : mode === 'second' ? 'you' : Array.isArray(s.names) ? H.str(s.names[0], 'A') : 'A', a[0], 538, p, { align: 'center' })));
        window.EXPLAIN.parts.leaf(ctx, "label-b-0", 'label', () => (H.text(ctx, Array.isArray(s.names) ? H.str(s.names[1], 'B') : 'B', b[0], 538, p, { align: 'center' })));
        window.EXPLAIN.parts.leaf(ctx, "label-m-caption", 'label', () => (H.text(ctx, m.caption, x + 275, 580, p, { align: 'center' })));
        if (s.labels || mode === 'limited') window.EXPLAIN.parts.leaf(ctx, "label-m-note", 'label', () => (H.text(ctx, m.note, x + 275, 622, p, { align: 'center', weight: 400 })));
      }
    }); });
  }); }
  H.register('pointOfView', draw, { modes });
})();
