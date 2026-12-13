/* EXPLAIN.hiringSimilarToMe.draw(ctx,V,{p,t,alpha,labels,highlight})
   Equal level-three answers; a shared hobby raises B to four, then anchor checking restores three.
   Source: hiring fact ledger F052-F062 [OPM08], [R12], [L14]. Invented teaching examples.
   Design frame 1280 x 720; text at least 36 pixels; deterministic motion. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.play(o,[
      {key:'hobby',owner:'shared-hobby',target:'candidate-b',start:1.5,arrive:4,end:5.4,path:[[1040,205],[1160,220],[1160,375],[1040,375]],box:[665,245,550,220]},
      {key:'drift',owner:'drift',target:'candidate-b',start:5.4,arrive:7.2,end:8.4,path:[[1040,400],[1040,425],[910,425]],label:'4',box:[680,400,300,52]},
      {key:'anchor',owner:'anchor-check',target:'anchor',start:8.4,arrive:10.2,end:11,path:[[910,465],[640,485],[610,550]],box:[65,505,550,95]},
      {key:'check',owner:'anchor-check',target:'candidate-b',start:11,arrive:13,end:14.3,path:[[610,550],[640,550],[640,480],[910,480],[910,425]],label:'3',box:[680,400,300,52]}
    ]);

    H.title(ctx,o,'Similar-to-me bias: a shared hobby');
    const drift=H.effect(o,'drift')-H.effect(o,'check');
    H.part(ctx,o,'interviewer','card',hot=>{H.box(ctx,65,110,1150,95,hot||C.blueLt);H.text(ctx,'Interviewer',85,150,hot||C.blueLt,40);H.text(ctx,'Enjoys weekend cycling',600,166,hot||C.text);});
    [['candidate-a','Candidate A',65],['candidate-b','Candidate B',665]].forEach(([id,label,x])=>H.part(ctx,o,id,'card',hot=>{H.box(ctx,x,245,550,220,hot||C.tealLt);H.text(ctx,label,x+20,290,hot||C.tealLt,40);H.text(ctx,'Answer matches level 3',x+20,350,hot||C.text);H.text(ctx,'Rating: '+(id==='candidate-b'?Math.round(3+drift):3),x+20,435,hot||C.amber,40);}));
    H.part(ctx,o,'shared-hobby','label',hot=>{H.text(ctx,'Weekend cycling',685,392,hot||C.amber);H.arrow(ctx,[[1160,210],[1160,238]],hot||C.amber);});
    H.part(ctx,o,'anchor','scale',hot=>{H.box(ctx,65,505,550,95,hot||C.blueLt);H.text(ctx,'Written anchor: level 3',85,550,hot||C.text);H.text(ctx,'Both answers match',85,590,hot||C.textDim);});
    H.part(ctx,o,'drift','edge',hot=>{H.text(ctx,'B: 3',685,550,hot||C.text);H.arrow(ctx,[[785,538],[845,538]],hot||C.blueLt);H.text(ctx,'4',865,550,hot||C.text);});
    H.part(ctx,o,'anchor-check','edge',hot=>{H.arrow(ctx,[[925,538],[990,538]],hot||(o.u>=.82?C.amber:C.blueLt));H.text(ctx,'3',1010,550,hot||C.text);H.text(ctx,'Compare with anchor',685,595,hot||C.textDim);});
    H.note(ctx,o,['Invented shift; not its frequency or size in real interviews.']);

  });}
  H.register('hiringSimilarToMe',{draw});
})();
