/* scenes/musicvideo/moves/drumkit.js [FIGURE move, Codex, 2026-12-04]: Seated four-beat groove: open-handed eighth hats, backbeat snare, kick 1/3, tom pickup and beat-four crash. opts: seed, col. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,HAT=[.12,.53,-.20],SNARE=[.14,.405,.11],TOM=[.29,.47,-.015],CRASH=[.24,.635,-.23];
  
  
  
  function grip(p,r,s,at){
    const h=[-.65,-.65,s==='R'?1:-1],key='arm'+s,q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }
  F.define('drumkit',{
    about:'eighth note hats, a backbeat snare, kick pedal and a tom to crash fill',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const p=F.stand({width:.09,toe:0});p.root.x=-.13;p.root.y=.34;
      p.spine.lean=.06+.025*U.dip(u,4);p.head.nod=.10+.12*U.dip(u,4);p.breath=.4+.04*U.hash(o.seed||0,1106);
      // The heel stays on the pedal's fixed hinge. The board and sole share its angle.
      const pitch=-.19*(1-U.dip(u,2)),heel=[-.028,.009,.09];
      p.legR.foot=pitch;p.legR.ik=F.footAt(heel[0],heel[2],pitch,'heel');p.legR.ik[1]+=heel[1];
      const r=F.solve(p),crash=U.pulse(u,.75,.095),fill=U.pulse(u,.6875,.06);
      const surfaces={L:V.lerp(HAT,CRASH,crash),R:V.lerp(SNARE,TOM,fill)};
      const hits={L:U.dip(u,8),R:Math.max(U.pulse(u,.25,.11),U.pulse(u,.75,.11),U.pulse(u,.6875,.045))};
      const props=[],grips={},tips={};
      for(const s of ['L','R']){
        const lift=1-hits[s],at=V.add(surfaces[s],[-.12,.09+.025*lift,0]),angle=Math.asin(.6)-1.05*lift;
        grip(p,r,s,at);grips[s]=at;tips[s]=V.add(at,[.15*Math.cos(angle),-.15*Math.sin(angle),0]);
        props.push({piece:"objDrumstick",at:'hand'+s,o:{component:"support",geometry:{"support":{type:'stick',a:V.addk(at,V.norm(V.sub(tips[s],at)),-.025),b:tips[s],r:.0045,col:'#ffd28c'}}}});
      }
      const pedalEnd=V.addk(r.legR.ball,r.legR.fd,.025);
      props.push({piece:"objSeat",at:"pelvis",o:{component:"body",geometry:{"body":{type:'box',at:[-.18,.135,0],size:[.22,.27,.25],col:'#7250af',depth:.08}}}},
        {piece:"objDrumKit",at:"handR",o:{component:"drumkit-drum",geometry:{"drumkit-drum":{type:'drumkit_drum',at:SNARE,r:.095,col:o.col||'#e25172'}}}},
        {piece:"objDrumKit",at:[0,0,0],o:{component:"drumkit-drum",geometry:{"drumkit-drum":{type:'drumkit_drum',at:TOM,r:.085,col:o.col||'#e25172'}}}},
        {piece:"objDrumKit",at:[0,0,0],o:{component:"drumkit-drum",geometry:{"drumkit-drum":{type:'drumkit_drum',at:[.36,.14,.16],axis:[1,0,0],shell:.15,r:.135,col:o.col||'#e25172'}}}},
        {piece:"objDrumKit",at:"handL",o:{component:"disc",geometry:{"disc":{type:'plate',at:HAT,axis:[0,1,0],r:.11,th:.01,col:'#f5c04f'}}}},
        {piece:"objDrumKit",at:"handL",o:{component:"disc",geometry:{"disc":{type:'plate',at:V.add(HAT,[0,-.018,0]),axis:[0,1,0],r:.108,th:.006,col:'#cf923c'}}}},
        {piece:"objDrumKit",at:"handL",o:{component:"disc",geometry:{"disc":{type:'plate',at:CRASH,axis:[0,1,0],r:.14,th:.008,col:'#fbd15c'}}}},
        {piece:"objDrumKit",at:"ankleR",o:{component:"drumkit-pedal",geometry:{"drumkit-pedal":{type:'drumkit_pedal',a:heel,b:pedalEnd}}}},
        {piece:"objDrumKit",at:"ankleR",o:{component:"support",geometry:{"support":{type:'stick',a:[.087,.02,.09],b:[.24,.04,.16],r:.007,col:'#5c587f'}}}});
      for(const at of [HAT,CRASH,SNARE,TOM]){
        props.push({piece:"objDrumKit",at:at===HAT||at===CRASH ? 'ankleL' : at===SNARE ? 'ankleR' : [0,0,0],o:{component:"support",geometry:{"support":{type:'stick',a:[at[0],.015,at[2]],b:at,r:.006,col:'#8f93b4'}}}});
        for(const z of [-1,1])props.push({piece:"objDrumKit",at:at===HAT||at===CRASH ? 'ankleL' : at===SNARE ? 'ankleR' : [0,0,0],o:{component:"support",geometry:{"support":{type:'stick',a:[at[0],.08,at[2]],b:[at[0]+.06,.008,at[2]+z*.06],r:.005,col:'#74719d'}}}});
      }
      p.props=props;p.meta={grips,tips,surfaces,heel,pedalEnd,tilt:.25};return p;
    }
  });
})();
