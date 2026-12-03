/* EXPLAIN.intelCells.draw(ctx,V,{p,t,labels,highlight,cells,hierarchy,title})
   cells/hierarchy: {nodes:[{id,x,y,icon,label,labelAbove}],edges:[{id,a,b,directed}]}.
   highlight: node/edge id(s); defaults show an invented compartmented network
   beside an invented hierarchy. An edge is the ONLY relationship asserted. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.intelHelpers;
  const cells={nodes:[
    {id:'control',x:335,y:225}, {id:'cutA',x:190,y:355}, {id:'cutB',x:480,y:355},
    {parent:'cell-A',id:'a1',x:130,y:515},{parent:'cell-A',id:'a2',x:250,y:515},{parent:'cell-B',id:'b1',x:420,y:515},{parent:'cell-B',id:'b2',x:540,y:515}
  ],edges:[{id:'ca',a:'control',b:'cutA'},{id:'cb',a:'control',b:'cutB'},
    {id:'a1c',a:'cutA',b:'a1'},{id:'a2c',a:'cutA',b:'a2'},{id:'b1c',a:'cutB',b:'b1'},
    {id:'b2c',a:'cutB',b:'b2'},{parent:'cell-A',id:'aa',a:'a1',b:'a2'},{parent:'cell-B',id:'bb',a:'b1',b:'b2'}]};
  const hierarchy={nodes:[{id:'boss',x:960,y:225},{id:'leadA',x:820,y:355},{id:'leadB',x:1100,y:355},
    {id:'h1',x:750,y:515},{id:'h2',x:885,y:515},{id:'h3',x:1035,y:515},{id:'h4',x:1170,y:515}
  ],edges:[{id:'hA',a:'boss',b:'leadA',directed:true},{id:'hB',a:'boss',b:'leadB',directed:true},
    {id:'hA1',a:'leadA',b:'h1',directed:true},{id:'hA2',a:'leadA',b:'h2',directed:true},
    {id:'hB1',a:'leadB',b:'h3',directed:true},{id:'hB2',a:'leadB',b:'h4',directed:true}]};
  H.register('intelCells',(ctx,o)=>{
    H.heading(ctx,o,'Who knows whom? Who directs whom?','Invented diagrams: acquaintance and authority are different links');
    H.line(ctx,[[650,168],[650,628]],C.dusk,2);
    window.EXPLAIN.parts.fragment(ctx,String('cell-A'),'group',null,()=> (H.box(ctx,70,453,240,145,C.ink,C.tealDk)));window.EXPLAIN.parts.fragment(ctx,String('cell-B'),'group',null,()=> (H.box(ctx,360,453,240,145,C.ink,C.tealDk)));
    H.graph(ctx,o,o.cells||cells);H.graph(ctx,o,o.hierarchy||hierarchy);
    H.call(ctx,o,'Cutouts',190,355,62,284,o.p,'right',C.amber);
    {
      window.EXPLAIN.parts.fragment(ctx,String('cell-A'),'group',null,()=> (H.text(ctx,'Cell A',190,637,o.p,{align:'center'})));window.EXPLAIN.parts.fragment(ctx,String('cell-B'),'group',null,()=> (H.text(ctx,'Cell B',480,637,o.p,{align:'center'})));
      if(o.labels!==false) H.text(ctx,'Hierarchy: direction',960,637,o.p,{align:'center'});
    }
    H.note(ctx,o,'A cutout is an intermediary. No cross-cell acquaintance is shown.');
  },{cells,hierarchy});
})();
