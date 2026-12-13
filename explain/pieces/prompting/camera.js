/* EXPLAIN.promptingCamera.draw(ctx,V,{p,t,alpha,labels,highlight,
     mode:'rotate'|'travel',phase,...parts}).
   phase=0..1, default mod(t/4,1). rotate: pan in top view, tilt in side view;
   travel: dolly toward the subject, crane upward, both in side view.
   Optical-centre dot stays fixed for pan/tilt; the body AND optical centre
   translate for dolly/crane. No zoom or projection simulation. Parts: pan/tilt
   or dolly/crane, with camera/body,lens; subject,path,aim,caption children. */
(function(){'use strict';
    const E=window.EXPLAIN,K=E.kit,H=E.promptingKit,F=window.FLAT,C=F.C;
  function draw(ctx,V,options){H.draw(ctx,V,options,(o,time)=>{
    const travel=o.mode==='travel',u=K.number(o.phase,{fallback:F.mod(o.t/4,1),min:0,max:1});
    // Four separate deliveries: pan, tilt, pan, tilt. Each resulting sweep is
    // 31.5 degrees, with a stationary optical centre and a short endpoint hold.
    const rounds=[{i:0,start:1},{i:1,start:4.3},{i:0,start:7.6},{i:1,start:10.9}];
    const angleAt=i=>-.55+.55*H.ease(time,rounds[i].start+1,rounds[i].start+2.6)
      -.55*H.ease(time,rounds[i+2].start+1,rounds[i+2].start+2.6);
    
    // Pan and tilt take turns; the complete scaffold stays visible.
    H.heading(ctx,{...(o),p:travel?o.p:1},'Camera language for video',travel?'Dolly and crane move the camera through space':'Pan and tilt rotate from a fixed position');
    [0,1].forEach(i=>{
      const x=60+610*i,id=travel?(i?'crane':'dolly'):(i?'tilt':'pan');
      H.part(ctx,o,id,'group',travel?F.stagger(o.p,i,2,.35):1,(q,h)=>{
        H.box(ctx,x,180,550,425,q,C.navy,h?C.coral:C.dusk);
        H.text(ctx,o,'heading',id[0].toUpperCase()+id.slice(1),x+24,232,q,42,C.tealLt);
        H.text(ctx,o,'view',!travel&&!i?'Top view':'Side view',x+24,280,q,36,C.textDim);
        const cx=x+(travel&&!i?125+140*u:150),cy=travel&&i?480-150*u:400,angle=travel?0:angleAt(i);
        H.part(ctx,o,'path','edge',q*(travel?1:1),(r,b)=>{
          if(travel){H.line(ctx,i?[[x+150,480],[x+150,330]]:[[x+125,400],[x+265,400]],r,C.blueLt,3,[7,8]);
            K.paint(ctx,{p:r,skipZero:false},()=>F.arrow(ctx,i?[[x+76,480],[x+76,330]]:[[x+125,473],[x+265,473]],1,{color:b?C.coral:C.amber,width:4,head:10}));
          }else{
            const pts=[];for(let k=0;k<=30;k++){const a=-.55+k/30*1.1;pts.push([cx+105*Math.cos(a),cy+105*Math.sin(a)]);}
            H.line(ctx,pts,r,b?C.coral:C.dusk,2);
          }
        });
        H.part(ctx,o,'subject','region',q*(travel?1:1),(r,b)=>{H.dot(ctx,x+453,400,17,r,b?C.coral:C.tealLt);});
        H.text(ctx,o,'subject-label','Subject',x+450,455,q*(travel?1:1),36,C.text,'center');
        H.part(ctx,o,'aim','edge',q*(travel?1:1),(r,b)=>{
          if(!travel){
            const reach=303,half=.065;
            H.poly(ctx,[[cx,cy],[cx+reach*Math.cos(angle-half),cy+reach*Math.sin(angle-half)],
              [cx+reach*Math.cos(angle+half),cy+reach*Math.sin(angle+half)]],r,F.rgba(b?C.coral:C.blueLt,.16));
          }
          H.line(ctx,[[cx,cy],[cx+(travel?170:303)*Math.cos(angle),cy+(travel?170:303)*Math.sin(angle)]],r,b?C.coral:C.blueLt,2,[7,7]);
        });
        H.camera(ctx,o,'camera',cx,cy,q,angle);
        H.part(ctx,o,'centre','mark',q,(r,b)=>H.dot(ctx,cx,cy,5,r,b?C.coral:C.amberCore));
        H.text(ctx,o,'caption',travel?(i?'Camera moves up':'Camera moves forward'):(i?'Rotate up / down':'Rotate left / right'),x+275,565,q*(travel?1:1),36,C.text,'center');
      });
    });
    if(!travel)[0,1].forEach(i=>{
      const x=60+610*i,start=rounds[time<rounds[i+2].start?i:i+2].start;
      H.carrier(ctx,o,'rotation-flow-'+i,[[x+275,300],[x+150,300],[x+150,400]],time,start,start+.85);
      H.arrival(ctx,o,'rotation-arrival-'+i,[x+100,350,100,100],time,start+.85);
      H.arrival(ctx,o,'subject-arrival-'+i,[x+424,371,58,58],time,rounds[i].start+2.6);
    });
    H.note(ctx,{...(o),p:travel?o.p:1},'Schematic paths. Describe direction and pace.');
  },options?.mode!=='travel');}
  K.register('promptingCamera',{draw});
})();
