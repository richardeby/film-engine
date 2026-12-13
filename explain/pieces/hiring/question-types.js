/* EXPLAIN.hiringQuestionTypes.draw(ctx,V,{p,t,alpha,labels,highlight})
   Past behavior and imagined responses feed a common kind of rating scale.
   Source: hiring fact ledger F016-F028 [OPM08], [L14]. Invented teaching examples.
   Design frame 1280 x 720; text at least 36 pixels; deterministic motion. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.play(o,[0,1].flatMap(i=>{const x=i?940:340,start=1.5+i*6;return [
      {key:'question'+i,owner:'timeline',target:i?'situational':'behavioral',start,arrive:start+2,end:start+2.8,path:[[i?1110:170,170],[x,170],[x,215]],box:[i?665:65,215,550,260]},
      {key:'rated'+i,owner:'rating-scale',target:'rating-scale',start:start+2.8,arrive:start+4.8,end:start+5.6,path:[[x,475],[x,605],[i?820:460,605]],box:[460,580,360,100]}
    ];}));

    H.title(ctx,o,'Behavioral and situational questions');
    H.part(ctx,o,'timeline','axis',hot=>{H.line(ctx,[[95,160],[1185,160]],hot||C.blueLt);H.text(ctx,'Real past event',80,130,hot||C.text);H.text(ctx,'Now',640,130,hot||C.text,36,'center');H.text(ctx,'Imagined event',930,130,hot||C.text);H.dot(ctx,640,160,8,hot||C.amber);H.line(ctx,[[355,205],[355,170],[170,170]],hot||C.amber);H.line(ctx,[[925,205],[925,170],[1110,170]],hot||C.amber);});
    H.part(ctx,o,'behavioral','card',hot=>{H.box(ctx,65,215,550,260,hot||C.tealLt);H.text(ctx,'Behavioral',85,260,hot||C.tealLt,40);['Tell me about a time a','customer was upset with','you. What did you do,','and what happened?'].forEach((s,i)=>H.text(ctx,s,85,310+i*44,hot||C.text));});
    H.part(ctx,o,'situational','card',hot=>{H.box(ctx,665,215,550,260,hot||C.blueLt);H.text(ctx,'Situational',685,260,hot||C.blueLt,40);['A customer calls, angry','that an order is a week','late. What would you do?'].forEach((s,i)=>H.text(ctx,s,685,310+i*44,hot||C.text));});
    H.part(ctx,o,'past-premise','label',hot=>{H.text(ctx,'Past behavior predicts',85,520,hot||C.textDim);H.text(ctx,'future behavior',85,563,hot||C.textDim);});
    H.part(ctx,o,'future-premise','label',hot=>{H.text(ctx,'Intentions are tied',685,520,hot||C.textDim);H.text(ctx,'to behavior',685,563,hot||C.textDim);});
    H.part(ctx,o,'rating-scale','scale',hot=>{H.arrow(ctx,[[340,580],[340,605],[450,605]],hot||C.amber);H.arrow(ctx,[[940,580],[940,605],[830,605]],hot||C.amber);H.box(ctx,460,580,360,100,hot||C.tealLt);H.text(ctx,'Rating scale',640,620,hot||C.text,36,'center');H.text(ctx,'Example answers',640,661,hot||C.textDim,36,'center');H.meter(ctx,480,671,320,(H.effect(o,'rated0')+H.effect(o,'rated1'))/2,hot||C.tealLt);});

  });}
  H.register('hiringQuestionTypes',{draw});
})();
