/* Dreams pack adapters: EXPLAIN.dreamsKit. Requires FLAT, film.js and parts.js.
   Design coordinates are 1280x720 pixels; V={ox:0,oy:0,s:1}. No background.
   Common options: p=1, t=0 seconds, alpha=1, labels=true, animate=true,
   highlight=id | [ids] | {id:amount} | amount. Parts use the shared contract.
   Progress/highlight resolve INSIDE each scope. No whole-piece build fade:
   a child may build while its parent/global p is zero. Synchronous and stateless. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, P=EX.parts, C=F.C, H={};
  H.num=(v,d=0)=>Number.isFinite(v)?v:d;
  H.unit=(v,d=1)=>F.clamp(H.num(v,d));
  H.options=o=>o&&typeof o==='object'?o:{};
  H.time=o=>o.animate===false?0:H.num(o.t);
  H.progress=(o,i=0,n=1)=>P.progress(F.stagger(H.unit(o.p),i,n,0.35));
  H.hot=(o,id)=>P.hot(id,typeof o.highlight==='string'?+(o.highlight===id):
    Array.isArray(o.highlight)?+o.highlight.includes(id):o.highlight&&typeof o.highlight==='object'?
      H.unit(o.highlight[id],0):H.unit(o.highlight,0));
  H.color=(o,id,col=C.teal)=>F.mixHex(col,C.coral,H.hot(o,id));
  H.view=(ctx,V,o,fn)=>{
    V=H.options(V); ctx.save();
    try { ctx.translate(H.num(V.ox),H.num(V.oy)); const s=Math.max(0.001,H.num(V.s,1));
      ctx.scale(s,s); ctx.globalAlpha*=H.unit(o.alpha); ctx.lineCap='round';ctx.lineJoin='round';fn();
    } finally {ctx.restore();}
  };
  H.part=(ctx,id,kind,o,fn,i=0,n=1)=>P.part(ctx,id,kind,()=>fn(H.progress(o,i,n)));
  H.text=(ctx,id,text,x,y,o,extra={})=>P.part(ctx,id,'label',()=>{
    
    F.label(ctx,String(text),x,y,H.progress(o),Object.assign({size:36,weight:500,
      shadow:false},extra,{color:H.color(o,id,extra.color||C.text)}));
  });
  H.lines=(ctx,id,lines,x,y,o,extra={})=>P.part(ctx,id,'label',()=>{
    lines.forEach((s,i)=>H.text(ctx,'line-'+(i+1),s,x,y+i*(extra.leading||46),o,extra));
  });
  H.box=(ctx,x,y,w,h,col,q=1,r=20)=>{
    if(q<=0)return;ctx.save();ctx.globalAlpha*=F.ease.out(q);ctx.fillStyle=col;
    ctx.beginPath();F.rrect(ctx,x,y,w,h,r);ctx.fill();ctx.restore();
  };
  H.oval=(ctx,x,y,rx,ry,col,q=1)=>{
    if(q<=0)return;ctx.save();ctx.globalAlpha*=F.ease.out(q);ctx.fillStyle=col;
    ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,F.TAU);ctx.fill();ctx.restore();
  };
  H.line=(ctx,pts,col=C.tealLt,width=4,q=1,dash=[])=>{
    if(q<=0||pts.length<2)return;ctx.save();ctx.strokeStyle=col;ctx.lineWidth=width;ctx.setLineDash(dash);
    ctx.beginPath();F.line(ctx,F.sub(F.poly(pts),0,F.ease.out(q)));ctx.stroke();ctx.restore();
  };
  H.arrow=(ctx,pts,col,q=1)=>F.arrow(ctx,pts,F.ease.out(q),{color:col,width:5,head:13,smooth:false});
  H.star=(ctx,x,y,r,col,q=1)=>{
    if(q<=0)return;ctx.save();ctx.globalAlpha*=F.ease.out(q);ctx.fillStyle=col;ctx.beginPath();
    for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,k=i%2?r*.3:r;
      if(i===0)ctx.moveTo(x+Math.cos(a)*k,y+Math.sin(a)*k);else ctx.lineTo(x+Math.cos(a)*k,y+Math.sin(a)*k);}
    ctx.closePath();ctx.fill();ctx.restore();
  };
  /* Generic sleeping-person symbol, not a measured anatomical model.
     x,y is top-left, w is width. Closed eyelid; breathing is schematic. */
  H.sleeper=(ctx,id,x,y,w,o)=>H.part(ctx,id,'group',o,()=>{
    const u=w/400;
    H.part(ctx,'bed','region',o,q=>{H.box(ctx,x,y+120*u,w,28*u,H.color(o,'bed',C.blue),q,10*u);
      H.line(ctx,[[x+20*u,y+148*u],[x+20*u,y+180*u]],C.blueLt,8*u,q);
      H.line(ctx,[[x+380*u,y+148*u],[x+380*u,y+180*u]],C.blueLt,8*u,q);});
    H.part(ctx,'pillow','region',o,q=>H.box(ctx,x+12*u,y+65*u,110*u,55*u,C.blueLt,q,18*u));
    H.part(ctx,'body','region',o,q=>{
      const breath=2*Math.sin(H.time(o)*1.7)*u;
      H.box(ctx,x+113*u,y+(52*u)+breath,265*u,70*u,H.color(o,'body',C.teal),q,34*u);
    });
    H.part(ctx,'head','region',o,q=>{
      H.oval(ctx,x+75*u,y+65*u,41*u,40*u,H.color(o,'head',C.tealLt),q);
      H.part(ctx,'closed-eye','mark',o,z=>H.line(ctx,[[x+55*u,y+63*u],[x+66*u,y+68*u],[x+77*u,y+63*u]],C.ink,4*u,z));
    });
  });
  H.register=(name,api)=>{P.attach(api,name,2);EX[name]=api;EX.pieces[name]=api;};
  EX.dreamsKit=H;

  // Text is diagram content. Annotations retain the existing labels switch.
  H.annotation=(...args)=>{if(args[5].labels!==false)return H.text(...args);};
  H.annotationLines=(...args)=>{if(args[5].labels!==false)return H.lines(...args);};
})();
