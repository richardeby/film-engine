/* EXPLAIN.worldsCultures.draw(ctx,V,{p,t,alpha,labels,highlight,parts,only,
   except,groups:[{id,name,value,ritual,taboo}]}). Up to two groups; each field
   is a short string (body accepts two explicit lines). Defaults are invented
   institutions, not uniform populations. Parts: <group-id>/{name,value,
   ritual,taboo,value-ritual,ritual-taboo}; cards own heading/body labels.
   t moves reading cues along conceptual links. No anthropological taxonomy. */
(function(){'use strict';const E=window.EXPLAIN,H=E.worldsKit,C=window.FLAT.C;
  const groups=[{id:'wellkeepers',name:'Wellkeepers',value:'Share water',ritual:'Open cisterns',taboo:'Never poison\nwells'},
    {id:'pass-guild',name:'Pass guild',value:'Trust craft',ritual:'Test each tool',taboo:'Never hide\na cracked tool'}];
  function draw(ctx,V,o){H.run(ctx,V,o,s=>{
    H.heading(ctx,s,'Cultures: values, rituals, taboos','Linked fictional norms; individuals may disagree');
    const seen=new Set(['title','note']),rows=(Array.isArray(s.groups)?s.groups:groups).filter(g=>g&&typeof g.id==='string'&&/^[a-z][a-z0-9-]*$/.test(g.id)&&!seen.has(g.id)&&seen.add(g.id)).slice(0,2);
    rows.forEach((g,i)=>H.scope(ctx,s,g.id,'group',()=>{const y=216+i*236;
      H.text(ctx,s,'name',H.str(g.name,g.id),60,y-24,{weight:600,color:i?C.blueLt:C.tealLt});
      ['value','ritual','taboo'].forEach((id,j)=>H.card(ctx,s,id,60+j*400,y,350,175,['Value','Ritual','Taboo'][j],H.str(g[id]),i?C.blue:C.teal,j,3,true));
      H.edge(ctx,s,'value-ritual',[[418,y+88],[448,y+88]],{phase:.1});
      H.edge(ctx,s,'ritual-taboo',[[818,y+88],[848,y+88]],{phase:.5});
    }));
  });}
  H.register('worldsCultures',{draw,groups});
})();
