/* Water leaves a thick example slice; two large reactants join and split.
   Shared Transformation, retained schematic pieces, approximate temperatures.
   Chemistry ledger M001-M014. Design frame 1280 x 720. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const stages=[{label:'Wet surface',transition:'Water leaves before more heating'},
    {label:'Dry surface',transition:'Sugar joins an amino acid'},
    {label:'Joined and rearranged',transition:'Aroma and brown products separate'},
    {label:'Brown surface, pale wet inside'}];
  const beats=[0,.6,5.4,5.4,9,9,13.4,16],clock=[0,2,14/3,20/3,28/3,34/3,14,16];
  function beatTime(t){let i=0;while(i<beats.length-2&&t>=beats[i+1])i++;
    return F.lerp(clock[i],clock[i+1],F.seg(t,beats[i],beats[i+1]));}
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock;
    const fit=(full,short,width,size=36)=>{ctx.save();ctx.font=F.font(size,500);
      const text=ctx.measureText(full).width<=width?full:short;ctx.restore();return text;};
    H.title(ctx,o,'Maillard reaction');
    H.stage(ctx,o,t<1.8?'1. Wet surface heats':t<4.2?'1. Wet: held near 100 °C':t<5.4?'2. The last water leaves':t<6.6?'2. Dry: the heat rises':
      t<7.8?'3. Sugar meets amino acid':t<9?'3. The joined piece rearranges':t<11.4?'4. Many aroma and brown products':'Hotter, drier: faster browning');
    M.transformation(ctx,beatTime(t),{duration:16,hold:2,ease:'linear',stages,draw(c,s){
      const progress=i=>s.from>i?1:s.from===i&&s.to>i?s.p:0;
      const wet=progress(0),react=progress(1),products=progress(2);
      const q=(v,a,b)=>F.smooth(F.seg(v,a,b));
      const heat1=q(wet,0,1.2/4.8),loss=[q(wet,1.2/4.8,2.4/4.8),q(wet,2.4/4.8,3.6/4.8),q(wet,3.6/4.8,1)];
      const heat2=q(react,0,1.2/3.6),join=q(react,1.2/3.6,2.4/3.6),shift=q(react,2.4/3.6,1);
      const aroma=q(products,0,1.2/4.4),brown=q(products,1.2/4.4,2.4/4.4);
      const crust1=q(products,2.4/4.4,3.4/4.4),crust2=q(products,3.4/4.4,1);
      const water=1-(loss[0]+loss[1]+loss[2])/3;
      const temp=Math.round(21+79*heat1+40*heat2),hotter=t>6.6;
      const changing=(t>=.6&&t<1.8)||(t>=5.4&&t<13.4);
      const pale=H.mix(C.amberCore,C.text,.12),inside=H.mix(C.amberCore,C.coral,.17);
      const brownTone=H.mix(H.mix(C.amber,C.coral,.55),C.ink,.49);
      const pigmentTone=H.mix(brownTone,C.ink,.38);
      // A faint tan begins during the approach to 140, before the fast steps.
      const tan=q(react,.8/3.6,2.4/3.6);
      const browned=.18*tan+.22*aroma+.22*brown+.20*crust1+.18*crust2;
      const thickness=8+24*browned;
      const name=(id,text,x,y,align='left',size=36)=>H.part(c,o,id,'label',hot=>{
        c.save();c.font=F.font(size,500);const w=c.measureText(text).width;c.restore();
        const left=x-(align==='right'?w:align==='center'?w/2:0);
        K.box(c,{x:left-6,y:y-size+1,w:w+12,h:size+10,radius:5,fill:C.navy});
        H.text(c,text,x,y,{size,align,color:hot||C.text});
      });
      name('surface-name','surface:',64,191);
      H.part(c,o,'surface-temperature','readout',hot=>H.text(c,hotter?'above 140 °C':(temp===21?'':'about ')+temp+' °C',64,258,
        {size:60,color:hot||(changing?C.amber:C.text)}));
      name('fahrenheit',temp<100?'example temperature':temp===100?'(212 °F)':heat2===1?'(about 285 °F)':'heating above 100 °C',64,306);
      H.part(c,o,'temperature-scale','gauge',hot=>{
        K.box(c,{x:64,y:328,w:520,h:18,radius:9,fill:C.navy,stroke:hot||C.textDim,width:2});
        const fraction=(79*heat1+40*heat2)/119*.70+.08*join+.08*shift+.14*products;
        K.box(c,{x:67,y:331,w:32+482*fraction,h:12,radius:5,fill:hot||(changing?C.amber:C.blueLt)});
      });
      H.part(c,o,'pan','pan',hot=>K.path(c,{points:[[50,627],[77,650],[1203,650],[1230,627]],stroke:hot||C.blueLt,width:8}));
      H.part(c,o,'inside','food',hot=>K.path(c,{points:[[64,491],[1216,491],[1216,639],[64,639]],closed:true,fill:hot||inside,stroke:hot||C.textDim,width:2}));
      H.part(c,o,'surface','food-surface',hot=>{
        K.path(c,{points:[[64,491],[147,424],[1133,424],[1216,491],[1216,491+thickness],[64,491+thickness]],closed:true,
          fill:hot||H.mix(pale,brownTone,browned),stroke:hot||(t>=11.4?C.coral:C.textDim),width:t>=11.4?5:2});
        K.path(c,{points:[[64,491],[1216,491]],stroke:hot||H.mix(pale,brownTone,browned),width:3});
      });
      H.part(c,o,'water-film','water',hot=>{
        // A broad blue film becomes a one-pixel dry trace, without a fade.
        K.path(c,{points:[[148,423-7*water],[1132,423-7*water]],stroke:hot||H.mix(pale,C.blueLt,water),width:1+13*water});
      });
      loss.forEach((p,i)=>H.part(c,o,'water-to-steam-'+(i+1),'water-vapor',hot=>{
        const x=210+i*158;
        const rise=p,settle=q(loss[2],.85,1);
        const [sx,sy]=M.moverPoint([[x,418],[x+5,410-57*settle]],rise);
        // The curl grows out of its water-film segment, then uncoils into a
        // calm vapor trace. No new wisp is emitted after surface drying.
        const height=(4+60*rise)*(1-settle)+2*settle;
        const spread=15+16*settle;
        c.beginPath();c.moveTo(sx-spread,sy);
        c.bezierCurveTo(sx+spread,sy-height*.15,sx-spread,sy-height*.4,sx,sy-height*.52);
        c.bezierCurveTo(sx+spread,sy-height*.67,sx-spread,sy-height*.88,sx+spread*.4,sy-height);
        c.strokeStyle=hot||C.blueLt;c.lineWidth=6-4*settle;c.stroke();
      }));
      name('example-name','example: a seared surface',88,585);
      name('inside-temperature','inside: still wet, below 100 °C',88,636);
      H.part(c,o,'close-up','window',hot=>K.box(c,{x:660,y:236,w:556,h:182,radius:15,fill:C.navy,stroke:hot||C.blueLt,width:2}));
      H.part(c,o,'surface-leader','link',hot=>K.path(c,{points:[[1195,418],[1195,474]],stroke:hot||C.blueLt,width:3}));
      const sx=F.lerp(760,900,join),ax=F.lerp(1120,1044,join),cy=300+18*shift;
      // Large silhouettes surround six visible, detachable pieces from frame 0.
      H.part(c,o,'sugar-piece','sugar',hot=>K.path(c,{points:[[sx-55,cy],[sx-28,cy-55],[sx+28,cy-55],[sx+55,cy],[sx+28,cy+55],[sx-28,cy+55]],
        closed:true,fill:hot||H.mix(C.blue,C.navy,.85*aroma),stroke:hot||C.blueLt,width:3}));
      H.part(c,o,'sugar-reactive-end','reactive-end',hot=>K.path(c,{points:[[sx+50,cy-15],[sx+72,cy-15],[sx+72,cy+15],[sx+50,cy+15]],
        closed:true,fill:hot||(join>0&&join<1?C.amber:C.blueLt),stroke:hot||C.blueLt,width:2}));
      H.part(c,o,'amino-piece','amino-acid',hot=>K.path(c,{points:[[ax-50,cy-38],[ax+16,cy-58],[ax+54,cy],[ax+16,cy+58],[ax-50,cy+38]],
        closed:true,fill:hot||H.mix(C.teal,C.navy,.85*brown),stroke:hot||C.tealLt,width:3}));
      H.part(c,o,'amino-group','amino-group',hot=>K.box(c,{x:ax-72,y:cy-15,w:22,h:30,radius:4,
        fill:hot||(join>0&&join<1?C.amber:C.tealLt),stroke:hot||C.tealLt,width:2}));
      const origins=[[sx-23,cy-18],[sx+23,cy-18],[ax+4,cy-27],[sx,cy+27],[ax-24,cy+18],[ax+19,cy+18]];
      const ends=[[735,213],[935,213],[1155,213],[1012,468],[1080,468],[1148,468]];
      const positions=origins.map(([x,y],i)=>M.moverPoint([[x,y],i<3?ends[i]:[ends[i][0],380],ends[i]],i<3?aroma:brown));
      H.part(c,o,'brown-link','product-link',hot=>{
        // The same two bonds run through the opening pieces, then lengthen
        // into the final three-piece pigment chain on the surface.
        const end=M.moverPoint([[sx+10,cy+27],positions[4]],brown);
        K.path(c,{points:[positions[3],end],stroke:hot||H.mix(C.blueLt,pigmentTone,brown),width:4+5*brown});
        K.path(c,{points:[positions[4],positions[5]],stroke:hot||H.mix(C.tealLt,pigmentTone,brown),width:4+5*brown});
      });
      positions.forEach(([x,y],i)=>H.part(c,o,'product-'+(i+1),i<3?'aroma':'brown-product',hot=>{
        const p=i<3?aroma:brown,r=F.lerp(18,i<3?22:25,p);
        const fill=hot||H.mix(i<3?C.blueLt:C.tealLt,i<3?C.tealLt:pigmentTone,p);
        const stroke=hot||(p>0&&p<1?C.amber:i<3?C.tealLt:C.amberCore);
        if(i===0||i===3)K.path(c,{points:[[x,y-r],[x+r,y],[x,y+r],[x-r,y]],closed:true,fill,stroke,width:2});
        else if(i===1||i===4)K.path(c,{points:[[x,y-r],[x+r,y+r],[x-r,y+r]],closed:true,fill,stroke,width:2});
        else K.marker(c,{x,y,rx:r,fill,stroke,width:2});
      }));
      const joined=t>=7.8,aromas=t>=9,pigment=t>=10.2;
      name('sugar-name',joined?'sugar + amino acid, joined':'sugar',joined?784:Math.min(sx,805),joined?395:215,joined?'right':'center');
      name('amino-name',aromas?'aroma molecules':'amino acid',aromas?1210:1080,aromas?175:215,aromas?'right':'center');
      name('reactive-name',pigment?'brown melanoidins':'ends join',pigment?1210:944,pigment?534:416,pigment?'right':'center');
      H.part(c,o,'sugar-name-leader','link',hot=>K.path(c,{points:joined?[[790,379],[857,342]]:[[Math.min(sx,805),224],[sx,244]],stroke:hot||C.textDim,width:2}));
      H.part(c,o,'amino-name-leader','link',hot=>K.path(c,{points:aromas?[[1155,185],[1155,190]]:[[1080,224],[ax+16,cy-58]],stroke:hot||C.textDim,width:2}));
      H.part(c,o,'reactive-name-leader','link',hot=>{
        if(pigment)K.path(c,{points:[[1148,499],[1148,494]],stroke:hot||C.textDim,width:2});
        else for(const x of [sx+71,ax-61])K.path(c,{points:[[F.clamp(x,866,1022),381],[x,cy+17]],stroke:hot||C.textDim,width:2});
      });
    }});
    H.note(ctx,o,fit('Schematic. Cooler: slow; above about 140 °C: fast.',
      'Schematic: cooler slow; hotter fast.',1152));
  });}
  K.register('chemMaillard',{draw});
})();
