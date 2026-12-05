/* scenes/musicvideo/moves/pushcart.js [FIGURE move, Codex, 2026-12-04]: Two-beat shopping walk.
   Two planted footfalls, fixed handle grips, basket and rolling wheels travel .32 per cycle. opts: seed. 
   Shared source geometry uses library pieces; prop transforms traverse its points. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,T=U.TAU,D=.32,RADIUS=D/T;
  function grip(p,r,s,at){const h=[-.55,-.65,s==='R'?.7:-.7],k='arm'+s;
    const q=F.ik(r[k].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);
    Object.assign(p[k],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});}
  function foot(v,x,z){const w=U.seg(v,.60,1);return [x+D*U.smooth(U.seg(w,.12,.88)),F.ANKLE+.055*Math.sin(Math.PI*w)**2,z];}
  F.define('pushcart',{
    about:'walk behind a bright shopping basket with both hands on its handle',
    beats:2,accent:[0,.5],hold:null,travel:D,views:['side','3q'],
    pose(u,o){
      const p=F.stand({toe:0});p.root.x=D*u;p.root.y=.485-.004*Math.cos(2*T*u);
      p.legR.ik=foot(u,.08,.065);p.legL.ik=foot(U.fract(u+.5),u<.5?-.08:.24,-.065);
      p.spine.lean=.11;p.head.nod=.06;p.breath=.38+.04*U.hash(o.seed||0,10002);
      const x=p.root.x,r=F.solve(p),R=[x+.24,.64,.14],L=[x+.24,.64,-.14];grip(p,r,'R',R);grip(p,r,'L',L);
      const props=[{piece:"objShoppingCart",at:"handL",o:{component:"support",geometry:{["support"]:{type:'stick',a:[x+.24,.64,-.19],b:[x+.24,.64,.19],r:.015,col:'#ec6b9a'}}}},
        {piece:"objShoppingCart",at:[0,0,0],o:{component:"body",geometry:{["body"]:{type:'box',at:[x+.50,.32,0],size:[.38,.025,.36],col:'#3287ae',top:'#63cbd2'}}}}];
      for(const z of [-.18,.18]){
        props.push({piece:"objShoppingCart",at:z<0?'handL':'handR',o:{component:"support",geometry:{["support"]:{type:'stick',a:[x+.24,.64,z],b:[x+.35,.11,z],r:.012,col:'#68a4bd'}}}},
          {piece:"objShoppingCart",at:[0,0,0],o:{component:"support",geometry:{["support"]:{type:'stick',a:[x+.35,.11,z],b:[x+.66,.11,z],r:.012,col:'#68a4bd'}}}});
        for(const y of [.36,.43,.50,.57])props.push({piece:"objShoppingCart",at:z<0?'handL':'handR',o:{component:"support",geometry:{["support"]:{type:'stick',a:[x+.31,y,z],b:[x+.69,y,z],r:.007,col:'#36b6c8'}}}});
        for(let j=0;j<6;j++)props.push({piece:"objShoppingCart",at:[0,0,0],o:{component:"support",geometry:{["support"]:{type:'stick',a:[x+.31+j*.076,.33,z],b:[x+.31+j*.076,.57,z],r:.005,col:'#70dfdf'}}}});
        for(const wx of [.35,.66]){
          const c=[x+wx,RADIUS,z];props.push({piece:"objShoppingCart",at:z>0&&wx===.35?'ankleR':[0,0,0],o:{component:"disc",geometry:{["disc"]:{type:'plate',at:c,axis:[0,0,1],r:RADIUS,th:.023,col:'#35466d',ring:'#8cb4cc'}}}});
          for(const a of [-T*u,-T*u+Math.PI/2])props.push({piece:"objShoppingCart",at:[0,0,0],o:{component:"support",geometry:{["support"]:{type:'stick',a:V.add(c,[.038*Math.cos(a),.038*Math.sin(a),z>0?.014:-.014]),b:V.add(c,[-.038*Math.cos(a),-.038*Math.sin(a),z>0?.014:-.014]),r:.004,col:'#e4bd69'}}}});
        }
      }
      for(const xx of [.31,.69])for(const y of [.36,.43,.50,.57])props.push({piece:"objShoppingCart",at:xx===.31?'handL':[0,0,0],o:{component:"support",geometry:{["support"]:{type:'stick',a:[x+xx,y,-.18],b:[x+xx,y,.18],r:.007,col:'#36b6c8'}}}});
      p.props=props;p.meta={grips:{R,L},wheelRadius:RADIUS,wheelAngle:-T*u};return p;
    }
  });
})();
