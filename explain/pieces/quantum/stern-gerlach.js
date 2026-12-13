/* EXPLAIN.quantumSternGerlach.draw(ctx,V,{p,t,alpha,labels,highlight,
   input:'unpolarized'|'z-plus',axis:'z'|'x'}). model(o)->{plus,minus,axis,input}.
   Ideal spin-1/2 neutral-atom beam analyzer; two resolved projections +/-hbar/2.
   Branch positions represent detector channels, not calibrated field trajectories
   or spinning balls. t moves symbolic ensemble markers only along allowed channels. */
(function(){
  'use strict';const EX=window.EXPLAIN,F=window.FLAT,H=EX.quantumKit,C=F.C,K=EX.kit;
  function model(o={}){const input=o.input==='z-plus'?'z-plus':'unpolarized',axis=o.axis==='x'?'x':'z',plus=input==='z-plus'&&axis==='z'?1:.5;return {input,axis,plus,minus:1-plus};}
  function draw(ctx,V,o={}){return H.stage(ctx,V,o,s=>{const m=model(o);
    H.title(ctx,s,'Spin: Stern–Gerlach splitting','Spin ½: two projections along the chosen axis');
    H.part(ctx,s,'source','group',q=>{
      H.ink(ctx,q,()=>{H.box(ctx,75,320,120,80,H.accent(s,'source',C.teal));H.line(ctx,[[195,360],[470,360]],C.amber,5);});
      H.label(ctx,s,'label','Atom beam',60,270);H.label(ctx,s,'state',m.input==='z-plus'?'Prepared +z':'Unpolarized',60,480);
    });
    H.part(ctx,s,'analyzer','group',()=>{
      H.part(ctx,s,'upper-pole','region',q=>H.ink(ctx,q,()=>H.box(ctx,475,205,230,95,H.accent(s,'upper-pole',C.tealDk))));
      H.part(ctx,s,'lower-pole','region',q=>H.ink(ctx,q,()=>H.box(ctx,475,420,230,95,H.accent(s,'lower-pole',C.blue))));
      H.part(ctx,s,'gradient','mark',q=>H.ink(ctx,q,()=>{for(let i=0;i<3;i++)H.arrow(ctx,[[510+i*70,404],[510+i*70,321]],q,C.blueLt,2+i);}));
      H.label(ctx,s,'label','Uneven B field',450,175);H.label(ctx,s,'axis','Measure S'+m.axis,465,562);
    });
    for(const [id,prob,yy,sign,col] of [['plus',m.plus,250,'+',C.tealLt],['minus',m.minus,470,'−',C.blueLt]])H.part(ctx,s,id,'group',q=>{
      H.ink(ctx,q,()=>{
        const pts=[[710,360],[850,yy],[955,yy]];H.line(ctx,pts,F.rgba(H.accent(s,id,col),prob>0?1:.2),4,prob>0?[]:[6,8]);
        if(prob>0){const pt=F.at(F.poly(pts),F.mod(s.t*.22+(id==='plus'?0:.5),1));H.dot(ctx,pt[0],pt[1],8,col);}
        H.box(ctx,960,yy-36,35,72,H.accent(s,id,col),9);
      });
      H.content(ctx,s,'projection',sign+'ħ/2',1030,yy-6);H.content(ctx,s,'probability',H.pct(prob),1030,yy+45);
    });
    H.label(ctx,s,'spin','Intrinsic angular momentum; no spinning ball model.',60,620);
    H.note(ctx,s,'Neutral atoms; channel paths and speeds are schematic.');
  });}
  K.register('quantumSternGerlach',{draw,model});
})();
