/* EXPLAIN.forces.draw(ctx,V,o): horizontal free-body diagram, or mode:'pair'.
   Common p,t,labels,highlight,alpha; mass kg (2), g (9.8), applied N (12),
   friction N (4, kinetic, opposes rightward slip), mode:'body'|'pair'.
   Body mode is an instantaneous force snapshot, not an integrated trajectory.
   solve(o) returns N,weight,net,a. Highlights: gravity,normal,friction,applied,net.
   Pair mode shows an equal/opposite contact pair on DIFFERENT objects. */
(function () {
  'use strict';
  
  const F=window.FLAT, EX=window.EXPLAIN,K=EX.kit,Q=EX.parts, H=EX.physics, C=F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  function solve(o={}) {
    const mass=K.number(o.mass,O.n9),g=K.number(o.g,O.n10);
    const applied=K.number(o.applied,O.n11),friction=K.number(o.friction,O.n12);
    return {mass,g,applied,friction,weight:mass*g,normal:mass*g,net:applied-friction,a:(applied-friction)/mass};
  }
  function draw(ctx,V,o={}) {o=K.state(o); K.view(ctx,{view:V,scaleMax:100,alpha:o.alpha,
      skip:bd(pr(o.p))<=0||o.alpha<=0},()=>{
    const s=solve(o);
    if(o.mode==='pair') {
      K.scope(ctx,O.heading,() => (H.title(ctx,'Newton’s third law','A contact pair acts on two different objects.',o)));
      H.part(ctx,o,0,3,640,350,()=>{
        K.scope(ctx,{...O.ref,id:"A"},()=>H.box(ctx,320,265,320,190,C.teal,16)); K.scope(ctx,{...O.ref,id:"B"},()=>H.box(ctx,640,265,320,190,C.blue,16));
        K.scope(ctx,{...O.ref,id:"ground"},() => (H.floor(ctx,250,1030,458)));
      });
      K.scope(ctx,{...O.label,id:"A"},() => (H.content(ctx,'A',460,370,o,{size:54}))); K.scope(ctx,{...O.label,id:"B"},() => (H.content(ctx,'B',780,370,o,{size:54})));
      const force=Math.abs(s.applied), len=Math.min(220,force*12);
      K.scope(ctx,O.arrow,() => (H.arrow(ctx,[640,310],[640-len,310],C.coral,K.progress(pr(o.p || bd(o.p)),{i:1,n:3,spread:.45}))));
      K.scope(ctx,O.arrow,() => (H.arrow(ctx,[640,410],[640+len,410],C.amber,K.progress(pr(o.p || bd(o.p)),{i:2,n:3,spread:.45}))));
      K.scope(ctx,O.annotation,() => (H.call(ctx,o,`B on A: ${H.fmt(force)} N`,640-len,310,110,200,{color:C.coral})));
      K.scope(ctx,O.annotation,() => (H.call(ctx,o,`A on B: ${H.fmt(force)} N`,640+len,410,790,550,{color:C.amber})));
      K.scope(ctx,{...O.label,id:"Equal size, opposite direction; arrows offset for clarity."},() => (H.note(ctx,'Equal size, opposite direction; arrows offset for clarity.',o))); return;
    }
    K.scope(ctx,O.heading,() => (H.title(ctx,'Forces → acceleration',`Rightward sliding • mass ${H.fmt(s.mass)} kg • g = ${H.fmt(s.g)} m/s²`,o)));
    const x=440,y=352,k=Math.min(9,185/Math.max(1,s.weight,s.normal,Math.abs(s.applied),s.friction));
    K.scope(ctx,{...O.region,id:"body"},() => (H.part(ctx,o,0,5,x,y,()=>{K.scope(ctx,{...O.ref,id:"body"},()=>H.box(ctx,x-60,y-48,120,96,C.teal,16));H.dot(ctx,x,y,8,C.text);})));
    const vectors=[['gravity',[x,y+s.weight*k],s.weight,C.blue,160,605],
      ['normal',[x,y-s.normal*k],s.normal,C.tealLt,120,185],
      ['friction',[x-s.friction*k,y],s.friction,C.coral,90,285],
      ['applied',[x+s.applied*k,y],s.applied,C.amber,600,245]];
    vectors.forEach(([name,end,value,col,lx,ly],i)=>{ return K.scope(ctx,{...O.region,id:name},() => {
      H.arrow(ctx,[x,y],end,H.color(o,name,col),K.progress(pr(o.p || bd(o.p)),{i:i+1,n:5,spread:.45}));
      K.scope(ctx,O.annotation,() => (H.call(ctx,o,`${name} ${H.fmt(Math.abs(value))} N`,...end,lx,ly,{color:col,name,i:i+1,n:5})));
    }); });
    K.scope(ctx,{...O.region,id:"equation"},() => (H.part(ctx,o,3,5,1000,300,()=>{
      K.scope(ctx,{...O.label,id:"ΣF = ma"},() => (H.text(ctx,'ΣF = ma',850,235,o,{size:46})));
      K.scope(ctx,O.text,() => (H.text(ctx,`ΣFₓ = ${H.fmt(s.net)} N`,850,305,o)));
      K.scope(ctx,O.text,() => (H.text(ctx,`aₓ = ${H.fmt(s.a)} m/s²`,850,365,o)));
      K.scope(ctx,{...O.route,id:'net'},() => (H.arrow(ctx,[910,435],[910+Math.sign(s.net)*Math.min(210,Math.abs(s.net)*12),435],H.color(o,'net',C.coral),K.progress(pr(o.p || bd(o.p)),{spread:.45}))));
      K.scope(ctx,{...O.label,id:"ΣFᵧ = 0"},() => (H.text(ctx,'ΣFᵧ = 0',850,515,o)));
      K.scope(ctx,O.text,() => (H.text(ctx,s.net===0?'Constant velocity':'Net force sets a',850,570,o)));
    })));
    K.scope(ctx,{...O.label,id:"Instantaneous FBD • force arrows share one scale • +x right."},() => (H.note(ctx,'Instantaneous FBD • force arrows share one scale • +x right.',o)));
  }); }
  K.register('forces',{draw,solve});
})();
