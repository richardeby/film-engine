/* EXPLAIN.langThreads.draw(ctx,V,{p,t,labels,highlight,mode:'race'|'lock',step})
   .make(mode) returns one sequentially consistent interleaving of two
   read-modify-write increments, starting at 0. Not a C/C++ data-race model.
   step is number of completed events (fractional animates transfer); otherwise
   t/0.9. highlight:'A'|'B'. Both threads use the same lock in lock mode. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C, H = EXPLAIN.langHelpers;
  function make(mode) {
    const events = mode === 'lock' ? [
      ['A', 'lock'], ['B', 'wait'], ['A', 'read'], ['A', 'write'], ['A', 'unlock'], ['B', 'lock'], ['B', 'read'], ['B', 'write'], ['B', 'unlock'],
    ] : [['A', 'read'], ['B', 'read'], ['A', 'write'], ['B', 'write']];
    const r = { A: null, B: null }; let value = 0, owner = null;
    const trace = [{ value, owner, registers: { ...r }, action: 'Start: counter = 0' }];
    events.forEach(([thread, op]) => {
      if (op === 'lock') owner = thread;
      if (op === 'unlock') owner = null;
      if (op === 'read') r[thread] = value;
      if (op === 'write') value = r[thread] + 1;
      const shown = op === 'read' ? r[thread] : op === 'write' ? value : null;
      trace.push({ thread, op, shown, value, owner, registers: { ...r }, action: thread + ': ' + op + (shown === null ? '' : ' ' + shown) });
    });
    return trace;
  }
  function draw(ctx, V, options = {}) {
    const o = K.state(options), locked = o.mode === 'lock', trace = make(locked ? 'lock' : 'race'), s = H.sample(trace, o, 0.9), count = trace.length - 1;
    return K.view(ctx,{view:V,alpha:o.alpha,scaleMin:.01},()=>{
    P.leaf(ctx, "title", 'title', () => (H.heading(ctx, locked ? 'A shared lock protects the increment' : 'A race: two increments, one lost update', 'Schematic: each increment reads, then writes the value + 1.', o)));
    ['A', 'B'].forEach((id, i) => { const _partC1814 = P.begin(ctx, id, 'group', undefined); try {
      const y = 270 + i * 180;
      P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(id),x:50,y:y + 12,p:P.progress(o.p),shadow:true, color: i ? C.blueLt : C.tealLt }))));
      P.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[110, y], [1210, y]], P.progress(o.p), i ? C.blueLt : C.tealLt)));
    } finally { P.end(_partC1814); } });
    trace.slice(1).forEach((event, i) => { const _partC2047 = P.begin(ctx, 'event-'+(i+1)+'-'+event.op, 'card', undefined, event.thread); try {
      const x = 170 + i * (1000 / Math.max(1, count - 1)), y = event.thread === 'A' ? 270 : 450;
      const done = i < s.i, active = i === s.i - 1 || P.hot(null, o.highlight === event.thread);
      ctx.save(); ctx.globalAlpha *= done ? 1 : 0.2;
      P.leaf(ctx, "card", 'card', () => (H.card(ctx, x, y, locked ? 118 : 180, 100, [event.op, ...(event.shown === null ? [] : [event.shown])], K.progress(o.p,{i,n:count,spread:.48}), event.thread === 'A' ? C.tealDk : C.blue, active)));
      ctx.restore();
    } finally { P.end(_partC2047); } });
    P.fragment(ctx, "counter", 'card', null, () => (H.card(ctx, 640, 580, 300, 80, ['counter = ' + s.current.value], P.progress(o.p), C.tealDk, true)));
    P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(s.current.action),x:50,y:610,p:P.progress(o.p),shadow:true,role:'annotation',labels:o.labels!==false}))));
    if (locked) P.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "lock-status") ? K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String('Lock: ' + (s.current.owner || 'free')),x:920,y:610,p:P.progress(o.p),shadow:true, color: C.amber })) : undefined)));
    else P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:640,y:540,lx:820,ly:545,text:s.i === count ? 'Expected 2; got 1' : 'Shared counter',color:FLAT.C.amber,p:P.progress(o.p),t:o.t,labels:o.labels!==false,role:s.i === count?'annotation':'name'}))));
    P.leaf(ctx, "note", 'label', () => (H.footer(ctx, locked ? 'Both threads must use this lock around the entire read-modify-write.' : 'One possible schedule. Language memory models may impose other rules.', o)));
    });
  }
  K.register('langThreads',{ draw, make });
})();
