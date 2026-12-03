/* EXPLAIN.workpsychSelfDetermination.draw(ctx,V,{p,t,alpha,labels,highlight}).
   Self-determination theory's three basic psychological needs, not a hierarchy.
   Parts: autonomy, competence, relatedness (surface/symbol/name/definition),
   support (label), title, evidence. t pulses highlighted accents only. */
(function(){
  'use strict';const H=EXPLAIN.workpsychKit,C=FLAT.C;
  const needs=Object.freeze([
    Object.freeze({id:'autonomy',name:'Autonomy',definition:'Acting with\na sense of choice',symbol:'choice'}),
    Object.freeze({id:'competence',name:'Competence',definition:'Feeling capable\nand effective',symbol:'skill'}),
    Object.freeze({id:'relatedness',name:'Relatedness',definition:'Feeling connected\nand cared for',symbol:'people'})
  ]);
  H.register('workpsychSelfDetermination',(ctx,s)=>{
    H.heading(ctx,s,'Self-determination theory','Three basic psychological needs · Deci & Ryan');
    needs.forEach((n,i)=>{const x=48+i*400;
      H.panel(ctx,s,n.id,x,176,384,350,()=>{
        H.icon(ctx,s,'symbol',x+192,261,n.symbol);
        H.text(ctx,s,'name',n.name,x+192,361,{size:40,align:'center'});
        H.lines(ctx,s,'definition',n.definition,x+192,425,{align:'center',color:C.textDim});
      },i===1?C.blue:C.teal);
    });
    H.annotation(ctx,s,'support','Need support can strengthen autonomous motivation.',640,585,{align:'center'});
    H.footer(ctx,s,'Autonomy means volition; people can choose to cooperate.',
      'Equal cards are a layout choice, not equal effect sizes.');
  },{needs});
})();
