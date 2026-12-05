/* scenes/musicvideo/moves/powerup.js [FIGURE move, Codex, 2026-12-04]: Four beats of rising energy.
   Wide planted effort, tremor, expanding glow, arms burst on 4 and settle. opts: seed. 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U;
  F.define('powerup',{
    about:'gather energy in clenched fists and burst open in light on beat four',
    beats:4,accent:[.75],hold:null,travel:0,views:['front','3q'],
    pose(u,o){
      const charge=U.smooth(U.seg(u,0,.60))*(1-U.smooth(U.seg(u,.65,.75))),burst=U.smooth(U.seg(u,.65,.75))*(1-U.smooth(U.seg(u,.84,1)));
      const tremor=.008*charge*Math.sin(U.TAU*24*u+U.hash(o.seed||0,2608)),p=F.stand({width:.16,dip:.028+.085*charge,toe:0});
      p.spine.lean=.22*charge-.07*burst;p.spine.side=tremor;p.head.nod=.32*charge-.16*burst;p.shrug=.45*charge;p.breath=.3+.6*burst;
      for(const [s,z] of [['L',-1],['R',1]]) {
        Object.assign(p['arm'+s],{swing:.08+.15*charge+2.15*burst,spread:.25+1.05*burst,bend:.4+.35*charge-.28*burst,hand:'fist'});
      }
      p.props=[{piece:'objGlow',at:'pelvis',o:{component:'glow',geometry:{'glow':{type:'glow',at:[0,.53,0],r:.23+.30*charge+.18*burst,a:.28*charge,col:'#a36bff'}}}},
        {piece:'objGlow',at:'pelvis',o:{component:'glow',geometry:{'glow':{type:'glow',at:[0,.70,0],r:.6,a:.65*U.pulse(u,.75,.04),col:'#c3fcff'}}}}];
      // Small energy beads expand away from the body rather than obscuring the silhouette.
      for(let i=0;i<8;i++){
        const a=i*U.TAU/8,rad=.28+.32*burst;
        p.props.push({piece:'objGlow',at:['handR',[0,0,0],[0,0,0],[0,0,0],'handL','handL','pelvis','handR'][i],o:{component:'glow',geometry:{'glow':{type:'glow',at:[-.045,.58+rad*Math.sin(a),rad*Math.cos(a)],r:.027+.025*burst,a:.5*(charge+burst),col:'#54e5ff'}}}});
      }
      return p;
    }
  });
})();
