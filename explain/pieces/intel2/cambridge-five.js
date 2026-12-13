/* EXPLAIN.cambridgeFive.draw(ctx,V,{p,t,labels,highlight,alpha,defections=1,
     nodes=NODES,hub='Soviet intelligence',title,subtitle,note}).
   A symbolic affiliation network, NOT a handler/contact map. Custom nodes
   (max 5): {id,first,last,defection?}; fixed readable slots. defections 0..1
   reveals date badges; highlight accepts node ids or 'hub'. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.intel2, C = F.C,K=EX.kit;
  const NODES = [
    { id: 'burgess', first: 'Guy', last: 'Burgess', defection: 1951 },
    { id: 'maclean', first: 'Donald', last: 'Maclean', defection: 1951 },
    { id: 'philby', first: 'Kim', last: 'Philby', defection: 1963 },
    { id: 'blunt', first: 'Anthony', last: 'Blunt' },
    { id: 'cairncross', first: 'John', last: 'Cairncross' },
  ];
  function draw(ctx, V, o) {
    H.scene(ctx, V, H.mechanism(o), s => {
      H.heading(ctx, s, s.title || 'The Cambridge Five', s.subtitle || 'Five British men who spied for Soviet intelligence');
      const nodes = (Array.isArray(s.nodes) ? s.nodes : NODES).filter(Boolean).slice(0, 5);
      const defectors=nodes.filter(n=>n.defection).slice(0,3);
      nodes.forEach((n, i) => { return window.EXPLAIN.parts.part(ctx,String(n.id),'node',()=>{
        const x = nodes.length === 1 ? 640 : 145 + 990 * i / Math.max(1, nodes.length - 1);
        const q = window.EXPLAIN.parts.progress(F.stagger(s.p, i, nodes.length)), hi = H.hit(s.highlight, n.id);
        const path = [[x, 395], [x, 430], [640, 490]];
        const round=defectors.indexOf(n), start=2+round*4;
        const linked=round<0?1:H.effect(s.clock,start,start+2.7);
        // Affiliation is visible from frame zero. A dated defection strengthens
        // that existing connection; it is not an intelligence delivery route.
        if(linked<1) H.line(ctx,path,F.rgba(C.blueLt,.2),hi?5:3);
        if(linked>0) H.line(ctx, path, hi ? C.coral : F.rgba(C.blueLt, 0.55), hi ? 5 : 3, linked);
        H.part(ctx, s.p, i, nodes.length, x, 300, () => {
          H.dot(ctx, x, 298, 58, C.indigo); H.person(ctx, x, 292, hi ? C.coral : C.teal);
          H.line(ctx, [[x - 29, 349], [x + 29, 349]], C.tealLt, 3);
          ctx.strokeStyle = F.rgba(C.tealLt, 0.3 + 0.1 * Math.sin(s.t * 2 + i)); ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(x, 298, 58, 0, F.TAU); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.stroke()));
        });
        H.nameCall(ctx, s, n.id, x, 264, x - 80, 186, String(n.first || ''), String(n.last || ''), 'right', q, true);
        if (n.defection) H.part(ctx, q * K.unit(s.defections), 0, 1, x, 378, () => {
          H.box(ctx, x - 58, 355, 116, 48, C.ink, hi ? C.coral : C.amber);
          H.words(ctx, String(n.defection), x, 391, 1, { align: 'center' });
        });
      }); });
      window.EXPLAIN.parts.part(ctx,String('hub'),'region',()=> (H.part(ctx, s.p, 4, 5, 640, 508, () => {
        H.box(ctx, 416, 475, 448, 68, C.tealDk, H.hit(s.highlight, 'hub') ? C.coral : C.tealLt);
         H.words(ctx, s.hub || 'Soviet intelligence', 640, 521, 1, { align: 'center' });
      })));
      // Three dated defections, not five invented contact/message transfers.
      // The existing year rides to the USSR; the entire network stays visible.
      defectors.forEach((n,round)=>{
        const i=nodes.indexOf(n),x=nodes.length===1?640:145+990*i/Math.max(1,nodes.length-1);
        window.EXPLAIN.parts.part(ctx,String(n.id),'node',()=>{
          EX.motion.mover(ctx,s.clock,{start:2+round*4,end:4.7+round*4,path:[[x,395],[x,430],[640,475]],label:String(n.defection)});
        });
        window.EXPLAIN.parts.part(ctx,'hub','region',()=>EX.motion.arrival(ctx,F.seg(s.clock,4.7+round*4,(4.7+round*4)+.3),[416,475,448,68]));
      });
      if (s.labels) H.words(ctx, 'Date badges = defections to the USSR', 640, 610,
        s.p * K.unit(s.defections), { align: 'center', color: C.textDim, weight: 400 });
      H.note(ctx, s, s.note || 'Affiliation links; not a complete contact or handler map.');
    });
  }
  EX.cambridgeFive = { draw, NODES }; window.EXPLAIN.parts.attach(EX.cambridgeFive,'cambridgeFive'); EX.pieces.cambridgeFive = EX.cambridgeFive;
})();
