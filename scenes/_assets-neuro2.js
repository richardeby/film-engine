/* Neuro2 still-review page. One selected fully built state per frame, NOT a
   film. Render stills 0..29. No narration, audio, playback transitions or cues.
   Titles are review furniture; each piece itself stays reusable. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.neuro2, C=F.C;
  const pages=[
    {piece:'lobes',title:'Four cerebral lobes',o:{highlight:'frontal'}},
    {piece:'sensorimotor',title:'Motor and somatosensory strips',o:{mode:'strips',highlight:'motor'}},
    {piece:'sensorimotor',title:'Homunculus: an unrolled body map',o:{mode:'map',highlight:['hand','face']}},
    {piece:'cerebellum',title:'Cerebellum: location and folds',o:{highlight:'cerebellum'}},
    {piece:'brainstem',title:'The three brainstem divisions',o:{highlight:'pons'}},
    {piece:'deepRegions',title:'Deep regions and the corpus callosum',o:{highlight:'hypothalamus'}},
    {piece:'deepRegions',title:'Basal ganglia: the dorsal striatum',o:{mode:'striatum',highlight:'caudate'}},
    {piece:'transmitter',title:'Neurotransmitter library: selected roles',o:{mode:'library',page:0}},
    {piece:'transmitter',title:'Neurotransmitter library: selected roles',o:{mode:'library',page:1}},
    {piece:'monoaminePathways',title:'Three dopamine pathways',o:{highlight:'mesolimbic'}},
    {piece:'monoaminePathways',title:'Serotonin and norepinephrine projections',o:{mode:'serotonin-ne'}},
    {piece:'rewardCircuit',title:'Reward circuitry: a connected network',o:{highlight:'nac'}},
    {piece:'rewardPrediction',title:'Reward prediction error',o:{}},
    {piece:'rewardPrediction',title:'Learning a predictive cue',o:{mode:'learning'}},
    {piece:'memoryConsolidation',title:'Systems consolidation: early cortical links',o:{strength:0.05}},
    {piece:'memoryConsolidation',title:'Systems consolidation: stronger cortical links',o:{strength:1}},
    {piece:'workingMemory',title:'Working memory: holding and using information',o:{highlight:'pfc'}},
    {piece:'memoryKinds',title:'Three kinds of long-term memory',o:{}},
    {piece:'sleepStages',title:'Sleep EEG: N1 and N2',o:{page:0}},
    {piece:'sleepStages',title:'Sleep EEG: N3 and REM',o:{page:1}},
    {piece:'hypnogram',title:'A schematic night of sleep',o:{minutes:350}},
    {piece:'stressPaths',title:'Two stress pathways',o:{highlight:['medulla','cortex']}},
    {piece:'longTermPotentiation',title:'Long-term potentiation: baseline synapse',o:{strength:0}},
    {piece:'longTermPotentiation',title:'LTP: induction and greater AMPA contribution',o:{strength:1,induction:1,highlight:'calcium'}},
    {piece:'spineGrowth',title:'Structural plasticity: before outgrowth',o:{growth:0}},
    {piece:'spineGrowth',title:'Structural plasticity: a candidate new contact',o:{growth:1,highlight:'new'}},
    {piece:'visionPathway',title:'Vision: retina to primary visual cortex',o:{highlight:'nasal'}},
    {piece:'hearingPathway',title:'Hearing: one ear, bilateral pathways',o:{}},
    {piece:'touchPathway',title:'Fine touch from the body to cortex',o:{}},
    {piece:'signalChart',title:'Reusable chart: arbitrary numeric data',o:{
      rect:[205,205,980,320],xDomain:[0,4],yDomain:[0,1],
      xTicks:[{value:0,label:'0'},{value:2,label:'2'},{value:4,label:'4'}],
      yTicks:[{value:0,label:'0'},{value:0.5,label:'0.5'},{value:1,label:'1'}],
      xLabel:'Example x units',yLabel:'Example y units',cursor:2.4,
      series:[{id:'example',points:[[0,0.15],[1,0.3],[2,0.25],[3,0.8],[4,0.55]],color:C.amber}]
    }}
  ];
  window.SCENE={explain:true,fps:24,duration:pages.length/24,
    // Exposed metadata lets a local checker prove JSON/frame parity without a browser.
    neuro2Frames:pages.map((d,frame)=>({frame,label:d.title,piece:d.piece,options:d.o})),
    draw(ctx,t,frame) {
      const k=F.clamp(Math.floor(Number.isFinite(frame)?frame:0),0,pages.length-1),page=pages[k];
      const fixedT=2.35; // Every review still is an authored, legible moment.
      F.ground(ctx,1280,720,fixedT,{motes:{n:32,seed:26},pool:0.35});
      H.txt(ctx,page.title,60,64,{p:1},{size:42});
      EX[page.piece].draw(ctx,{ox:0,oy:0,s:1},Object.assign({p:1,t:fixedT,labels:true},page.o));
      if(page.piece==='signalChart')H.note(ctx,'Demonstration values only; no biological claim.',{p:1});
      F.vignette(ctx,1280,720,0.22);
    }
  };
})();
