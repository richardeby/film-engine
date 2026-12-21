/* Shared comparison: the lower freezing crossing changes on one height scale.
   Retained water shapes melt, refreeze or spread; Earth ledger I001-I014. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const flake=(x,y)=>Array.from({length:48},(_,i)=>{
    const a=i*F.TAU/48-Math.PI/2,r=i%8===0?27:i%8===4?11:15;
    return [x+r*Math.cos(a),y+r*Math.sin(a)];
  });
  const drop=(x,y)=>Array.from({length:48},(_,i)=>{
    const a=i*F.TAU/48;return [x+23*Math.sin(a)*(.72-.28*Math.cos(a)),y-28*Math.cos(a)];
  });
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock;
    const fit=(full,short,width,size=36)=>{
      ctx.save();ctx.font=F.font(size,500);const name=ctx.measureText(full).width<=width?full:short;ctx.restore();return name;
    };
    H.title(ctx,o,'Sleet vs freezing rain');
    H.stage(ctx,o,t<3?'1. Same snowflake, same warm layer':t<5.4?'2. It melts in the warm air':
      t<8.6?'3. A freezes; B stays liquid':t<11.2?'4. Pellet bounces; drop glazes':'Sleet vs freezing rain');
    M.comparison(ctx,t,{start:.6,end:13.6,steps:1000,ease:'linear',
      setting:{label:'depth of below-freezing air near the ground',values:['deep','shallow']},
      sample:(step,setting)=>setting==='deep'?170:70,
      drawCopy(c,s){
        const shallow=s.settingValue==='shallow',id=shallow?'b':'a',x=shallow?666:64;
        const clock=t<.6?0:.6+13*s.year/1000,coldTop=610-s.value;
        H.part(c,o,id+'-setting','label',hot=>H.text(c,fit(shallow?'Shallow cold layer near the ground':'Deep cold layer near the ground',
          shallow?'B: shallow cold':'A: deep cold layer',550),x,180,{color:hot||C.text}));
        H.part(c,o,id+'-air','air',hot=>{
          K.box(c,{x,y:224,w:550,h:141,radius:0,fill:H.mix(C.navy,C.blue,.18)});
          K.box(c,{x,y:365,w:550,h:coldTop-365,radius:0,fill:H.mix(C.navy,C.amber,.13)});
          K.box(c,{x,y:coldTop,w:550,h:624-coldTop,radius:0,fill:H.mix(C.navy,C.blue,.29)});
          K.path(c,{points:[[x,365],[x+550,365]],stroke:hot||C.textDim,width:1});
          K.path(c,{points:[[x,coldTop],[x+550,coldTop]],stroke:hot||C.blueLt,width:2});
        });
        [['upper','cold',274],['warm','warm',410],['lower','cold',shallow?590:510]].forEach(([name,text,y])=>
          H.part(c,o,id+'-'+name+'-name','label',hot=>H.text(c,text,x+(shallow&&name==='lower'?80:510),y,{align:'center',color:hot||C.textDim})));
        H.part(c,o,id+'-zero-name','label',hot=>H.text(c,'0 °C',x+35,216,{align:'center',color:hot||C.textDim}));
        H.part(c,o,id+'-zero','reference',hot=>K.path(c,{points:[[x+26,229],[x+26,624]],stroke:hot||C.textDim,width:2,dash:[7,8]}));
        H.part(c,o,id+'-sounding','sounding',hot=>K.path(c,{
          points:[[x+3,229],[x,285],[x+26,365],[x+64,400],[x+56,coldTop-35],[x+26,coldTop],[x+1,624]],
          stroke:hot||C.blueLt,width:4}));
        H.part(c,o,id+'-surface','surface',hot=>K.path(c,{points:[[x+8,624],[x+542,624]],stroke:hot||C.tealLt,width:5}));
        H.part(c,o,id+'-branch','branch',hot=>{
          K.path(c,{points:[[x+333,580],[x+531,580],[x+544,565]],stroke:hot||C.tealDk,width:16});
          K.path(c,{points:[[x+338,577],[x+525,577]],stroke:hot||C.tealLt,width:4});
        });
        // The second flake waits in view while the first falls. Both end as
        // retained ice: a separate pellet or another smooth coat on the branch.
        for(let i=0;i<2;i++){
          const second=i===1,flight=second?F.seg(clock,11.2,12.4):0;
          const falling=second?(flight<.7?
            M.moverPoint([[x+(shallow?350:165),217],[x+(shallow?350:60),500]],F.seg(flight,0,.7)):
            M.moverPoint([[x+(shallow?350:60),500],[x+(shallow?350:60),shallow?544:598]],F.seg(flight,.7,1))):
            clock<3?M.moverPoint([[x+410,277],[x+410,357]],F.seg(clock,.6,3)):
            clock<5.4?M.moverPoint([[x+410,357],[x+410,422]],F.seg(clock,3,5.4)):
            clock<7.8?M.moverPoint([[x+410,422],[x+410,shallow?540:520]],F.seg(clock,5.4,7.8)):
            M.moverPoint([[x+410,shallow?540:520],[x+410,shallow?544:548]],F.seg(clock,7.8,9.8));
          const melt=second?F.seg(falling[1],365,420):F.seg(clock,3,4.2);
          const freeze=shallow?0:second?F.seg(falling[1],450,550):F.seg(clock,5.8,7.0);
          const contact=second?12.4:9.8,finish=second?13.6:11;
          const landed=F.seg(clock,contact,finish),bounce=shallow?0:(second?50:56)*Math.sin(Math.PI*landed);
          const px=falling[0]-(shallow||second?0:70*landed);
          const py=falling[1]-bounce+(!shallow&&!second?50*landed*landed:0);
          const snow=flake(px,py),water=drop(px,py),pellet=M.shapes.ellipse(px,py,25,25,48);
          const glaze=M.shapes.roundedBox(x+(second?325:331),second?562:566,second?212:200,second?39:29,12,48)
            .map(([gx,gy])=>[gx,gy+(gy>580?(second?13:12)*Math.exp(-Math.pow((gx-x-413)/17,2)):0)]);
          H.part(c,o,id+'-water-'+(i+1),'water',hot=>{
            const fill=hot||H.mix(C.blue,H.mix(C.navy,C.blueLt,.62),freeze);
            const style={ease:'linear',samples:96,fillA:fill,fillB:fill,
              strokeA:hot||C.blueLt,width:3};
            if(melt<1)M.morph(c,snow,water,melt,style);
            else if(shallow)M.morph(c,water,glaze,landed,{...style,
              fillA:hot||H.mix('transparent',C.blueLt,.34),fillB:hot||H.mix('transparent',C.blueLt,.34),
              strokeA:hot||(!second&&clock>=9.8&&clock<11.2?C.coral:C.blueLt),width:4});
            else M.morph(c,water,pellet,freeze,style);
          });
          if(!second){
            const below=py<365||py>=coldTop;
            const supercooled=shallow&&below&&clock>5.4&&clock<contact;
            const active=clock>=3&&clock<4.2||clock>=5.4&&clock<6.6&&!shallow||supercooled;
            const landedTag=clock>=contact;
            c.save();c.font=F.font(36,500);
            const tag=landedTag?(shallow?'glaze':'ice pellet'):supercooled?
              ['below 0 °C, still liquid','liquid <0°C','below 0 °C'].find(text=>c.measureText(text).width<=292):
              below?'below 0 °C':'above 0 °C';
            const width=c.measureText(tag).width;
            c.restore();
            // The tag follows the retained contour, including rebound and coat spread.
            // A short touching leader owns the connection; type is never compressed.
            const contour=melt<1?M.morphPoints(snow,water,melt,{ease:'linear',samples:96}):
              shallow?M.morphPoints(water,glaze,landed,{ease:'linear',samples:96}):
                M.morphPoints(water,pellet,freeze,{ease:'linear',samples:96});
            const anchor=contour.reduce((a,b)=>b[landedTag&&!shallow?1:0]<a[landedTag&&!shallow?1:0]?b:a);
            let tagX=anchor[0]-19-width,tagY=py+13;
            if(!landedTag){
              const top=py<365?224:py<coldTop?365:coldTop;
              const bottom=py<365?365:py<coldTop?coldTop:624;
              tagY=Math.max(top+36,Math.min(tagY,bottom-10));
              if(supercooled){tagX=x+205;tagY=614;}
            }else if(shallow){
              tagX=x+205+(tagX-x-205)*landed;
              tagY=614+(anchor[1]+13-614)*landed;
            }else{
              tagX=Math.max(x+100,px-35-width);
              tagY=py-40;
            }
            H.part(c,o,id+'-temperature','label',hot=>{
              const tone=hot||(active&&!landedTag?C.amber:C.text);
              K.box(c,{x:tagX-7,y:tagY-35,w:width+14,h:45,radius:6,fill:C.navy});
              H.text(c,tag,tagX,tagY,{color:tone});
            });
            H.part(c,o,id+'-tag-link','link',hot=>{
              const tone=hot||(active&&!landedTag?C.amber:C.text);
              const start=[Math.max(tagX-7,Math.min(anchor[0],tagX+width+7)),
                Math.max(tagY-35,Math.min(anchor[1],tagY+10))];
              K.path(c,{points:[start,anchor],stroke:tone,width:2});
            });
          }
        }
        if(!shallow)H.part(c,o,'a-bounce-mark','mark',hot=>{
          const b=F.seg(clock,9.8,11);
          K.path(c,{points:[[x+385,559],[x+405,559-32*b],[x+425,559]],stroke:hot||H.mix(C.tealLt,C.blueLt,b),width:5});
        });
      },
      drawGap(c){
        H.part(c,o,'a-result','label',hot=>H.text(c,'sleet: ice pellets',64,655,{color:hot||C.text}));
        H.part(c,o,'b-result','label',hot=>H.text(c,'freezing rain: glaze',666,655,{color:hot||C.text}));
      }
    });
    H.note(ctx,o,fit('Schematic. Real storms can switch between the two as the layers change.',
      'Schematic. Layers can change the type.',1152));
  });}
  K.register('earthSleetFreezingRain',{draw});
})();
