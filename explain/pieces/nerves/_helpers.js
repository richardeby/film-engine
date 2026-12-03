/* Nervous-system pack helpers: EXPLAIN.nervesKit. Requires FLAT, film, parts.
   All pieces use draw(ctx,V={ox:0,oy:0,s:1},o={p:1,t:0,alpha:1,
   labels:true,highlight:id|[ids]|{id:amount},animate:true}). Design:1280x720.
   Pure functions; no canvas at load time. Every paint belongs to a native part.
   Groups never apply a build fade: a child can build when its parent p is zero.
   Teaching labels are 36 design px. See docs/nerves/ASSETS-NERVES.md. */
(function () {
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,P=EX.parts,C=F.C,H={};
  H.num=(v,d=0)=>Number.isFinite(v)?v:d;
  H.unit=(v,d=1)=>F.clamp(H.num(v,d));
  H.time=o=>H.num(o.t);
  H.q=o=>H.unit(P.progress(H.unit(o.p)));
  H.hot=(o,id)=>H.unit(Number(P.hot(id,typeof o.highlight==='string'?+(o.highlight===id):Array.isArray(o.highlight)?+o.highlight.includes(id):o.highlight&&typeof o.highlight==='object'?H.num(o.highlight[id]):H.num(o.highlight))),0);
  H.col=(o,id,c)=>F.mixHex(c,C.coral,H.hot(o,id));
  H.begin=(ctx,V,o)=>{
    V=V||{};ctx.save();ctx.translate(H.num(V.ox),H.num(V.oy));
    const s=Math.max(.001,H.num(V.s,1));ctx.scale(s,s);
    ctx.globalAlpha*=H.unit(o.alpha);ctx.lineCap='round';ctx.lineJoin='round';
  };
  H.group=(ctx,id,kind,fn)=>P.part(ctx,id,kind,fn);
  // Own a reused illustration as one part. The base neuron's absolute internal
  // parent IDs cannot safely be nested; forwarded paint stays in our inset scope.
  H.insetContext=ctx=>new Proxy(ctx,{get(target,key){const v=target[key];return typeof v==='function'?v.bind(target):v;},set(target,key,v){target[key]=v;return true;}});
  H.paint=(ctx,o,fn)=>{const q=H.q(o);if(q<=0)return;ctx.save();try{ctx.globalAlpha*=F.ease.out(q);fn(q);}finally{ctx.restore();}};
  H.text=(ctx,id,text,x,y,o={},extra={})=>H.group(ctx,id,'label',()=>{
    if(o.labels===false)return;H.paint(ctx,o,()=>F.text(ctx,text,x,y,Object.assign({size:36,color:C.text},extra)));
  });
  H.lines=(ctx,id,lines,x,y,o,extra={})=>H.group(ctx,id,'label',()=>{
    if(o.labels===false)return;H.paint(ctx,o,()=>lines.forEach((s,i)=>F.text(ctx,s,x,y+i*42,Object.assign({size:36,color:C.text},extra))));
  });
  H.note=(ctx,lines,o)=>H.lines(ctx,'qualification',Array.isArray(lines)?lines:[lines],640,652,o,{align:'center',color:C.textDim,weight:400});
  H.leader=(ctx,id,pts,color,o)=>H.group(ctx,id,'label',()=>{if(o.labels!==false)H.stroke(ctx,pts,color,2,o);});
  H.oval=(ctx,x,y,rx,ry,color,o)=>H.paint(ctx,o,()=>{ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,F.TAU);ctx.fill();});
  H.box=(ctx,x,y,w,h,color,o,r=18)=>H.paint(ctx,o,()=>{ctx.fillStyle=color;ctx.beginPath();F.rrect(ctx,x,y,w,h,r);ctx.fill();});
  H.poly=(ctx,pts,color,o)=>H.paint(ctx,o,()=>{ctx.fillStyle=color;ctx.beginPath();F.line(ctx,pts);ctx.closePath();ctx.fill();});
  H.stroke=(ctx,pts,color,width,o,dash)=>H.paint(ctx,o,q=>{ctx.strokeStyle=color;ctx.lineWidth=width;if(dash)ctx.setLineDash(dash);ctx.beginPath();F.line(ctx,F.sub(F.poly(pts),0,F.ease.out(q)));ctx.stroke();});
  H.edge=(ctx,id,pts,o,color=C.amber,options={})=>H.group(ctx,id,'edge',()=>{
    H.paint(ctx,o,q=>{const col=H.col(o,id,color);F.arrow(ctx,pts,F.ease.out(q),{color:col,width:4,head:11,smooth:false});
      if(o.animate!==false&&options.signal!==false){const u=F.mod(H.time(o)*.23+H.num(options.offset),1);if(u<=F.ease.out(q))F.spark(ctx,F.poly(pts),u,.08,C.amber,3,.7);}
    });
  });
  H.brain=(ctx,x,y,s,o,id='brain')=>H.group(ctx,id,'region',()=>{
    H.oval(ctx,x-19*s,y,26*s,31*s,H.col(o,id,C.teal),o);H.oval(ctx,x+19*s,y,26*s,31*s,H.col(o,id,C.teal),o);
    H.stroke(ctx,[[x,y-22*s],[x,y+24*s]],C.tealDk,3,o);
    for(const side of [-1,1])for(let i=0;i<3;i++)H.stroke(ctx,[[x+side*10*s,y-17*s+i*16*s],[x+side*28*s,y-22*s+i*16*s],[x+side*32*s,y-10*s+i*16*s]],C.tealLt,2,o);
  });
  H.body=(ctx,o)=>H.group(ctx,'body','region',()=>{
    H.oval(ctx,640,174,52,62,C.dusk,o);
    H.box(ctx,617,222,46,44,C.dusk,o);
    H.poly(ctx,[[572,257],[708,257],[725,354],[702,444],[578,444],[555,354]],C.dusk,o);
    for(const side of [-1,1]){
      H.stroke(ctx,[[640+side*70,276],[640+side*111,352],[640+side*149,423]],C.dusk,42,o);
      H.stroke(ctx,[[640+side*34,438],[640+side*40,516],[640+side*47,598]],C.dusk,47,o);
      H.stroke(ctx,[[640+side*47,603],[640+side*68,609]],C.dusk,30,o);
    }
  });
  H.register=(name,api)=>{if(EX[name]||EX.pieces[name])throw Error('nerves duplicate export: '+name);P.attach(api,name,2);EX[name]=api;EX.pieces[name]=api;};
  EX.nervesKit=H;

  // Diagram content survives labels:false; annotation helpers keep their guards.
  H.content = (...args) => {
    const state = args[5];
    if (state && state.labels === false) args[5] = { ...state, labels: true };
    return H.text(...args);
  };
  H.contentLines = (...args) => {
    const state = args[5];
    if (state && state.labels === false) args[5] = { ...state, labels: true };
    return H.lines(...args);
  };
})();
