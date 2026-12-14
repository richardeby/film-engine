/* EXPLAIN.craftAutoTune.draw(ctx,V,{p,t,alpha,labels,highlight})
   Pitch correction as a transformation of one sung pitch line over a note grid
   (C, D, E, F, G): the line wobbles off the notes; the nearest note for each
   sung note lights, one at a time; a slow retune pulls the line toward those
   notes but keeps some wobble; a zero retune speed snaps it into flat steps with
   instant jumps (the robotic sound). Schematic line, not a recording or the
   product's algorithm. Source: craft ledger C044-C050. Design frame 1280 x 720. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit,EX=window.EXPLAIN,H=EX.craftKit,F=window.FLAT,C=F.C,M=EX.motion;
  const grid=[['C',0],['D',2],['E',4],['F',5],['G',7]],Y=n=>560-n*52;
  // Four sung notes: [start x, end x, target semitone, error in semitones].
  const notes=[[220,440,2,-.5],[475,690,4,-.48],[725,960,7,.5],[995,1200,4,-.45]];
  const stages=[{label:'A sung line wobbles off the notes',transition:'Detecting each pitch, finding the nearest note'},
    {label:'Nearest notes found: D, E, G, E',transition:'Slow retune pulls the line toward them'},
    {label:'Slow retune: closer, still human',transition:'Retune speed turned down to zero'},
    {label:'Instant retune: flat steps, a robotic sound'}];
  const at=x=>{for(let j=0;j<notes.length;j++)if(x<=notes[j][1])return j;return notes.length-1;};
  function raw(x){
    const j=at(x),[a,b,T,e]=notes[j];
    if(x<a){const [,pb,pT,pe]=notes[j-1],u=F.smooth((x-pb)/(a-pb));return F.lerp(pT+pe,T+e-.8,u);}
    const d=x-a;return T+e-.8*Math.exp(-d/22)+.32*Math.sin(F.TAU*d/52)*F.clamp(d/60);
  }
  const target=x=>{const j=at(x),[a,,T]=notes[j];if(x<a){const pT=notes[j-1][2];return F.lerp(pT,T,F.smooth((x-notes[j-1][1])/(a-notes[j-1][1])));}return T;};
  const slow=x=>target(x)+.35*(raw(x)-target(x));
  const instant=x=>{const j=at(x),[a]=notes[j];return x<a&&x<(a+notes[j-1][1])/2?notes[j-1][2]:notes[j][2];};
  const shapes=[raw,raw,slow,instant];
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'How Auto-Tune corrects pitch');
    M.transformation(ctx,o.clock,{stages,hold:2,draw(c,s){
      H.stage(c,o,s.label);
      H.part(c,o,'grid','grid',hot=>grid.forEach(([n,st])=>{
        K.path(c,{points:[[210,Y(st)],[1210,Y(st)]],stroke:hot||C.tealDk,width:2,isolate:true});
        H.text(c,n,150,Y(st)+13,{color:hot||C.textDim,weight:600});
      }));
      if(o.labels)H.part(c,o,'axes','label',hot=>{H.text(c,'Pitch',64,170,{color:hot||C.textDim});H.text(c,'Time',1210,640,{color:hot||C.textDim,align:'right'});});
      // Nearest notes: dim marks that light one at a time during detection.
      notes.forEach(([a,b,T],j)=>H.part(c,o,'target-'+(j+1),'mark',hot=>{
        const lit=s.from>0?1:s.phase==='change'?H.sub(s.p,j,4):0;
        K.path(c,{points:[[a,Y(T)],[b,Y(T)]],stroke:hot||H.mix(C.blue,C.amber,lit),width:F.lerp(4,10,lit),cap:'round',isolate:true});
      },j));
      // The one mover: the pitch line itself, bent in place between stages.
      const from=shapes[s.from],to=shapes[s.to],q=s.from===s.to?0:s.p;
      H.part(c,o,'pitch-line','line',hot=>{
        const pts=[];for(let x=220;x<=1200;x+=3){const v=F.lerp(from(x),to(x),q);pts.push([x,Y(v)]);}
        const warm=s.from>=2?1:s.from===1&&s.to===2?q*.6:0;
        K.path(c,{points:pts,stroke:hot||H.mix(C.tealLt,C.amberCore,warm),width:5,isolate:true});
      });
    }});
    H.note(ctx,o,'Schematic pitch line, not a recording.');
  });}
  K.register('craftAutoTune',{draw});
})();
