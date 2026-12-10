/* EXPLAIN.hiringSimilarToMe.draw(ctx,V,{p,t,alpha,labels,highlight})
   Equal level-three answers; a shared hobby raises B to four, then anchor checking restores three.
   Source: hiring fact ledger F052-F062 [OPM08], [R12], [L14]. Invented teaching examples.
   Design frame 1280 x 720; text at least 36 pixels; deterministic motion. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{

    H.title(ctx,o,'Similar-to-me bias: a shared hobby');
    const drift=o.t>=2&&o.t<5;
    H.part(ctx,o,'interviewer','card',hot=>{H.box(ctx,65,110,1150,95,hot||C.blueLt);H.text(ctx,'Interviewer',85,150,hot||C.blueLt,40);H.text(ctx,'Enjoys weekend cycling',600,166,hot||C.text);});
    [['candidate-a','Candidate A',65],['candidate-b','Candidate B',665]].forEach(([id,label,x])=>H.part(ctx,o,id,'card',hot=>{H.box(ctx,x,245,550,220,hot||C.tealLt);H.text(ctx,label,x+20,290,hot||C.tealLt,40);H.text(ctx,'Answer matches level 3',x+20,350,hot||C.text);H.text(ctx,'Rating: '+(id==='candidate-b'&&drift?4:3),x+20,435,hot||C.amber,40);}));
    H.part(ctx,o,'shared-hobby','label',hot=>{H.text(ctx,'Weekend cycling',685,392,hot||C.amber);H.arrow(ctx,[[1160,210],[1160,238]],hot||C.amber);});
    H.part(ctx,o,'anchor','scale',hot=>{H.box(ctx,65,505,550,95,hot||C.blueLt);H.text(ctx,'Written anchor: level 3',85,550,hot||C.text);H.text(ctx,'Both answers match',85,590,hot||C.textDim);});
    H.part(ctx,o,'drift','edge',hot=>{H.text(ctx,'B: 3',685,550,hot||C.text);H.arrow(ctx,[[785,538],[845,538]],hot||(drift?C.amber:C.blueLt));H.text(ctx,'4',865,550,hot||C.text);});
    H.part(ctx,o,'anchor-check','edge',hot=>{H.arrow(ctx,[[925,538],[990,538]],hot||(o.t>=5?C.amber:C.blueLt));H.text(ctx,'3',1010,550,hot||C.text);H.text(ctx,'Compare with anchor',685,595,hot||C.textDim);});
    H.note(ctx,o,['Invented shift; not its frequency or size in real interviews.']);

  });}
  H.register('hiringSimilarToMe',{draw});
})();
