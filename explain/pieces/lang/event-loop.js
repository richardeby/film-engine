/* EXPLAIN.langEventLoop.draw(ctx,V,{p,t,labels,highlight,step})
   Simplified host/task-queue model; t/1.5 or fractional step selects 0..5.
   0 task running; 1 I/O pending; 2 ready callback queued while stack busy;
   3 stack empty; 4 callback dequeued/running; 5 complete.
   highlight:'stack'|'host'|'queue'. Microtasks, multiple task sources,
   rendering and worker threads are deliberately omitted. */
(function () {
  'use strict';
  const F = FLAT, C = F.C, H = EXPLAIN.langHelpers;
  const states = [
    { stack: 'task', host: 'idle', queue: [], note: 'A task begins on the call stack.' },
    { stack: 'task', host: 'I/O pending', queue: [], note: 'The task starts host I/O, then continues executing.' },
    { stack: 'task', host: 'I/O ready', queue: ['callback'], note: 'Ready work queues a callback; it does not interrupt the task.' },
    { stack: '', host: 'idle', queue: ['callback'], note: 'The task finishes; the call stack is now empty.' },
    { stack: 'callback', host: 'idle', queue: [], note: 'The event loop dispatches the queued callback.' },
    { stack: '', host: 'idle', queue: [], note: 'The callback finishes; this example is complete.' },
  ];
  function draw(ctx, V, options = {}) {
    const o = H.begin(ctx, V, options), at = F.clamp(H.num(o.step, o.t / 1.5), 0, 5), step = Math.floor(at), s = states[step];
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'Async: work can wait without blocking', 'Schematic host + task queue; one JavaScript callback runs at a time here.', o)));
    const panels = [['stack', 'Call stack', 245], ['host', 'Host I/O', 640], ['queue', 'Task queue', 1035]];
    panels.forEach(([id, name, x], i) => { const _partC1656 = window.EXPLAIN.parts.begin(ctx, id, 'card', undefined); try {
      H.pop(ctx, x - 155, 220, window.EXPLAIN.parts.progress(H.part(o, i, 3)), () => window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, 0, 0, 310, 280, C.ink, C.tealDk))));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, name, x, 195, o, { align: 'center' })));
      if (id === 'stack') window.EXPLAIN.parts.leaf(ctx, "card", 'card', () => (H.card(ctx, x, 400, 270, 80, [s.stack || 'empty'], window.EXPLAIN.parts.progress(o.p), C.tealDk, window.EXPLAIN.parts.hot(null, o.highlight === id) || !!s.stack)));
      if (id === 'host') {
        window.EXPLAIN.parts.leaf(ctx, "card", 'card', () => (H.card(ctx, x, 340, 270, 80, [s.host], window.EXPLAIN.parts.progress(o.p), C.blue, window.EXPLAIN.parts.hot(null, o.highlight === id))));
        if (step === 1) window.EXPLAIN.parts.leaf(ctx, "ring", 'mark', () => (F.ring(ctx, x, 440, 12, 30, F.mod(o.t, 1), C.amber, 3, window.EXPLAIN.parts.progress(o.p))));
      }
      if (id === 'queue') window.EXPLAIN.parts.leaf(ctx, "card", 'card', () => (H.card(ctx, x, 400, 270, 80, [s.queue[0] || 'empty'], window.EXPLAIN.parts.progress(o.p), C.tealDk, window.EXPLAIN.parts.hot(null, o.highlight === id) || !!s.queue.length)));
    } finally { window.EXPLAIN.parts.end(_partC1656); } });
    if (step === 1) { window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[400, 290], [485, 290]], window.EXPLAIN.parts.progress(o.p)))); window.EXPLAIN.parts.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, [[400, 290], [485, 290]], o))); }
    if (step === 2) { window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[795, 340], [880, 400]], window.EXPLAIN.parts.progress(o.p)))); window.EXPLAIN.parts.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, [[795, 340], [880, 400]], o))); }
    const route = [[1035, 500], [1035, 555], [245, 555], [245, 500]];
    window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx, route, window.EXPLAIN.parts.progress(o.p), step === 4 ? C.amber : C.blueLt)));
    if (step === 4) window.EXPLAIN.parts.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, route, o)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, o, 640, 555, 430, 621, 'Dispatch when stack is empty')));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.footer(ctx, s.note, o)));
    H.end(ctx);
  }
  H.register('langEventLoop', { draw, states });
})();
