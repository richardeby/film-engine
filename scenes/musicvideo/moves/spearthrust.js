/* scenes/musicvideo/moves/spearthrust.js [FIGURE move, Codex, 2026-12-04]: Four-beat stage spear.
   Step and thrust on 2, retract, turn the shaft in front, replace the stepping foot. opts: seed. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  function grip(p,r,s,at){
    const h=[-.6,-1,s==='R'?.4:-.4],q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }
  
  F.define('spearthrust',{
    about:'step into a long two handed stage spear thrust then wheel it to ready',
    beats:4,accent:[.25],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const step=U.smooth(U.seg(u,.08,.22))*(1-U.smooth(U.seg(u,.82,.95))),hit=U.pulse(u,.25,.20);
      const spin=U.TAU*U.smooth(U.seg(u,.43,.78)),wheel=U.smooth(U.seg(u,.36,.44))*(1-U.smooth(U.seg(u,.78,.86)));
      const p=F.stand({width:.10,dip:.028+.012*step,toe:0});p.root.x=.065*step;p.spine.lean=.14*hit;p.head.nod=.06;p.breath=.4+.03*U.hash(o.seed||0,2609);
      const w=u<.43?U.seg(u,.05,.25):U.seg(u,.79,.98);
      p.legL.ik=[.18*step,F.ANKLE+.065*Math.pow(Math.sin(Math.PI*w),2),-.10];
      // Enter and leave the wheel toward the far side: the butt passes outside the right ribs.
      const axis=V.norm(V.lerp([1,0,0],[0,Math.sin(spin),-Math.cos(spin)],wheel));
      const c=[.19+.10*hit+.115*wheel,.69+.15*wheel,.12*(1-wheel)],gap=.055-.02*wheel,R=V.addk(c,axis,gap),L=V.addk(c,axis,-gap),r=F.solve(p);
      grip(p,r,'R',R);grip(p,r,'L',L);p.props=[];
      for(let i=0;i<12;i++)p.props.push({piece:"objSpear",at:["handL","handL","handL","handL","handR","handR","handR","handR","handR",[0,0,0],[0,0,0],[0,0,0]][i],o:{component:"shaft",geometry:{"shaft":{type:'stick',a:V.addk(c,axis,-.25+i*.075),b:V.addk(c,axis,-.25+(i+1)*.075),r:.012,col:i<5?'#a34de2':'#ffc158'}}}});
      p.props.push({piece:"objSpear",at:[0,0,0],o:{component:"spearthrust-tip",geometry:{"spearthrust-tip":{type:'spearthrust_tip',a:V.addk(c,axis,.65),b:V.addk(c,axis,.80)}}}});
      p.meta={grips:{R,L},shaft:{center:c,axis}};return p;
    }
  });
})();
