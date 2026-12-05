/* scenes/musicvideo/moves/wheelchair.js [FIGURE move, Codex, 2026-12-04]:
   Two rim pushes per cycle, rolling 0.40 units with wheel angle from distance. opts: seed. */
// Shared source geometry uses library pieces; prop transforms traverse its points.
(function(){
  'use strict';const F=window.FIGURE,U=F.U,V=U.v,RR=.19;
  
  F.define('wheelchair',{about:'push the wheel rims in steady strokes and roll forward without skidding',beats:2,accent:[0,.5],hold:null,travel:.40,views:['side','3q'],
    pose(u,o){
      const v=U.fract(2*u+.5),n=Math.floor(2*u+.5),drive=U.smooth(U.seg(v,.5,1)),x=.20*(n+drive),recover=U.smooth(U.seg(v,0,.5));
      const p=F.stand({toe:0});p.root.x=x;p.root.y=.35;p.spine.lean=.035+.045*Math.sin(Math.PI*v)**2;p.head.nod=.04;p.breath=.3+.02*U.hash(o.seed||0,2509);
      for(const [s,z] of [['L',-1],['R',1]])Object.assign(p['leg'+s],{ik:[x+.22,.105,z*.075],knee:[1,.1,z*.1]});
      const theta=v<.5?U.lerp(2.1-.20/RR,2.1,recover):2.1-.20/RR*drive,lift=v<.5?.035*Math.pow(Math.sin(Math.PI*v/.5),2):0;
      const r=F.solve(p),grips={};for(const [s,z] of [['L',-1],['R',1]]){
        const at=[x+(RR-.028)*Math.cos(theta),RR+(RR-.028)*Math.sin(theta)+lift,z*(.19+lift)],h=[-.7,-.5,z],q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);
        Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});grips[s]=at;
      }
      p.props=[{piece:"objWheelchair",at:"pelvis",o:{component:"seat",geometry:{["seat"]:{type:'box',at:[x,.265,0],size:[.23,.035,.29],col:'#7754bd',top:'#ab7ad8'}}}},
        {piece:"objWheelchair",at:"pelvis",o:{component:"back",geometry:{["back"]:{type:'box',at:[x-.115,.39,0],size:[.025,.24,.29],col:'#7754bd',top:'#aa7add'}}}}];
      for(const z of [-1,1])p.props.push(
        {piece:"objWheelchair",at:z<0?'handL':'handR',o:{component:z<0?"wheel-left":"wheel-right",geometry:{[z<0?"wheel-left":"wheel-right"]:{type:'wheelchair_wheel',at:[x,RR,z*.19],angle:-(x+.40*(o.cycle||0))/RR}}}},
        {piece:"objWheelchair",at:z<0?'handL':'handR',o:{component:z<0?"frame-left":"frame-right",geometry:{[z<0?"frame-left":"frame-right"]:{type:'stick',a:[x-.08,.25,z*.14],b:[x+.24,.06,z*.14],r:.012,col:'#51b5ca'}}}},
        {piece:"objWheelchair",at:z<0?'ankleL':'ankleR',o:{component:z<0?"caster-left":"caster-right",geometry:{[z<0?"caster-left":"caster-right"]:{type:'plate',at:[x+.24,.04,z*.15],axis:[0,0,1],r:.04,th:.024,col:'#324c76'}}}},
        {piece:"objWheelchair",at:z<0?'ankleL':'ankleR',o:{component:z<0?"footrest-left":"footrest-right",geometry:{[z<0?"footrest-left":"footrest-right"]:{type:'box',at:[x+.25,.054,z*.075],size:[.15,.018,.10],col:'#408da8',top:'#79c8d7'}}}});
      p.meta={grips,drive:v>=.5,wheelRadius:RR,wheelAngle:-(x+.40*(o.cycle||0))/RR,footrestTop:.063};return p;
    }});
})();
