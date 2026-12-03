/* EXPLAIN.macronutrients.draw(ctx, V, {p=1,t=0,labels=true,alpha=1,
     highlight: id|{id:0..1}, mode:'energy'|'roles', items:[catalog entries]})
   .catalog: carbohydrate, protein, fat, alcohol. Four entries per board.
   Energy bars use approximate general factors (kcal/g); alcohol is separate
   from essential nutrients. Symbols are semantic motifs, not molecules.
   Role cards can be reused with caller entries {id,name,kcal,role,detail,kind}.
   All states are pure functions; see FACTS-NUTRITION.md. */
(function () {
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.nutritionHelpers;
  const catalog=[
    {id:'carbohydrate',name:'Carbohydrate',kcal:4,role:'Fuel for cells',detail:'Sugars and starches',kind:'carbohydrate'},
    {id:'protein',name:'Protein',kcal:4,role:'Builds and repairs',detail:'Also makes enzymes',kind:'protein'},
    {id:'fat',name:'Fat',kcal:9,role:'Energy and membranes',detail:'Helps absorb A, D, E, K',kind:'fat'},
    {id:'alcohol',name:'Alcohol',kcal:7,role:'Supplies energy',detail:'Not an essential nutrient',kind:'alcohol'},
  ];
  function draw(ctx,V,o={}) {
    const q=H.begin(ctx,V,o); if(!q)return;
    const data=(Array.isArray(o.items)?o.items:catalog).filter(d=>d&&typeof d==='object').slice(0,4);
    const roles=o.mode==='roles';
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,q,roles?'What these provide':'Energy per gram','Macronutrients + alcohol')));
    if(roles){
      data.forEach((d,i)=>window.EXPLAIN.parts.part(ctx, d.id, 'group', () => (H.item(ctx,q,i,data.length,p=>{
        const x=48+(i%2)*608,y=150+Math.floor(i/2)*240,col=i===3?C.blue:C.teal;
        window.EXPLAIN.parts.leaf(ctx, d.id, 'mark', () => (H.box(ctx,x,y,576,220,C.navy,H.accent(q,d.id))));
        window.EXPLAIN.parts.leaf(ctx, d.id, 'mark', () => (H.symbol(ctx,d.kind,x+68,y+76,{p,t:q.t,scale:0.8,color:col,hot:H.hot(q,d.id)})));
        window.EXPLAIN.parts.leaf(ctx, "label-name", 'label', () => (H.nameCall(ctx,q,[x+116,y+68],x+160,y+54,d.name,null,C.tealLt,'right',p)));
        {
          window.EXPLAIN.parts.leaf(ctx, "label-role", 'label', () => ((H.text(ctx,d.role,x+24,y+149,p,36))));
          window.EXPLAIN.parts.leaf(ctx, "label-detail", 'label', () => ((((q.labels !== false || d.detail !== 'Not an essential nutrient') && H.text(ctx,d.detail,x+24,y+195,p,36,C.textDim)))));
        }
      }))));
      window.EXPLAIN.parts.leaf(ctx, "label-selected-roles-symbols-are-not-molecular-structures", 'label', () => (H.note(ctx,q,'Selected roles; symbols are not molecular structures.')));
    }else{
      const rows=data.map((d,i)=>({id:d.id,value:H.num(d.kcal,0),unit:'kcal/g',color:i===3?C.blue:C.teal}));
      const anchors=H.bars(ctx,rows,{...q,x:445,y:181,w:480,rowH:114,h:36,max:9});
      data.forEach((d,i)=>window.EXPLAIN.parts.fragment(ctx, d.id, 'bar', null, () => (window.EXPLAIN.parts.leaf(ctx, d.id, 'group', () => (H.item(ctx,q,i,data.length,p=>{
        const yy=199+i*114;
        window.EXPLAIN.parts.leaf(ctx, d.id, 'mark', () => (H.symbol(ctx,d.kind,355,yy,{p,t:q.t,scale:0.55,color:i===3?C.blue:C.teal,hot:H.hot(q,d.id)})));
        window.EXPLAIN.parts.leaf(ctx, "label-name", 'label', () => (H.nameCall(ctx,q,[322,yy],64,yy-12,d.name,null,C.tealLt,'right',p)));
        if(anchors[i]&&H.hot(q,d.id))window.EXPLAIN.parts.leaf(ctx, d.id, 'mark', () => (F.glow(ctx,anchors[i][0],yy,40,C.amber,0.2*H.hot(q,d.id))));
      }))))));
      window.EXPLAIN.parts.leaf(ctx, "label-approximate-factors-fibre-and-sugar-alcohols-differ", 'label', () => (H.note(ctx,q,'Approximate factors; fibre and sugar alcohols differ.')));
    }
    H.end(ctx);
  }
  EX.macronutrients={draw,catalog}; window.EXPLAIN.parts.attach(EX.macronutrients,'macronutrients',2); EX.pieces.macronutrients=EX.macronutrients;
})();
