/* EXPLAIN.pendulum.draw(ctx,V,o). Nonlinear point-bob pendulum, released at rest.
   mass:1 kg, length:2 m, angle:35 degrees, g:9.8, damping:0 (1/s).
   sample(o,t) integrates theta'' = -g/L sin(theta) - damping*theta' by RK4,
   fixed maximum step 1/240 s, t clamped 0..60 s. Heat is mechanical energy lost.
   p,labels,highlight:'potential'|'kinetic'|'heat',alpha. No driven oscillation. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.physics,C=F.C;
  function sample(o={},time=H.time(o)) {
    const mass=H.range(o.mass,1,0.1,100),length=H.range(o.length,2,0.2,20),g=H.range(o.g,9.8,0.1,30);
    const angle=H.range(o.angle,35,-65,65)*Math.PI/180,damping=H.range(o.damping,0,0,2),t=F.clamp(H.num(time),0,60);
    const n=Math.max(1,Math.ceil(t*240)),dt=t/n,acc=(a,v)=>-g/length*Math.sin(a)-damping*v;
    let theta=angle,omega=0;
    for(let i=0;i<n;i++) {
      const a1=omega,b1=acc(theta,omega),a2=omega+dt*b1/2,b2=acc(theta+dt*a1/2,a2);
      const a3=omega+dt*b2/2,b3=acc(theta+dt*a2/2,a3),a4=omega+dt*b3,b4=acc(theta+dt*a3,a4);
      theta+=dt*(a1+2*a2+2*a3+a4)/6;omega+=dt*(b1+2*b2+2*b3+b4)/6;
    }
    const total=mass*g*length*(1-Math.cos(angle)),U=mass*g*length*(1-Math.cos(theta)),K=0.5*mass*length*length*omega*omega;
    return {mass,length,g,theta,omega,U,K,Q:damping?Math.max(0,total-U-K):0,total,t,damping};
  }
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    const s=sample(o),px=430,py=210,L=300,q=[px+L*Math.sin(s.theta),py+L*Math.cos(s.theta)];
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,'Pendulum: energy changes form',s.damping?'Damping transfers mechanical energy into heat.':'Gravity trades potential energy for kinetic energy.',o)));
    H.part(ctx,o,0,4,px,360,()=>{
      H.reference(ctx, "support", 'region', () => (H.box(ctx,375,192,110,18,C.blue,8)));H.reference(ctx, "pivot", 'region', () => (H.dot(ctx,px,py,8,C.text)));
      const arc=H.samples(a=>[px+L*Math.sin(a),py+L*Math.cos(a)],-Math.abs(H.range(o.angle,35,-65,65))*Math.PI/180,Math.abs(H.range(o.angle,35,-65,65))*Math.PI/180);
      H.reference(ctx, "vertical-reference", 'edge', () => (H.line(ctx,arc,F.rgba(C.blueLt,0.35),2,[5,7])));
      H.reference(ctx, "rod", 'edge', () => (H.line(ctx,[[150,py+L],[740,py+L]],C.textDim,2,[5,8])));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[px,py],q],C.tealLt,5)));H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,...q,52,C.amber,0.3+0.2*s.K/Math.max(s.total,1e-9))));H.reference(ctx, "bob", 'region', () => (H.dot(ctx,...q,27,C.teal)));
    });
    H.reference(ctx, 'bob', 'label', () => (H.call(ctx,o,'bob',...q,95,580,{color:C.tealLt})));
    H.leaf(ctx, "U = 0 at bottom", 'label', () => (H.text(ctx,'U = 0 at bottom',180,630,o)));
    H.leaf(ctx, "energyBars", 'region', () => (H.energyBars(ctx,o,s)));
    H.leaf(ctx, "Point bob • massless rod • U = mgh • K = ½mv².", 'label', () => (H.note(ctx,'Point bob • massless rod • U = mgh • K = ½mv².',o)));
  });}
  H.register('pendulum',{draw,sample});
})();
