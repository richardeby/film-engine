/* History asset review, not a film. Frames 0–21 are independent stills.
   Each uses a fully built piece and a chosen animation time. No narration/audio.
   Frame descriptions also live in assets/histkit/showcase.json. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN;
  const frames = [
    { label: 'Parallel periods: Egypt, Mesopotamia, Indus, China, Greece', piece: 'histTimeline', options: { page: 0, highlight: 'indus' } },
    { label: 'Parallel periods: Rome, Maya, Persia, Aksum, Inca', piece: 'histTimeline', options: { page: 1, highlight: 'maya' } },
    { label: 'Fictional empire: schematic extent over time', piece: 'histRiseFall', options: { highlight: 'peak' } },
    { label: 'Chinese dynasty strip: Sui, Tang, Song with gaps', piece: 'histRiseFall', options: { mode: 'dynasty', highlight: 'tang' } },
    { label: 'Fictional family: marriages, children and succession', piece: 'histTree', options: { highlight: ['c', 'ac'] } },
    { label: 'WWI: contributing factors, assassination trigger and decisions', piece: 'histCauses', options: { highlight: ['trigger', 'spark'] } },
    { label: 'Pyramid: apex and sloping face', piece: 'histIcons', options: { kind: 'pyramid', highlight: 'face' } },
    { label: 'Parthenon: pediment and eight Doric facade columns', piece: 'histIcons', options: { kind: 'parthenon', highlight: 'columns' } },
    { label: 'Colosseum: three arcaded tiers and attic', piece: 'histIcons', options: { kind: 'colosseum', highlight: 'arches' } },
    { label: 'Castle: battlements and gate', piece: 'histIcons', options: { kind: 'castle', highlight: 'battlements' } },
    { label: 'Gothic cathedral: rose window and pointed portal', piece: 'histIcons', options: { kind: 'cathedral', highlight: 'rose' } },
    { label: 'Pagoda: finial and projecting eaves', piece: 'histIcons', options: { kind: 'pagoda', highlight: 'eaves' } },
    { label: 'Ziggurat: upper shrine and stairway', piece: 'histIcons', options: { kind: 'ziggurat', highlight: 'stairs' } },
    { label: 'Scroll: rolled edge and writing support', piece: 'histIcons', options: { kind: 'scroll', highlight: 'roll' } },
    { label: 'Sword: blade and crossguard', piece: 'histIcons', options: { kind: 'sword', highlight: 'guard' } },
    { label: 'Wooden printing press: screw and type bed', piece: 'histIcons', options: { kind: 'press', phase: 0.6, highlight: 'screw' } },
    { label: 'Population: 1 CE estimates and 1804, 1927, 2022 milestones', piece: 'histPopulation', options: { highlight: 'eight' } },
    { label: 'Population: magnified selected estimate range for 1 CE', piece: 'histPopulation', options: { mode: 'range', highlight: 'early' } },
    { label: 'Inventions: wheel, writing, press, Newcomen and Watt', piece: 'histInventions', options: { page: 0, highlight: 'press' } },
    { label: 'Inventions: telephone, flight, computers, ARPANET and Web', piece: 'histInventions', options: { page: 1, highlight: 'web' } },
    { label: 'Schematic regions: two-way trade and migration', piece: 'histRegions', options: { kinds: ['trade', 'migration'] } },
    { label: 'Schematic regions: campaign direction, not geography', piece: 'histRegions', options: { kinds: ['campaign'], highlight: 'campaign' } },
    { label: 'Black Death: enlarged stations, equal town chains and estimated toll', piece: 'histkitBlackDeath', options: { p: 1 } },
    { label: 'Black Death: wild rodent, flea and person at the calm opening', piece: 'histkitBlackDeath', options: { p: 0 } },
    { label: 'Black Death: ships bring plague to European towns', piece: 'histkitBlackDeath', options: { p: 0.5 } },
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: frames.length / 24,
    reviewFrames: frames.map((r, frame) => ({ frame, label: r.label })),
    draw(ctx, t, frame) {
      const i = Math.max(0, Math.min(frames.length - 1, Math.floor(Number.isFinite(frame) ? frame : 0)));
      const item = frames[i], time = 2.4 + i * 0.13;
      F.ground(ctx, 1280, 720, time, { motes: { n: 40, seed: 61, alpha: 0.45 } });
      EX[item.piece].draw(ctx, { ox: 0, oy: 0, s: 1 }, Object.assign({ p: 1, t: time }, item.options));
      F.vignette(ctx, 1280, 720, 0.2);
    },
  };
})();


/* Three states of the same four reusable metal blocks. */
(function(){
  'use strict';
  const previous=window.SCENE;
  const added=[{"frame": 25, "label": "Printing press: the same type makes READ and DEAR"}, {"frame": 26, "label": "Printing press: four mirrored blocks and blank paper"}, {"frame": 27, "label": "Printing press: another copy from the same type"}];
  window.SCENE={...previous,duration:28/24,
    reviewFrames:[...previous.reviewFrames,...added],
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(27,Math.floor(Number.isFinite(frame)?frame:0)));
      if(i<25)return previous.draw(ctx,t,i);
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN.histkitPrintingPress.draw(ctx,{ox:0,oy:0,s:1},
        {p:[1,0,.5][i-25],t:0,labels:true});
    }
  };
})();

/* Follow the spring water across the Gardon valley. */
(function(){
  'use strict';
  const previous=window.SCENE;
  const added=[{"frame": 28, "label": "Roman aqueduct: water divides at the lower basin"}, {"frame": 29, "label": "Roman aqueduct: the high spring and the whole route"}, {"frame": 30, "label": "Roman aqueduct: water crosses above the arches"}];
  window.SCENE={...previous,duration:31/24,
    reviewFrames:[...previous.reviewFrames,...added],
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(30,Math.floor(Number.isFinite(frame)?frame:0)));
      if(i<28)return previous.draw(ctx,t,i);
      window.FLAT.ground(ctx,1280,720,0);
      window.EXPLAIN.histkitAqueduct.draw(ctx,{ox:0,oy:0,s:1},
        {p:[1,0,.5][i-28],t:0,labels:true});
    }
  };
})();
