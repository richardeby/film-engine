/* EXPLAIN.functionalGroups.draw(ctx,V,{page:0|1,group:optional key,p,t,
   labels,highlight,alpha}). page0: hydroxyl/carbonyl/carboxyl; page1: amine/ester.
   group selects one enlarged card. EXPLAIN.functionalGroups.groups has examples.
   Inert connectivity cards, neutral example structures; no reaction mechanism. */
(function () {
  'use strict';
  const EX=window.EXPLAIN,H=EX.chem2,C=window.FLAT.C,K=EX.kit;
  const groups={hydroxyl:['hydroxyl','ethanol','–OH'],carbonyl:['carbonyl','ethanal','C=O'],carboxyl:['carboxyl','aceticAcid','–C(=O)OH'],amine:['amine','methylamine','–NH₂'],ester:['ester','methylAcetate','–C(=O)O–']};
  function draw(ctx,V,raw={}) { H.panel(ctx,V,raw,o=>{
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,'Carbon chemistry · functional groups',o)));
    const keys=groups[o.group]?[o.group]:(o.page===1?['amine','ester']:['hydroxyl','carbonyl','carboxyl']);
    // Three horizontal lanes keep every example at full 36px type.
    keys.forEach((key,i)=>{ return H.scope(ctx, key, 'region', () => {const g=groups[key],y=keys.length===1?340:keys.length===2?240+i*255:205+i*168;
      const pp=window.EXPLAIN.parts.progress(H.part(o,i,keys.length)); H.leaf(ctx, "box", 'region', () => (H.box(ctx,42,y-87,1196,157,pp,C.navy,H.hot(o,key)?C.coral:C.dusk)));
      {H.leaf(ctx, "text", 'label', () => (H.text(ctx,g[0],76,y-25,pp,{size:38})));H.leaf(ctx, "text", 'label', () => ((H.text(ctx,g[2],76,y+28,pp,{color:C.textDim}))));}
      H.scope(ctx, "Molecule", 'group', () => (EX.chem2Molecule.draw(ctx,{ox:650,oy:y+12,s:1},{molecule:g[1],p:pp,t:o.t,labels:false,highlight:'group'})));
      if(o.labels) {const mol=EX.chem2Molecule.library[g[1]],q=EX.chem2Molecule.anchor(g[1],{ox:650,oy:y+12,s:1},key==='amine'?1:2);H.reference(ctx, "call", 'label', () => (H.call(ctx,Object.assign({},o,{p:pp}),q[0],q[1]-29,920,y-55,mol.name,undefined,'right',key)));}
    }); });
    H.leaf(ctx, "Simplified: neutral examples; flat connectivity, not 3D shape.", 'label', () => (H.note(ctx,'Simplified: neutral examples; flat connectivity, not 3D shape.',o)));
  }); }
  K.register('functionalGroups',{draw,groups});
})();
