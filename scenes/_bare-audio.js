/* Bare review C: same frame list as assets/audio/showcase.json. All piece calls force labels:false. */
/* Audio asset review ONLY: one still per integer frame. No film or narration.
   Matching descriptions: assets/audio/showcase.json. Fixed clocks, p=1.
   No external assets, audio output, wall-clock state, fetches or randomness. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN;
  const cards=[
    ['audioSoundWaves',{t:0,highlight:'amplitude'}],
    ['audioSoundWaves',{t:.65,amplitude:.55,frequency:660,richness:1,highlight:'timbre'}],
    ['audioWaveforms',{t:0}],
    ['audioWaveforms',{mode:'detail',kind:'square',terms:9,t:0}],
    ['audioADSR',{cursor:.2,highlight:'attack'}],
    ['audioADSR',{cursor:2.8,highlight:'release'}],
    ['audioSynthesis',{t:.6,cutoff:700,gain:.55}],
    ['audioFilter',{cutoff:1000,q:Math.SQRT1_2,probe:1000}],
    ['audioFilter',{cutoff:1000,q:2,probe:935,highlight:'response'}],
    ['audioEQ',{mode:'ranges',probe:440}],
    ['audioEQ',{mode:'eq',center:1000,gain:6,width:1,probe:1000}],
    ['audioCompression',{mode:'curve',threshold:-18,ratio:4,t:4}],
    ['audioCompression',{mode:'timing',attack:.1,release:.5,cursor:3.5}],
    ['audioSpace',{delay:.4,feedback:.55,rt60:1.8,cursor:1.2}],
    ['audioSpace',{delay:.6,feedback:.7,rt60:2.8,cursor:2.1,highlight:'reverb'}],
    ['audioDecibels',{db:20}],
    ['audioDecibels',{mode:'loudness',t:0}],
    ['audioMix',{t:.6}],
    ['audioMix',{t:1.2,tracks:[{id:'bass',name:'Bass',level:-12,pan:-1},{id:'voice',name:'Voice',level:-6,pan:0},{id:'keys',name:'Keys',level:-3,pan:1}]}]
  ];
  window.SCENE={explain:true,fps:24,duration:cards.length/24,cards,
    info:()=>({kind:'asset review stills',visualReview:'pending',frames:cards.length}),
    draw(ctx,t,frame){const i=F.clamp(Math.floor(Number.isFinite(frame)?frame:0),0,cards.length-1),card=cards[i];
      F.ground(ctx,1280,720,1.75,{motes:{n:20,seed:71,alpha:.4}});
      EX[card[0]].draw(ctx,{ox:0,oy:0,s:1},Object.assign({}, {p:1,labels:false,...card[1]}, {labels:false}));
      F.vignette(ctx,1280,720,.18);
    }
  };
})();
