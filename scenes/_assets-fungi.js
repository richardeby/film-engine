/* Fungi asset review: thirteen stills, not a film. One frame per labelled state.
   Fixed subject time, no audio, no fetch. Index: assets/fungi/showcase.json. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN;
  const cards=[
    {piece:'fungiOverview',label:'What a fungus is',options:{}},
    {piece:'fungiAnatomy',label:'Gilled mushroom with ring and volva',options:{}},
    {piece:'fungiAnatomy',label:'Optional structures absent',options:{ring:false,volva:false}},
    {piece:'fungiLifeCycle',label:'Mushroom-forming life cycle',options:{}},
    {piece:'fungiLifeCycle',label:'Hyphae and mycelium highlighted',options:{highlight:['hyphae','mycelium']}},
    {piece:'fungiDecomposition',label:'External digestion and nutrient cycling',options:{}},
    {piece:'fungiMycorrhiza',label:'Root-fungus exchange',options:{mode:'exchange'}},
    {piece:'fungiMycorrhiza',label:'Shared network; contested claims',options:{mode:'network'}},
    {piece:'fungiLichen',label:'Layered lichen partnership',options:{}},
    {piece:'fungiYeast',label:'Yeast; small bud',options:{bud:.25}},
    {piece:'fungiYeast',label:'Yeast; larger bud',options:{bud:.85,highlight:'yeast/bud'}},
    {piece:'fungiPenicillin',label:'Fleming and penicillin, 1928',options:{}},
    {piece:'fungiWarning',label:'Never identify edible mushrooms from pictures',options:{}},
  ];
  window.SCENE={explain:true,fps:24,duration:cards.length/24,
    info:()=>({kind:'asset review stills; no film',visualReview:'pending',frames:cards.map((c,frame)=>({frame,label:c.label}))}),
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(cards.length-1,Math.floor(Number.isFinite(frame)?frame:0))),card=cards[i];
      F.ground(ctx,1280,720,2.25,{motes:{n:24,seed:74},pool:.25});
      EX[card.piece].draw(ctx,{ox:0,oy:0,s:1},Object.assign({p:1,t:2.25,labels:true},card.options));
    }
  };
})();
