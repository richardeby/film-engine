/* Bare review C: same frame list as assets/prompting/showcase.json. All piece calls force labels:false. */
/* Prompting review stills, not a film. 18 deterministic frames at 24 fps.
   Each piece is fully built and labelled; clocks are pinned to key moments.
   Mirrored in assets/prompting/showcase.json. No narration or external media. */
(function(){'use strict';
  const F=window.FLAT,E=window.EXPLAIN,V={ox:0,oy:0,s:1};
  const frames=[
    ['promptingAnatomy',{highlight:'subject'},'Six ingredients of an image prompt'],
    ['promptingAnatomy',{highlight:['composition','lens']},'Composition and lens wording'],
    ['promptingNegative',{avoid:0},'Target and optional exclusions'],
    ['promptingNegative',{avoid:1,highlight:'avoid-list'},'Desired exclusion, schematic only'],
    ['promptingFraming',{focusX:.35},'Exact 16:9, 1:1 and 9:16 frames'],
    ['promptingIteration',{stage:'assess'},'Assess space against the intended composition'],
    ['promptingIteration',{stage:'refine'},'Refine and compare another candidate'],
    ['promptingConsistency',{pose:0,highlight:'seed'},'Seed controls randomness, not identity'],
    ['promptingConsistency',{pose:1,highlight:'reference'},'Compare cap, coat and scarf across poses'],
    ['promptingCamera',{mode:'rotate',phase:.8},'Pan and tilt rotate at a fixed position'],
    ['promptingCamera',{mode:'travel',phase:.8},'Dolly and crane translate the camera'],
    ['promptingShots',{},'Wide, medium and close-up framing'],
    ['promptingTiming',{playhead:0},'Hold at the start of the six-second example'],
    ['promptingTiming',{playhead:3},'Halfway through the four-second move'],
    ['promptingFailures',{mode:'hands',repair:1},'Inspect a hand and recheck the repair'],
    ['promptingFailures',{mode:'text',repair:1},'Replace uncertain lettering with editable type'],
    ['promptingResponsibility',{focus:'likeness'},'Consent, input rights and disclosure review'],
    ['promptingResponsibility',{focus:'disclosure',highlight:'disclosure'},'Disclosure depends on context']
  ];
  window.SCENE={explain:true,fps:24,duration:frames.length/24,
    promptingCases:frames,
    draw(ctx,t,frame){const k=Math.max(0,Math.min(frames.length-1,Math.floor(Number.isFinite(frame)?frame:0))),a=frames[k];
      F.ground(ctx,1280,720,2.25,{motes:{n:20,seed:173,alpha:.5}});
      E[a[0]].draw(ctx,V,Object.assign({}, Object.assign({p:1,t:2.25,labels:false},a[1]), {labels:false}));
    },
    info:()=>({kind:'asset review stills',visualReview:'pending',frames:frames.map((a,frame)=>({frame,label:a[2]}))})
  };
})();
