/* EXPLAIN.langThreads.draw(ctx,V,{p,t,labels,highlight,mode:'race'|'lock',step})
   .make(mode) returns one sequentially consistent interleaving of two
   read-modify-write increments, starting at 0. Not a C/C++ data-race model.
   step is number of completed events (fractional animates transfer); otherwise
   t/0.9. highlight:'A'|'B'. Both threads use the same lock in lock mode. */
(function () {
  'use strict';
  const F = FLAT, C = F.C, H = EXPLAIN.langHelpers;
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
    const o = H.begin(ctx, V, options), locked = o.mode === 'lock', trace = make(locked ? 'lock' : 'race'), s = H.sample(trace, o, 0.9), count = trace.length - 1;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, locked ? 'A shared lock protects the increment' : 'A race: two increments, one lost update', 'Schematic: each increment reads, then writes the value + 1.', o)));
    ['A', 'B'].forEach((id, i) => { const _partC1814 = window.EXPLAIN.parts.begin(ctx, id, 'group', undefined); try {
      const y = 270 + i * 180;
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, id, 50, y + 12, o, { color: i ? C.blueLt : C.tealLt })));
      window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[110, y], [1210, y]], window.EXPLAIN.parts.progress(o.p), i ? C.blueLt : C.tealLt)));
    } finally { window.EXPLAIN.parts.end(_partC1814); } });
    trace.slice(1).forEach((event, i) => { const _partC2047 = window.EXPLAIN.parts.begin(ctx, 'event-'+(i+1)+'-'+event.op, 'card', undefined, event.thread); try {
      const x = 170 + i * (1000 / Math.max(1, count - 1)), y = event.thread === 'A' ? 270 : 450;
      const done = i < s.i, active = i === s.i - 1 || window.EXPLAIN.parts.hot(null, o.highlight === event.thread);
      ctx.save(); ctx.globalAlpha *= done ? 1 : 0.2;
      window.EXPLAIN.parts.leaf(ctx, "card", 'card', () => (H.card(ctx, x, y, locked ? 118 : 180, 100, [event.op, ...(event.shown === null ? [] : [event.shown])], window.EXPLAIN.parts.progress(H.part(o, i, count)), event.thread === 'A' ? C.tealDk : C.blue, active)));
      ctx.restore();
    } finally { window.EXPLAIN.parts.end(_partC2047); } });
    window.EXPLAIN.parts.fragment(ctx, "counter", 'card', null, () => (H.card(ctx, 640, 580, 300, 80, ['counter = ' + s.current.value], window.EXPLAIN.parts.progress(o.p), C.tealDk, true)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx, s.current.action, 50, 610, o)));
    if (locked) window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "lock-status") ? H.text(ctx, 'Lock: ' + (s.current.owner || 'free'), 920, 610, o, { color: C.amber }) : undefined)));
    else window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((s.i === count ? H.call : H.nameCall)(ctx, o, 640, 540, 820, 545, s.i === count ? 'Expected 2; got 1' : 'Shared counter')));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.footer(ctx, locked ? 'Both threads must use this lock around the entire read-modify-write.' : 'One possible schedule. Language memory models may impose other rules.', o)));
    H.end(ctx);
  }
  H.register('langThreads', { draw, make });
})();
