/* EXPLAIN.forces.draw(ctx,V,o): horizontal free-body diagram, or mode:'pair'.
   Common p,t,labels,highlight,alpha; mass kg (2), g (9.8), applied N (12),
   friction N (4, kinetic, opposes rightward slip), mode:'body'|'pair'.
   Body mode is an instantaneous force snapshot, not an integrated trajectory.
   solve(o) returns N,weight,net,a. Highlights: gravity,normal,friction,applied,net.
   Pair mode shows an equal/opposite contact pair on DIFFERENT objects. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.physics, C=F.C;
  function solve(o={}) {
    const mass=H.range(o.mass,2,0.1,1000),g=H.range(o.g,9.8,0,30);
    const applied=H.range(o.applied,12,-1000,1000),friction=H.range(o.friction,4,0,1000);
    return {mass,g,applied,friction,weight:mass*g,normal:mass*g,net:applied-friction,a:(applied-friction)/mass};
  }
  function draw(ctx,V,o={}) { H.stage(ctx,V,o,()=>{
    const s=solve(o);
    if(o.mode==='pair') {
      H.leaf(ctx, "title", 'title', () => (H.title(ctx,'Newton’s third law','A contact pair acts on two different objects.',o)));
      H.part(ctx,o,0,3,640,350,()=>{
        H.reference(ctx, "A", 'region', () => (H.box(ctx,320,265,320,190,C.teal))); H.reference(ctx, "B", 'region', () => (H.box(ctx,640,265,320,190,C.blue)));
        H.reference(ctx, "ground", 'region', () => (H.floor(ctx,250,1030,458)));
      });
      H.leaf(ctx, "A", 'label', () => (H.content(ctx,'A',460,370,o,{size:54}))); H.leaf(ctx, "B", 'label', () => (H.content(ctx,'B',780,370,o,{size:54})));
      const force=Math.abs(s.applied), len=Math.min(220,force*12);
      H.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[640,310],[640-len,310],C.coral,window.EXPLAIN.parts.progress(H.p(o,1,3)))));
      H.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[640,410],[640+len,410],C.amber,window.EXPLAIN.parts.progress(H.p(o,2,3)))));
      H.reference(ctx, "annotation", 'label', () => (H.call(ctx,o,`B on A: ${H.fmt(force)} N`,640-len,310,110,200,{color:C.coral})));
      H.reference(ctx, "annotation", 'label', () => (H.call(ctx,o,`A on B: ${H.fmt(force)} N`,640+len,410,790,550,{color:C.amber})));
      H.leaf(ctx, "Equal size, opposite direction; arrows offset for clarity.", 'label', () => (H.note(ctx,'Equal size, opposite direction; arrows offset for clarity.',o))); return;
    }
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,'Forces → acceleration',`Rightward sliding • mass ${H.fmt(s.mass)} kg • g = ${H.fmt(s.g)} m/s²`,o)));
    const x=440,y=352,k=Math.min(9,185/Math.max(1,s.weight,s.normal,Math.abs(s.applied),s.friction));
    H.scope(ctx, "body", 'region', () => (H.part(ctx,o,0,5,x,y,()=>{H.reference(ctx, "body", 'region', () => (H.box(ctx,x-60,y-48,120,96,C.teal)));H.leaf(ctx, "dot", 'region', () => (H.dot(ctx,x,y,8,C.text)));})));
    const vectors=[['gravity',[x,y+s.weight*k],s.weight,C.blue,160,605],
      ['normal',[x,y-s.normal*k],s.normal,C.tealLt,120,185],
      ['friction',[x-s.friction*k,y],s.friction,C.coral,90,285],
      ['applied',[x+s.applied*k,y],s.applied,C.amber,600,245]];
    vectors.forEach(([name,end,value,col,lx,ly],i)=>{ return H.scope(ctx, name, 'region', () => {
      H.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[x,y],end,H.color(o,name,col),window.EXPLAIN.parts.progress(H.p(o,i+1,5)))));
      H.reference(ctx, "annotation", 'label', () => (H.call(ctx,o,`${name} ${H.fmt(Math.abs(value))} N`,...end,lx,ly,{color:col,name,i:i+1,n:5})));
    }); });
    H.scope(ctx, "equation", 'region', () => (H.part(ctx,o,3,5,1000,300,()=>{
      H.leaf(ctx, "ΣF = ma", 'label', () => (H.text(ctx,'ΣF = ma',850,235,o,{size:46})));
      H.leaf(ctx, "text", 'label', () => (H.text(ctx,`ΣFₓ = ${H.fmt(s.net)} N`,850,305,o)));
      H.leaf(ctx, "text", 'label', () => (H.text(ctx,`aₓ = ${H.fmt(s.a)} m/s²`,850,365,o)));
      H.reference(ctx, 'net', 'edge', () => (H.arrow(ctx,[910,435],[910+Math.sign(s.net)*Math.min(210,Math.abs(s.net)*12),435],H.color(o,'net',C.coral),window.EXPLAIN.parts.progress(H.p(o)))));
      H.leaf(ctx, "ΣFᵧ = 0", 'label', () => (H.text(ctx,'ΣFᵧ = 0',850,515,o)));
      H.leaf(ctx, "text", 'label', () => (H.text(ctx,s.net===0?'Constant velocity':'Net force sets a',850,570,o)));
    })));
    H.leaf(ctx, "Instantaneous FBD • force arrows share one scale • +x right.", 'label', () => (H.note(ctx,'Instantaneous FBD • force arrows share one scale • +x right.',o)));
  }); }
  H.register('forces',{draw,solve});
})();
