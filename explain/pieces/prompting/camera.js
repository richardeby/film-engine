/* EXPLAIN.promptingCamera.draw(ctx,V,{p,t,alpha,labels,highlight,
     mode:'rotate'|'travel',phase,...parts}).
   phase=0..1, default mod(t/4,1). rotate: pan in top view, tilt in side view;
   travel: dolly toward the subject, crane upward, both in side view.
   Optical-centre dot stays fixed for pan/tilt; the body AND optical centre
   translate for dolly/crane. No zoom or projection simulation. Parts: pan/tilt
   or dolly/crane, with camera/body,lens; subject,path,aim,caption children. */
(function(){'use strict';
  const E=window.EXPLAIN,H=E.promptingKit,F=window.FLAT,C=F.C;
  function draw(ctx,V,options){H.draw(ctx,V,options,o=>{
    const travel=o.mode==='travel',u=H.unit(o.phase,F.mod(o.t/4,1));
    H.heading(ctx,o,'Camera language for video',travel?'Dolly and crane move the camera through space':'Pan and tilt rotate from a fixed position');
    [0,1].forEach(i=>{
      const x=60+610*i,id=travel?(i?'crane':'dolly'):(i?'tilt':'pan');
      H.part(ctx,o,id,'group',F.stagger(o.p,i,2,.35),(q,h)=>{
        H.box(ctx,x,180,550,425,q,C.navy,h?C.coral:C.dusk);
        H.text(ctx,o,'heading',id[0].toUpperCase()+id.slice(1),x+24,232,q,42,C.tealLt);
        H.text(ctx,o,'view',!travel&&!i?'Top view':'Side view',x+24,280,q,36,C.textDim);
        const cx=x+(travel&&!i?125+140*u:150),cy=travel&&i?480-150*u:400,angle=travel?0:(u-.5)*1.1;
        H.part(ctx,o,'path','edge',q,(r,b)=>{
          if(travel){H.line(ctx,i?[[x+150,480],[x+150,330]]:[[x+125,400],[x+265,400]],r,C.blueLt,3,[7,8]);
            H.ink(ctx,r,()=>F.arrow(ctx,i?[[x+76,480],[x+76,330]]:[[x+125,473],[x+265,473]],1,{color:b?C.coral:C.amber,width:4,head:10}));
          }else{
            const pts=[];for(let k=0;k<=30;k++){const a=-.55+k/30*1.1;pts.push([cx+105*Math.cos(a),cy+105*Math.sin(a)]);}
            H.ink(ctx,r,()=>F.arrow(ctx,pts,1,{color:b?C.coral:C.amber,width:4,head:10,smooth:false}));
          }
        });
        H.part(ctx,o,'subject','region',q,(r,b)=>{H.dot(ctx,x+453,400,17,r,b?C.coral:C.tealLt);});
        H.text(ctx,o,'subject-label','Subject',x+450,455,q,36,C.text,'center');
        H.part(ctx,o,'aim','edge',q,(r,b)=>H.line(ctx,[[cx,cy],[cx+170*Math.cos(angle),cy+170*Math.sin(angle)]],r,b?C.coral:C.blueLt,2,[7,7]));
        H.camera(ctx,o,'camera',cx,cy,q,angle);
        H.part(ctx,o,'centre','mark',q,(r,b)=>H.dot(ctx,cx,cy,5,r,b?C.coral:C.amberCore));
        H.text(ctx,o,'caption',travel?(i?'Camera moves up':'Camera moves forward'):(i?'Rotate up / down':'Rotate left / right'),x+275,565,q,36,C.text,'center');
      });
    });
    H.note(ctx,o,'Schematic paths. Describe direction and pace.');
  });}
  H.register('promptingCamera',draw);
})();
