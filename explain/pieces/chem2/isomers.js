/* EXPLAIN.isomers.draw(ctx,V,{mode:'structural'|'geometric',p,t,labels,
   highlight:'left'|'right',alpha}). Fixed paired structures: no misleading
   rotation about C=C. Flat connectivity, hydrogens condensed into CH groups. */
(function(){
  'use strict'; const EX=window.EXPLAIN,H=EX.chem2,C=window.FLAT.C,K=EX.kit;
  function draw(ctx,V,raw={}){H.panel(ctx,V,raw,o=>{
    const geo=o.mode==='geometric',names=geo?['cis2butene','trans2butene']:['butane','isobutane'];
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,geo?'Geometric isomers · cis / trans':'Structural isomers · C₄H₁₀',o)));
    names.forEach((name,i)=>{ return H.scope(ctx, i ? "right" : "left", 'region', () => {const x=330+i*620,p=window.EXPLAIN.parts.progress(H.part(o,i,2));H.leaf(ctx, "box", 'region', () => (H.box(ctx,x-277,137,554,430,p,C.navy,H.hot(o,i?'right':'left')?C.coral:C.dusk)));
      H.scope(ctx, "Molecule", 'group', () => (EX.chem2Molecule.draw(ctx,{ox:x,oy:geo?330:360,s:1},{molecule:name,p,t:o.t,labels:false,highlight:geo?'group':H.hot(o,i?'right':'left')})));
      {H.leaf(ctx, "text", 'label', () => (H.text(ctx,EX.chem2Molecule.library[name].name,x,195,p,{align:'center',size:38})));
        if(o.labels)H.reference(ctx, "call", 'label', () => (H.call(ctx,Object.assign({},o,{p}),x,geo?330:365,x-222,510,geo?(i?'opposite sides':'same side'):(i?'branched chain':'straight chain'))));}
    }); });
    H.leaf(ctx, "note", 'label', () => (H.note(ctx,geo?'C₄H₈ · Restricted C=C rotation; flat structural diagrams.':'Same molecular formula; different atom connectivity.',o,625)));
    if(geo) H.reference(ctx, "The CH₃ groups define cis / trans here.", 'label', () => (H.note(ctx,'The CH₃ groups define cis / trans here.',o)));
    else H.leaf(ctx, "Simplified: CH groups include their attached hydrogens.", 'label', () => (H.note(ctx,'Simplified: CH groups include their attached hydrogens.',o)));
  });} K.register('isomers',{draw});
})();
