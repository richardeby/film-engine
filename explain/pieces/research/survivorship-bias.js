/* EXPLAIN.survivorshipBias.draw(ctx,V,{p,t,labels,highlight,mode,title}).
   mode:'observed'|'missing' (default). highlight:returns|missing|inference.
   Stylised bomber, illustrative marks, NOT Wald's original diagram or damage data.
   Missing aircraft get no invented hit pattern. Counts, aircraft shape not historical. */
(function () {
  'use strict';
  const H = EXPLAIN.research, F = FLAT, C = F.C;
  function plane(ctx, x, y, s, ghost) { return EXPLAIN.parts.part(ctx,ghost?'missing-aircraft':'returning-aircraft','group',()=>{
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = ghost ? F.rgba(C.blueLt, 0.08) : C.teal;
    ctx.strokeStyle = ghost ? C.blueLt : C.tealLt; ctx.lineWidth = 3; if (ghost) ctx.setLineDash([8, 7]);
    // Top view: straight wings, four piston-engine nacelles and propellers,
    // rounded glazed nose, horizontal tailplane and a tail gunner position.
    const pts=[[-19,-38],[-170,-38],[-174,-28],[-170,23],[-19,14],[-13,104],[-69,104],[-72,124],[-12,120],[0,146],[12,120],[72,124],[69,104],[13,104],[19,14],[170,23],[174,-28],[170,-38],[19,-38],[19,-119]];
    ctx.beginPath();ctx.moveTo(0,-150);ctx.quadraticCurveTo(-19,-150,-19,-119);F.line(ctx,[[-19,-119],...pts]);ctx.quadraticCurveTo(19,-150,0,-150);ctx.closePath();ctx.fill();ctx.stroke();
    for(const [i,xx] of [-119,-62,62,119].entries()) EXPLAIN.parts.part(ctx,'engine-'+(i+1),'region',()=>{
      H.box(ctx,xx-11,-64,22,71,ghost?F.rgba(C.blueLt,.08):C.tealDk);
      H.line(ctx,[[xx-22,-70],[xx+22,-70]],ghost?C.blueLt:C.textDim,4);
      H.dot(ctx,xx,-70,4,ghost?C.blueLt:C.tealLt);
    });
    EXPLAIN.parts.part(ctx,'nose-glazing','region',()=>H.box(ctx,-11,-132,22,36,ghost?F.rgba(C.blueLt,.1):C.blue));
    EXPLAIN.parts.part(ctx,'tail-gunner','region',()=>{
      H.dot(ctx,0,137,9,ghost?F.rgba(C.blueLt,.1):C.blue);
      H.line(ctx,[[-3,140],[-3,157]],C.blueLt,2);H.line(ctx,[[3,140],[3,157]],C.blueLt,2);
    });
    if (!ghost) {
      [[-140, 4], [-99, -9], [-38, 10], [35, 5], [100, 8], [145, 13], [-5, 70], [8, 103], [-32, 115], [45, 117]].forEach(q => window.EXPLAIN.parts.part(ctx, 'damage-mark', 'group', () => (window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, q[0], q[1], 5, C.coral))))));
    } ctx.restore();
  }); }
  H.register('survivorshipBias', function (ctx, S) {
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, S, 'Survivorship bias: Abraham Wald', 'Returning WWII aircraft were a selected sample')));
    H.item(ctx, S, 0, 2, 310, 350, () => plane(ctx, 310, 350, 1.1, false));
    window.EXPLAIN.parts.part(ctx, 'label-' + String('returns'), 'label', () => (H.nameCall(ctx, S, 'returns', 420, 378, 65, 560, 'Observed returns')));
    H.item(ctx, S, 1, 2, 940, 350, () => plane(ctx, 940, 350, 1.1, true));
    window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (H.content(ctx, S, '?', 940, 385, { align: 'center', size: 72, color: C.blueLt })));
    window.EXPLAIN.parts.part(ctx, 'label-' + String('missing'), 'label', () => (H.nameCall(ctx, S, 'missing', 940, 515, 815, 560, 'Missing aircraft')));
    if (S.labels && S.mode !== 'observed') window.EXPLAIN.parts.part(ctx, String('inference'), 'card', () => (H.card(ctx, S, 'inference', 525, 225, 245, 170, 'Survivors\ncan hide\nvulnerability', 1, 2, C.indigo)));
    window.EXPLAIN.parts.leaf(ctx, "label-note", 'label', () => (H.note(ctx, S, (S.mode === 'observed' ? 'Observed damage excludes aircraft that did not return.' : 'Low survivor damage can reflect failure to return.') + '\nSchematic plane and marks; not historical damage data.')));
  });
})();
