/* EXPLAIN.projectile.draw(ctx,V,o): ideal projectile, equal spatial x/y scale.
   speed:20 m/s, angle:45 degrees, height:0 m, g:9.8; t in seconds clamped at impact.
   p,labels,alpha,highlight:'horizontal'|'vertical'. solve returns flight/range;
   sample returns SI x,y,vx,vy,ax,ay,time. No drag, flat ground, point particle. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.physics,C=F.C;
  function solve(o={}){
    const speed=H.range(o.speed,20,0,100),angle=H.range(o.angle,45,0,85)*Math.PI/180;
    const g=H.range(o.g,9.8,0.1,30),height=H.range(o.height,0,0,100),vx=speed*Math.cos(angle),vy0=speed*Math.sin(angle);
    const flight=(vy0+Math.sqrt(vy0*vy0+2*g*height))/g;
    return {g,height,vx,vy0,flight,range:vx*flight,peak:height+vy0*vy0/(2*g)};
  }
  function sample(o={},t=H.time(o)) {const s=solve(o),time=F.clamp(H.num(t),0,s.flight);
    return {...s,time,x:s.vx*time,y:Math.max(0,s.height+s.vy0*time-s.g*time*time/2),vy:s.vy0-s.g*time,ax:0,ay:-s.g};}
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    const s=sample(o),k=Math.min(650/Math.max(s.range,1),290/Math.max(s.peak,1)),P=(x,y)=>[110+x*k,550-y*k],q=P(s.x,s.y);
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,'Projectile motion','Horizontal and vertical motion share the same clock.',o)));
    H.part(ctx,o,0,3,430,400,()=>{
      H.reference(ctx, "ground", 'region', () => (H.floor(ctx,85,800,550)));
      const pts=H.samples(t=>{const a=sample(o,t);return P(a.x,a.y);},0,s.flight);
      H.reference(ctx, "trajectory", 'edge', () => (H.path(ctx,pts,C.blue,window.EXPLAIN.parts.progress(H.p(o)))));
      for(let i=0;i<=8;i++){ H.scope(ctx, "particle-" + i, 'region', () => {const a=sample(o,s.flight*i/8);H.reference(ctx, "projectile", 'region', () => (H.dot(ctx,...P(a.x,a.y),4,C.blueLt)));}); }
      H.reference(ctx, "height-projection", 'edge', () => (H.line(ctx,[[q[0],550],q,[110,q[1]]],C.textDim,2,[5,7])));
      H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,...q,30,C.amber,0.35)));H.leaf(ctx, "dot", 'region', () => (H.dot(ctx,...q,12,C.amber)));
    });
    const vk=Math.min(6,95/Math.max(1,s.vx,Math.abs(s.vy)));
    H.reference(ctx, 'horizontal', 'edge', () => (H.arrow(ctx,q,[q[0]+s.vx*vk,q[1]],H.color(o,'horizontal',C.tealLt),window.EXPLAIN.parts.progress(H.p(o,1,3)))));
    H.reference(ctx, 'vertical', 'edge', () => (H.arrow(ctx,q,[q[0],q[1]-s.vy*vk],H.color(o,'vertical',C.coral),window.EXPLAIN.parts.progress(H.p(o,2,3)))));
    H.reference(ctx, 'velocity components', 'label', () => (H.call(ctx,o,'velocity components',...q,95,185,{color:C.amber})));
    H.leaf(ctx, "text", 'label', () => (H.text(ctx,`t = ${H.fmt(s.time,2)} s`,850,200,o)));
    H.leaf(ctx, "text", 'label', () => (H.text(ctx,`vₓ = ${H.fmt(s.vx)} m/s`,850,275,o,{color:C.tealLt})));
    H.leaf(ctx, "text", 'label', () => (H.text(ctx,`vᵧ = ${H.fmt(s.vy)} m/s`,850,330,o,{color:C.coral})));
    H.leaf(ctx, "aₓ = 0", 'label', () => (H.text(ctx,'aₓ = 0',850,415,o)));H.leaf(ctx, "text", 'label', () => (H.text(ctx,`aᵧ = −${H.fmt(s.g)} m/s²`,850,470,o)));
    H.leaf(ctx, "x", 'label', () => (H.content(ctx,'x',790,600,o)));H.leaf(ctx, "+y upward", 'label', () => (H.content(ctx,'+y upward',850,565,o)));
    H.leaf(ctx, "No air resistance • dots at equal times • velocity has its own scale.", 'label', () => (H.note(ctx,'No air resistance • dots at equal times • velocity has its own scale.',o)));
  });}
  H.register('projectile',{draw,solve,sample});
})();
