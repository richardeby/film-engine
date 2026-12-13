/* EXPLAIN.sigint.draw(ctx,V,{p,t,labels,highlight,alpha,
     mode:'direction'|'traffic',source:[640,330],receivers=RECEIVERS,
     nodes=NODES,edges=EDGES,title,subtitle,note}).
   Direction: up to 3 receivers {id,x,y,lx,ly,text}; bearing rays pass through
   source. Ideal 2D geometry, illustrative uncertainty, not a locator tool.
   Traffic: up to 6 nodes {id,x,y,label}, 12 edges {from,to,count}; count sets
   line weight and packet rate (synthetic, no intercepted message content).
   Highlight uses receiver/node ids, 'source', or edge 'from:to'. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.intel2, C = F.C,K=EX.kit;
  const RECEIVERS = [
    { id: 'a', x: 220, y: 500, lx: 70, ly: 588, text: 'Receiver A' },
    { id: 'b', x: 1060, y: 500, lx: 940, ly: 588, text: 'Receiver B' },
    { id: 'c', x: 960, y: 236, lx: 930, ly: 179, text: 'Receiver C' },
  ];
  const NODES = [
    { id: 'a', label: 'A', x: 180, y: 365 },
    { id: 'b', label: 'B', x: 500, y: 245 },
    { id: 'c', label: 'C', x: 500, y: 490 },
    { id: 'd', label: 'D', x: 830, y: 365 },
    { id: 'e', label: 'E', x: 1120, y: 490 },
  ];
  const EDGES = [
    { from: 'a', to: 'b', count: 2 }, { from: 'a', to: 'c', count: 6 },
    { from: 'b', to: 'd', count: 3 }, { from: 'c', to: 'd', count: 4 },
    { from: 'd', to: 'e', count: 8 },
  ];
  function bearing(receiver, source) {
    const dx = source[0] - receiver.x, dy = source[1] - receiver.y;
    return [[receiver.x, receiver.y], [source[0] + dx * 0.4, source[1] + dy * 0.4]];
  }
  function direction(ctx, s) {
    const time=s.clock;
    H.heading(ctx, s, s.title || 'SIGINT · direction finding', s.subtitle || 'Intersecting bearings estimate a transmitter’s location');
    const source = Array.isArray(s.source) && s.source.length >= 2 ? [K.num(s.source[0],640),K.num(s.source[1],330)] : [640,330];
    const receivers = (Array.isArray(s.receivers) ? s.receivers : RECEIVERS).filter(r => r && Number.isFinite(r.x) && Number.isFinite(r.y)).slice(0,3);
    const fixes=receivers.map((r,i)=>H.effect(time,5+i*4,6+i*4)).reduce((a,b)=>a+b,0);
    const uncertainty=1+(receivers.length-fixes)*.36;
    window.EXPLAIN.parts.part(ctx,String("reference-grid"),'region',()=> (H.part(ctx, s.p, 0, 4, source[0], source[1], () => {
      // Decorative reference grid: no coordinates, distances or map claims.
      for (let i = 0; i < 7; i++) H.line(ctx, [[140+i*160,210],[140+i*160,530]], F.rgba(C.blueLt,0.1), 1);
      for (let i = 0; i < 5; i++) H.line(ctx, [[140,210+i*80],[1100,210+i*80]], F.rgba(C.blueLt,0.1), 1);
      ctx.fillStyle = F.rgba(C.amber, 0.12); ctx.beginPath(); ctx.ellipse(source[0],source[1],64*uncertainty,40*uncertainty,0,0,F.TAU); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill()));
      ctx.strokeStyle = F.rgba(C.amber,0.5); ctx.lineWidth = 2; window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.stroke()));
    })));
    receivers.forEach((r,i) => { return window.EXPLAIN.parts.part(ctx,String(r.id),'group',()=>{
      const q = window.EXPLAIN.parts.progress(F.stagger(s.p,i+1,4)), path = bearing(r,source);
      const arrival=5+i*4;
      H.line(ctx,path,H.hit(s.highlight,r.id) ? C.coral : C.tealLt,3,F.ease.out(q),[10,8]);
      // Bearings remain visible; each observation reduces the illustrative
      // uncertainty only after its token has reached the common intersection.
      EX.motion.mover(ctx,time,{start:2+i*4,end:arrival,path:[[r.x,r.y],source]});
      EX.motion.arrival(ctx,F.seg(time,arrival,(arrival)+.3),[source[0]-68,source[1]-44,136,88]);
      H.part(ctx,s.p,i+1,4,r.x,r.y,() => H.radio(ctx,r.x,r.y));
      H.nameCall(ctx,s,r.id,r.x,r.y,K.num(r.lx,r.x-80),K.num(r.ly,r.y+80),r.text || r.id,'','right',q);
    }); });
    window.EXPLAIN.parts.part(ctx,String("source"),'region',()=> (H.part(ctx,s.p,0,4,source[0],source[1],() => {
      H.dot(ctx,source[0],source[1],12,H.hit(s.highlight,'source') ? C.coral : C.amber);
      window.EXPLAIN.parts.leaf(ctx,String("glow"),'mark',()=> (F.glow(ctx,source[0],source[1],40,C.amber,0.4)));
      window.EXPLAIN.parts.leaf(ctx,String("ring"),'mark',()=> (F.ring(ctx,source[0],source[1],17,53,F.mod(s.t*0.6,1),C.amber,2)));
    })));
    H.call(ctx,s,'source',source[0],source[1],60,210,'Estimated source','Bearings intersect');
    H.note(ctx,s,s.note || 'Ideal bearings; real measurements have uncertainty.');
  }
  function traffic(ctx,s) {
    H.heading(ctx,s,s.title || 'SIGINT · traffic analysis',s.subtitle || 'Who communicates with whom, when and how much');
    const nodes = (Array.isArray(s.nodes) ? s.nodes : NODES).filter(n => n && Number.isFinite(n.x) && Number.isFinite(n.y)).slice(0,6);
    const byId = new Map(nodes.map(n => [n.id,n]));
    const edges = (Array.isArray(s.edges) ? s.edges : EDGES).filter(e => e && byId.has(e.from) && byId.has(e.to) && e.from !== e.to).slice(0,12);
    edges.forEach((e,i) => { return window.EXPLAIN.parts.part(ctx,String(e.from+':'+e.to),'edge',()=>{
      const a=byId.get(e.from), b=byId.get(e.to), dx=b.x-a.x, dy=b.y-a.y, dist=Math.hypot(dx,dy);
      if (dist < 90) return;
      const path=[[a.x+dx/dist*45,a.y+dy/dist*45],[b.x-dx/dist*52,b.y-dy/dist*52]],
        q=window.EXPLAIN.parts.progress(F.stagger(s.p,i,edges.length)), count=F.clamp(K.num(e.count,1),1,12), hi=H.hit(s.highlight,e.from+':'+e.to);
      window.EXPLAIN.parts.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx,path,F.ease.out(q),{color:hi?C.coral:C.blueLt,width:2+count*0.65,head:12,alpha:0.65})));
      H.packet(ctx,path,s.t*count/3,q,i*0.17);
    }); });
    nodes.forEach((n,i) => window.EXPLAIN.parts.part(ctx,String(n.id),'node',()=> (H.part(ctx,s.p,i,nodes.length,n.x,n.y,() => {
      H.dot(ctx,n.x,n.y,43,H.hit(s.highlight,n.id)?C.coral:C.tealDk);
      ctx.strokeStyle=C.tealLt; ctx.lineWidth=3; ctx.beginPath();ctx.arc(n.x,n.y,43,0,F.TAU);window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.stroke()));
       H.words(ctx,String(n.label || n.id),n.x,n.y+13,1,{size:40,align:'center'});
    }))));
    const first=edges[0];
    if(first) { const a=byId.get(first.from),b=byId.get(first.to);
      H.call(ctx,s,'links',(a.x+b.x)/2,(a.y+b.y)/2,60,184,'Communication links'); }
    const degree = n => edges.filter(e => e.from===n.id || e.to===n.id).length;
    const hub=nodes.slice().sort((a,b)=>degree(b)-degree(a))[0];
    if(hub && degree(hub)>0) H.call(ctx,s,hub.id,hub.x,hub.y-45,855,184,'Connected node');
    if(s.labels) H.words(ctx,'Line width = message count',60,610,s.p,{color:C.textDim,weight:400});
    H.note(ctx,s,s.note || 'Synthetic metadata; message content is not shown.');
  }
  function draw(ctx,V,o) { H.scene(ctx,V,o && o.mode==='traffic'?o:H.mechanism(o),s => s.mode==='traffic'?traffic(ctx,s):direction(ctx,s)); }
  EX.sigint={draw,bearing,RECEIVERS,NODES,EDGES}; window.EXPLAIN.parts.attach(EX.sigint,'sigint'); EX.pieces.sigint=EX.sigint;
})();
