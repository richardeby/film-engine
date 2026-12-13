/* EXPLAIN.adaptiveImmune.draw(ctx,V,{p,t,labels,highlight,
     mode:'response'|'vaccine',response:0..1}).
   Timeline response builds activation -> effectors / memory; default 1.
   highlight: presenter|helper|b|plasma|killer|infected|memoryB|memoryT|antigen.
   Simplified T-dependent response, not a treatment or vaccine-effectiveness
   model. Shapes stand for cells; Y symbols stand for antibodies (not to scale).
   drawAntibody(ctx,x,y,size,color,angle) is also reusable independently. */
(function () {
  'use strict';
  const F = window.FLAT, C = F.C, H = window.EXPLAIN.bio2,K=window.EXPLAIN.kit;
  function antigen(ctx, x, y, r = 15) { return window.EXPLAIN.parts.part(ctx, "antigen", 'region', () => {
    const pts = []; for (let i = 0; i < 12; i++) {
      const a = i / 12 * F.TAU, rad = i % 2 ? r * 0.62 : r;
      pts.push([x + Math.cos(a) * rad, y + Math.sin(a) * rad]);
    }
    ctx.beginPath(); F.line(ctx, pts); ctx.closePath(); ctx.fillStyle = C.coral; window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
  }); }
  function immuneCell(ctx, o, id, x, y, p, color = C.teal) { return window.EXPLAIN.parts.leaf(ctx, id, 'cell', () => {
    window.EXPLAIN.parts.leaf(ctx, "specimen", 'group', () => (H.pop(ctx, x, y, p, () => {
      H.cell(ctx, 0, 0, 57, color, o.t);
      if (id === 'b' || id === 'memoryB') for (const a of [-1, 0, 1]) window.EXPLAIN.parts.leaf(ctx, "antibody", 'mark', () => (H.antibody(ctx, a * 33, -44 + Math.abs(a) * 10, 0.47, C.tealLt)));
      if (id === 'b') antigen(ctx, -39, -47, 8);
      if (id === 'presenter') {
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[39, -35], [58, -35]], C.blueLt, 7))); antigen(ctx, 59, -44, 10);
      }
      if (id === 'infected') { antigen(ctx, 15, 19, 14); antigen(ctx, -31, -22, 10); }
      if (id === 'killer') for (let i = 0; i < 5; i++) window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, 10 + i * 6, -25 + (i % 2) * 18, 3, 3, C.amber)));
      if (id === 'memoryB' || id === 'memoryT') {
        ctx.setLineDash([6, 6]); ctx.beginPath(); ctx.arc(0, 0, 68, 0, F.TAU);
        ctx.strokeStyle = C.blueLt; ctx.lineWidth = 3; window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (ctx.stroke())); ctx.setLineDash([]);
      }
    })));
    if (p > 0) H.focus(ctx, o, id, x, y, 75);
  }); }
  function responseView(ctx, o) {
    const r = K.unit(o.response, 1), on = (a, b) => o.p * F.seg(r, a, b);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'The adaptive immune response', 'Specific recognition and helper signals activate different cell roles')));
    const a = Object.assign({}, o, { p: on(0, 0.3) }), b = Object.assign({}, o, { p: on(0.25, 0.65) }), c = Object.assign({}, o, { p: on(0.55, 1) });
    window.EXPLAIN.parts.part(ctx, "presenter-to-helper", 'edge', () => (H.arrow(ctx, a, [[240, 355], [400, 355]], { color: C.tealLt })));
    window.EXPLAIN.parts.part(ctx, "helper-to-b", 'edge', () => (H.arrow(ctx, b, [[535, 321], [635, 243], [697, 235]], { dash: [7, 7] })));
    window.EXPLAIN.parts.part(ctx, "helper-to-killer", 'edge', () => (H.arrow(ctx, b, [[535, 389], [635, 470], [697, 480]], { dash: [7, 7] })));
    window.EXPLAIN.parts.part(ctx, "b-to-plasma", 'edge', () => (H.arrow(ctx, c, [[832, 235], [997, 235]], { color: C.tealLt })));
    window.EXPLAIN.parts.part(ctx, "killer-to-infected", 'edge', () => (H.arrow(ctx, c, [[832, 480], [997, 480]], { color: C.coral })));
    immuneCell(ctx, o, 'presenter', 170, 355, H.build(o));
    immuneCell(ctx, o, 'helper', 470, 355, a.p, C.blue);
    immuneCell(ctx, o, 'b', 760, 235, b.p);
    immuneCell(ctx, o, 'plasma', 1070, 235, c.p);
    immuneCell(ctx, o, 'killer', 760, 480, b.p, C.blue);
    immuneCell(ctx, o, 'infected', 1070, 480, c.p, C.tealDk);
    window.EXPLAIN.parts.link(ctx, "label", 'label', 'presenter', () => (H.cardName(ctx, o, 'presenter', 229, 311, 48, 540, 'Presenter cell', { sub: 'displays antigen' })));
    window.EXPLAIN.parts.link(ctx, "label", 'label', 'helper', () => (H.cardName(ctx, a, 'helper', 470, 355, 365, 540, 'Helper T cell', { sub: 'helps B and T cells' })));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "b", () => (H.content(ctx, b, 'B cell', 760, 158, { align: 'center' })));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "plasma", () => (H.content(ctx, c, 'Plasma cell', 1070, 158, { align: 'center' })));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "killer", () => (H.content(ctx, b, 'Killer T cell', 760, 606, { align: 'center' })));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "infected", () => (H.content(ctx, c, 'Infected cell', 1070, 606, { align: 'center' })));
    window.EXPLAIN.parts.leaf(ctx, "label-kills", 'label', () => (H.text(ctx, c, 'kills', 912, 449, { align: 'center', color: C.coral })));
    for (let i = 0; i < 4; i++) {const _scopeA3477 = window.EXPLAIN.parts.begin(ctx, 'antibody-' + (i + 1), 'region', undefined); try {

      window.EXPLAIN.parts.leaf(ctx, "specimen", 'group', () => (H.pop(ctx, 1000 + i * 51, 336 + Math.sin(o.t * 1.6 + i) * 3, c.p, () => window.EXPLAIN.parts.leaf(ctx, "antibody", 'mark', () => (H.antibody(ctx, 0, 0, 0.8))))));
    
} finally { window.EXPLAIN.parts.end(_scopeA3477); }
}
    window.EXPLAIN.parts.leaf(ctx, "label-antibodies", 'label', () => (H.text(ctx, c, 'Antibodies', 1090, 394, { align: 'center' })));
    window.EXPLAIN.parts.leaf(ctx, "label-one-t-dependent-response-antigen-recognition-and-signalling-simp", 'label', () => (H.note(ctx, o, 'One T-dependent response; antigen recognition and signalling simplified.')));
  }
  function vaccineView(ctx, o) {
    const time=K.unit(o.playback,1)*16, M=window.EXPLAIN.motion;
    // All cells, memory rings, labels and branch arrows exist at the outset.
    // Colour records activation/maturation, never a change of cell identity.
    const bActive=F.smooth(F.seg(time,2.7,3.5)), tActive=F.smooth(F.seg(time,5.4,6.2));
    const bMemory=F.smooth(F.seg(time,8.8,9.6)), tMemory=F.smooth(F.seg(time,12.4,13.2));
    const r = K.unit(o.response, 1), primed = o.p * F.seg(r, 0, 0.55), memory = o.p * F.seg(r, 0.4, 1);
    const a = Object.assign({}, o, { p: primed }), b = Object.assign({}, o, { p: memory });
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'Vaccination prepares immune memory', 'Vaccine antigens prime specific B- and T-cell responses')));
    window.EXPLAIN.parts.part(ctx, "antigen", 'region', () => (H.pop(ctx, 160, 345, H.build(o), () => {
      window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, 0, 0, 67, 67, C.navy, C.teal))); antigen(ctx, 0, 0, 31);
    })));
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, a, [[242, 345], [344, 345]], { color: C.tealLt })));
    window.EXPLAIN.parts.part(ctx, "priming", 'card', () => (H.pop(ctx, 600, 365, primed, () => window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, -230, -163, 460, 326, C.navy, C.dusk))))));
    window.EXPLAIN.parts.link(ctx, 'b', 'cell', "priming", () => (immuneCell(ctx, o, 'b', 485, 305, primed, F.mixHex(C.dusk,C.teal,bActive))));
    window.EXPLAIN.parts.link(ctx, 'helper', 'cell', "priming", () => (immuneCell(ctx, o, 'helper', 708, 427, primed, F.mixHex(C.dusk,C.blue,tActive))));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "priming/b", () => (H.content(ctx, a, 'B cells', 485, 217, { align: 'center' })));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "priming/helper", () => (H.content(ctx, a, 'T cells', 708, 521, { align: 'center' })));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "priming", () => (H.content(ctx, a, 'Recognition +', 554, 310)));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "priming", () => (H.content(ctx, a, 'presentation', 402, 452)));
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, b, [[847, 295], [950, 262]], { color: C.tealLt })));
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, b, [[847, 435], [950, 482]], { color: C.blueLt })));
    immuneCell(ctx, o, 'memoryB', 1045, 262, memory, F.mixHex(C.dusk,C.teal,bMemory));
    immuneCell(ctx, o, 'memoryT', 1045, 482, memory, F.mixHex(C.dusk,C.blue,tMemory));
    window.EXPLAIN.parts.link(ctx, "label", 'label', 'antigen', () => (H.cardName(ctx, o, 'antigen', 160, 345, 48, 544, 'Vaccine antigen')));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "memoryB", () => (H.content(ctx, b, 'Memory B cells', 1045, 165, { align: 'center' })));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "memoryT", () => (H.content(ctx, b, 'Memory T cells', 1045, 605, { align: 'center' })));
    window.EXPLAIN.parts.leaf(ctx, "label-memory-can-speed-later-responses", 'label', () => (H.note(ctx, o, 'Memory can speed later responses.', 637)));
    window.EXPLAIN.parts.leaf(ctx, "label-priming-simplified-protection-varies-by-vaccine-and-person", 'label', () => (H.note(ctx, o, 'Priming simplified; protection varies by vaccine and person.')));
    const beats=[
      {start:1.2,at:2.7,path:[[198,345],[242,345],[344,345],[390,345],[425,305]],target:[485,305]},
      {start:3.5,at:5.4,path:[[485,365],[620,365],[620,377],[660,400]],target:[708,427]},
      {start:6.2,at:8.8,path:[[525,265],[545,245],[818,245],[847,295],[950,262],[976,262]],target:[1045,262]},
      {start:9.6,at:12.4,path:[[768,427],[810,435],[847,435],[950,482],[976,482]],target:[1045,482]},
    ];
    for(const beat of beats){
      M.mover(ctx,time,{start:beat.start,end:beat.at,path:beat.path});
      M.arrival(ctx,F.seg(time,beat.at,beat.at+.8),{x:beat.target[0],y:beat.target[1],r:57});
    }
  }
  K.register('adaptiveImmune', {
    draw(ctx, V, o = {}) { H.draw(ctx, V, o.mode==='vaccine'?{...o,playback:K.unit(o.p,1),p:1,t:16}:o, (a) => a.mode === 'vaccine' ? vaccineView(ctx, a) : responseView(ctx, a)); },
    drawAntibody: H.antibody,
  });
})();
