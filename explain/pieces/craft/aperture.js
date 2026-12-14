/* EXPLAIN.craftAperture.draw(ctx,V,{p,t,alpha,labels,highlight})
   Aperture and depth of field as a comparison: one side-view ray picture drawn
   twice on one clock, f/2 above and f/16 below. The lens is focused on a near
   subject (a sharp point on the sensor). A second point moves farther behind
   the subject in four steps; its light cone meets in front of the sensor and
   spreads into a blur circle (amber), about 8 times wider at f/2. Simple
   thin-lens picture with invented distances. Source: craft ledger C051-C058. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit,EX=window.EXPLAIN,H=EX.craftKit,F=window.FLAT,C=F.C,M=EX.motion;
  const LENS=700,SENSOR=1000,SUBJECT=180,FOCAL=1/(1/180+1/300),FAR=[180,260,360,480,620],RISE=52;
  const copies=[{id:'wide',stop:2,name:'Wide aperture, f/2',top:150},{id:'narrow',stop:16,name:'Narrow aperture, f/16',top:410}];
  const D=stop=>256/stop; // opening diameter in design px: f/2 = 128, f/16 = 16
  const image=d=>1/(1/FOCAL-1/d);
  const blur=(d,stop)=>D(stop)*Math.abs(SENSOR-LENS-image(d))/image(d);
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'Aperture and depth of field');
    H.part(ctx,o,'setting','label',hot=>H.text(ctx,'Only the aperture differs',64,124,{color:hot||C.text}));
    if(o.labels)H.part(ctx,o,'schematic','label',hot=>H.text(ctx,'Simple ray picture',1216,124,{color:hot||C.textDim,align:'right'}));
    M.comparison(ctx,o.clock,{steps:4,setting:{label:'Aperture',values:[2,16]},
      sample:(step,stop)=>blur(FAR[step],stop),
      drawCopy(c,s){
        const P=copies[s.index],yc=P.top+122,h=D(P.stop)/2,d=F.lerp(FAR[s.step],FAR[Math.min(4,s.step+1)],s.p),di=image(d);
        const px=LENS-d,py=yc-RISE,ix=LENS+di,iy=yc+RISE*di/d;
        // Where the two edge rays of the far point's cone cross the sensor.
        const onSensor=e=>{const y0=yc+e;return y0+(iy-y0)*(SENSOR-LENS)/di;};
        const b1=onSensor(-h),b2=onSensor(h),size=Math.abs(b2-b1);
        H.part(c,o,P.id,'copy',hot=>{
          H.part(c,o,'name','label',x=>H.text(c,P.name,64,P.top+32,{color:x||hot||C.text}));
          H.part(c,o,'axis','axis',x=>K.path(c,{points:[[90,yc],[SENSOR+20,yc]],stroke:x||hot||C.tealDk,width:2,isolate:true}));
          H.part(c,o,'subject-cone','cone',x=>{
            K.path(c,{points:[[LENS-SUBJECT,yc],[LENS,yc-h],[SENSOR,yc],[LENS,yc+h]],fill:F.rgba(C.teal,.22),stroke:x||hot||C.teal,width:2,closed:true,isolate:true});
            K.marker(c,{x:LENS-SUBJECT,y:yc,rx:11,fill:x||hot||C.tealLt,isolate:true});
            K.marker(c,{x:SENSOR,y:yc,rx:6,fill:x||hot||C.tealLt,isolate:true});
          });
          H.part(c,o,'far-cone','cone',x=>{
            K.path(c,{points:[[px,py],[LENS,yc-h],[LENS,yc+h]],fill:F.rgba(C.blueLt,.12),stroke:x||hot||C.blueLt,width:2,closed:true,isolate:true});
            K.path(c,{points:[[LENS,yc-h],[ix,iy],[LENS,yc+h]],fill:F.rgba(C.blueLt,.12),stroke:x||hot||C.blueLt,width:2,closed:true,isolate:true});
            K.path(c,{points:[[ix,iy],[SENSOR,b1],[SENSOR,b2]],fill:F.rgba(C.amber,.28),stroke:x||hot||C.amber,width:2,closed:true,isolate:true});
            K.marker(c,{x:px,y:py,rx:11,fill:x||hot||C.blueLt,isolate:true});
          });
          H.part(c,o,'lens','lens',x=>{
            c.save();c.fillStyle=F.rgba(C.blueLt,.18);c.strokeStyle=x||hot||C.blueLt;c.lineWidth=3;c.beginPath();c.ellipse(LENS,yc,16,92,0,0,F.TAU);c.fill();c.stroke();c.restore();
            // Diaphragm blades: the opening between them is the aperture.
            K.box(c,{x:LENS-7,y:yc-106,w:14,h:106-h,radius:3,fill:x||hot||C.text,stroke:null,isolate:true});
            K.box(c,{x:LENS-7,y:yc+h,w:14,h:106-h,radius:3,fill:x||hot||C.text,stroke:null,isolate:true});
          });
          H.part(c,o,'sensor','sensor',x=>K.path(c,{points:[[SENSOR,yc-100],[SENSOR,yc+100]],stroke:x||hot||C.textDim,width:6,isolate:true}));
          H.part(c,o,'blur-circle','mark',x=>{
            K.path(c,{points:[[SENSOR,b1],[SENSOR,b2]],stroke:x||hot||C.amber,width:8,cap:'round',isolate:true});
            K.marker(c,{x:1140,y:yc,rx:Math.max(5,size/2),fill:x||hot||(size>8?C.amber:C.tealLt),isolate:true});
          });
          if(o.labels)H.part(c,o,'blur-label','label',x=>H.text(c,'Blur circle',1216,P.top+32,{color:x||hot||C.textDim,align:'right'}));
        },s.index);
      },
      drawGap(c,s){
        const done=s.phase==='hold',ratio=blur(FAR[4],2)/blur(FAR[4],16);
        H.part(c,o,'gap','label',hot=>H.text(c,done?'Same far point: the f/2 blur is '+Math.round(ratio)+'x wider':'Far point moves back; subject stays sharp',64,694,{color:hot||(done?C.amber:C.textDim)}));
      }});
  });}
  K.register('craftAperture',{draw});
})();
