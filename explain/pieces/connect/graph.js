/* EXPLAIN.graph.draw(ctx,V,{nodes:[{id,x,y,label,labelAt?:[x,y],icon?,r:34,color?}],
     edges:[{from,to,weight:1}],clusters:[{id?,x,y,w,h,label,color?}]},
     {p,t,alpha,labels,highlight:[ids],path:[ids],weightUnit:5,period:4}).
   Undirected weighted graph; width = weight * weightUnit screen px. Weight >0.
   Positions, cluster rectangles and labels are authored; no force simulation.
   Path must follow existing edges. Links imply association, not causation.
   Highlight changes colour, not the quantitative width. Nodes have equal default size. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.connect,C=F.C;
  function validate(g,o={}){
    const err=EX.flow.validate(g);if(err)return err;
    if(g.nodes.some(n=>!Number.isFinite(n.x)||!Number.isFinite(n.y)))return 'Graph nodes need x and y';
    if(g.edges.some(e=>e.from===e.to||!Number.isFinite(e.weight)||e.weight<=0))return 'Use positive weights; no self-links';
    const ids=new Set(g.nodes.map(n=>n.id)),path=H.list(o.path);
    if(path.some(id=>!ids.has(id)))return 'Path contains an unknown node';
    for(let i=1;i<path.length;i++)if(!g.edges.some(e=>(e.from===path[i-1]&&e.to===path[i])||(e.to===path[i-1]&&e.from===path[i])))return 'Path must follow existing links';
    return null;
  }
  function draw(ctx,V,g,o={}){
    const error=validate(g,o);if(error)return H.notice(ctx,V,error,o);
    const q=H.state(o),v=H.view(V),path=H.list(o.path),map=new Map(g.nodes.map(n=>[n.id,n]));
    if (!window.EXPLAIN.parts.build(q.p) ||!q.alpha)return;
    ctx.save();ctx.globalAlpha*=q.alpha;
    const clusters=H.list(g.clusters),clusterId=(c,i)=>String(c.id==null?'cluster-'+(i+1):c.id);
    // Explicit membership wins; otherwise the first authored rectangle containing the node centre.
    const owner=n=>{const i=clusters.findIndex((c,i)=>n.cluster!=null?clusterId(c,i)===String(n.cluster):n.x>=c.x&&n.x<=c.x+c.w&&n.y>=c.y&&n.y<=c.y+c.h);return i<0?null:clusterId(clusters[i],i);};
    H.list(g.clusters).forEach((c,i)=>{ return window.EXPLAIN.parts.part(ctx, clusterId(c,i), 'group', () => {
      const p=window.EXPLAIN.parts.progress(F.stagger(q.p,i,H.list(g.clusters).length,0.3)),b=H.box(v,c);
      ctx.save();ctx.globalAlpha*=F.ease.out(p)*0.22;window.EXPLAIN.parts.leaf(ctx, "panel", 'card', () => (H.round(ctx,b.x,b.y,b.w,b.h,28,H.color(c.color,C.blue))));ctx.restore();
      if (c.label)window.EXPLAIN.parts.leaf(ctx, "label-c-label", 'label', () => (H.label(ctx,c.label,b.x+24,b.y+45,p,{color:C.blueLt})));
    }); });
    const widths=[];
    g.edges.forEach((e,i)=>{ return window.EXPLAIN.parts.part(ctx, String(e.id == null ? 'edge-' + e.from + '-' + e.to : e.id), 'edge', () => {
      const a=map.get(e.from),b=map.get(e.to),pts=F.map([[a.x,a.y],[b.x,b.y]],v);
      let active=false;for(let j=1;j<path.length;j++)if((e.from===path[j-1]&&e.to===path[j])||(e.to===path[j-1]&&e.from===path[j]))active=true;
      const width=e.weight*H.pos(o.weightUnit,5);widths.push(width);
      window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx,pts,active?C.coral:C.blueLt,width,F.ease.out(window.EXPLAIN.parts.progress(F.stagger(q.p,i,g.edges.length,0.4))))));
    }); });
    if(path.length>1&&q.p===1){const P=F.poly(path.map(id=>H.point([map.get(id).x,map.get(id).y],v)));
      if(P.len)window.EXPLAIN.parts.leaf(ctx, "spark", 'mark', () => (F.spark(ctx,P,F.mod(q.t/H.pos(o.period,4),1),0.12,C.amber,4)));}
    g.nodes.forEach((n,i)=>{ return window.EXPLAIN.parts.named(ctx, String(n.id), 'node', owner(n), () => {
      const p=window.EXPLAIN.parts.progress(F.stagger(q.p,i,g.nodes.length,0.45)),a=H.point([n.x,n.y],v),r=H.pos(n.r,34)*v.s;
      const hi=path.includes(n.id)||window.EXPLAIN.parts.hot(null, H.selected(o.highlight,n.id));
      ctx.save();ctx.globalAlpha*=F.ease.out(p);window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,a[0],a[1],r*F.ease.back(p,1.1),H.color(n.color,C.teal))));
      ctx.strokeStyle=F.rgba(hi?C.coral:C.tealLt,hi?0.75+0.2*Math.sin(q.t*3):0.4);ctx.lineWidth=hi?4:2;
      ctx.beginPath();ctx.arc(a[0],a[1],Math.max(0.01,(r+6)*F.ease.back(p,1.1)),0,F.TAU);window.EXPLAIN.parts.leaf(ctx, "stroke", 'mark', () => (ctx.stroke()));
      if(n.icon)EX.icons.draw(ctx,null,n.icon,{x:a[0],y:a[1],size:r*1.3,p,labels:false,color:C.text});
      ctx.restore();if (n.label){const label=Array.isArray(n.labelAt)?H.point(n.labelAt,v):[a[0],a[1]+r+43];
        window.EXPLAIN.parts.leaf(ctx, "label-n-label", 'label', () => (H.label(ctx,n.label,label[0],label[1],p,{align:'center'})));}
    }); });ctx.restore();return {widths,path:path.slice()};
  }
  H.register('graph',{draw,validate});
})();
