/* EXPLAIN.causal.draw(ctx,V,{nodes,edges:[{from,to,sign:1|-1,points?,signAt?}],
     loop:false|true,center:[640,360]},o={p,t,alpha,labels,highlight,period:5,signal:true}).
   causal.layout(graph,{cx,cy,rx,ry,start:-90,direction:1,nodeW:240,nodeH:104})
     places one directed cycle on an ellipse and trims sampled arcs to node edges.
   loop:true automatically uses this layout unless graph already has ellipse metadata.
   Signs sit outside the path beside arrowheads; R/B sits in a small direction arrow.
   causal.polarity(edges) -> 1 (reinforcing), -1 (balancing), null (unknown).
   Signs mean same/opposite directional effect, all else equal, never good/bad.
   A fixed-size circulating spark is a reading guide, not a dynamic simulation.
   Negative feedback can oppose change; it does NOT guarantee stability. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.connect, C=F.C;
  function polarity(edges) {
    if (!Array.isArray(edges) || !edges.length || edges.some(e => !e || (e.sign !== 1 && e.sign !== -1))) return null;
    return edges.reduce((a,e)=>a*e.sign,1);
  }
  function cycle(g) {
    if(g.nodes.length<2 || g.edges.length!==g.nodes.length) return null;
    const next=new Map(); for(const e of g.edges){if(next.has(e.from))return null; next.set(e.from,e);}
    const out=[],seen=new Set();let at=g.nodes[0].id;
    while(!seen.has(at)){seen.add(at);const e=next.get(at);if(!e)return null;out.push(e);at=e.to;}
    return at===g.nodes[0].id && seen.size===g.nodes.length ? out : null;
  }
  function layout(g,o={}) {
    const error=EX.flow.validate(g);if(error)return {error};
    const order=cycle(g);if(!order)return {error:'Feedback needs one closed cycle'};
    const center=g.center||[640,400],cx=H.num(o.cx,center[0]),cy=H.num(o.cy,center[1]);
    const rx=H.pos(o.rx,H.pos(g.rx,420)),ry=H.pos(o.ry,H.pos(g.ry,185));
    const direction=o.direction===-1?-1:1,start=H.num(o.start,-90)*Math.PI/180,step=direction*F.TAU/order.length;
    const source=new Map(g.nodes.map(n=>[n.id,n]));
    const point=a=>[cx+rx*Math.cos(a),cy+ry*Math.sin(a)];
    const nodes=order.map((edge,i)=>{const p=point(start+i*step),n=source.get(edge.from);
      return Object.assign({},n,{x:p[0],y:p[1],w:H.pos(n.w,H.pos(o.nodeW,240)),h:H.pos(n.h,H.pos(o.nodeH,104))});});
    const inside=(p,n,pad)=>n.shape==='circle'?Math.hypot(p[0]-n.x,p[1]-n.y)<=Math.min(n.w,n.h)/2+pad:
      Math.abs(p[0]-n.x)<=n.w/2+pad&&Math.abs(p[1]-n.y)<=n.h/2+pad;
    const edges=[];
    for(let i=0;i<order.length;i++){
      const a=nodes[i],b=nodes[(i+1)%nodes.length],samples=[];
      for(let j=0;j<=180;j++)samples.push(point(start+step*(i+j/180)));
      const first=samples.findIndex(p=>!inside(p,a,18));let last=samples.length-1;
      while(last>=0&&inside(samples[last],b,22))last--;
      if(first<0||last<=first)return {error:'Ellipse is too small for these nodes'};
      const points=samples.slice(first,last+1),edge=Object.assign({},order[i],{points});
      delete edge.signAt;edges.push(edge);
    }
    return Object.assign({},g,{loop:true,nodes,edges,center:[cx,cy],ellipse:{cx,cy,rx,ry,direction,start}});
  }
  function signPosition(P,center) {
    const end=F.at(P,1),nx=-end[3],ny=end[2];
    const outward=center?((end[0]-center[0])*nx+(end[1]-center[1])*ny>=0?1:-1):-1;
    return [end[0]-end[2]*14+nx*32*outward,end[1]-end[3]*14+ny*32*outward];
  }
  function draw(ctx,V,g,o={}) {
    const error=EX.flow.validate(g); if(error)return H.notice(ctx,V,error,o);
    if(g.loop&&!g.ellipse){g=layout(g,o.layout||{});if(g.error)return H.notice(ctx,V,g.error,o);}
    const pol=polarity(g.edges);if(pol===null)return H.notice(ctx,V,'Every causal link needs +1 or -1',o);
    if(g.nodes.some(n=>!Number.isFinite(n.x)||!Number.isFinite(n.y)))return H.notice(ctx,V,'Causal nodes need x and y',o);
    const ordered=g.loop?cycle(g):g.edges;if(!ordered)return H.notice(ctx,V,'Feedback needs one closed cycle',o);
    const q=H.state(o);if (!window.EXPLAIN.parts.build(q.p) ||!q.alpha)return {polarity:pol};
    const map=new Map(g.nodes.map(n=>[n.id,n])), paths=ordered.map(e=>EX.flow.route(map.get(e.from),map.get(e.to),e));
    if(paths.some(pts=>pts.length<2||pts.some(p=>!Array.isArray(p)||!p.every(Number.isFinite))))return H.notice(ctx,V,'Invalid causal route',o);
    const screen=paths.map(p=>F.poly(F.map(p,H.view(V)))), total=screen.reduce((s,p)=>s+p.len,0);
    const color=g.loop && pol<0?C.coral:C.amber;
    ctx.save();ctx.globalAlpha*=q.alpha;
    ordered.forEach((e,i)=>{ return window.EXPLAIN.parts.part(ctx, String(e.id==null?'edge-'+e.from+'-'+e.to:e.id), 'group', () => {
      const p=window.EXPLAIN.parts.progress(F.stagger(q.p,i,ordered.length,0.4));
      EX.flow.arrow(ctx,V,paths[i],{p,t:q.t,color:C.blueLt,width:5,labels:false});
      {const a=e.signAt?H.point(e.signAt,V):signPosition(screen[i],g.loop?H.point(g.center,V):null);
        window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,a[0],a[1],20*F.ease.back(p,1.1),C.ink)));window.EXPLAIN.parts.leaf(ctx, "label-a-0", 'label', () => (H.label(ctx,e.sign===1?'+':'−',a[0],a[1]+11,p,{align:'center',color:e.sign<0?C.coral:C.amber,size:32})));}
    }); });
    // Carry the guide along edge lengths; jump only across the intervening node.
    if(o.signal!==false && q.p===1 && total>0){let d=F.mod(q.t/H.pos(o.period,5),1)*total;
      for(const path of screen){ const _partToken4 = window.EXPLAIN.parts.begin(ctx, 'signal-'+ordered[screen.indexOf(path)].from+'-'+ordered[screen.indexOf(path)].to, 'group'); try {if(d<=path.len){if(path.len>0)window.EXPLAIN.parts.leaf(ctx, "spark", 'mark', () => (F.spark(ctx,path,d/path.len,0.16,color,4)));break;}d-=path.len;} finally { window.EXPLAIN.parts.end(_partToken4); } }}
    if(g.loop){const a=H.point(g.center||[640,400],V), radius=H.pos(g.radius,44)*H.view(V).s;
      const direction=g.ellipse?g.ellipse.direction:1,ring=[];
      for(let j=0;j<=64;j++){const angle=-Math.PI*0.7+direction*j/64*Math.PI*1.7;ring.push([a[0]+radius*Math.cos(angle),a[1]+radius*Math.sin(angle)]);}
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx,ring,F.ease.out(q.p),{smooth:false,color,width:3,head:11,dash:pol<0?[8,6]:undefined})));
      {window.EXPLAIN.parts.leaf(ctx, "label-a-0", 'label', () => (H.label(ctx,pol>0?'R':'B',a[0],a[1]+16,q.p,{size:48,align:'center',color})));
        if (q.labels) window.EXPLAIN.parts.leaf(ctx, "label-a-0", 'label', () => (H.label(ctx,pol>0?'Reinforcing feedback':'Balancing feedback',a[0],a[1]+radius+48,q.p,{align:'center'})));}}
    ctx.restore();
    g.nodes.forEach((n,i)=>window.EXPLAIN.parts.part(ctx, String(n.id), 'node', () => (EX.flow.node(ctx,V,n,Object.assign({},o,{p:window.EXPLAIN.parts.progress(F.stagger(q.p,i,g.nodes.length,0.4)),highlight:window.EXPLAIN.parts.hot(null, H.selected(o.highlight,n.id))?1:0})))));
    return {polarity:pol,kind:g.loop?(pol>0?'reinforcing':'balancing'):'chain',graph:g};
  }
  H.register('causal',{draw,polarity,cycle,layout,signPosition});
})();
