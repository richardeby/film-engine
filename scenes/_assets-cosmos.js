/* Cosmos pack showcase: card 0 = the approved cosmos card; cards 1-5 = the parts promoted from the Void film
   (EXPLAIN.cosmos.draw with {card}), each drawing inside a named part. */
(function(){
  const EX=window.EXPLAIN;
  const cards=[0,1,2,3,4,5].map((card)=>({piece:'cosmos',view:{ox:0,oy:0,s:1},card}));
  window.SCENE={explain:true,fps:24,duration:cards.length/24,
    draw(ctx,t,frame){const i=Math.max(0,Math.min(cards.length-1,Math.floor(frame||0)));const card=cards[i];EX[card.piece].draw(ctx,card.view,{labels:false,t:2,card:card.card});}
  };
})();
