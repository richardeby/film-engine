/* EXPLAIN.qcompBitQubit.draw(ctx,V,{p=1,t=0,alpha=1,labels=true,highlight,
     bit:0|1=0, theta:PI/3 [0,PI], phi:0 radians, measured:false, outcome:0|1=0}).
   model(o) -> prior/current probabilities, amplitudes, phase, bit, measured,
   outcome; an impossible selected outcome returns {error}, never coerces it.
   Pure-state qubit, Z measurement only. outcome is a caller-selected example,
   not a stochastic trial. t only breathes highlights; theta/phi drive the state.
   Parts: classical/{state,prob-0,prob-1}, quantum/{state,phase,prob-0,prob-1},
   measurement, title, note. A phase dial is abstract, not a physical orbit.
*/
(function(){
  'use strict';const EX=window.EXPLAIN,K=EX.qcompKit,F=window.FLAT,C=F.C,R=EX.kit;
  function model(o={}){
    o=o||{};
    const theta=Math.max(0,Math.min(Math.PI,K.num(o.theta,Math.PI/3))),phi=window.FLAT.mod(K.num(o.phi),Math.PI*2);
    const a=theta===Math.PI?0:Math.cos(theta/2),b=theta===0?0:Math.sin(theta/2),prior=[a*a,b*b],bit=o.bit===1?1:0,measured=o.measured===true;
    const outcome=o.outcome===1?1:0;
    if(measured&&prior[outcome]===0)return {error:'That selected outcome has zero probability in this state.'};
    return {theta,phi,alpha:[a,0],beta:[b*Math.cos(phi),b*Math.sin(phi)],prior,bit,measured,outcome,probabilities:measured?[1-outcome,outcome]:prior};
  }
  function draw(ctx,V,o={}){
    const time=16*R.unit(o.p,1),s=K.begin(ctx,V,{...o,p:1});try{
      const m=model(o);K.header(ctx,s,'A bit and a qubit','Readout shown in the computational (Z) basis');
      if(m.error){K.error(ctx,s,m.error);return m;}
      K.part(ctx,s,'classical','card',q=>{
        K.box(ctx,q,56,160,530,390,C.navy);
        K.content(ctx,q,'heading','Known classical bit',82,209,40);
        K.part(ctx,q,'state','node',r=>{K.box(ctx,r,250,236,140,94,C.tealDk);K.content(ctx,r,'value',m.bit,320,301,60,C.text,'center');});
        K.probability(ctx,q,'prob-0','P(0)',1-m.bit,82,365,478);
        K.probability(ctx,q,'prob-1','P(1)',m.bit,82,455,478,C.blue);
      });
      K.part(ctx,s,'quantum','card',q=>{
        K.box(ctx,q,618,160,606,390,C.navy);
        K.content(ctx,q,'heading',m.measured?'Qubit after readout':'Pure qubit',644,209,40);
        K.part(ctx,q,'state','region',r=>K.content(ctx,r,'formula',m.measured?'|ψ⟩ = |'+m.outcome+'⟩':'|ψ⟩ = α|0⟩ + β|1⟩',644,273,38));
        K.part(ctx,q,'phase','mark',r=>{
          K.ring(ctx,r,1162,278,30,C.blueLt);
          if(!m.measured&&m.prior[0]>0&&m.prior[1]>0)K.arrow(ctx,r,[[1162,278],[1162+26*Math.cos(m.phi),278-26*Math.sin(m.phi)]],C.tealLt);
          K.text(ctx,r,'value',m.measured||m.prior.some(v=>v===0)?'Relative phase: n/a':'Relative phase: '+Math.round(m.phi*180/Math.PI)+'°',644,330,36,C.textDim);
        });
        K.probability(ctx,q,'prob-0','P(0)',m.probabilities[0],644,365,554);
        K.probability(ctx,q,'prob-1','P(1)',m.probabilities[1],644,455,554,C.blue);
      });
      K.part(ctx,s,'measurement','row',q=>{
        K.text(ctx,q,'heading',m.measured?'Selected example: read '+m.outcome:'One readout yields 0 or 1',56,601,40,C.amberCore);
        K.text(ctx,q,'detail',m.measured?'Before readout: P(0) '+K.percent(m.prior[0])+'; P(1) '+K.percent(m.prior[1]):'Probabilities are |α|² and |β|²; they sum to 1.',56,642);
      });
      K.note(ctx,s,'A superposition carries phase, as well as probabilities.');
      // Each pass is a separately prepared example readout, not a frequency
      // tally. The theoretical probabilities and abstract phase stay fixed.
      for(let round=0;round<3;round++){
        const start=1.2+round*4.4;
        const outcome=m.measured?m.outcome:m.prior[1]===0?0:m.prior[0]===0?1:round===1?1:0;
        const y=380+90*outcome,x=644+554*m.probabilities[outcome];
        EX.motion.mover(ctx,time,{start,end:start+1.8,path:[[1080,294],[1210,294],[1210,y],[x,y]]});
        EX.motion.arrival(ctx,F.seg(time,start+1.8,start+2.2),{x:644,y:y-15,w:554,h:30});
        EX.motion.mover(ctx,time,{start:start+2.2,end:start+3.6,
          path:[[x,y],[1195,y],[1195,578],[1110,578]],label:String(outcome)});
        EX.motion.mover(ctx,time,{start:start+3.6,end:start+4.1,point:[1110,578],label:String(outcome),echoes:0});
      }
      return m;
    }finally{ctx.restore();}
  }
  R.register('qcompBitQubit',{draw,model});
})();
