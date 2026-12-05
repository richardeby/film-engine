/* scenes/musicvideo/moves/climbwall.js [FIGURE move, Codex, 2026-12-04]: Four-beat bouldering exercise: four separate limb reaches up, then down to reset. opts: seed. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const low={L:[-.13,.86,-.215],R:[.13,.83,-.215],l:[-.12,.145,-.17],r:[.12,.125,-.17]};
  const delta=[.035,.085,0],order=['L','r','R','l','l','R','r','L'];
  function grip(p,r,side,at){const h=[-.5,-.7,side==='R'?.8:-.8],k='arm'+side,q=F.ik(r[k].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));Object.assign(p[k],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'open',fingers:[0,1,0]});}
  F.define('climbwall',{
    about:'climb coloured holds one limb at a time then carefully reverse the route',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const targets={};for(const k of Object.keys(low))targets[k]=low[k].slice();
      for(let i=0;i<8;i++){
        const t=U.seg(u,i/8,(i+1)/8),e=U.smooth(t),k=order[i],sg=i<4?1:-1;
        targets[k]=V.addk(targets[k],delta,sg*e);
        if(t>0&&t<1)targets[k][2]+=.045*Math.sin(Math.PI*t)**2;
      }
      const rise=((targets.l[1]-low.l[1])+(targets.r[1]-low.r[1]))*.5;
      const p=F.stand({yaw:-Math.PI/2,toe:0});p.root.y=.535+rise;p.root.x=rise*.4;p.root.z=-.025;
      p.spine.lean=.13;p.head.nod=-.13;p.breath=.4+.04*U.hash(o.seed||0,17001);
      p.legL.ik=targets.l;p.legR.ik=targets.r;p.legL.yaw=p.legR.yaw=-Math.PI/2;
      const r=F.solve(p);grip(p,r,'L',targets.L);grip(p,r,'R',targets.R);
      p.props=[{piece:"objClimbingWall",at:"handR",o:{component:"body",geometry:{"body":{type:'box',at:[.015,.60,-.315],size:[.65,1.2,.06],col:'#45548f',top:'#637bc0'}}}}];
      for(const [k,at] of Object.entries(low))for(let j=0;j<2;j++){
        const c=V.addk(at,delta,j),hand=k===k.toUpperCase();
        p.props.push(hand?{piece:"objClimbingWall",at:'hand'+k,o:{component:"detail",geometry:{"detail":{type:'ball',at:[c[0],c[1],-.248],r:.033,col:k==='L'?'#f97091':'#ffd05a'}}}}:
          {piece:"objClimbingWall",at:k==='l'?'ankleL':'ankleR',o:{component:"body",geometry:{"body":{type:'box',at:[c[0],c[1]-F.ANKLE-.015,-.235],size:[.085,.03,.10],col:k==='l'?'#48d4b3':'#ee9948',top:'#8be7ca'}}}});
      }
      p.meta={grips:{L:targets.L,R:targets.R},supports:{L:targets.l,R:targets.r},moving:order[Math.min(7,Math.floor(u*8))]};return p;
    }
  });
})();
