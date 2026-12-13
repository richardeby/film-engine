/* EXPLAIN.promptingConsistency.draw(ctx,V,{p,t,alpha,labels,highlight,pose,...parts}).
   pose=0..1 raises a reference-matched courier's arm; default .5+.5*sin(t).
   Schematic identity cues, not results from a model. Seed panel uses a fixed
   miniature FLAT.rng(17) pattern only to explain controlled randomness.
   Parts: seed,reference,variation with nested courier cap/coat/scarf/head. */
(function(){'use strict';
    const E=window.EXPLAIN,K=E.kit,H=E.promptingKit,F=window.FLAT,C=F.C;
  function draw(ctx,V,options){H.draw(ctx,V,options,(o,time)=>{
    
    // All cards, characters and labels are present before the mechanism starts.
    H.heading(ctx,o,'Consistency: seeds and references','Keep settings; compare identity cues across images');
    H.card(ctx,o,'seed',60,185,370,390,1,'Seed',['Randomness input','Keep model and','settings fixed'],q=>{
      H.part(ctx,o,'pattern','region',q,(r,h)=>{const rng=F.rng(17);for(let j=0;j<4;j++)for(let i=0;i<7;i++)H.dot(ctx,98+i*43,400+j*38,8,r,rng()>.5?(h?C.coral:C.tealLt):C.blue);});
    });
    H.part(ctx,o,'reference','group',1,(q,h)=>{
      H.box(ctx,470,185,350,390,q,C.navy,h?C.coral:C.dusk);
      H.text(ctx,o,'heading','Reference image',645,234,q,38,C.tealLt,'center');
      H.person(ctx,o,'courier',645,490,1.2,q);
      H.text(ctx,o,'cues','Cap, coat, scarf',645,548,q,36,C.text,'center');
    });
    H.part(ctx,o,'variation','group',1,(q,h)=>{
      H.box(ctx,860,185,360,390,q,C.navy,h?C.coral:C.dusk);
      H.text(ctx,o,'heading','New pose',1040,234,q,38,C.tealLt,'center');
      H.person(ctx,o,'courier',1040,490,1.2,q,K.number(o.pose,{fallback:.9*H.ease(time,5.15,6.15)-.9*H.ease(time,9.15,10.15)+.5*H.ease(time,13.15,14.15),min:0,max:1}));
      H.text(ctx,o,'cues','Compare cues',1040,548,q,36,C.text,'center');
    });
    [3,7,11].forEach((start,i)=>{
      H.carrier(ctx,o,'reference-flow-'+i,[[790,300],[840,300],[840,365],[1080,365]],time,start,start+2);
      H.arrival(ctx,o,'pose-arrival-'+i,[860,255,360,260],time,start+2);
    });
    H.annotation(ctx,o,'qualification','A seed alone does not lock character identity.',60,625,1,36,C.amberCore);
    H.note(ctx,o,'Schematic. Seed and reference support vary by tool.');
  });}
  K.register('promptingConsistency',{draw});
})();
