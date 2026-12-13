/* EXPLAIN.acidification.draw(ctx,V,{mode:'chemistry'|'shells',p:1,t:0,
   labels:true,highlight:'CO2'|'acid'|'hydrogen'|'carbonate'|'shell',alpha:1}).
   Chemistry: reversible carbonate-system reactions, conventional H+ notation.
   Shells: approximate historical surface-ocean means, NOT local measurements
   or a live pH readout. Uses reusable molecule and oceanChart pieces.
   hydrogenRatio(before,after)=10^(before-after); default 8.2 -> 8.1.
   No automatic shell dissolution or exaggerated disappearance animation. */
(function () {
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.oceanHelpers,C=F.C, K=EX.kit, P=EX.parts;
  const hydrogenRatio=(before,after)=>Math.pow(10,before-after);
  function shell(ctx,o,x,y) {
    P.part(ctx,String("shell"),'region',()=> (H.item(ctx,o,2,3,x,y,()=> {
      const col=H.color(o,'shell',C.blueLt);
      ctx.beginPath();ctx.moveTo(x,y+70);ctx.bezierCurveTo(x-140,y+30,x-140,y-95,x,y-105);ctx.bezierCurveTo(x+140,y-95,x+140,y+30,x,y+70);ctx.closePath();ctx.fillStyle=col;ctx.fill();
      for(let i=-3;i<=3;i++) {
        ctx.beginPath();ctx.moveTo(x,y+62);ctx.quadraticCurveTo(x+i*28,y-10,x+i*26,y-85+Math.abs(i)*13);ctx.strokeStyle=C.blue;ctx.lineWidth=4;ctx.stroke();
      }
      H.round(ctx,x-36,y+58,72,18,C.tealLt,9);
    })));
  }
  function draw(ctx,V,options={}) {
    const clock=K.number(options.t,{min:0,max:16}),M=EX.motion;
    const o=K.state({...options,p:1,t:16},{labels:'boolean'});return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
    H.title(ctx,o,o.mode==='shells'?'Ocean acidification · pH and shells':'Ocean acidification · the chemistry');
    if(o.mode==='shells') {
      P.fragment(ctx,String('hydrogen'),'group',null,()=> (EX.oceanChart.draw(ctx,{ox:0,oy:0,s:1},{p:o.p,t:o.t,labels:o.labels,data:[{label:'Pre-industrial',value:8.2},{label:'Recent',value:8.1}],box:[130,230,500,260],domain:[8.0,8.3],ticks:[8.0,8.1,8.2,8.3],title:'Average surface pH',highlight:P.hot(null,o.highlight==='hydrogen')?'Recent':null})));
      H.text(ctx,o,'≈30% more H⁺',950,165,{align:'center',color:H.color(o,'hydrogen',C.coral),size:42});
      H.text(ctx,o,'Still alkaline',950,215,{align:'center'});
      shell(ctx,o,980,420);
      H.call(ctx,o,'carbonate',[940,330],[760,280],'Less carbonate');
      H.call(ctx,o,'shell',[1020,450],[790,555],'Shell-building','can become harder');
      H.text(ctx,o,'Rounded means; pH axis starts at 8.0.',60,620,{color:C.textDim});
      H.note(ctx,o,'8.2 → 8.1 gives ≈26% more H⁺, often rounded to 30%.');
    } else {
      P.part(ctx,String("reaction-panel"),'region',()=> (H.item(ctx,o,0,1,640,310,()=>H.round(ctx,60,190,1160,220,F.rgba(C.blue,0.17),24))));
      [['CO2',195],['H2O',500],['H2CO3',990]].forEach(([kind,x],i)=> { return P.part(ctx,String(kind==='H2CO3'?'acid':kind),'group',()=>{
        EX.oceanMolecule.draw(ctx,{ox:x,oy:285,s:1},{kind,p:P.progress(H.progress(o,i,3)),t:o.t,labels:o.labels,formula:true,highlight:P.hot(null,o.highlight==='CO2')&&i===0?'C':P.hot(null,o.highlight==='acid')&&i===2?'C':null});
      }); });
      K.scope(ctx,{id:'label',kind:'label',label:String('+')},()=>K.text(ctx,{text:'+',x:350,y:295,p:P.progress(o.p),shadow:true,size:48,align:'center'}));K.scope(ctx,{id:'label',kind:'label',label:String('⇌')},()=>K.text(ctx,{text:'⇌',x:735,y:295,p:P.progress(o.p),shadow:true,size:56,align:'center'}));
      H.cardName(ctx,o,'CO2',[195,266],[60,152],'Dissolved CO₂');
      H.cardName(ctx,o,'acid',[990,212],[850,152],'Carbonic acid');
      H.text(ctx,o,'Only some dissolved CO₂ becomes carbonic acid.',60,457);
      K.scope(ctx,{id:'label',kind:'label',label:String('H₂CO₃  ⇌  H⁺ + HCO₃⁻')},()=>{
        // not yet in EXPLAIN.kit: reveal only the reaction product inside a retained equation, keeping its reversible arrow visible.
        const growth=F.smooth(F.seg(clock,10.0,10.65));
        ctx.save();if(growth<1){ctx.beginPath();ctx.rect(0,468,625+(1220-625)*growth,64);ctx.clip();}
        K.text(ctx,{text:'H₂CO₃  ⇌  H⁺ + HCO₃⁻',x:640,y:526,p:P.progress(o.p),shadow:true,size:46,align:'center',color:H.color(o,'hydrogen',C.text)});ctx.restore();
      });
      K.scope(ctx,{id:'label',kind:'label',label:String('H⁺ + CO₃²⁻  ⇌  HCO₃⁻')},()=>{
        const growth=F.smooth(F.seg(clock,13.5,14.15));
        ctx.save();if(growth<1){ctx.beginPath();ctx.rect(0,535,730+(1220-730)*growth,64);ctx.clip();}
        K.text(ctx,{text:'H⁺ + CO₃²⁻  ⇌  HCO₃⁻',x:640,y:593,p:P.progress(o.p),shadow:true,size:46,align:'center',color:H.color(o,'carbonate',C.text)});ctx.restore();
      });
      // A reaction signal visits the two reactants, then carbonic acid.
      // H+ is conventional hydrated-proton notation, not a bare-particle model.
      M.mover(ctx,clock,{start:1.3,end:3.6,path:[[195,357],[500,357]]});
      M.arrival(ctx,F.seg(clock,3.6,3.9),{x:405,y:240,w:190,h:115});
      M.mover(ctx,clock,{start:4.1,end:7.1,path:[[500,357],[735,357],[990,357]]});
      M.arrival(ctx,F.seg(clock,7.1,7.4),{x:855,y:175,w:270,h:180});
      M.mover(ctx,clock,{start:7.8,end:10,path:[[1145,345],[1165,480],[1060,500]],label:'H⁺'});
      M.arrival(ctx,F.seg(clock,10,10.3),{x:625,y:476,w:385,h:58});
      M.mover(ctx,clock,{start:10.9,end:13.5,path:[[1060,500],[1165,500],[1165,630],[280,630],[280,570]],label:'H⁺'});
      M.arrival(ctx,F.seg(clock,13.5,13.8),{x:730,y:543,w:280,h:58});
      H.note(ctx,o,'More H⁺ shifts carbonate toward bicarbonate.');
    }
    });
  }
  K.register('acidification',{draw,hydrogenRatio});
})();
