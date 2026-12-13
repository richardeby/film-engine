/* EXPLAIN.gamedesignBalanceMatrix.draw(ctx,V,o={p,t,alpha,labels,highlight,
   costs:[2,5,3]}). calculate(o) validates 3 integer stamina costs in [0,12].
   Toy moves: quick (4 damage), heavy (12 damage), guard (10 block). Columns
   have different units: no summed score, optimal move or proven balance.
   Parts: header; quick/heavy/guard own name,cost,damage,block cells, cell labels;
   focus. t pulses focus (highlight row or heavy by default). */
(function(){'use strict';
  const {kit:K,gamedesignKit:H}=EXPLAIN,C=FLAT.C;
  function calculate(o={}){o=H.options(o);const costs=o.costs===undefined?[2,5,3]:o.costs;if(!Array.isArray(costs)||costs.length!==3||costs.some(n=>!Number.isInteger(n)||n<0||n>12))return {error:'Costs need three integers from 0 to 12.'};return {rows:[{id:'quick',name:'Quick',cost:costs[0],damage:4,block:0},{id:'heavy',name:'Heavy',cost:costs[1],damage:12,block:0},{id:'guard',name:'Guard',cost:costs[2],damage:0,block:10}]};}
  function draw(ctx,V,s={}){s=K.state(H.options(s));return K.view(ctx,{...H.V,view:V,alpha:s.alpha},()=>{
    H.heading(ctx,s,'Balancing: a cost-benefit matrix','Toy values; timing, range and context still matter.');
    H.subtitle(ctx,s,'Compare trade-offs; no single score proves balance');
    const m=calculate(s);if(m.error)return H.invalid(ctx,s,m.error);
    const xs=[90,390,680,970],ws=[270,260,260,220];
    H.scope(ctx,s,'header',()=>{
      ['Move','Cost','Damage','Block'].forEach((label,i)=>H.text(ctx,s,'column-'+i,label,xs[i]+ws[i]/2,211,38,'center'));
      ['','stamina','hit points','hit points'].forEach((label,i)=>{if(label)H.text(ctx,s,'unit-'+i,label,xs[i]+ws[i]/2,253,36,'center',C.textDim);});
    },'row');
    m.rows.forEach((r,i)=>H.scope(ctx,s,r.id,()=>{
      const y=280+i*105;
      H.card(ctx,s,'name',xs[0],y,ws[0],88,r.name,'');
      ['cost','damage','block'].forEach((key,j)=>H.scope(ctx,s,key,(p,h)=>{
        const x=xs[j+1],w=ws[j+1];
        K.paint(ctx,{p},()=>K.box(ctx,{x,y,w,h:88,fill:FLAT.rgba(h?C.coral:j===0?C.blue:C.teal,.19),stroke:FLAT.rgba(h?C.coral:j===0?C.blue:C.teal,.8),isolate:false}));
        H.text(ctx,s,'value',String(r[key]),x+w/2,y+54,40,'center');
      },'cell'));
    },'row'));
    const ix=m.rows.findIndex(r=>H.selected(s,r.id));H.marker(ctx,s,'focus',67,324+(ix<0?1:ix)*105);
    H.annotation(ctx,s,'trade-off','Heavy hits harder; guard trades damage for protection.',640,630,36,'center',C.textDim);
    return m;
  });}K.register('gamedesignBalanceMatrix',{draw,calculate},{prefix:'gamedesign'});
})();
