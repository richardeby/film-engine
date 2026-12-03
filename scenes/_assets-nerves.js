/* Nerves review stills, NOT a film. One independent, labelled state per frame.
   No narration, audio cues, browser access or frame-history dependence.
   Catalogue: assets/nerves/showcase.json. Render review remains pending. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN;
  const pages=[
    {piece:'nervesOverview',label:'CNS and PNS: a body map',options:{highlight:'cns'}},
    {piece:'nervesDivisions',label:'Somatic and autonomic motor output',options:{}},
    {piece:'nervesAutonomic',label:'Autonomic effects: pupil, heart, airways, gut',options:{page:0}},
    {piece:'nervesAutonomic',label:'Autonomic effects: selected glands and organs',options:{page:1}},
    {piece:'nervesSpinalCord',label:'Spinal cord: matter, roots and a mixed nerve',options:{}},
    {piece:'nervesKneeReflex',label:'Knee reflex: stretch and sensory input',options:{phase:.29}},
    {piece:'nervesKneeReflex',label:'Knee reflex: extension and reciprocal inhibition',options:{phase:.9}},
    {piece:'nervesCranial',label:'Cranial nerves I\u2013VI',options:{page:0}},
    {piece:'nervesCranial',label:'Cranial nerves VII\u2013XII',options:{page:1}},
    {piece:'nervesDermatomes',label:'Dermatomes: upper-body landmarks',options:{page:0}},
    {piece:'nervesDermatomes',label:'Dermatomes: lower-limb landmarks',options:{page:1}},
    {piece:'nervesEnteric',label:'Enteric nervous system: gut-wall plexuses',options:{mode:'wall'}},
    {piece:'nervesEnteric',label:'Enteric nervous system: local circuits',options:{mode:'circuit'}},
    {piece:'nervesFibres',label:'Nerve fibres: A-alpha, A-beta, A-gamma',options:{page:0,t:.75}},
    {piece:'nervesFibres',label:'Nerve fibres: A-delta, B and C',options:{page:1,t:5}}
  ];
  const frames=pages.map((p,frame)=>({frame,label:p.label,piece:p.piece,options:p.options}));
  window.SCENE={explain:true,fps:24,duration:pages.length/24,nervesFrames:frames,
    info:()=>({kind:'asset review stills',visualReview:'pending',frames}),cues:()=>[],
    draw(ctx,t,frame){
      const index=F.clamp(Math.floor(Number.isFinite(frame)?frame:0),0,pages.length-1),p=pages[index];
      F.ground(ctx,1280,720,1.75,{motes:{n:22,seed:81},pool:.3});
      F.text(ctx,p.label,48,62,{size:40});
      EX[p.piece].draw(ctx,{ox:0,oy:0,s:1},Object.assign({p:1,t:1.75,labels:true},p.options));
    }
  };
})();
