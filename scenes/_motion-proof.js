/* Silent, seekable 36-second parts proof: connect -> bio -> research.
   Neutral labels describe drawings, not a chain of biological causation. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,M=EX.motion,W=1280,H=720,clock=2;
  const ground=c=>F.ground(c,W,H,clock,{pool:.28,motes:{n:24,seed:82}});
  const data={nodes:[{id:'b',label:'Node',x:260,y:340,w:220,h:100},{id:'a',label:'Node',x:640,y:340,w:260,h:112},{id:'c',label:'Node',x:1020,y:340,w:220,h:100}],edges:[{from:'b',to:'a'},{from:'a',to:'c'}]};
  const node={id:'a',base:{p:1,t:clock,labels:true},draw:(c,o)=>EX.flow.draw(c,{ox:0,oy:0,s:1},data,o)};
  const cell={id:'nucleus',base:{p:1,t:clock,labels:false},draw:(c,o)=>EX.cell.draw(c,{ox:640,oy:350,s:1.03},o)};
  // These isolated drawings share the native nucleus/nucleolus IDs. Moving to
  // the plant variant is a visual comparison, not a cell differentiation claim.
  const animal={...cell,base:{...cell.base,only:['nucleus']},draw:(c,o)=>EX.cell.draw(c,{ox:784,oy:485,s:3},o)};
  const plant={...animal,base:{...animal.base,variant:'plant'},draw:(c,o)=>EX.cell.draw(c,{ox:1180,oy:635,s:3},o)};
  const review={id:'review',base:{p:1,t:clock,labels:true},draw:(c,o)=>EX.peerReview.draw(c,{ox:128,oy:72,s:.8},o)};
  const shot=d=>c=>{ground(c);d.draw(c,d.base);};
  const shots={node:shot(node),cell:shot(cell),animal:shot(animal),plant:shot(plant),review:shot(review)};
  const beats=[
    {at:0,dur:3,what:'single-part build',caption:'Node'},
    {at:3,dur:2,what:'node highlight',caption:'Node'},
    {at:5,dur:4,what:'node unfolds to cell',caption:'Node / cell'},
    {at:9,dur:2,what:'nucleus highlight',caption:'Cell / nucleus'},
    {at:11,dur:3,what:'nucleus pull-out',caption:'Nucleus'},
    {at:14,dur:3,what:'nucleus put-back',caption:'Nucleus'},
    {at:17,dur:3,what:'zoom into nucleus',caption:'Nucleus'},
    {at:20,dur:4,what:'nucleus part morph',caption:'Nucleus / visual comparison'},
    {at:24,dur:3,what:'nucleus to cards',caption:'Nucleus / card'},
    {at:27,dur:3,what:'card highlight',caption:'Card'},
    {at:30,dur:3,what:'card pull-out',caption:'Card'},
    {at:33,dur:3,what:'card put-back',caption:'Card'}
  ];
  const schedule=M.beatSheet(beats),lift={to:{x:900,y:350,scale:2.1},dim:.74,shadow:{blur:24,y:16,alpha:.38},background:ground};
  function highlight(ctx,d,p){ground(ctx);d.draw(ctx,{...d.base,parts:{[d.id]:{highlight:Math.sin(Math.PI*p)**2}}});}
  window.SCENE={explain:true,fps:24,duration:36,cues:()=>[],
    draw(ctx,t){
      t=Math.max(0,Math.min(36,Number.isFinite(t)?t:0));
      const all=schedule(t),beat=all.find(b=>b.active)||all.at(-1),p=beat.p;
      if(beat.what==='single-part build'){
        ground(ctx);const parts={};
        ['a','b','c','edge-b-a','edge-a-c'].forEach((id,i)=>{parts[id]={p:F.seg(t,i*.35,i*.35+.8)};});
        node.draw(ctx,{...node.base,p:0,parts});
      }else if(beat.what==='node highlight')highlight(ctx,node,p);
      else if(beat.what==='node unfolds to cell')M.unfoldPart(ctx,p,{from:node,to:shots.cell,background:ground});
      else if(beat.what==='nucleus highlight')highlight(ctx,cell,p);
      else if(beat.what==='nucleus pull-out')M.pullOutPart(ctx,p,{from:cell,...lift});
      else if(beat.what==='nucleus put-back')M.putBackPart(ctx,p,{from:cell,...lift});
      else if(beat.what==='zoom into nucleus')M.zoomIntoPart(ctx,W,H,p,{from:cell,to:shots.animal,background:ground});
      else if(beat.what==='nucleus part morph')M.morphParts(ctx,p,{from:animal,to:plant,background:ground});
      else if(beat.what==='nucleus to cards')M.zoomIntoPart(ctx,W,H,p,{from:plant,to:shots.review,background:ground});
      else if(beat.what==='card highlight')highlight(ctx,review,p);
      else if(beat.what==='card pull-out')M.pullOutPart(ctx,p,{from:review,...lift});
      else M.putBackPart(ctx,F.seg(t,33,35.65),{from:review,...lift});
      // A small neutral label; all source/destination shots occupy the full frame.
      const caption=beats.find(b=>b.what===beat.what).caption;
      F.text(ctx,caption,40,675,{size:26,color:F.C.textDim});
    },
    info:()=>({kind:'silent parts motion proof',duration:36,fps:24,frames:864,packs:['connect','bio','research'],beats,visualReview:'pending'})
  };
})();
