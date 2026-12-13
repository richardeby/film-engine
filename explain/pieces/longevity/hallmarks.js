/* EXPLAIN.longevityHallmarks.draw(ctx,V,{p,t,alpha,labels,highlight,page:0|1}).
   Two readable pages, SIX of the 12 Lopez-Otin et al. (2023) hallmarks per page.
   .catalog contains all 12 {id,label}. Equal tiles are not effect sizes, a causal
   sequence, or an accepted clinical score. Parts are stable hallmark IDs,
   containing surface, symbol, name. Symbol is a numbered index, not anatomy. */
(function(){
  'use strict';const H=EXPLAIN.longevityKit,C=FLAT.C,K=window.EXPLAIN.kit;
  const catalog=[
    {id:'genomic-instability',label:'Genomic\ninstability'},
    {id:'telomere-attrition',label:'Telomere\nattrition'},
    {id:'epigenetic-alterations',label:'Epigenetic\nalterations'},
    {id:'loss-proteostasis',label:'Loss of\nproteostasis'},
    {id:'disabled-macroautophagy',label:'Disabled\nmacroautophagy'},
    {id:'deregulated-nutrient-sensing',label:'Deregulated\nnutrient sensing'},
    {id:'mitochondrial-dysfunction',label:'Mitochondrial\ndysfunction'},
    {id:'cellular-senescence',label:'Cellular\nsenescence'},
    {id:'stem-cell-exhaustion',label:'Stem cell\nexhaustion'},
    {id:'altered-intercellular-communication',label:'Altered\nintercellular\ncommunication'},
    {id:'chronic-inflammation',label:'Chronic\ninflammation'},
    {id:'dysbiosis',label:'Dysbiosis'}
  ];
  H.register('longevityHallmarks',(ctx,S)=>{
    const page=Math.round(K.unit(S.page,0));
    H.header(ctx,S,'The 12 hallmarks of aging (2023)','Research framework | mechanisms, not a treatment checklist');
    catalog.slice(page*6,page*6+6).forEach((d,i)=>{
      const x=48+(i%3)*402,y=148+Math.floor(i/3)*230;
      H.group(ctx,d.id,'card',()=>{
        H.mark(ctx,S,'surface','region',(q,hot)=>H.box(ctx,x,y,380,209,i%2?C.indigo:C.tealDk,hot?C.coral:undefined),d.id);
        H.mark(ctx,S,'symbol','mark',(q,hot)=>H.dot(ctx,x+43,y+44,24,hot?C.coral:C.blue),d.id);
        H.text(ctx,S,'index',String(page*6+i+1),x+43,y+56,{align:'center'});
        H.text(ctx,S,'name',d.label,x+20,y+100,{leading:43});
      });
    });
    H.footer(ctx,S,'Page '+(page+1)+' of 2 | Equal tiles do not imply equal importance.\nInterconnected processes; no biological sequence is implied.');
  },{catalog});
})();
