/* Two leaveners, one clock: the strip counts release times, never gas amounts.
   Grains remain as spent material; existing mixing bubbles swell in wet batter.
   Chemistry ledger B001-B014. Design frame 1280 x 720. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock;
    const fit=(full,short,width,size=36)=>{
      ctx.save();ctx.font=F.font(size,500);const text=ctx.measureText(full).width<=width?full:short;ctx.restore();return text;
    };
    H.title(ctx,o,'Baking soda vs baking powder');
    H.stage(ctx,o,t<3.6?'1. Wet batter: the reactions start':t<6?"2. A is spent; B still has soda":
      t<7.4?'3. Into the oven: heat rises':t<10.8?"4. Heat wakes B’s slow acid":
      t<13?'5. Heat sets both batters':'Soda: gas once. Powder: twice.');
    M.comparison(ctx,t,{start:.6,end:13,steps:1000,ease:'linear',
      setting:{label:'leavener and its acid partner',values:['soda','powder']},
      sample:(step,setting)=>{
        const clock=.6+12.4*step/1000;
        return (clock>=1.8?1:0)+(setting==='powder'&&clock>=8.6?1:0);
      },
      drawCopy(c,s){
        const powder=s.settingValue==='powder',id=powder?'b':'a',x=powder?666:64;
        const clock=.6+12.4*s.year/1000;
        const heat=F.seg(clock,6,7.4),set=F.seg(clock,10.8,13);
        const escape=powder?0:F.seg(clock,3.6,6),warm=F.seg(clock,7.4,10.8);
        // Stagger contacts, then inflate the neighboring air pocket for one second.
        const starts=powder?[.6,7.4]:[.6,1.8],contacts=powder?[1.8,8.6]:[1.8,2.8];
        const grows=contacts.map((at,i)=>F.seg(clock,at,!powder&&i===1?3.6:at+1));
        const first=powder?grows[0]:(grows[0]+grows[1])/2;
        const second=powder?grows[1]:0;
        const rise=powder?45*first+60*second+5*set:80*first-15*escape+6*warm+39*set;
        const top=310-rise,raw=H.mix(C.navy,C.amber,.56),baked=H.mix(C.navy,C.amber,.40);
        H.part(c,o,id+'-name','label',hot=>H.text(c,powder?
          fit('B: baking powder + milk','B: powder + milk',550):
          fit('A: baking soda + buttermilk','A: soda, buttermilk',550),x,178,{color:hot||C.text}));
        H.part(c,o,id+'-batter','batter',hot=>{
          c.beginPath();c.moveTo(x+16,top+4);
          c.quadraticCurveTo(x+275,top-4-20*set,x+534,top+4);
          c.lineTo(x+519,484);c.lineTo(x+31,484);c.closePath();
          c.fillStyle=hot||H.mix(raw,baked,set);c.fill();
          c.beginPath();c.moveTo(x+16,top+4);
          c.quadraticCurveTo(x+275,top-4-20*set,x+534,top+4);
          c.strokeStyle=hot||H.mix(C.amberCore,H.mix(C.navy,C.amber,.32),set);
          c.lineWidth=4+5*set;c.stroke();
        });
        H.part(c,o,id+'-pan','pan',hot=>K.path(c,{points:[[x,190],[x+24,490],[x+526,490],[x+550,190]],
          stroke:hot||C.blueLt,width:5}));
        // Two large pairs leave two distinct hollow products at each meeting.
        // The acid meets the edge of its partner, keeping both silhouettes clear.
        const grain=(gid,kind,gx,gy,spent,shape,color)=>H.part(c,o,gid,kind,hot=>{
          const r=22-6*spent;
          const fill=hot||H.mix(color,H.mix(raw,baked,set),spent),stroke=hot||H.mix(color,C.textDim,spent);
          if(shape==='square')K.box(c,{x:gx-r,y:gy-r,w:2*r,h:2*r,radius:2,fill,stroke,width:3});
          else K.path(c,{points:shape==='drop'?[[gx,gy-r],[gx+.8*r,gy+.3*r],[gx+.5*r,gy+r],[gx-.5*r,gy+r],[gx-.8*r,gy+.3*r]]:
            shape==='triangle'?[[gx,gy-r],[gx+r,gy+.8*r],[gx-r,gy+.8*r]]:
            [[gx,gy-r],[gx+r,gy],[gx,gy+r],[gx-r,gy]],closed:true,fill,stroke,width:3});
        });
        const sodas=[[135,330],[135,410]],sources=[[265,330],[265,410]];
        sodas.forEach(([dx,gy],i)=>{
          const at=contacts[i],spent=F.seg(clock,at,at+.2);
          grain(id+'-soda-'+(i+1),'base',x+dx,gy,spent,'square',C.blue);
          const [sx,sy]=sources[i],approach=F.seg(clock,starts[i],at);
          const [gx,ay]=M.moverPoint([[x+sx,sy],[x+dx+44,gy]],approach);
          grain(powder?(i===0?'b-fast-1':'b-slow-1'):'a-acid-'+(i+1),
            powder?(i===0?'fast-acid':'slow-acid'):'acid',gx,ay,spent,
            powder?(i===0?'triangle':'diamond'):'drop',C.teal);
        });
        if(!powder){
          H.part(c,o,'soda-name','label',hot=>H.text(c,fit('baking soda (a base)','soda (a base)',430),x+120,295,{color:hot||C.text}));
          H.part(c,o,'buttermilk-name','label',hot=>H.text(c,fit('acid from buttermilk','recipe acid',425),x+100,477,{color:hot||C.text}));
        }else{
          H.part(c,o,'fast-name','label',hot=>H.text(c,fit('fast acid','fast',235),x+300,342,{color:hot||C.text}));
          H.part(c,o,'slow-name','label',hot=>H.text(c,fit('slow acid','slow',235),x+300,422,{color:hot||C.text}));
          H.part(c,o,'heat-wait-name','label',hot=>H.text(c,t<7.4?'waits for heat':'heat wakes it',x+100,477,{color:hot||C.textDim}));
        }
        const bubbles=[[60,350],[60,430],[350,365],[400,365],[450,365],[500,365]];
        bubbles.forEach(([dx,cy],i)=>H.part(c,o,id+'-bubble-'+(i+1),'bubble',hot=>{
          const growth=i<2?grows[i]:0;
          const leaving=!powder&&i<2,travel=leaving?F.seg(clock,i===0?3.6:4.8,i===0?4.8:6):0;
          const burst=leaving?F.seg(travel,.65,1):0;
          const radius=(8+24*growth+(powder?0:2*warm))*(1-.56*burst);
          // Opening at two separate surface points keeps both escapes visible.
          const [bx,by]=M.moverPoint([[x+dx,cy],[x+(i===0?40:80),top+3]],travel);
          const opening=1.2*burst;
          c.beginPath();c.arc(bx,by,radius,-Math.PI/2+opening,3*Math.PI/2-opening);
          c.strokeStyle=hot||(growth>0&&growth<1?C.amber:C.amberCore);
          c.lineWidth=4;c.stroke();
        }));
        H.part(c,o,id+'-heat','heat',hot=>{
          K.path(c,{points:[[x+30,503-8*heat],[x+520,503-8*heat]],stroke:hot||H.mix(C.blueLt,C.amber,heat),width:5+5*heat});
        });
        H.part(c,o,id+'-bowl-name','label',hot=>H.text(c,fit('in the bowl','bowl',250),x+8,539,{color:hot||C.textDim}));
        H.part(c,o,id+'-oven-name','label',hot=>H.text(c,fit('in the oven','oven',250),x+282,539,{color:hot||C.textDim}));
        H.part(c,o,id+'-time-strip','scale',hot=>{
          K.path(c,{points:[[x+10,558],[x+540,558]],stroke:hot||C.blueLt,width:3});
          K.path(c,{points:[[x+275,548],[x+275,568]],stroke:hot||C.blueLt,width:3});
        });
        [false,true].forEach((oven,i)=>H.part(c,o,id+'-release-'+(i+1),'release-mark',hot=>{
          const released=oven?(powder&&clock>=8.6):clock>=1.8;
          const fall=oven?(powder?F.seg(clock,8.6,9.8):0):F.seg(clock,1.8,3.0);
          // Empty slots are already present: A's oven slot stays empty.
          K.marker(c,{x:x+(oven?410:138),y:555+3*fall,r:10,
            fill:released?(hot||(oven?C.coral:C.amber)):C.navy,
            stroke:hot||(released?(oven?C.coral:C.amber):C.textDim),width:2});
        }));
      },
      drawGap(c,s){
        // The component's two sampled values state the difference on one scale.
        s.values.forEach((v,i)=>{
          const x=i?666:64,id=i?'b':'a',count=Math.round(v.value);
          H.part(c,o,id+'-count-name','label',hot=>H.text(c,'gas releases:',x+8,605,{color:hot||C.text}));
          H.part(c,o,id+'-count','label',hot=>H.text(c,String(count),x+534,609,
            {size:60,align:'right',color:hot||(count===2?C.coral:count===1?C.amber:C.textDim)}));
        });
      }
    });
    H.part(ctx,o,'reaction','label',hot=>H.text(ctx,fit('acid + baking soda → CO2 gas + water + a salt','acid + soda → CO2 + water + a salt',1152),640,654,
      {align:'center',color:hot||((t>=1.8&&t<3.6||t>=8.6&&t<10.8)?C.amber:C.textDim)}));
    H.note(ctx,o,fit('Schematic: grains and bubbles enlarged and few.','Schematic: grains and bubbles enlarged.',1152));
  });}
  K.register('chemBakingSoda',{draw});
})();
