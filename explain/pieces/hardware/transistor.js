/* EXPLAIN.transistor.draw(ctx,V,{p,t,labels,alpha,highlight,on})
   on:true|false overrides a slow two-state time cycle. An ideal enhancement
   nMOS cross-section at fixed positive drain-source bias; amber movement is
   conventional current from drain to source, NOT electrons through the gate.
   Highlight: gate, source, drain, channel. No analog/device simulation. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.hardwareHelpers;
  function draw(ctx, V, options = {}) {
    const o = H.options(options), on = typeof o.on === 'boolean' ? o.on : F.mod(o.t, 6) >= 3;
    H.begin(ctx, V, o); window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'A transistor as a switch', 'Ideal nMOS model | fixed positive drain-source bias')));
    window.EXPLAIN.parts.leaf(ctx, String('body'), 'card', () => (H.panel(ctx, o, 'body', 285, 350, 710, 190, window.EXPLAIN.parts.progress(o.p), C.tealDk, () => {
      window.EXPLAIN.parts.leaf(ctx, "p-type-body", 'label', () => (H.text(ctx, 'p-type body', 640, 510, 1, { align: 'center', color: C.textDim })));
      for (let i = 0; i < 14; i++) window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 310 + i * 49, 525, 2, C.tealLt)));
    })));
    window.EXPLAIN.parts.link(ctx, 'source', 'region', 'body', () => (H.panel(ctx, o, 'source', 325, 350, 180, 95, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 1, 5)), C.blue, () => {
      window.EXPLAIN.parts.leaf(ctx, "n", 'label', () => (H.text(ctx, 'n+', 415, 412, 1, { align: 'center' })));
    })));
    window.EXPLAIN.parts.link(ctx, 'drain', 'region', 'body', () => (H.panel(ctx, o, 'drain', 775, 350, 180, 95, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 2, 5)), C.blue, () => {
      window.EXPLAIN.parts.leaf(ctx, "n", 'label', () => (H.text(ctx, 'n+', 865, 412, 1, { align: 'center' })));
    })));
    window.EXPLAIN.parts.part(ctx, 'insulator', 'region', () => (H.item(ctx, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 3, 5)), 640, 330, () => {
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, 500, 325, 280, 15, C.blueLt, undefined, 5))); // insulating oxide
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[415, 350], [415, 285], [300, 285]], C.blueLt, 5)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[865, 350], [865, 285], [980, 285]], C.blueLt, 5)));
    })));
    window.EXPLAIN.parts.leaf(ctx, String('gate'), 'card', () => (H.panel(ctx, o, 'gate', 500, 245, 280, 60, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 4, 5)), on ? C.teal : C.indigo, () => {
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[640, 245], [640, 185]], on ? C.amber : C.blueLt, 5)));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, on ? 'VGS > Vth' : 'VGS < Vth', 640, 175, 1, { align: 'center', color: on ? C.amberCore : C.text })));
    })));
    window.EXPLAIN.parts.part(ctx, 'channel', 'region', () => (H.item(ctx, window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 4, 5)), 640, 360, () => {
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[505, 363], [775, 363]], on ? C.tealLt : F.rgba(C.blueLt, 0.18), 12)));
      if (on) {
        window.EXPLAIN.parts.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[865, 345], [865, 363], [415, 363], [415, 345]], o, true)));
        if (window.EXPLAIN.parts.hot('channel', H.hot(o, 'channel'))) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[505, 363], [775, 363]], C.coral, 4)));
      }
    })));
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'body/source', () => (H.call(ctx, o, [415, 390], 50, 420, 'Source')));
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'body/drain', () => (H.call(ctx, o, [865, 390], 1230, 420, 'Drain', undefined, 'left')));
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'gate', () => (H.call(ctx, o, [775, 275], 1230, 205, 'Gate', 'controls channel', 'left')));
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'insulator', () => (H.call(ctx, o, [640, 332], 50, 230, 'Insulator')));
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'channel', () => (H.call(ctx, o, [620, 363], 50, 600, on ? 'Channel formed' : 'No inversion channel')));
    if (o.labels) window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, on ? 'ON: current can flow' : 'OFF: idealized zero current', 1230, 600, window.EXPLAIN.parts.progress(o.p), { align: 'right', color: C.amberCore })));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, o, 'Simplified cross-section; real devices have leakage and capacitance.')));
    ctx.restore(); return { on };
  }
  H.register('transistor', { draw });
})();
