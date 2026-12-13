/* EXPLAIN.quantumSuperposition.draw(ctx,V,{p,t,alpha,labels,highlight,
   theta:Math.PI/2 [0,pi],phi:0 radians,basis:'Z'|'X',measured:false,outcome:0|1}).
   model(o) returns normalized probabilities and a possible caller-selected result.
   Outcome 0 means |0> in Z, |+> in X; 1 means |1> or |->. Impossible outcomes
   at probability-zero endpoints map to the certain result. No random collapse
   simulation. t animates a presentation indicator, never the state probabilities. */
(function(){
  'use strict';const EX=window.EXPLAIN,F=window.FLAT,H=EX.quantumKit,C=F.C,K=EX.kit;
  function model(o={}){const theta=H.bound(o.theta,Math.PI/2,0,Math.PI),phi=F.mod(K.num(o.phi),F.TAU),basis=o.basis==='X'?'X':'Z';
    const p0=F.clamp(basis==='X'?(1+Math.sin(theta)*Math.cos(phi))/2:Math.cos(theta/2)**2),p1=1-p0;
    let outcome=o.outcome===1?1:0;if(p0<1e-14)outcome=1;if(p1<1e-14)outcome=0;
    return {theta,phi,basis,p0,p1,outcome,names:basis==='X'?['|+⟩','|−⟩']:['|0⟩','|1⟩'],measured:o.measured===true};}
  function draw(ctx,V,o={}){return H.stage(ctx,V,o,s=>{const m=model(o);
    H.title(ctx,s,'Superposition and measurement','|ψ⟩ = cos(θ/2)|0⟩ + exp(iφ) sin(θ/2)|1⟩');
    H.part(ctx,s,'preparation','card',q=>{
      H.ink(ctx,q,()=>H.box(ctx,60,180,475,395,C.indigo));
      H.content(ctx,s,'heading','Prepared amplitudes',85,235);
      [['zero',Math.cos(m.theta/2),'|0⟩',C.tealLt],['one',Math.sin(m.theta/2),'|1⟩',C.blueLt]].forEach(([id,a,label,col],i)=>H.part(ctx,s,id,'bar',b=>{
        H.ink(ctx,b,()=>{H.box(ctx,190,285+i*100,290,20,C.ink,10);H.box(ctx,190,285+i*100,290*a,20,H.accent(s,id,col),10);});
        H.content(ctx,s,'basis',label,85,309+i*100,{color:col});
        H.content(ctx,s,'magnitude',H.fixed(a,3),355,342+i*100,{color:col});
      }));
      H.label(ctx,s,'phase','Phase φ = '+H.fixed(m.phi/Math.PI,2)+'π',85,510);
      H.label(ctx,s,'angle','θ = '+H.fixed(m.theta/Math.PI,2)+'π',85,555,{color:C.textDim});
    });
    H.part(ctx,s,'measurement','group',q=>{
      H.ink(ctx,q,()=>{H.arrow(ctx,[[550,340],[665,340]],q,C.amber);H.dot(ctx,555+90*F.mod(s.t*.25,1),340,5,C.amberCore);});
      H.content(ctx,s,'basis',m.basis+' basis',555,275);
    });
    H.part(ctx,s,'outcomes','card',q=>{
      H.ink(ctx,q,()=>H.box(ctx,690,180,530,395,C.indigo));
      H.content(ctx,s,'heading',m.measured?'One selected result':'Born probabilities',715,235);
      [m.p0,m.p1].forEach((p,i)=>H.part(ctx,s,'result-'+i,'bar',b=>{
        H.ink(ctx,b,()=>{H.box(ctx,835,280+i*100,340,26,C.ink,10);H.box(ctx,835,280+i*100,340*p,26,H.accent(s,'result-'+i,i?C.blueLt:C.tealLt),10);});
        H.content(ctx,s,'basis',m.names[i],720,307+i*100);H.content(ctx,s,'probability',H.pct(p),1010,350+i*100);
      }));
      H.part(ctx,s,'record','group',()=>H.label(ctx,s,'value',m.measured?'Recorded '+m.names[m.outcome]:'No result yet',715,525,{color:C.amberCore}));
      (m.measured?H.label:H.content)(ctx,s,'key',m.measured?'Bars: prior chances':'Phase matters in X',715,568,{color:C.textDim});
    });
    H.label(ctx,s,'coherence',Math.sin(m.theta)>1e-12?'A coherent superposition retains relative phase.':'At a pole, this is a single Z-basis state.',60,625);
    H.note(ctx,s,'Ideal measurement; displayed result selected by caller.');
  });}
  K.register('quantumSuperposition',{draw,model});
})();
