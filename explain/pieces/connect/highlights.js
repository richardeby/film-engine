/* EXPLAIN.highlights.draw(ctx,V,{kind:'circle'|'underline'|'lens'|'step'|'tag',
     x,y,r:80,w:240,text?,number:1,source:[x,y],connectorStart?:[x,y],zoom:2,draw(ctx,V)},o).
   Common states o={p:1,t:0,alpha:1,labels:true,highlight:0,color:FLAT.C.coral}.
   Circle/underline mark authored geometry. Step pops a numbered badge.
   Tag defaults to 'Not to scale'. Lens clips a REDRAW callback with a transformed
   view: source world point appears at the lens centre at exactly zoom magnification.
   Callback must draw only source content (no lens recursion), and respect its V.
   No image buffers or browser APIs. Callback errors propagate after restoring state. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.connect,C=F.C;
  function lensView(V,d){const v=H.view(V),a=H.point([H.num(d.x),H.num(d.y)],v),src=H.point(d.source||[0,0],v),z=H.pos(d.zoom,2);
    return {ox:a[0]+(v.ox-src[0])*z,oy:a[1]+(v.oy-src[1])*z,s:v.s*z};}
  function draw(ctx,V,d={},o={}){return window.EXPLAIN.parts.leaf(ctx,"highlight-" + (d.kind || "circle"),'mark',()=>{
    const q=H.state(o);if (!window.EXPLAIN.parts.build(q.p) ||!q.alpha)return;const v=H.view(V),a=H.point([H.num(d.x,640),H.num(d.y,360)],v),r=H.pos(d.r,80)*v.s;
    const color=H.color(o.color,C.coral),p=F.ease.out(q.p);
    ctx.save();ctx.globalAlpha*=q.alpha;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=color;ctx.lineWidth=5;
    try{
      if(d.kind==='circle'){
        ctx.beginPath();ctx.arc(a[0],a[1],r,-Math.PI/2,-Math.PI/2+F.TAU*p);window.EXPLAIN.parts.leaf(ctx, "stroke", 'mark', () => (ctx.stroke()));
        if(H.unit(o.highlight)){ctx.globalAlpha*=0.35+0.15*Math.sin(q.t*3);ctx.lineWidth=2;ctx.beginPath();ctx.arc(a[0],a[1],r+8,0,F.TAU*p);window.EXPLAIN.parts.leaf(ctx, "stroke", 'mark', () => (ctx.stroke()));}
      }else if(d.kind==='underline'){
        window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx,[[a[0],a[1]],[a[0]+H.pos(d.w,240)*v.s,a[1]]],color,6,p)));
        window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,a[0]+H.pos(d.w,240)*v.s*p,a[1],5*F.ease.back(q.p),color)));
      }else if(d.kind==='step'){
        window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,a[0],a[1],H.pos(d.r,36)*v.s*F.ease.back(q.p,1.15),C.teal)));
        window.EXPLAIN.parts.leaf(ctx, "label-a-0", 'label', () => (H.label(ctx,String(Number.isInteger(d.number)&&d.number>0?d.number:1),a[0],a[1]+14,q.p,{size:42,align:'center'})));
      }else if(d.kind==='tag'){
        if(q.labels){
          // FLAT.chip sets its own alpha; express inherited opacity via its fade.
          const alpha=ctx.globalAlpha,fadeOut=alpha<0.5?1-Math.cbrt(alpha/4):Math.cbrt((1-alpha)/4);
          window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (F.chip(ctx,d.text||'Not to scale',a[0],a[1],q.p,{size:36,color,out:fadeOut})));
        }
      }else if(d.kind==='lens'){
        if(typeof d.draw!=='function')return H.notice(ctx,V,'Lens needs a drawing callback',o);
        const src=H.point(d.source||[0,0],v),radius=r*F.ease.back(q.p,1.05);
        const connector=Array.isArray(d.connectorStart)?H.point(d.connectorStart,v):src;
        window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx,[connector,a],color,2,p,[6,7])));
        ctx.save();try{ctx.beginPath();ctx.arc(a[0],a[1],radius,0,F.TAU);ctx.clip();
          window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,a[0],a[1],radius,C.navy)));d.draw(ctx,lensView(v,Object.assign({},d,{x:H.num(d.x,640),y:H.num(d.y,360)})));
        }finally{ctx.restore();}
        ctx.strokeStyle=color;ctx.lineWidth=5;ctx.beginPath();ctx.arc(a[0],a[1],radius,0,F.TAU);window.EXPLAIN.parts.leaf(ctx, "stroke", 'mark', () => (ctx.stroke()));
        window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (H.stroke(ctx,[[a[0]+r*0.7,a[1]+r*0.7],[a[0]+r*1.15,a[1]+r*1.15]],C.teal,18,p)));
        window.EXPLAIN.parts.leaf(ctx, "label-a-0", 'label', () => (H.label(ctx,'×'+H.format(H.pos(d.zoom,2),2),a[0],a[1]-r-24,q.p,{align:'center'})));
      }
    }finally{ctx.restore();}
  });}
  H.register('highlights',{draw,lensView});
})();
