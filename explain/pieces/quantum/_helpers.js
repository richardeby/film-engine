/* EXPLAIN.quantumKit: private-to-pack drawing helpers and finite guards.
   Depends only on FLAT, film and parts. Design plane 1280x720; V={ox,oy,s}.
   Common options: p:1, t:0, alpha:1, labels:true, highlight:ID or {ID:0..1},
   plus native parts/only/except. No canvas creation, random state or I/O.
   Groups never gate their children: resolve build/highlight inside each scope. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, P = EX.parts, C = F.C;
  const H = {};
  H.num = (v, fallback = 0) => Number.isFinite(v) ? v : fallback;
  H.bound = (v, fallback, lo, hi) => F.clamp(H.num(v, fallback), lo, hi);
  H.fixed = (v, n = 2) => H.num(v).toFixed(n);
  H.pct = v => H.fixed(100 * v, 1) + '%';
  H.state = o => ({p:H.bound(o.p,1,0,1),t:H.num(o.t),alpha:H.bound(o.alpha,1,0,1),labels:o.labels!==false,highlight:o.highlight||{}});
  H.stage = (ctx,V,o,fn) => {
    V = V || {}; const s = H.state(o);
    ctx.save();
    try { ctx.translate(H.num(V.ox),H.num(V.oy)); const z=H.bound(V.s,1,.001,100);ctx.scale(z,z);
      ctx.globalAlpha *= s.alpha;ctx.lineCap='round';ctx.lineJoin='round';return fn(s);
    } finally {ctx.restore();}
  };
  H.accent = (s,id,col=C.tealLt) => {
    const h=typeof s.highlight==='string' ? +(s.highlight===id) : H.bound(s.highlight[id],0,0,1);
    return F.mixHex(col,C.coral,H.bound(P.hot(id,h),0,0,1));
  };
  H.part = (ctx,s,id,kind,fn) => P.part(ctx,id,kind,()=>fn(H.bound(P.progress(s.p),1,0,1)));
  H.ink = (ctx,q,fn) => {if(q<=0)return;ctx.save();try{ctx.globalAlpha*=F.ease.out(q);fn();}finally{ctx.restore();}};
  H.label = (ctx,s,id,text,x,y,o={}) => {
    if(!s.labels)return;
    H.part(ctx,s,id,'label',q=>F.label(ctx,String(text),x,y,q,{size:o.size||36,weight:o.weight||600,
      align:o.align||'left',color:H.accent(s,id,o.color||C.text),shadow:false}));
  };
  H.title=(ctx,s,title,sub)=>H.part(ctx,s,'title','title',()=>{
    H.label(ctx,s,'heading',title,60,65,{size:46});
    if(sub)H.label(ctx,s,'subtitle',sub,60,116,{color:C.textDim,weight:400});
  });
  H.note=(ctx,s,text)=>H.label(ctx,s,'note',text,60,674,{color:C.textDim,weight:400});
  H.line=(ctx,pts,col=C.blueLt,width=3,dash=[])=>{if(pts.length<2)return;ctx.save();try{
    ctx.strokeStyle=col;ctx.lineWidth=width;ctx.setLineDash(dash);ctx.beginPath();F.line(ctx,pts);ctx.stroke();
  }finally{ctx.restore();}};
  H.curve=(ctx,pts,q,col,width=4)=>{if(q<=0||pts.length<2)return;H.line(ctx,F.sub(F.poly(pts),0,q),col,width);};
  H.box=(ctx,x,y,w,h,col=C.indigo,r=16)=>{if(w<=0||h<=0)return;ctx.fillStyle=col;ctx.beginPath();F.rrect(ctx,x,y,w,h,r);ctx.fill();};
  H.dot=(ctx,x,y,r,col=C.amber)=>{ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,F.TAU);ctx.fill();};
  H.arrow=(ctx,pts,q,col=C.amber,width=4)=>F.arrow(ctx,pts,q,{color:col,width,smooth:false});
  H.samples=(fn,a=0,b=1,n=180)=>Array.from({length:n+1},(_,i)=>fn(a+(b-a)*i/n));
  H.area=(ctx,pts,y,col)=>{if(!pts.length)return;ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(pts[0][0],y);F.line(ctx,[[pts[0][0],y],...pts,[pts.at(-1)[0],y]]);ctx.closePath();ctx.fill();};
  H.register=(name,api)=>{if(!name.startsWith('quantum')||EX[name])throw Error('quantum registration collision: '+name);P.attach(api,name);EX[name]=api;EX.pieces[name]=api;};
  if(EX.quantumKit)throw Error('quantumKit already loaded');
  EX.quantumKit=H;

  // Diagram content survives labels:false; annotation helpers keep their guards.
  H.content = (...args) => {
    const state = args[1];
    if (state && state.labels === false) args[1] = { ...state, labels: true };
    return H.label(...args);
  };
})();
