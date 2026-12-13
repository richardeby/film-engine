/* EXPLAIN.startupCanvas.draw(ctx,V,{p,t,alpha,labels,highlight,parts,only,except}).
   Nine blocks in the conventional Business Model Canvas arrangement.
   A reusable blank framework; titles are not a completed business plan.
   Each block is an independent card with heading children. Exact root IDs:
   partners, activities, resources, value, relationships, channels, customers,
   costs, revenue. Also title/note. 36px labels at identity view. */
(function(){'use strict';
  const E=window.EXPLAIN,C=window.FLAT.C,H=E.startupKit, K=E.kit;
  const BLOCKS=[
    {id:'partners',lines:['Key','partners'],box:[56,172,186,324]},
    {id:'activities',lines:['Key','activities'],box:[254,172,208,156]},
    {id:'resources',lines:['Key','resources'],box:[254,340,208,156]},
    {id:'value',lines:['Value','propositions'],box:[474,172,258,324]},
    {id:'relationships',lines:['Customer','relationships'],box:[744,172,280,156]},
    {id:'channels',lines:['Channels'],box:[744,340,280,156]},
    {id:'customers',lines:['Customer','segments'],box:[1036,172,188,324]},
    {id:'costs',lines:['Cost structure'],box:[56,508,578,92]},
    {id:'revenue',lines:['Revenue streams'],box:[646,508,578,92]}
  ];
  function draw(ctx,V,o={}){H.stage(ctx,V,o,S=>{
    H.heading(ctx,S,'The business model canvas','Nine connected questions about how a business works.');
    BLOCKS.forEach((b,i)=>H.part(ctx,S,b.id,'card',(q,h)=>{
      const [x,y,w,height]=b.box,col=b.id==='value'?C.amber:i<4?C.teal:C.blue;
      H.panel(ctx,x,y,w,height,col,q,h,S.t);
      H.lines(ctx,S,'heading',b.lines,x+10,y+(height===92?58:60),q,{size:36});
      if(height>200){H.part(ctx,S,'workspace','region',(r,k)=>{
        for(let j=0;j<2;j++)H.line(ctx,[[x+22,y+205+j*48],[x+w-22,y+205+j*48]],H.ink(C.dusk,k),r,3);
      });}
    },i,9));
    H.note(ctx,S,['A map of assumptions; not proof of viability.','Framework: Osterwalder & Pigneur, 2010.']);
  });}K.register('startupCanvas',{draw,BLOCKS});
})();
