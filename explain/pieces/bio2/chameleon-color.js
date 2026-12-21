/* One skin patch and its retained crystal grid change in place.
   Shared Transformation; schematic adult male panther chameleon.
   Bio2 ledger C001-C012. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const stages=[{label:'Calm skin'},{label:'Blue with yellow pigment'},
    {label:'Wider crystal gaps'},{label:'Orange skin; deep layer unchanged'}];
  const beats=[0,.6,4.8,4.8,10.2,10.2,13.4,16];
  const clock=[0,2,14/3,20/3,28/3,34/3,14,16];
  function beatTime(t){let i=0;while(i<beats.length-2&&t>=beats[i+1])i++;
    return F.lerp(clock[i],clock[i+1],F.seg(t,beats[i],beats[i+1]));}
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock;
    H.title(ctx,o,'How a chameleon changes color');
    H.stage(ctx,o,t<2.6?'1. Calm: tight grid reflects blue':t<4.8?'2. Blue plus yellow looks green':
      t<6?'3. A rival male approaches':t<10.2?'4. The crystals spread apart':
      t<12.2?'5. The skin turns orange':'6. Deep layer: heat, unchanged');
    M.transformation(ctx,beatTime(t),{duration:16,hold:2,ease:'linear',stages,draw(c,s){
      const progress=i=>s.from>i?1:s.from===i&&s.to>i?s.p:0;
      const light=progress(0)*4.2,excite=progress(1)*5.4,finish=progress(2)*3.2;
      const spread=F.seg(excite,1.2,5.4),skin=F.seg(finish,0,2);
      const d=64+20*spread,r=22;
      // Only the gaps grow: every circular crystal keeps its 44-pixel diameter.
      const green=H.mix(C.teal,C.amber,.28),yellow=H.mix(C.amber,C.amberCore,.45);
      const skinTone=skin<.5?H.mix(green,yellow,skin*2):H.mix(yellow,C.amber,skin*2-1);
      const pulse=F.seg(light,3,3.6)*(1-F.seg(light,3.6,4.2));
      const reflection=spread<1/3?H.mix(C.blue,green,spread*3):
        spread<2/3?H.mix(green,yellow,spread*3-1):H.mix(yellow,C.amber,spread*3-2);
      H.part(c,o,'skin','surface',hot=>{
        K.box(c,{x:68,y:234,w:420,h:380,radius:65,fill:hot||H.mix(skinTone,C.tealLt,pulse*.24),stroke:hot||C.tealLt,width:3});
        // Separate scale edges remain fixed as the skin's structural hue shifts.
        for(let row=0;row<6;row++)for(let col=0;col<6;col++){
          const x=103+col*62+(row%2)*8,y=268+row*61;
          K.path(c,{points:[[x-20,y],[x,y+11],[x+20,y]],stroke:hot||H.mix(skinTone,C.navy,.35),width:3});
        }
      });
      H.part(c,o,'stripe','band',hot=>K.path(c,{points:[[90,420],[160,405],[235,420],[310,405],[385,420],[466,405]],
        stroke:hot||H.mix(C.blue,C.text,skin),width:24}));
      H.part(c,o,'species','label',hot=>H.text(c,'adult male panther chameleon',64,178,{color:hot||C.text}));
      // Alternating five and four circles retain a triangular grid as spacing grows.
      for(let row=0;row<4;row++)for(let col=0;col<(row%2?4:5);col++){
        const x=750+(col+(row%2)*.5)*d,y=292+row*d*Math.sqrt(3)/2;
        H.part(c,o,'crystal-'+row+'-'+col,'crystal',hot=>K.marker(c,{x,y,rx:r,
          fill:hot||C.blueLt,stroke:hot||C.text,width:2}));
      }
      // Pigment cells stay mixed among the crystal cells; no separate yellow sheet.
      for(const [i,x,y] of [[0,814,330],[1,910,384],[2,786,424]])
        H.part(c,o,'pigment-'+i,'cell',hot=>K.marker(c,{x,y,rx:10,ry:12,
          fill:hot||H.mix(yellow,C.amberCore,pulse),stroke:hot||C.amber,width:2}));
      H.part(c,o,'gap-ruler','ruler',hot=>{
        const a=750+r,b=750+d-r;
        K.path(c,{points:[[a,292],[a,266],[b,266],[b,292]],stroke:hot||(spread===1?C.coral:C.amber),width:3});
      });
      H.part(c,o,'gap-name','label',hot=>{
        if(spread<1)H.text(c,'gap',770,240,{color:hot||C.text});
        else{
          c.save();c.font=F.font(36,500);const a=c.measureText('about ').width,b=c.measureText(' wider').width;
          c.font=F.font(56,650);const n=c.measureText('30%').width;c.restore();
          const x=770-(a+n+b+16)/2,color=hot||C.coral;
          H.text(c,'about ',x,240,{color});H.text(c,'30%',x+a,240,{size:56,weight:650,color});
          H.text(c,' wider',x+a+n+16,240,{color});
        }
      });
      // Both light arrows are retained strokes, traveling rather than appearing.
      const white=M.moverPoint([[590,265],[728,292]],F.seg(light,0,1),{ease:'inOut'});
      H.part(c,o,'incoming-light','arrow',hot=>K.path(c,{points:[[white[0]-50,white[1]-15],white],
        stroke:hot||C.text,width:7,arrow:true,head:16}));
      const blue=light<2?M.moverPoint([[698,318],[550,350]],F.seg(light,1,2),{ease:'inOut'}):
        M.moverPoint([[550,350],[463,388]],F.seg(light,2,3),{ease:'inOut'});
      H.part(c,o,'reflected-light','arrow',hot=>K.path(c,{points:[[728,292],blue],
        stroke:hot||reflection,width:18,arrow:true,head:34}));
      H.part(c,o,'reflection-name','label',hot=>H.text(c,
        spread<1/6?'blue':spread<.5?'green':spread<5/6?'yellow':'orange',
        520,434,{color:hot||(spread>0&&spread<1?C.amber:spread===0?C.blueLt:reflection)}));
      // The neutral animal and its label wait in the lower right corner, inside the frame, and climb to the grid together.
      const rival=M.moverPoint([[1180,480],[1144,205]],F.seg(excite,0,1.2),{ease:'inOut'});
      H.part(c,o,'rival','figure',hot=>{
        const x=0,y=0;
        c.save();c.translate(...rival);c.scale(1.65,1.65);
        K.path(c,{points:[[x-43,y+8],[x-24,y-18],[x+12,y-23],[x+33,y-4],[x+41,y+7],[x+14,y+19],[x-32,y+20]],
          closed:true,fill:hot||C.textDim});
        K.marker(c,{x:x+22,y:y-6,rx:4,fill:C.navy});
        K.path(c,{points:[[x-28,y+16],[x-39,y+34],[x-19,y+34]],stroke:hot||C.textDim,width:7});
        K.path(c,{points:[[x+13,y+17],[x+25,y+34],[x+40,y+34]],stroke:hot||C.textDim,width:7});
        const curl=Array.from({length:30},(_,i)=>{const a=i/29*Math.PI*2.5,q=19*(1-i/40);
          return [x-46-q*Math.cos(a),y+17+q*Math.sin(a)];});
        K.path(c,{points:curl,stroke:hot||C.textDim,width:6});c.restore();
      });
      H.part(c,o,'rival-name','label',hot=>H.text(c,'rival male',rival[0]-112,rival[1]-54,{align:'left',color:hot||C.text}));
      H.part(c,o,'deep-layer','layer',hot=>{
        K.box(c,{x:726,y:590,w:384,h:64,radius:14,fill:C.navy,stroke:hot||C.blue,width:2});
        for(let row=0;row<2;row++)for(let i=0;i<5;i++){
          c.save();c.translate(767+i*72+(row%2?7:0),607+row*29);
          c.rotate([-.16,.13,-.07,.21,-.12][(i+row*2)%5]);
          K.box(c,{x:-31,y:-11,w:62,h:22,radius:3,fill:hot||C.tealDk,stroke:hot||C.blueLt,width:2});c.restore();
        }
      });
      H.part(c,o,'infrared','arrow',hot=>{
        c.save();c.setLineDash([13,11]);
        K.path(c,{points:[[712,530],[724,620],[610,638]],stroke:hot||C.textDim,width:9,
          arrow:true,head:24,headStyle:'open'});c.restore();
      });
      M.mover(c,t,{start:12.2,end:13.4,path:[[712,530],[724,620],[610,638]],
        ease:'linear',diameter:26,echoes:0,color:C.textDim,outline:C.text});
      H.part(c,o,'infrared-name','label',hot=>H.text(c,'infrared (heat)',750,574,{color:hot||C.textDim}));
    }});
    cNote(ctx,o);
  });}
  function cNote(ctx,o){
    ctx.save();ctx.font=F.font(36,500);
    const text='Schematic, not to scale. In life: a couple of minutes.';
    const wide=ctx.measureText(text).width>1150;ctx.restore();
    H.note(ctx,o,wide?'Schematic; minutes compressed.':text);
  }
  K.register('bio2ChameleonColor',{draw},{prefix:'bio2'});
})();
