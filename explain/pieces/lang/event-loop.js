/* EXPLAIN.langEventLoop.draw(ctx,V,{p,t,labels,highlight,step})
   Simplified host/task-queue model; t/1.5 or fractional step selects 0..5.
   0 task running; 1 I/O pending; 2 ready callback queued while stack busy;
   3 stack empty; 4 callback dequeued/running; 5 complete.
   highlight:'stack'|'host'|'queue'. Microtasks, multiple task sources,
   rendering and worker threads are deliberately omitted. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C, H = EXPLAIN.langHelpers;
  const states = [
    { stack: 'task', host: 'idle', queue: [], note: 'A task begins on the call stack.' },
    { stack: 'task', host: 'I/O pending', queue: [], note: 'The task starts host I/O, then continues executing.' },
    { stack: 'task', host: 'I/O ready', queue: ['callback'], note: 'Ready work queues a callback; it does not interrupt the task.' },
    { stack: '', host: 'idle', queue: ['callback'], note: 'The task finishes; the call stack is now empty.' },
    { stack: 'callback', host: 'idle', queue: [], note: 'The event loop dispatches the queued callback.' },
    { stack: '', host: 'idle', queue: [], note: 'The callback finishes; this example is complete.' },
  ];
  function draw(ctx, V, options = {}) {
    const o = K.state(options), at = F.clamp(K.number(o.step,{fallback:o.t / 1.5}), 0, 5), step = Math.floor(at), s = states[step];
    return K.view(ctx,{view:V,alpha:o.alpha,scaleMin:.01},()=>{
    P.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'Async: work can wait without blocking', 'Schematic host + task queue; one JavaScript callback runs at a time here.', o)));
    const panels = [['stack', 'Call stack', 245], ['host', 'Host I/O', 640], ['queue', 'Task queue', 1035]];
    panels.forEach(([id, name, x], i) => { const _partC1656 = P.begin(ctx, id, 'card', undefined); try {
      H.pop(ctx, x - 155, 220, K.progress(o.p,{i,n:3,spread:.48}), () => P.leaf(ctx, "box", 'card', () => (H.box(ctx, 0, 0, 310, 280, C.ink, C.tealDk))));
      P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(name),x,y:195,p:P.progress(o.p),shadow:true, align: 'center' }))));
      if (id === 'stack') P.leaf(ctx, "card", 'card', () => (H.card(ctx, x, 400, 270, 80, [s.stack || 'empty'], P.progress(o.p), C.tealDk, P.hot(null, o.highlight === id) || !!s.stack)));
      if (id === 'host') {
        P.leaf(ctx, "card", 'card', () => (H.card(ctx, x, 340, 270, 80, [s.host], P.progress(o.p), C.blue, P.hot(null, o.highlight === id))));
        if (step === 1) P.leaf(ctx, "ring", 'mark', () => (F.ring(ctx, x, 440, 12, 30, F.mod(o.t, 1), C.amber, 3, P.progress(o.p))));
      }
      if (id === 'queue') P.leaf(ctx, "card", 'card', () => (H.card(ctx, x, 400, 270, 80, [s.queue[0] || 'empty'], P.progress(o.p), C.tealDk, P.hot(null, o.highlight === id) || !!s.queue.length)));
    } finally { P.end(_partC1656); } });
    if (step === 1) { P.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[400, 290], [485, 290]], P.progress(o.p)))); P.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, [[400, 290], [485, 290]], o))); }
    if (step === 2) { P.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[795, 340], [880, 400]], P.progress(o.p)))); P.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, [[795, 340], [880, 400]], o))); }
    const route = [[1035, 500], [1035, 555], [245, 555], [245, 500]];
    P.leaf(ctx, "link", 'edge', () => (H.link(ctx, route, P.progress(o.p), step === 4 ? C.amber : C.blueLt)));
    if (step === 4) P.leaf(ctx, "signal", 'edge', () => (H.signal(ctx, route, o)));
    P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:640,y:555,lx:430,ly:621,text:'Dispatch when stack is empty',color:FLAT.C.amber,p:P.progress(o.p),t:o.t,labels:o.labels!==false}))));
    P.leaf(ctx, "note", 'label', () => (H.footer(ctx, s.note, o)));
    });
  }
  K.register('langEventLoop',{ draw, states });
})();
