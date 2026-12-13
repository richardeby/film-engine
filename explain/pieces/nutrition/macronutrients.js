/* EXPLAIN.macronutrients.draw(ctx, V, {p=1,t=0,labels=true,alpha=1,
     highlight: id|{id:0..1}, mode:'energy'|'roles', items:[catalog entries]})
   .catalog: carbohydrate, protein, fat, alcohol. Four entries per board.
   Energy bars use approximate general factors (kcal/g); alcohol is separate
   from essential nutrients. Symbols are semantic motifs, not molecules.
   Role cards can be reused with caller entries {id,name,kcal,role,detail,kind}.
   All states are pure functions; see FACTS-NUTRITION.md. */
(function () {
  'use strict';
  const {nutritionHelpers:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  const catalog=[
    {id:'carbohydrate',name:'Carbohydrate',kcal:4,role:'Fuel for cells',detail:'Sugars and starches',kind:'carbohydrate'},
    {id:'protein',name:'Protein',kcal:4,role:'Builds and repairs',detail:'Also makes enzymes',kind:'protein'},
    {id:'fat',name:'Fat',kcal:9,role:'Energy and membranes',detail:'Helps absorb A, D, E, K',kind:'fat'},
    {id:'alcohol',name:'Alcohol',kcal:7,role:'Supplies energy',detail:'Not an essential nutrient',kind:'alcohol'},
  ];
  function draw(ctx,V,o={}) {
    const q=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:q.alpha,skip:P.build(q.p)<=0||q.alpha<=0},()=>{
    const data=(Array.isArray(o.items)?o.items:catalog).filter(d=>d&&typeof d==='object').slice(0,4);
    const roles=o.mode==='roles';
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.titleInk,text:roles?'What these provide':'Energy per gram',p:P.progress(q.p)});
    K.text(ctx,{...H.subInk,text:'Macronutrients + alcohol',p:P.progress(q.p)});
})));
    if(roles){
      data.forEach((d,i)=>P.part(ctx, d.id, 'group', () => (H.item(ctx,q,i,data.length,p=>{
        const x=48+(i%2)*608,y=150+Math.floor(i/2)*240,col=i===3?C.blue:C.teal;
        K.box(ctx,{...H.boxInk,x,y,w:576,h:220,stroke:F.mixHex(C.dusk,C.coral,K.hot(q.highlight,{id:d.id}))});
        H.symbol(ctx,d.kind,x+68,y+76,{p,t:q.t,scale:0.8,color:col,hot:K.hot(q.highlight,{id:d.id})});
        P.leaf(ctx, "label-name", 'label', () => (H.nameCall(ctx,q,[x+116,y+68],x+160,y+54,d.name,null,C.tealLt,'right',p)));
        {
          P.leaf(ctx, "label-role", 'label', () => ((K.text(ctx,{...H.ink,text:d.role,x:x+24,y:y+149,p:P.progress(p)}))));
          P.leaf(ctx, "label-detail", 'label', () => ((((q.labels !== false || d.detail !== 'Not an essential nutrient') && K.text(ctx,
      {...H.ink,text:d.detail,x:x+24,y:y+195,p:P.progress(p),color:C.textDim})))));
        }
      }))));
      P.leaf(ctx, "label-selected-roles-symbols-are-not-molecular-structures", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.noteInk,text:'Selected roles; symbols are not molecular structures.',p:P.progress(q.p)});
})));
    }else{
      const rows=data.map((d,i)=>({id:d.id,value:K.number(d.kcal),unit:'kcal/g',color:i===3?C.blue:C.teal}));
      const anchors=H.bars(ctx,rows,{...q,x:445,y:181,w:480,rowH:114,h:36,max:9});
      data.forEach((d,i)=>P.fragment(ctx, d.id, 'bar', null, () => (H.item(ctx,q,i,data.length,p=>{
        const yy=199+i*114;
        H.symbol(ctx,d.kind,355,yy,{p,t:q.t,scale:0.55,color:i===3?C.blue:C.teal,hot:K.hot(q.highlight,{id:d.id})});
        P.leaf(ctx, "label-name", 'label', () => (H.nameCall(ctx,q,[322,yy],64,yy-12,d.name,null,C.tealLt,'right',p)));
        if(anchors[i]&&K.hot(q.highlight,{id:d.id}))F.glow(ctx,anchors[i][0],yy,40,C.amber,0.2*K.hot(q.highlight,{id:d.id}));
      }))));
      P.leaf(ctx, "label-approximate-factors-fibre-and-sugar-alcohols-differ", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.noteInk,text:'Approximate factors; fibre and sugar alcohols differ.',p:P.progress(q.p)});
})));
    }
    });
  }
  K.register('macronutrients',{draw,catalog});
})();
