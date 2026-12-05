/* scenes/musicvideo/moves/hike.js [FIGURE move, Codex, 2026-12-04]: Two travelling
   uphill-feeling steps with opposite pole plants and a backpack. opts: seed. */
// Shared source geometry uses library pieces; prop transforms traverse its points.
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,T=U.TAU,S=.16;
  function stride(v,x,z,lift){
    const w=U.seg(v,.60,1);
    return [x+2*S*U.smooth(w),F.ANKLE+lift*Math.sin(Math.PI*w)**2,z];
  }
  F.define('hike',{
    about:'lean into a steady hike with a backpack and opposite trekking pole plants',
    beats:2,accent:[0,.5],hold:null,travel:2*S,views:['side','3q'],
    pose(u,o){
      const p=F.stand({toe:0});p.root.x=2*S*u;p.root.y=.478+.005*Math.sin(T*2*u)**2;
      p.root.z=.01*Math.sin(T*u);p.spine.lean=.18;p.head.nod=-.06;p.breath=.5+.04*U.hash(o.seed||0,2405);
      p.legR.ik=stride(u,.08,.075,.085);
      p.legL.ik=stride(U.fract(u-.5),u<.5?-.08:.24,-.075,.085);
      const r=F.solve(p),grips={},tips={};p.props=[];
      for(const [s,sg,v,x] of [['L',-1,u,.24],['R',1,U.fract(u-.5),u<.5?.08:.40]]){
        const w=U.seg(v,.6,1),tip=[x+2*S*U.smooth(w),.008+.10*Math.sin(Math.PI*w)**2,sg*.20];
        const gx=p.root.x+.17,dx=gx-tip[0],at=[gx,tip[1]+Math.sqrt(.62**2-dx**2-.04**2),sg*.16];
        const hint=[-.6,-.8,sg],q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,hint);
        Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:hint,hand:'fist'});
        const axis=V.norm(V.sub(at,tip));
        p.props.push({piece:"objHikingPole",at:s==='L'?[0,0,0]:'ankleR',o:{component:"support",geometry:{["support"]:{type:'stick',a:tip,b:V.addk(at,axis,.035),r:.007,col:'#21b6c5'}}}},
          {piece:"objHikingPole",at:'hand'+s,o:{component:"support",geometry:{["support"]:{type:'stick',a:V.addk(at,axis,-.025),b:V.addk(at,axis,.025),r:.014,col:'#ee9d39'}}}});
        grips[s]=at;tips[s]=tip;
      }
      const pack=V.add(r.waist,[-.145,.065,0]);
      p.props.push({piece:"objBackpack",at:"pelvis",o:{component:"body",geometry:{["body"]:{type:'box',at:pack,size:[.16,.245,.21],col:'#df6240',top:'#ffad4e',depth:.025}}}},
        {piece:"objBackpack",at:"pelvis",o:{component:"body",geometry:{["body"]:{type:'box',at:V.add(pack,[-.09,-.025,0]),size:[.045,.13,.15],col:'#eea43e',top:'#ffd76c'}}}});
      p.meta={grips,poleTips:tips,poleLength:.62};return p;
    }
  });
})();
