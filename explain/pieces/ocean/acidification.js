/* EXPLAIN.acidification.draw(ctx,V,{mode:'chemistry'|'shells',p:1,t:0,
   labels:true,highlight:'CO2'|'acid'|'hydrogen'|'carbonate'|'shell',alpha:1}).
   Chemistry: reversible carbonate-system reactions, conventional H+ notation.
   Shells: approximate historical surface-ocean means, NOT local measurements
   or a live pH readout. Uses reusable molecule and oceanChart pieces.
   hydrogenRatio(before,after)=10^(before-after); default 8.2 -> 8.1.
   No automatic shell dissolution or exaggerated disappearance animation. */
(function () {
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.oceanHelpers,C=F.C;
  const hydrogenRatio=(before,after)=>Math.pow(10,before-after);
  function shell(ctx,o,x,y) {
    window.EXPLAIN.parts.part(ctx,String("shell"),'region',()=> (H.item(ctx,o,2,3,x,y,()=> {
      const col=H.color(o,'shell',C.blueLt);
      ctx.beginPath();ctx.moveTo(x,y+70);ctx.bezierCurveTo(x-140,y+30,x-140,y-95,x,y-105);ctx.bezierCurveTo(x+140,y-95,x+140,y+30,x,y+70);ctx.closePath();ctx.fillStyle=col;window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill()));
      for(let i=-3;i<=3;i++) {
        ctx.beginPath();ctx.moveTo(x,y+62);ctx.quadraticCurveTo(x+i*28,y-10,x+i*26,y-85+Math.abs(i)*13);ctx.strokeStyle=C.blue;ctx.lineWidth=4;window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.stroke()));
      }
      H.round(ctx,x-36,y+58,72,18,C.tealLt,9);
    })));
  }
  function draw(ctx,V,options={}) {
    const o=H.options(options);if(!H.begin(ctx,V,o))return;
    H.title(ctx,o,o.mode==='shells'?'Ocean acidification · pH and shells':'Ocean acidification · the chemistry');
    if(o.mode==='shells') {
      window.EXPLAIN.parts.fragment(ctx,String('hydrogen'),'group',null,()=> (EX.oceanChart.draw(ctx,{ox:0,oy:0,s:1},{p:o.p,t:o.t,labels:o.labels,data:[{label:'Pre-industrial',value:8.2},{label:'Recent',value:8.1}],box:[130,230,500,260],domain:[8.0,8.3],ticks:[8.0,8.1,8.2,8.3],title:'Average surface pH',highlight:window.EXPLAIN.parts.hot(null,o.highlight==='hydrogen')?'Recent':null})));
      H.text(ctx,o,'≈30% more H⁺',950,165,{align:'center',color:H.color(o,'hydrogen',C.coral),size:42});
      H.text(ctx,o,'Still alkaline',950,215,{align:'center'});
      shell(ctx,o,980,420);
      H.call(ctx,o,'carbonate',[940,330],[760,280],'Less carbonate');
      H.call(ctx,o,'shell',[1020,450],[790,555],'Shell-building','can become harder');
      H.text(ctx,o,'Rounded means; pH axis starts at 8.0.',60,620,{color:C.textDim});
      H.note(ctx,o,'8.2 → 8.1 gives ≈26% more H⁺, often rounded to 30%.');
    } else {
      window.EXPLAIN.parts.part(ctx,String("reaction-panel"),'region',()=> (H.item(ctx,o,0,1,640,310,()=>H.round(ctx,60,190,1160,220,F.rgba(C.blue,0.17),24))));
      [['CO2',195],['H2O',500],['H2CO3',990]].forEach(([kind,x],i)=> { return window.EXPLAIN.parts.part(ctx,String(kind==='H2CO3'?'acid':kind),'group',()=>{
        EX.oceanMolecule.draw(ctx,{ox:x,oy:285,s:1},{kind,p:window.EXPLAIN.parts.progress(H.progress(o,i,3)),t:o.t,labels:o.labels,formula:true,highlight:window.EXPLAIN.parts.hot(null,o.highlight==='CO2')&&i===0?'C':window.EXPLAIN.parts.hot(null,o.highlight==='acid')&&i===2?'C':null});
      }); });
      H.content(ctx,o,'+',350,295,{size:48,align:'center'});H.content(ctx,o,'⇌',735,295,{size:56,align:'center'});
      H.cardName(ctx,o,'CO2',[195,266],[60,152],'Dissolved CO₂');
      H.cardName(ctx,o,'acid',[990,212],[850,152],'Carbonic acid');
      H.text(ctx,o,'Only some dissolved CO₂ becomes carbonic acid.',60,457);
      H.content(ctx,o,'H₂CO₃  ⇌  H⁺ + HCO₃⁻',640,526,{size:46,align:'center',color:H.color(o,'hydrogen',C.text)});
      H.content(ctx,o,'H⁺ + CO₃²⁻  ⇌  HCO₃⁻',640,593,{size:46,align:'center',color:H.color(o,'carbonate',C.text)});
      H.note(ctx,o,'More H⁺ shifts carbonate toward bicarbonate.');
    }
    ctx.restore();
  }
  H.register('acidification',{draw,hydrogenRatio});
})();
