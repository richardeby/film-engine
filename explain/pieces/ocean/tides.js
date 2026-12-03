/* EXPLAIN.tides.draw(ctx,V,{kind:'spring'|'neap',p:1,t:0,labels:true,
   highlight:'moon'|'sun'|'high'|'earth',alpha:1}). Default spring is full Moon;
   neap is a quarter Moon. t rotates a surface marker; geometry is a frozen
   orbital alignment. Equilibrium bulges represent differential gravity, NOT
   ocean water pulled into a realistic global shape. No coastal predictions.
   radius(theta,kind) exposes the schematic lunar + solar cos(2 theta) model. */
(function () {
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.oceanHelpers,C=F.C;
  const radius=(theta,kind)=>145+26*Math.cos(2*(theta-(kind==='neap'?-Math.PI/2:0)))+12*Math.cos(2*(theta-Math.PI));
  function draw(ctx,V,options={}) {
    const o=H.options(options), neap=o.kind==='neap', ex=650,ey=420,mx=neap?650:1080,my=neap?170:420;
    if(!H.begin(ctx,V,o))return;
    H.title(ctx,o,neap?'Tides · neap':'Tides · spring');
    H.text(ctx,o,neap?'Quarter Moon · smaller range':'Full or new Moon · larger range',60,122);
    window.EXPLAIN.parts.leaf(ctx,String("earth-and-water"),'region',()=> (H.item(ctx,o,0,3,ex,ey,()=> {
      const pts=Array.from({length:129},(_,i)=>{const a=i/128*F.TAU,r=radius(a,o.kind);return[ex+r*Math.cos(a),ey+r*Math.sin(a)];});
      window.EXPLAIN.parts.fragment(ctx,String('high'),'region',null,()=> (H.path(ctx,pts,F.rgba(C.blue,0.55),1,true,true)));window.EXPLAIN.parts.fragment(ctx,String('high'),'region',null,()=> (H.path(ctx,pts,H.color(o,'high',C.blueLt),3,true)));
      window.EXPLAIN.parts.fragment(ctx,"earth",'region',null,()=>{H.dot(ctx,ex,ey,100,H.color(o,'earth',C.tealDk));
      for(let i=-1;i<=1;i++)H.ellipse(ctx,ex,ey+i*42,Math.sqrt(10000-i*i*42*42),15,F.rgba(C.tealLt,0.25),false,2);
      H.ellipse(ctx,ex,ey,45,98,F.rgba(C.tealLt,0.35),false,2);
      const a=o.t*0.35;H.dot(ctx,ex+92*Math.cos(a),ey+92*Math.sin(a),7,C.amber);
      H.text(ctx,o,'Earth',ex,ey+12,{align:'center'});});
    })));
    window.EXPLAIN.parts.part(ctx,String("sun"),'region',()=> (H.item(ctx,o,1,3,140,ey,()=> {
      window.EXPLAIN.parts.leaf(ctx,String("glow"),'mark',()=> (F.glow(ctx,140,ey,105,C.amber,0.32)));H.dot(ctx,140,ey,64,H.color(o,'sun',C.amber));
      for(let i=0;i<12;i++){const a=i/12*F.TAU;H.path(ctx,[[140+74*Math.cos(a),ey+74*Math.sin(a)],[140+86*Math.cos(a),ey+86*Math.sin(a)]],C.amber,4);}
    })));
    window.EXPLAIN.parts.part(ctx,String("moon"),'region',()=> (H.item(ctx,o,2,3,mx,my,()=> {
      H.dot(ctx,mx,my,32,H.color(o,'moon',C.blueLt));
      [[-9,-8,6],[10,11,8],[13,-13,4]].forEach(([x,y,r])=>window.EXPLAIN.parts.part(ctx,String('item-'+(0+1)),'group',()=> (H.dot(ctx,mx+x,my+y,r,F.rgba(C.blue,0.4)))));
    })));
    H.call(ctx,o,'sun',[140,ey-64],[60,235],'Sun');
    H.call(ctx,o,'moon',[mx,my],[965,215],'Moon');
    // Tide-generating forces, relative to Earth's centre, point outward on
    // both sides along the lunar axis. No false inward far-side gravity arrow.
    const angle=neap?-Math.PI/2:0;
    for(const sign of [-1,1]) {
      const ux=Math.cos(angle)*sign,uy=Math.sin(angle)*sign;
      window.EXPLAIN.parts.part(ctx,String("tidal-force"),'region',()=> (H.item(ctx,o,2,3,ex,ey,p=>window.EXPLAIN.parts.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx,[[ex+112*ux,ey+112*uy],[ex+205*ux,ey+205*uy]],F.ease.out(p),{color:C.amber,width:5,head:13}))))));
    }
    H.call(ctx,o,'high',neap?[650,579]:[833,420],[930,585],'High water');
    H.call(ctx,o,'high',neap?[650,261]:[467,420],neap?[305,255]:[290,585],'High water');
    H.text(ctx,o,'Most coasts: two highs per lunar day (≈24 h 50 min).',60,642);
    H.note(ctx,o,'Tidal-force arrows; bulges exaggerated; local tides vary.');ctx.restore();
  }
  H.register('tides',{draw,radius});
})();
