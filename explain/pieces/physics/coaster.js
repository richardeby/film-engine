/* EXPLAIN.coaster.draw(ctx,V,o): one pass on a prescribed smooth track.
   mass:20 kg, height:5 m, length:30 m, speed:2 m/s, g:9.8, loss:0..0.6 (default .2).
   loss is the fraction of INITIAL energy dissipated over the entire arc length,
   equivalent to a constant tangential resisting force; it is not a friction coefficient.
   t seconds; optional progress 0..1 explicitly selects position instead of time.
   solve(o) returns track/time table; sample(o,t) returns U,K,Q,total,u,speed.
   p,labels,highlight:'potential'|'kinetic'|'heat',alpha. No loops/rotation/air drag. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.physics,C=F.C;
  function solve(o={}) {
    const mass=H.range(o.mass,20,0.1,1000),height=H.range(o.height,5,0.5,30),length=H.range(o.length,30,5,200);
    const g=H.range(o.g,9.8,0.1,30),v0=H.range(o.speed,2,0.2,30),loss=H.range(o.loss,0.2,0,0.6);
    const total=mass*g*height+mass*v0*v0/2;
    const table=H.samples(u=>({u,x:length*u,h:height*(1-u)*Math.pow(Math.cos(Math.PI*u),2)}),0,1,600);
    let arc=0;table.forEach((q,i)=>{if(i)arc+=Math.hypot(q.x-table[i-1].x,q.h-table[i-1].h);q.arc=arc;});
    let time=0;
    table.forEach((q,i)=>{q.U=mass*g*q.h;q.Q=total*loss*q.arc/arc;q.K=total-q.U-q.Q;
      q.speed=Math.sqrt(Math.max(0,2*q.K/mass));
      if(i)time+=2*(q.arc-table[i-1].arc)/Math.max(1e-8,q.speed+table[i-1].speed);q.t=time;
    });
    return {mass,height,length,g,total,loss,table,duration:time,arc};
  }
  function sample(o={},time=H.time(o)) {
    const s=solve(o),byProgress=Number.isFinite(o.progress),key=byProgress?'u':'t',value=byProgress?F.clamp(o.progress):F.clamp(H.num(time),0,s.duration);
    let lo=0,hi=s.table.length-1;
    while(hi-lo>1){const mid=(lo+hi)>>1;if(s.table[mid][key]<value)lo=mid;else hi=mid;}
    const a=s.table[lo],b=s.table[hi],f=F.clamp((value-a[key])/(b[key]-a[key]||1)),q={};
    for(const k of ['u','x','h','arc','t'])q[k]=F.lerp(a[k],b[k],f);
    // Evaluate height at the selected position, preserving the shared energy equation.
    q.h=s.height*(1-q.u)*Math.pow(Math.cos(Math.PI*q.u),2);q.U=s.mass*s.g*q.h;q.Q=s.total*s.loss*q.arc/s.arc;q.K=s.total-q.U-q.Q;
    q.speed=Math.sqrt(Math.max(0,2*q.K/s.mass));return {...s,...q};
  }
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    const s=sample(o),P=q=>[95+q.x/s.length*670,550-q.h/s.height*290],q=P(s);
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,'Roller coaster: include the heat','Potential + kinetic + heat = initial energy',o)));
    H.part(ctx,o,0,4,430,400,()=>{
      const pts=s.table.map(P);H.reference(ctx, "track", 'edge', () => (H.path(ctx,pts,C.blueLt,window.EXPLAIN.parts.progress(H.p(o)),7)));
      for(let i=0;i<s.table.length;i+=45){ H.scope(ctx, "detail-" + i, 'region', () => {const a=P(s.table[i]);H.reference(ctx, "support", 'edge', () => (H.line(ctx,[a,[a[0],575]],C.tealDk,4)));}); }
      H.reference(ctx, "cart", 'edge', () => (H.line(ctx,[[80,575],[790,575]],C.blue,3)));
      const slope=(P(s.table[Math.min(600,Math.floor(s.u*600)+1)])[1]-P(s.table[Math.max(0,Math.floor(s.u*600)-1)])[1])/(670/300);
      ctx.save();ctx.translate(q[0],q[1]);ctx.rotate(Math.atan(slope));
      H.reference(ctx, "cart", 'region', () => (H.box(ctx,-24,-25,48,18,C.teal,6)));H.leaf(ctx, "dot", 'region', () => (H.dot(ctx,-14,-5,7,C.ink)));H.leaf(ctx, "dot", 'region', () => (H.dot(ctx,14,-5,7,C.ink)));ctx.restore();
      if(s.Q>0)for(let j=0;j<4;j++)H.scope(ctx, "detail-" + j, 'region', () => (F.glow(ctx,q[0]-15+j*10,q[1]+9,12,C.coral,0.12+0.08*Math.sin(H.time(o)*3+j))));
    });
    H.reference(ctx, "annotation", 'label', () => (H.call(ctx,o,`speed ${H.fmt(s.speed)} m/s`,...q,100,185,{color:C.amber})));
    H.leaf(ctx, "energyBars", 'region', () => (H.energyBars(ctx,o,s)));
    H.leaf(ctx, "Ideal cart • constant resisting force • track height exaggerated.", 'label', () => (H.note(ctx,'Ideal cart • constant resisting force • track height exaggerated.',o)));
  });}
  H.register('coaster',{draw,solve,sample});
})();
