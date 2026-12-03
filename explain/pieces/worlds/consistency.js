/* EXPLAIN.worldsConsistency.draw(ctx,V,{conflict=false,focus='trade'|
   'water'|'messages',p,t,alpha,labels,highlight,parts,only,except}).
   Eight world domains connect to an authored consistency question; labels
   name the selected dependency to check. conflict shows a SPECIFIC fictional
   contradiction and repair, not an automatic validator of arbitrary lore.
   Parts: geography,climate,culture,economy,politics,history,system,language,
   links/<same ids>,check/{heading,body},title,note. t moves reading cues. */
(function(){'use strict';const E=window.EXPLAIN,H=E.worldsKit,C=window.FLAT.C;
  const nodes=[['geography','Geography',60,190],['climate','Climate',60,300],['culture','Culture',60,410],['economy','Economy',60,520],
    ['politics','Politics',950,190],['history','History',950,300],['system','System',950,410],['language','Language',950,520]];
  const cases={trade:{hot:['geography','economy','politics','history'],ok:'Pass shut in 73.\nTrade by coast.',bad:'Pass shut in 73.\nTrade uses the pass.',fix:'Repair: route trade by coast.'},
    water:{hot:['climate','culture','geography','economy'],ok:'Dry leeward farms.\nCisterns store rain\nfrom the wet season.',bad:'No water supply.\nYet cisterns refill\nevery day.',fix:'Repair: add a water source.'},
    messages:{hot:['system','language','politics','history'],ok:'A shared code.\nClear views connect\nthe tower relays.',bad:'Fog blocks vision.\nRelay still works.',fix:'Repair: wait for clear views.'}};
  function draw(ctx,V,o){H.run(ctx,V,o,s=>{const c=cases[s.focus]||cases.trade;
    H.heading(ctx,s,'Keep the world consistent','Authored checks connect domains; no automatic proof');
    H.scope(ctx,s,'links','group',()=>nodes.forEach(([id,,x,y],i)=>H.edge(ctx,s,id,x<640?[[330,y+39],[410,365+i*4]]:[[950,y+39],[870,365+(i-4)*4]],{color:c.hot.includes(id)?C.amber:C.dusk,motion:c.hot.includes(id),arrow:false,phase:i*.11})));
    nodes.forEach(([id,name,x,y])=>H.scope(ctx,s,id,'node',(q,h)=>{
      H.paint(ctx,q,()=>H.box(ctx,x,y,270,78,c.hot.includes(id)?C.teal:C.blue,h));
      H.text(ctx,s,'label',name,x+135,y+51,{align:'center',width:250,weight:600});
    }));
    H.card(ctx,s,'check',410,235,460,285,s.conflict?'Contradiction':'Dependency check',s.conflict?c.bad:c.ok,C.blue);
    H.annotation(ctx,s,'repair',s.conflict?c.fix:'Ask what else this changes.',640,624,{align:'center',width:1120,color:s.conflict?C.coral:C.tealLt});
  });}
  H.register('worldsConsistency',{draw,cases});
})();
