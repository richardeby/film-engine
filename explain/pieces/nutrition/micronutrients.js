/* EXPLAIN.nutritionMicronutrients.draw(ctx,V,{p,t,labels,alpha,highlight,
     group:'vitamins'|'minerals', page:0.., ids:[up to 4 catalog ids], items})
   .catalog holds all 13 vitamins and 13 minerals, with one selected role and
   food source each. .pages(group) returns number of four-entry pages.
   ids select entries; items can supply a different teaching catalog.
   No doses, adequacy claims or supplement advice. Badges are symbolic. */
(function () {
  'use strict';
  const {nutritionHelpers:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  const catalog=[
    ['a','A','Vitamin A','Vision','Carrots','vitamins'],
    ['b1','B1','Thiamin','Energy metabolism','Pork','vitamins'],
    ['b2','B2','Riboflavin','Energy metabolism','Milk','vitamins'],
    ['b3','B3','Niacin','Energy metabolism','Chicken','vitamins'],
    ['b5','B5','Pantothenic acid','Coenzyme A formation','Mushrooms','vitamins'],
    ['b6','B6','Vitamin B6','Amino acid metabolism','Chickpeas','vitamins'],
    ['b7','B7','Biotin','Enzyme cofactor','Cooked eggs','vitamins'],
    ['b9','B9','Folate','DNA synthesis','Lentils','vitamins'],
    ['b12','B12','Vitamin B12','Nerve function','Fish','vitamins'],
    ['c','C','Vitamin C','Collagen formation','Bell peppers','vitamins'],
    ['d','D','Vitamin D','Calcium absorption','Salmon','vitamins'],
    ['e','E','Vitamin E','Antioxidant defence','Sunflower seeds','vitamins'],
    ['k','K','Vitamin K','Blood clotting','Leafy greens','vitamins'],
    ['calcium','Ca','Calcium','Bones and teeth','Yogurt','minerals'],
    ['iron','Fe','Iron','Oxygen transport','Lentils','minerals'],
    ['magnesium','Mg','Magnesium','Enzyme function','Almonds','minerals'],
    ['zinc','Zn','Zinc','Immune function','Oysters','minerals'],
    ['iodine','I','Iodine','Thyroid hormones','Iodized salt','minerals'],
    ['selenium','Se','Selenium','Antioxidant enzymes','Fish','minerals'],
    ['potassium','K','Potassium','Cell electrical activity','Potatoes','minerals'],
    ['sodium','Na','Sodium','Fluid balance','Table salt','minerals'],
    ['phosphorus','P','Phosphorus','Bones and ATP','Milk','minerals'],
    ['copper','Cu','Copper','Iron metabolism','Cashews','minerals'],
    ['chloride','Cl','Chloride','Stomach acid component','Table salt','minerals'],
    ['manganese','Mn','Manganese','Enzyme cofactor','Whole grains','minerals'],
    ['molybdenum','Mo','Molybdenum','Enzyme cofactor','Beans','minerals'],
  ].map(a=>({id:a[0],symbol:a[1],name:a[2],role:a[3],food:a[4],group:a[5]}));
  const pages=group=>Math.ceil(catalog.filter(d=>d.group===(group==='minerals'?'minerals':'vitamins')).length/4);
  function draw(ctx,V,o={}){
    const q=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:q.alpha,skip:P.build(q.p)<=0||q.alpha<=0},()=>{
    const group=o.group==='minerals'?'minerals':'vitamins';
    const source=(Array.isArray(o.items)?o.items:catalog).filter(d=>d&&typeof d==='object');
    let data;
    if(Array.isArray(o.ids))data=o.ids.map(id=>source.find(d=>d.id===id)).filter(Boolean).slice(0,4);
    else {const pool=source.filter(d=>d.group===group), page=F.clamp(Math.floor(K.number(o.page)),0,Math.max(0,Math.ceil(pool.length/4)-1));data=pool.slice(page*4,page*4+4);}
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.titleInk,text:group==='vitamins'?'Vitamins: small amounts, vital roles':'Minerals: small amounts, vital roles',p:P.progress(q.p)});
    K.text(ctx,{...H.subInk,text:'One selected role and one food source for each',p:P.progress(q.p)});
})));
    data.forEach((d,i)=>P.part(ctx, d.id, 'group', () => (H.item(ctx,q,i,data.length,p=>{
      const x=48+(i%2)*608,y=150+Math.floor(i/2)*240;
      K.box(ctx,{...H.boxInk,x,y,w:576,h:220,stroke:F.mixHex(C.dusk,C.coral,K.hot(q.highlight,{id:d.id}))});
      K.marker(ctx,{...H.dotInk,x:x+66,y:y+60,rx:39,fill:group==='vitamins'?C.tealDk:C.blue});
      for(let k=0;k<5;k++)K.marker(ctx,{...H.dotInk,x:x+66+Math.cos(k*1.26+q.t*0.1)*48,y:y+60+Math.sin(k*1.26+q.t*0.1)*48,rx:2,fill:C.blueLt});
      P.leaf(ctx, "label-symbol", 'label', () => (K.text(ctx,{...H.ink,text:d.symbol,x:x+66,y:y+72,p:P.progress(p),align:'center'})));
      P.leaf(ctx, "label-name", 'label', () => (H.nameCall(ctx,q,[x+111,y+57],x+148,y+52,d.name,null,C.tealLt,'right',p)));
      {[
      {id:"label-role",text:d.role,y:y+145},
      {id:"label",text:'Food: '+d.food,y:y+193,color:C.textDim}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.text(ctx,{...H.ink,x:x+24,p:P.progress(p),...caption})));}
    }))));
    P.leaf(ctx, "label-selected-examples-sources-and-absorption-vary", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.noteInk,text:'Selected examples; sources and absorption vary.',p:P.progress(q.p)});
})));
    });
  }
  K.register('nutritionMicronutrients',{draw,catalog,pages});
})();
