/* Two example accounts share a password and hash function. Only salt changes.
   Copied inputs become stored values; one lookup counts matching accounts.
   Ledger P001-P010. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const axis=n=>1000+90*n;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock,part=(id,kind,paint)=>H.part(ctx,o,id,kind,paint);
    const words=(c,name,x,y,extra={})=>{
      c.save();c.font=extra.mono?'500 36px monospace':F.font(extra.size||36,500);
      c.translate(x,y);c.scale(Math.min(1,(extra.width||1152)/c.measureText(name).width),1);
      if(extra.mono){c.fillStyle=extra.color||C.text;c.textAlign=extra.align||'left';c.fillText(name,0,0);}
      else H.text(c,name,0,0,extra);
      c.restore();
    };
    const text=(id,name,x,y,extra={})=>part(id,'label',hot=>words(ctx,name,x,y,{...extra,color:hot||extra.color||C.text}));
    H.title(ctx,o,'What a salt does');
    H.stage(ctx,o,t<3?"1. Hash A's password":t<5.4?'2. Same password for B':
      t<6.8?'3. Equal hashes':t<9.8?'4. One advance list':'5. One lookup');
    part('advance-list','precomputed-list',hot=>{
      K.box(ctx,{x:730,y:30,w:492,h:116,radius:8,fill:C.navy,stroke:hot||C.blueLt,width:2});
      words(ctx,'list made in advance',746,73,{width:460,color:hot||C.text});
      words(ctx,'sunshine',746,123,{mono:true,width:170,color:hot||C.text});
      words(ctx,'a941a4c4...',950,123,{mono:true,width:254,color:hot||C.text});
    });
    part('shared-scale','scale',hot=>{
      K.path(ctx,{points:[[axis(0),238],[axis(0),626]],stroke:hot||C.blueLt,width:3});
      K.path(ctx,{points:[[axis(0),238],[axis(2),238]],stroke:hot||C.blue,width:2});
      [0,1,2].forEach(n=>{
        K.path(ctx,{points:[[axis(n),230],[axis(n),246]],stroke:hot||C.blueLt,width:2});
        words(ctx,String(n),axis(n),215,{align:'center',color:hot||C.textDim});
      });
    });
    text('scale-caption','matched in one lookup',1216,654,{align:'right',width:530,color:C.textDim});
    M.comparison(ctx,t,{start:.6,end:13.4,steps:1000,ease:'linear',
      setting:{label:'salt',values:[false,true]},
      sample:(step,salted)=>{const clock=.6+12.8*step/1000;return salted?0:
        F.smooth(F.seg(clock,9.8,11.2))+F.smooth(F.seg(clock,11.9,13.3));},
      drawCopy(c,s){
        const salted=s.settingValue,id=salted?'salt':'plain',rows=salted?[474,578]:[266,354];
        text(id+'-heading',salted?'with salt':'no salt',64,salted?410:190);
        for(let row=0;row<2;row++){
          const letter=row?'B':'A',rid=id+'-'+letter,y=rows[row],start=row?3:.6;
          const travel=F.smooth(F.seg(t,start,start+1.2));
          const store=F.smooth(F.seg(t,start+1.2,start+2.4));
          const salt=row?'8a1e278e...':'68f79736...';
          const value=salted?(row?'b06b3460...':'19daefec...'):'a941a4c4...';
          const lookupY=219+326*F.smooth(F.seg(t,8.2,9.6));
          const matched=!salted&&t>=8.2&&lookupY+6>=y-27&&!(t>=9.8&&t<13.4);
          const active=t>=start&&t<start+2.4;
          const sy=salted?y-25:y;
          part(rid+'-password','password',hot=>{
            K.box(c,{x:64,y:sy-27,w:266,h:50,radius:7,fill:C.navy,stroke:hot||C.blueLt,width:2});
            words(c,letter+'  sunshine',78,sy+12,{width:238,color:hot||C.text});
          });
          if(salted)part(rid+'-salt','open-salt',hot=>{
            K.box(c,{x:64,y:y+5,w:365,h:42,radius:7,fill:C.navy,stroke:hot||C.blueLt,width:2});
            words(c,'+ salt',77,y+37,{width:104,color:hot||C.textDim});
            words(c,salt,188,y+37,{mono:true,width:229,color:hot||C.text});
          });
          text(rid+'-hash-label','hash',350,y-28,{width:88,color:C.textDim});
          // The arrow and its output are one retained causal part. At the opening,
          // only the arrow is painted; a stored value is made by the input trip.
          part(rid+'-hashing','hash-and-output',hot=>{
            K.path(c,{points:[[455,y],[676,y],[660,y-12],[676,y],[660,y+12]],stroke:hot||C.blueLt,width:5});
            if(t>=start+1.2){
              const x=700,tone=hot||(matched?C.coral:active?C.amber:C.blueLt);
              K.box(c,{x,y:y-27,w:256,h:54,radius:7,fill:matched?H.mix(C.navy,C.coral,.16):C.navy,stroke:tone,width:3});
              words(c,value,x+9,y+13,{mono:true,width:238,color:hot||(matched?C.coral:active?C.amber:C.text)});
              if(active)K.path(c,{points:[[x+8,y+24],[x+8+240*store,y+24]],stroke:hot||C.amber,width:4});
            }
          });
          // An unowned copy occupies the free arrow lane, leaving the source intact.
          // Its salt joins before hashing, inside the same travelling packet.
          if(t>=start&&t<start+1.2)E.parts.unowned(c,()=>{
            const [x]=M.moverPoint([[445,y],[700,y]],travel);
            const w=256,h=salted?90:54;
            K.box(c,{x,y:y-h/2,w,h,radius:7,fill:C.navy,stroke:C.amber,width:3});
            words(c,'sunshine',x+9,salted?y-9:y+13,{width:w-18,color:C.amber});
            if(salted)words(c,salt,x+9,y+32,{mono:true,width:w-18,color:C.amber});
          });
        }
        const barY=salted?566:316;
        part(id+'-result','lookup-result',hot=>{
          const growing=t>=9.8&&t<13.4,tone=hot||(growing?C.amber:salted?C.text:C.coral);
          if(s.value>.001)K.box(c,{x:axis(0),y:barY-12,w:90*s.value,h:24,radius:3,fill:tone});
          words(c,String(Math.round(s.value)),axis(s.value)+12,barY+21,{size:64,color:t<9.8?hot||C.text:tone,width:62});
          if(salted&&t>=9.6)words(c,'no match',700,542,{color:hot||C.textDim,width:256});
        });
        if(!salted&&t>=6.8&&t<9.8)E.parts.unowned(c,()=>{
          const lift=F.smooth(F.seg(t,6.8,8.2)),scan=F.smooth(F.seg(t,8.2,9.6));
          const target=rows[0]-47;
          const [x,yy]=M.moverPoint([[720,184],[445,184],[445,target]],lift);
          const lineY=yy+326*scan;
          words(c,'a941a4c4...',x,lineY,{mono:true,width:238,color:C.coral});
          K.path(c,{points:[[x,lineY+6],[x+238,lineY+6]],stroke:C.coral,width:4});
        });
      },
      drawGap(c,s){
        part('equal-link','equal-hashes',hot=>{
          const q=F.smooth(F.seg(t,5.4,6.8));
          K.path(c,{points:t<5.4?[[660,266],[676,266]]:
            [[966,266],[978,266],[978,266+88*q],[966,266+88*q]],
            stroke:hot||(t<5.4?C.blueLt:t>=8.2&&!(t>=9.8&&t<13.4)?C.coral:t<6.8?C.amber:C.blue),width:t<5.4?5:4});
        });
      }
    });
    if(o.labels)text('note',"Example values. A salt doesn't make a weak password strong.",64,694,{color:C.textDim,width:1152});
  });}
  K.register('cipherPasswordSalt',{draw},{prefix:'cipher'});
})();
