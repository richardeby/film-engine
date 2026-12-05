/* scenes/musicvideo/moves/dig.js [FIGURE move, Codex, 2026-12-04]: Four-beat shovel cycle.
   Lift a foot onto the blade, press on beat two, lever and lift, toss on beat four, return. opts: seed. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,FLOOR=.063*.989/Math.hypot(.15,.989);
  const K=[{u:0,x:.24,y:.09,z:.12,ax:-.15,ay:.989,az:0},
    {u:.15,x:.24,y:.09,z:.12,ax:-.15,ay:.989,az:0},{u:.25,x:.24,y:FLOOR,z:.12,ax:-.15,ay:.989,az:0},
    {u:.40,x:.24,y:FLOOR,z:.12,ax:-.15,ay:.989,az:0},{u:.55,x:.64,y:.26,z:.12,ax:-.75,ay:.65,az:-.12},
    {u:.66,x:.64,y:.26,z:.12,ax:-.75,ay:.65,az:-.12},{u:.75,x:.64,y:.26,z:-.18,ax:-.75,ay:.65,az:.10},
    {u:.84,x:.62,y:.26,z:-.18,ax:-.75,ay:.65,az:.10},{u:1,x:.24,y:.09,z:.12,ax:-.15,ay:.989,az:0}].map(k=>({...k,stop:true}));
  
  F.define('dig',{
    about:'step on the shovel, press it down, lever a scoop up and toss the dirt aside',
    beats:4,accent:[.25,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const blade=['x','y','z'].map(f=>U.track(K,u,f)),axis=V.norm(['ax','ay','az'].map(f=>U.track(K,u,f)));
      // Carry the cross-handle forward of the ribs while turning the empty shovel upright.
      blade[0]+=.065*Math.sin(Math.PI*U.seg(u,.84,1))**2;
      const press=U.bump(u,.25,.15),p=F.stand({toe:0,width:.10,dip:.035+.02*press});
      p.root.x=.02;p.root.z=-.02;p.spine.lean=.17+.08*press;p.head.nod=.25;p.breath=.4+.03*U.hash(o.seed||0,10010);
      const home=[0,F.ANKLE,.10],bladeTop=V.addk(blade,axis,.045),contact=F.footAt(bladeTop[0],bladeTop[2],.15,'ball');contact[1]+=bladeTop[1];
      let foot=home.slice(),pitch=0;
      if(u<.15){const w=U.seg(u,0,.15),e=U.smooth(U.seg(w,.15,.85));foot=V.lerp(home,contact,e);foot[1]+=.05*Math.sin(Math.PI*w)**2;pitch=.15*e;}
      else if(u<.29){foot=contact;pitch=.15;}
      else if(u<.43){const w=U.seg(u,.29,.43),e=U.smooth(U.seg(w,.15,.85));foot=V.lerp(contact,home,e);foot[1]+=.055*Math.sin(Math.PI*w)**2;pitch=.15*(1-e);}
      p.legR.ik=foot;p.legR.foot=pitch;
      const r=F.solve(p),R=V.addk(blade,axis,.53),L=V.addk(blade,axis,.61);
      for(const [s,at] of [['R',R],['L',L]]){const h=[-.55,-.8,s==='R'?.9:-.9],key='arm'+s;
        const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);
        Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});}
      p.props=[{piece:"objShovel",at:"ankleR",o:{component:"blade",geometry:{"blade":{type:'dig_blade',at:blade,up:axis}}}},
        {piece:"objShovel",at:"ankleR",o:{component:"shaft",geometry:{"shaft":{type:'stick',a:V.addk(blade,axis,.02),b:V.addk(blade,axis,.65),r:.010,col:'#d99a54'}}}},
        {piece:"objShovel",at:"handL",o:{component:"handle",geometry:{"handle":{type:'stick',a:V.add(V.addk(blade,axis,.65),[0,0,-.04]),b:V.add(V.addk(blade,axis,.65),[0,0,.04]),r:.012,col:'#eebc72'}}}}];
      const scoop=U.smooth(U.seg(u,.25,.40))*(1-U.smooth(U.seg(u,.74,.76)));
      const mound=V.add(blade,[.012,.018,0]);p.props.push({piece:"objShovel",at:"ankleR",o:{component:"load",geometry:{"load":{type:'ball',at:mound,r:Math.max(.000001,.032*scoop),col:'#aa6d45'}}}});
      const chunks=[];
      for(let j=0;j<4;j++){
        const t=U.seg(u,.75,.94),fade=U.smooth(U.seg(u,.75,.765))*(1-U.smooth(U.seg(u,.90,.94)));
        let at=[.652+.20*t+j*.006,.278+.25*Math.sin(Math.PI*t)-.20*t,-.18-(.43+j*.035)*t];
        // Invisible return happens inside the same cycle, so even hidden point fields join.
        if(u>.94)at=V.lerp(at,[.652+j*.006,.278,-.18],U.smooth(U.seg(u,.94,1)));
        p.props.push({piece:"objSoil",at:[0,0,0],o:{component:"detail",geometry:{"detail":{type:'ball',at,r:Math.max(.000001,(.012+j*.002)*fade),col:j%2?'#bb8350':'#92563f'}}}});chunks.push({at,visible:fade>0});
      }
      p.meta={grips:{R,L},blade,bladeTop,footOnBlade:u>=.15&&u<=.29,chunks};return p;
    }
  });
})();
