/* EXPLAIN.projectile.draw(ctx,V,o): ideal projectile, equal spatial x/y scale.
   speed:20 m/s, angle:45 degrees, height:0 m, g:9.8; t in seconds clamped at impact.
   p,labels,alpha,highlight:'horizontal'|'vertical'. solve returns flight/range;
   sample returns SI x,y,vx,vy,ax,ay,time. No drag, flat ground, point particle. */
(function(){
  'use strict';
  
  const F=window.FLAT,EX=window.EXPLAIN,K=EX.kit,Q=EX.parts,H=EX.physics,C=F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  function solve(o={}){
    const speed=K.number(o.speed,O.n30),angle=K.number(o.angle,O.n31)*Math.PI/180;
    const g=K.number(o.g,O.n6),height=K.number(o.height,O.n32),vx=speed*Math.cos(angle),vy0=speed*Math.sin(angle);
    const flight=(vy0+Math.sqrt(vy0*vy0+2*g*height))/g;
    return {g,height,vx,vy0,flight,range:vx*flight,peak:height+vy0*vy0/(2*g)};
  }
  function sample(o={},t=K.number(o.t)) {const s=solve(o),time=F.clamp(K.number(t),0,s.flight);
    return {...s,time,x:s.vx*time,y:Math.max(0,s.height+s.vy0*time-s.g*time*time/2),vy:s.vy0-s.g*time,ax:0,ay:-s.g};}
  function draw(ctx,V,o={}){o=K.state(o);K.view(ctx,{view:V,scaleMax:100,alpha:o.alpha,
      skip:bd(pr(o.p))<=0||o.alpha<=0},()=>{
    const s=sample(o),k=Math.min(650/Math.max(s.range,1),290/Math.max(s.peak,1)),P=(x,y)=>[110+x*k,550-y*k],q=P(s.x,s.y);
    K.scope(ctx,O.heading,() => (H.title(ctx,'Projectile motion','Horizontal and vertical motion share the same clock.',o)));
    H.part(ctx,o,0,3,430,400,()=>{
      K.scope(ctx,{...O.ref,id:"ground"},() => (H.floor(ctx,85,800,550)));
      const pts=H.samples(t=>{const a=sample(o,t);return P(a.x,a.y);},0,s.flight);
      K.scope(ctx,{...O.route,id:"trajectory"},() => (H.path(ctx,pts,C.blue,K.progress(pr(o.p || bd(o.p)),{spread:.45}))));
      for(let i=0;i<=8;i++){ K.scope(ctx,{...O.region,id:"particle-" + i},() => {const a=sample(o,s.flight*i/8);K.scope(ctx,{...O.ref,id:"projectile"},()=>H.dot(ctx,(P(a.x,a.y))[0],(P(a.x,a.y))[1],4,C.blueLt));}); }
      K.scope(ctx,{...O.route,id:"height-projection"},()=>H.line(ctx,[[q[0],550],q,[110,q[1]]],C.textDim,2,[5,7]));
      K.scope(ctx,{...O.mark,id:"glow"},() => (F.glow(ctx,...q,30,C.amber,0.35)));K.scope(ctx,O.dot,()=>H.dot(ctx,(q)[0],(q)[1],12,C.amber));
    });
    const vk=Math.min(6,95/Math.max(1,s.vx,Math.abs(s.vy)));
    K.scope(ctx,{...O.route,id:'horizontal'},() => (H.arrow(ctx,q,[q[0]+s.vx*vk,q[1]],H.color(o,'horizontal',C.tealLt),K.progress(pr(o.p || bd(o.p)),{i:1,n:3,spread:.45}))));
    K.scope(ctx,{...O.route,id:'vertical'},() => (H.arrow(ctx,q,[q[0],q[1]-s.vy*vk],H.color(o,'vertical',C.coral),K.progress(pr(o.p || bd(o.p)),{i:2,n:3,spread:.45}))));
    K.scope(ctx,{...O.ref,id:'velocity components'},() => (H.call(ctx,o,'velocity components',...q,95,185,{color:C.amber})));
    K.scope(ctx,O.text,() => (H.text(ctx,`t = ${H.fmt(s.time,2)} s`,850,200,o)));
    K.scope(ctx,O.text,() => (H.text(ctx,`vₓ = ${H.fmt(s.vx)} m/s`,850,275,o,{color:C.tealLt})));
    K.scope(ctx,O.text,() => (H.text(ctx,`vᵧ = ${H.fmt(s.vy)} m/s`,850,330,o,{color:C.coral})));
    K.scope(ctx,{...O.label,id:"aₓ = 0"},() => (H.text(ctx,'aₓ = 0',850,415,o)));K.scope(ctx,O.text,() => (H.text(ctx,`aᵧ = −${H.fmt(s.g)} m/s²`,850,470,o)));
    K.scope(ctx,{...O.label,id:"x"},() => (H.content(ctx,'x',790,600,o)));K.scope(ctx,{...O.label,id:"+y upward"},() => (H.content(ctx,'+y upward',850,565,o)));
    K.scope(ctx,{...O.label,id:"No air resistance • dots at equal times • velocity has its own scale."},() => (H.note(ctx,'No air resistance • dots at equal times • velocity has its own scale.',o)));
  });}
  K.register('projectile',{draw,solve,sample});
})();
