/* EXPLAIN.mresearchCompetitors.draw(ctx,V,{p,t,alpha,labels,highlight,
   data:{columns:[{id,label}],rows:[{id,label,values:['yes'|'no'|'unknown']}]},
   parts,only,except}). model(o) returns a validated copied table (1..3 columns,
   1..4 rows). IDs: ASCII letters/digits/hyphens, unique per collection;
   labels <=12 chars. highlight: row ID or column ID (heading), values via
   parts['row-id/column-id']. Unknown never means absent. Fictional examples
   only. No totals, score weights, current competitors or winner implied. */
(function(){'use strict';
const H=EXPLAIN.mresearchKit,C=FLAT.C, K=EXPLAIN.kit;
 const DEFAULT={columns:[{id:'a',label:'Product A'},{id:'b',label:'Product B'},{id:'c',label:'Product C'}],rows:[{id:'offline',label:'Offline use',values:['yes','no','unknown']},{id:'export',label:'Data export',values:['yes','yes','no']},{id:'teams',label:'Team sharing',values:['no','yes','yes']},{id:'support',label:'Live support',values:['unknown','no','yes']}]};
 function model(o={}){
  const D=o.data===undefined?DEFAULT:o.data,key=v=>v&&typeof v.id==='string'&&/^[a-z][a-z0-9-]{0,23}$/.test(v.id)&&typeof v.label==='string'&&v.label.trim()&&v.label.length<=12&&!/[\r\n]/.test(v.label);
  if(!D||!Array.isArray(D.columns)||!Array.isArray(D.rows)||D.columns.length<1||D.columns.length>3||D.rows.length<1||D.rows.length>4)return H.bad('Use 1..3 products and 1..4 feature rows.');
  if(!D.columns.every(key)||!D.rows.every(key)||new Set(D.columns.map(c=>c.id)).size!==D.columns.length||new Set(D.rows.map(r=>r.id)).size!==D.rows.length)return H.bad('Use unique IDs and labels up to 12 characters.');
  const ids=D.columns.concat(D.rows).map(v=>v.id);
  if(new Set(ids).size!==ids.length||ids.some(id=>['title','feature-heading','legend','note'].includes(id)))return H.bad('Use distinct row/product IDs, avoiding reserved labels.');
  if(!D.rows.every(r=>Array.isArray(r.values)&&r.values.length===D.columns.length&&r.values.every(v=>['yes','no','unknown'].includes(v))))return H.bad('Each cell must be yes, no or unknown.');
  return {ok:true,columns:D.columns.map(c=>({...c})),rows:D.rows.map(r=>({...r,values:r.values.slice()}))};
 }
 K.register('mresearchCompetitors',{draw:(ctx,V,o)=>H.draw(ctx,V,o,S=>{
  const M=model(S);if(!M.ok)return H.problem(ctx,S,M.error);
  H.heading(ctx,S,'Competitor feature matrix','Fictional products; use consistent feature definitions.');
  H.text(ctx,S,'feature-heading','Feature',76,213,H.amber);
  const w=850/M.columns.length;
  M.columns.forEach((c,j)=>H.text(ctx,S,c.id,c.label,378+w*(j+.5),213,{align:'center',size:38}));
  M.rows.forEach((r,i)=>H.scope(ctx,S,r.id,'row',T=>{
   H.rect(ctx,52,237+i*78,1176,68,T.hot?FLAT.mixHex(C.indigo,C.coral,T.hot*(.18+.05*Math.sin(S.t*2))):i%2?C.indigo:C.tealDk,T.q);
   H.text(ctx,T,'feature',r.label,76,282+i*78);
   M.columns.forEach((c,j)=>H.scope(ctx,T,c.id,'cell',U=>{
    const value=r.values[j],x=378+w*(j+.5),y=271+i*78;
    H.text(ctx,U,'value',{yes:'Yes',no:'No',unknown:'?'}[value],x,y+12,{align:'center',color:value==='unknown'?C.amberCore:C.text});
   }));
  },i,M.rows.length));
  H.text(ctx,S,'legend','Yes = present    No = absent    ? = not verified',52,604,H.amber);
  H.note(ctx,S,'Check evidence dates, plans, versions and conditions.\nFeature counts alone do not establish customer fit.');
 }),model});
})();
