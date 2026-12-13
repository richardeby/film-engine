/* EXPLAIN.pendulum.draw(ctx,V,o). Nonlinear point-bob pendulum, released at rest.
   mass:1 kg, length:2 m, angle:35 degrees, g:9.8, damping:0 (1/s).
   sample(o,t) integrates theta'' = -g/L sin(theta) - damping*theta' by RK4,
   fixed maximum step 1/240 s, t clamped 0..60 s. Heat is mechanical energy lost.
   p,labels,highlight:'potential'|'kinetic'|'heat',alpha. No driven oscillation. */
(function(){
  'use strict';
  
  const F=window.FLAT,EX=window.EXPLAIN,K=EX.kit,Q=EX.parts,H=EX.physics,C=F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  function sample(o={},time=K.number(o.t)) {
    const mass=K.number(o.mass,O.n25),length=K.number(o.length,O.n26),g=K.number(o.g,O.n6);
    const angle=K.number(o.angle,O.n27)*Math.PI/180,damping=K.number(o.damping,O.n28),t=F.clamp(K.number(time),0,60);
    const n=Math.max(1,Math.ceil(t*240)),dt=t/n,acc=(a,v)=>-g/length*Math.sin(a)-damping*v;
    let theta=angle,omega=0;
    for(let i=0;i<n;i++) {
      const a1=omega,b1=acc(theta,omega),a2=omega+dt*b1/2,b2=acc(theta+dt*a1/2,a2);
      const a3=omega+dt*b2/2,b3=acc(theta+dt*a2/2,a3),a4=omega+dt*b3,b4=acc(theta+dt*a3,a4);
      theta+=dt*(a1+2*a2+2*a3+a4)/6;omega+=dt*(b1+2*b2+2*b3+b4)/6;
    }
    const total=mass*g*length*(1-Math.cos(angle)),U=mass*g*length*(1-Math.cos(theta)),kinetic=0.5*mass*length*length*omega*omega;
    return {mass,length,g,theta,omega,U,K:kinetic,Q:damping?Math.max(0,total-U-kinetic):0,total,t,damping};
  }
  function draw(ctx,V,o={}){o=K.state(o);K.view(ctx,{view:V,scaleMax:100,alpha:o.alpha,
      skip:bd(pr(o.p))<=0||o.alpha<=0},()=>{
    const s=sample(o),px=430,py=210,L=300,q=[px+L*Math.sin(s.theta),py+L*Math.cos(s.theta)];
    K.scope(ctx,O.heading,() => (H.title(ctx,'Pendulum: energy changes form',s.damping?'Damping transfers mechanical energy into heat.':'Gravity trades potential energy for kinetic energy.',o)));
    H.part(ctx,o,0,4,px,360,()=>{
      K.scope(ctx,{...O.ref,id:"support"},()=>H.box(ctx,375,192,110,18,C.blue,8));K.scope(ctx,{...O.ref,id:"pivot"},()=>H.dot(ctx,px,py,8,C.text));
      const arc=H.samples(a=>[px+L*Math.sin(a),py+L*Math.cos(a)],-Math.abs(K.number(o.angle,O.n27))*Math.PI/180,Math.abs(K.number(o.angle,O.n27))*Math.PI/180);
      K.scope(ctx,{...O.route,id:"vertical-reference"},()=>H.line(ctx,arc,F.rgba(C.blueLt,0.35),2,[5,7]));
      K.scope(ctx,{...O.route,id:"rod"},()=>H.line(ctx,[[150,py+L],[740,py+L]],C.textDim,2,[5,8]));
      K.scope(ctx,O.line,()=>H.line(ctx,[[px,py],q],C.tealLt,5));K.scope(ctx,{...O.mark,id:"glow"},() => (F.glow(ctx,...q,52,C.amber,0.3+0.2*s.K/Math.max(s.total,1e-9))));K.scope(ctx,{...O.ref,id:"bob"},()=>H.dot(ctx,(q)[0],(q)[1],27,C.teal));
    });
    K.scope(ctx,{...O.ref,id:'bob'},() => (H.call(ctx,o,'bob',...q,95,580,{color:C.tealLt})));
    K.scope(ctx,{...O.label,id:"U = 0 at bottom"},() => (H.text(ctx,'U = 0 at bottom',180,630,o)));
    K.scope(ctx,{...O.shape,id:"energyBars"},() => (H.energyBars(ctx,o,s)));
    K.scope(ctx,{...O.label,id:"Point bob • massless rod • U = mgh • K = ½mv²."},() => (H.note(ctx,'Point bob • massless rod • U = mgh • K = ½mv².',o)));
  });}
  K.register('pendulum',{draw,sample});
})();
