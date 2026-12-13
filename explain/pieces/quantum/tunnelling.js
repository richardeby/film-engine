/* EXPLAIN.quantumTunnelling.draw(ctx,V,{p,t,alpha,labels,highlight,
   energy:.4 [.1,.9] (E/V0),width:2 [.2,5] (a*sqrt(2mV0)/hbar)}).
   model(o)->{energy,width,k,kappa,T,R}; sample(x,o)->{re,im,density}.
   Exact stationary rectangular-barrier scattering with unit incident amplitude,
   equal zero potentials outside; dimensionless x and t=V0*physicalTime/hbar.
   Animation rotates complex phase, not a packet trajectory. No energy borrowing. */
(function(){
  'use strict';const EX=window.EXPLAIN,F=window.FLAT,H=EX.quantumKit,C=F.C,K=EX.kit;
  function model(o={}){const energy=H.bound(o.energy,.4,.1,.9),width=H.bound(o.width,2,.2,5),k=Math.sqrt(energy),kappa=Math.sqrt(1-energy),T=1/(1+Math.sinh(kappa*width)**2/(4*energy*(1-energy)));return {energy,width,k,kappa,T,R:1-T};}
  const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
  function sample(x,o={}){const m=model(o);x=K.num(x);const d=m.width,k=m.k,kap=m.kappa,st=Math.sqrt(m.T),ch=Math.cosh(kap*d),sh=Math.sinh(kap*d);
    // A has magnitude 1. Divide the transfer solution by A to set incidence=1.
    const A=[st*ch,st*(kap/k-k/kap)*sh/2],norm=A[0]**2+A[1]**2,inv=[A[0]/norm,-A[1]/norm];let z;
    if(x>=d)z=[st*Math.cos(k*(x-d)),st*Math.sin(k*(x-d))];
    else if(x>=0)z=[st*Math.cosh(kap*(d-x)),-st*k/kap*Math.sinh(kap*(d-x))];
    else {const B=[0,-st*(k/kap+kap/k)*sh/2];const a=mul(A,[Math.cos(k*x),Math.sin(k*x)]),b=mul(B,[Math.cos(k*x),-Math.sin(k*x)]);z=[a[0]+b[0],a[1]+b[1]];}
    const phase=-m.energy*K.num(o.t);z=mul(mul(z,inv),[Math.cos(phase),Math.sin(phase)]);return {re:z[0],im:z[1],density:z[0]**2+z[1]**2};}
  function draw(ctx,V,o={}){return H.stage(ctx,V,{...o,p:1},s=>{
    const time=K.number(s.t,{min:0,max:16}),base=model(o),wide=Math.min(5,base.width+1),widest=Math.min(5,base.width+2);
    // Change the barrier, not a particle trajectory: each stationary solution
    // is recomputed at the displayed width and the same incident energy.
    const width=base.width+(wide-base.width)*F.smooth(F.seg(time,2,5))
      +(widest-wide)*F.smooth(F.seg(time,6.3,9.3))
      +(base.width-widest)*F.smooth(F.seg(time,10.6,13.6));
    const wave={...o,width,t:16},m=model(wave),xx=x=>150+(x+6)/(12+m.width)*980,a=xx(0),b=xx(m.width);
    H.title(ctx,s,'Tunnelling through a barrier','E < V₀; transmitted particles keep the same total energy');
    H.part(ctx,s,'potential','group',()=>{
      H.part(ctx,s,'barrier','region',q=>{H.ink(ctx,q,()=>{H.box(ctx,a,220,b-a,110,F.rgba(H.accent(s,'barrier',C.blue),.45),0);H.line(ctx,[[150,330],[a,330],[a,220],[b,220],[b,330],[1130,330]],C.blueLt,4);});
        H.content(ctx,s,'label','V₀',a-18,202,{align:'right'});
      });
      H.part(ctx,s,'energy','edge',q=>{H.ink(ctx,q,()=>H.line(ctx,[[150,330-110*m.energy],[1130,330-110*m.energy]],H.accent(s,'energy',C.amber),3,[9,9]));
        H.content(ctx,s,'label','E/V₀ = '+H.fixed(m.energy),150,387,{color:C.amberCore});
      });
      H.content(ctx,s,'width','Barrier width = '+H.fixed(m.width)+' ℓ',690,387);
    });
    H.part(ctx,s,'wavefunction','group',()=>{
      H.part(ctx,s,'axis','axis',q=>H.ink(ctx,q,()=>H.line(ctx,[[150,505],[1130,505]],C.textDim,2)));
      for(const [id,lo,hi,col] of [['incident-reflected',-6,0,C.tealLt],['inside',0,m.width,C.blueLt],['transmitted',m.width,m.width+6,C.amber]])H.part(ctx,s,id,'edge',q=>H.ink(ctx,q,()=>H.curve(ctx,H.samples(x=>[xx(x),505-46*sample(x,wave).re],lo,hi),q,H.accent(s,id,col))));
      H.content(ctx,s,'label','Re ψ',60,510);
      H.content(ctx,s,'left','Incident + reflected',150,600,{color:C.tealLt});H.content(ctx,s,'right','Transmitted',880,600,{color:C.amber});
    });
    H.part(ctx,s,'flux','group',()=>{H.label(ctx,s,'reflection','R = '+H.pct(m.R),200,170);H.label(ctx,s,'transmission','T = '+H.pct(m.T),900,170);});
    H.note(ctx,s,'Stationary state; ℓ = ħ/√(2mV₀); height is amplitude.');
    // The shared token grips the width boundary; no token follows the wave.
    for(const [start,end,from,to] of [[2,5,base.width,wide],[6.3,9.3,wide,widest],[10.6,13.6,widest,base.width]]){
      EX.motion.mover(ctx,time,{start,end,position:at=>{
        const w=from+(to-from)*F.smooth(F.seg(at,start,end));
        return [150+(w+6)/(12+w)*980,220];
      }});
      EX.motion.arrival(ctx,F.seg(time,end,end+.5),{x:880,y:133,w:280,h:50});
    }
  });}
  K.register('quantumTunnelling',{draw,model,sample});
})();
