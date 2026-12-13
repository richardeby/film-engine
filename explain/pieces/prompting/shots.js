/* EXPLAIN.promptingShots.draw(ctx,V,{p,t,alpha,labels,highlight,...parts}).
   Wide: whole body + context; medium: roughly waist up; close-up: face.
   Same original courier, cropped by three equal 320x320 viewports. Schematic
   framing conventions, not exact focal lengths. t gently pulses frame-corner
   marks. Parts: wide,medium,close-up; frame,view/subject,caption children.
   Viewport clips intentionally constrain independently moved subject children. */
(function(){'use strict';
  const E=window.EXPLAIN,H=E.promptingKit,F=window.FLAT,C=F.C;
  const shots=[{id:'wide',title:'Wide',caption:'Body + setting',s:1.22,feet:520},
    {id:'medium',title:'Medium',caption:'About waist up',s:2.65,feet:698},
    {id:'close-up',title:'Close-up',caption:'Face detail',s:5.5,feet:1144}];
  function draw(ctx,V,options){H.draw(ctx,V,options,o=>{
    o.p=1; const time=H.clock(o);
    // All cards, characters and labels are present before the mechanism starts.
    H.heading(ctx,o,'Shot sizes','Choose how much of the subject fills the frame');
    shots.forEach((a,i)=>{const x=80+400*i,beat=H.beat(time,1.5+i*4,2,1.2);
      const size=1.05+(a.s-1.05)*beat.value,feet=520+(a.feet-520)*beat.value;
      H.part(ctx,o,a.id,'group',1,(q,h)=>{
        H.part(ctx,o,'frame','region',q,(r,b)=>H.box(ctx,x,220,320,320,r,C.indigo,b||h?C.coral:C.blueLt));
        H.part(ctx,o,'view','group',q,r=>{
          ctx.save();try{ctx.beginPath();ctx.rect(x+3,223,314,314);ctx.clip();
            H.part(ctx,o,'setting','region',r,(z,b)=>{H.line(ctx,[[x,522],[x+320,522]],z,b?C.coral:C.tealLt);if(i===0)H.box(ctx,x+15,360,65,162,z,b?C.coral:C.tealDk,null);});
            H.person(ctx,o,'subject',x+160,feet,size,r);
          }finally{ctx.restore();}
        });
        H.text(ctx,o,'heading',a.title,x+160,190,q,42,C.tealLt,'center');
        H.annotation(ctx,o,'caption',a.caption,x+160,590,q,36,C.text,'center');
        H.part(ctx,o,'attention','mark',q,(r,b)=>H.line(ctx,[[x+10,236],[x+10,230],[x+45,230]],r,b?C.coral:C.amber));
      });
    });
    shots.forEach((a,i)=>{
      const x=80+400*i,start=1.5+i*4;
      H.carrier(ctx,o,'shot-flow-'+a.id,[[x+160,205],[x+25,205],[x+25,300]],time,start,start+2);
      H.arrival(ctx,o,'shot-arrival-'+a.id,[x,220,320,320],time,start+2);
    });
    H.note(ctx,o,'Illustrative boundaries; shot-size terms vary.');
  });}
  H.register('promptingShots',draw);
})();
