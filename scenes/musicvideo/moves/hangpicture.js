/* scenes/musicvideo/moves/hangpicture.js [FIGURE move, Codex, 2026-12-04]: Lift a frame onto a nail, level it, release and step back; retrieve it to repeat the eight-beat action. opts: seed. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,A=Math.SQRT1_2,RIGHT=[A,0,A],NORMAL=[-A,0,A];
  function axes(t){return {right:V.add(V.mul(RIGHT,Math.cos(t)),[0,Math.sin(t),0]),up:V.add(V.mul(RIGHT,-Math.sin(t)),[0,Math.cos(t),0])};}
  
  function grip(p,r,s,at){const h=[-.55,-.65,s==='R'?.85:-.85],q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});}
  F.define('hangpicture',{
    about:'hang a picture, nudge it level and step back with a thoughtful tilt',
    beats:8,accent:[.25,.375,.5,.75],hold:[.75,.8125],travel:0,views:['side','back-3q'],
    pose(u,o){
      const lift=U.smooth(U.seg(u,.03,.25))*(1-U.smooth(U.seg(u,.91,1))),release=U.smooth(U.seg(u,.5,.6))*(1-U.smooth(U.seg(u,.82,.91))),back=U.smooth(U.seg(u,.60,.75))*(1-U.smooth(U.seg(u,.82,.91))),p=F.stand({toe:0,dip:.018});
      p.root.x=.025-.08*back;p.spine.lean=.12*(1-back);p.head.turn=-.3;p.head.tilt=.20*back;p.breath=.4+.03*U.hash(o.seed||0,1910);
      for(const [s,z,a,b,c,d] of [['R',.075,.60,.67,.82,.87],['L',-.075,.68,.75,.88,.93]]){const t=U.seg(u,a,b),v=U.seg(u,c,d);p['leg'+s].ik=[-.08*(U.smooth(t)-U.smooth(v)),F.ANKLE+.045*(Math.sin(Math.PI*t)**2+Math.sin(Math.PI*v)**2),z];}
      const at=V.lerp([.17,.58,.015],[.21,.76,-.20],lift),adjust=U.smooth(U.seg(u,.25,.30))*(1-U.smooth(U.seg(u,.44,.5))),tilt=.10*(1-lift)+.07*Math.sin(U.TAU*8*u)*adjust,{right,up}=axes(tilt),r=F.solve(p),grips={};
      for(const [s,sg] of [['L',-1],['R',1]]){
        const edge=V.add(V.addk(at,right,sg*.10),V.mul(up,-.065)),rest=V.add(r['arm'+s].sh,[.065,-.28,sg*.03]),g=V.lerp(edge,rest,release);
        grip(p,r,s,g);grips[s]=g;
      }
      p.props=[{piece:"objWall",at:"handL",o:{component:"body",geometry:{"body":{type:'box',at:V.add([.21,.50,-.20],V.mul(NORMAL,-.043)),size:[.49,1,.024],yaw:Math.PI/4,col:'#427b91',top:'#6ca9b7',depth:.08}}}},
        {piece:"objPictureHook",at:[0,0,0],o:{component:"support",geometry:{"support":{type:'stick',a:[.21,.85,-.23],b:[.195,.85,-.205],r:.005,col:'#c8d9dd'}}}},
        {piece:"objPictureFrame",at:"handR",o:{component:"hangpicture-frame",geometry:{"hangpicture-frame":{type:'hangpicture_frame',at,tilt}}}}];
      p.meta={grips,frame:at,attached:1-release,tilt};return p;
    }
  });
})();
