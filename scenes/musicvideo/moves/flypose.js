/* scenes/musicvideo/moves/flypose.js [FIGURE move, Codex, 2026-12-04]: Four-beat horizontal flight.
   One fist leads, one arm trails; a segmented shoulder cape ripples in air. opts: seed. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  
  F.define('flypose',{
    about:'fly level with a leading fist and a bright cape rippling from the shoulders',
    beats:4,accent:[0],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const p=F.base(),t=U.TAU*u,sv=U.hash(o.seed||0,2607);
      p.ground='fixed';p.root.y=.83+.025*Math.sin(t);p.spine.lean=1.53;p.head.nod=-.48;p.breath=.3+.03*sv;
      Object.assign(p.armR,{swing:2.12,spread:.10,bend:.035,hand:'fist'});
      Object.assign(p.armL,{swing:-1.3,spread:.12,bend:.07,hand:'fist'});
      for(const s of ['L','R'])Object.assign(p['leg'+s],{swing:-1.56,spread:0,bend:.035,foot:.4,toe:0});
      const r=F.solve(p),start=V.add(r.neck,[-.015,.045,0]);p.props=[];
      const edge=(v,side)=>V.add(start,[-.72*v,.04*v+.055*v*Math.sin(t*2-v*8+sv),side*(.09+.13*v)]);
      for(let i=0;i<10;i++){
        const a=i/10,b=(i+1)/10;
        p.props.push({piece:"objCape",at:i < 4 ? 'pelvis' : i < 8 ? 'handL' : 'ankleL',o:{component:"flypose-cape",geometry:{"flypose-cape":{type:'flypose_cape',a:edge(a,-1),b:edge(a,1),c:edge(b,1),d:edge(b,-1),col:i%2?'#b42b7b':'#c73286'}}}});
      }
      p.meta={capeShoulders:start};return p;
    }
  });
})();
