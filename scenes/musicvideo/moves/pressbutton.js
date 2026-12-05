/* scenes/musicvideo/moves/pressbutton.js [FIGURE move, Codex, 2026-12-04]: Eight beats: left-side button on one, step back, look up and tap a foot. opts: seed. 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const ease=(u,a,b)=>U.smooth(U.seg(u,a,b));
  function grip(p,r,side,at,hint) {
    const key='arm'+side,h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }


  const arc=(a,b,w,z)=>[U.lerp(a,b,U.smooth(w)),F.ANKLE+.048*Math.sin(Math.PI*w)**2,z];
  F.define('pressbutton',{
    about:'press the left wall button, step back, look up and tap impatiently',
    beats:8,accent:[0,.5,.625,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const reach=U.pulse(u,0,.15),back=ease(u,.12,.33)*(1-ease(u,.8,.98));
      const p=F.stand({toe:0,dip:.012});p.root.x=-.075*back;
      for(const [side,z,a,b,c,d] of [['R',.075,.12,.23,.80,.88],['L',-.075,.23,.34,.88,.98]]){
        p['leg'+side].ik=u<a?[0,F.ANKLE,z]:u<b?arc(0,-.09,(u-a)/(b-a),z):u<c?[-.09,F.ANKLE,z]:u<d?arc(-.09,0,(u-c)/(d-c),z):[0,F.ANKLE,z];
      }
      const tap=U.pulse(u,.5,.055)+U.pulse(u,.625,.055)+U.pulse(u,.75,.045);
      if(u>.35&&u<.8){p.legR.foot=-.25*tap;p.legR.ik=F.footAt(-.09-F.BONES.heel,.075,p.legR.foot,'heel');}
      p.head.nod=-.32*ease(u,.2,.38)*(1-ease(u,.78,.95));p.head.turn=-.35*back;
      p.spine.side=-.03*reach;p.armR.hand='open';p.armR.bend=.13;
      p.breath=.34+.025*Math.sin(TAU*u+U.hash(o.seed||0,3905));
      const r=F.solve(p),button=[.10,.755,-.27],rest=V.add(r.armL.sh,[.035,-.285,-.02]);
      // The open mitten touches the illuminated pad; no finger extends through it.
      grip(p,r,'L',V.lerp(rest,button,reach));p.armL.hand='open';p.armL.fingers=[0,0,-1];
      p.props=[{piece:'objCallButton',at:'handL',o:{component:'body',geometry:{'body':{type:'box',at:[.10,.77,-.304],size:[.11,.17,.025],col:'#5e64bc',top:'#9199ef'}}}},
        {piece:'objCallButton',at:'handL',o:{component:'body',geometry:{'body':{type:'box',at:[.10,.755,-.284],size:[.052,.052,.018],col:reach>.8?'#ffd56a':'#38d7c4'}}}},
        {piece:'objCallButton',at:[0,0,0],o:{component:'body',geometry:{'body':{type:'box',at:[.10,1.09,-.304],size:[.15,.06,.025],col:'#5e64bc'}}}},
        {piece:'objCallButton',at:[0,0,0],o:{component:'detail',geometry:{'detail':{type:'ball',at:[.10,1.09,-.281],r:.016,col:'#ffc76a'}}}}];
      p.meta={button,press:reach};return p;
    }
  });

})();
