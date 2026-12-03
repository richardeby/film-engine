/* EXPLAIN.nutritionMicronutrients.draw(ctx,V,{p,t,labels,alpha,highlight,
     group:'vitamins'|'minerals', page:0.., ids:[up to 4 catalog ids], items})
   .catalog holds all 13 vitamins and 13 minerals, with one selected role and
   food source each. .pages(group) returns number of four-entry pages.
   ids select entries; items can supply a different teaching catalog.
   No doses, adequacy claims or supplement advice. Badges are symbolic. */
(function () {
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.nutritionHelpers;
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
    const q=H.begin(ctx,V,o);if(!q)return;
    const group=o.group==='minerals'?'minerals':'vitamins';
    const source=(Array.isArray(o.items)?o.items:catalog).filter(d=>d&&typeof d==='object');
    let data;
    if(Array.isArray(o.ids))data=o.ids.map(id=>source.find(d=>d.id===id)).filter(Boolean).slice(0,4);
    else {const pool=source.filter(d=>d.group===group), page=F.clamp(Math.floor(H.num(o.page,0)),0,Math.max(0,Math.ceil(pool.length/4)-1));data=pool.slice(page*4,page*4+4);}
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,q,group==='vitamins'?'Vitamins: small amounts, vital roles':'Minerals: small amounts, vital roles','One selected role and one food source for each')));
    data.forEach((d,i)=>window.EXPLAIN.parts.part(ctx, d.id, 'group', () => (H.item(ctx,q,i,data.length,p=>{
      const x=48+(i%2)*608,y=150+Math.floor(i/2)*240;
      window.EXPLAIN.parts.leaf(ctx, d.id, 'mark', () => (H.box(ctx,x,y,576,220,C.navy,H.accent(q,d.id))));
      window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,x+66,y+60,39,group==='vitamins'?C.tealDk:C.blue)));
      for(let k=0;k<5;k++)window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,x+66+Math.cos(k*1.26+q.t*0.1)*48,y+60+Math.sin(k*1.26+q.t*0.1)*48,2,C.blueLt)));
      window.EXPLAIN.parts.leaf(ctx, "label-symbol", 'label', () => (H.text(ctx,d.symbol,x+66,y+72,p,36,C.text,'center')));
      window.EXPLAIN.parts.leaf(ctx, "label-name", 'label', () => (H.nameCall(ctx,q,[x+111,y+57],x+148,y+52,d.name,null,C.tealLt,'right',p)));
      {window.EXPLAIN.parts.leaf(ctx, "label-role", 'label', () => ((H.text(ctx,d.role,x+24,y+145,p,36))));window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => ((H.text(ctx,'Food: '+d.food,x+24,y+193,p,36,C.textDim))));}
    }))));
    window.EXPLAIN.parts.leaf(ctx, "label-selected-examples-sources-and-absorption-vary", 'label', () => (H.note(ctx,q,'Selected examples; sources and absorption vary.')));
    H.end(ctx);
  }
  EX.nutritionMicronutrients={draw,catalog,pages};window.EXPLAIN.parts.attach(EX.nutritionMicronutrients,'nutritionMicronutrients',2); EX.pieces.nutritionMicronutrients=EX.nutritionMicronutrients;
})();
