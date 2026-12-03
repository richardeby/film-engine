/* EXPLAIN.oceanWaves.draw(ctx,V,{mode:'deep'|'breaking',p:1,t:0,
   labels:true,highlight:'energy'|'particle'|'depth'|'crest'|'bottom',alpha:1}).
   Deep mode: right-travelling ideal wave and CLOSED orbital particle paths,
   with exp(-k*depth) attenuation. No net drift in this first-order teaching
   model. breaking is a stylized frozen breaker with moving foam and shallow
   elliptical motion, not a hydrodynamic simulation. particle(q,depth,t)
   exposes the deep model in local coordinates (mean surface y=280). */
(function () {
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.oceanHelpers,C=F.C;
  const K=F.TAU/600, OMEGA=1.2;
  function particle(q,depth,t) {
    const d=Math.max(0,H.num(depth,0)), a=42*Math.exp(-K*d), theta=K*q-OMEGA*H.num(t,0);
    return [q-a*Math.sin(theta),280+d-a*Math.cos(theta)];
  }
  function draw(ctx,V,options={}) {
    const o=H.options(options), breaking=o.mode==='breaking';if(!H.begin(ctx,V,o))return;
    H.title(ctx,o,breaking?'Waves · shoaling and breaking':'Waves carry energy; water moves in orbits');
    if(!breaking) {
      window.EXPLAIN.parts.part(ctx,String("water"),'region',()=> (H.item(ctx,o,0,1,640,430,()=> {
        const surf=Array.from({length:145},(_,i)=>particle(30+i*8.5,0,o.t));
        H.path(ctx,surf.concat([[1250,580],[30,580]]),F.rgba(C.blue,0.22),1,true,true);
        H.path(ctx,surf,C.tealLt,5);
      })));
      [40,130,230].forEach((d,row)=>window.EXPLAIN.parts.part(ctx,String('depth-'+d),'group',()=> ([220,500,790,1080].forEach((q,col)=>window.EXPLAIN.parts.part(ctx,String('particle-'+(col+1)),'group',()=> (H.item(ctx,o,row*4+col,12,q,280+d,()=> {
        const r=42*Math.exp(-K*d),a=particle(q,d,o.t);
        ctx.setLineDash([5,6]);H.ellipse(ctx,q,280+d,r,r,F.rgba(C.blueLt,0.45),false,2);ctx.setLineDash([]);
        H.dot(ctx,q,280+d,2,C.blueLt);H.dot(ctx,a[0],a[1],6,H.color(o,'particle',C.amber));
      })))))));
      window.EXPLAIN.parts.part(ctx,String("energy"),'region',()=> (H.item(ctx,o,0,1,640,200,p=>H.flow(ctx,[[120,210],[1160,210]],p,o.t,H.color(o,'energy',C.amber),{energy:true,width:5}))));
      H.call(ctx,o,'energy',[720,210],[60,155],'Wave energy travels');
      H.call(ctx,o,'particle',particle(220,40,o.t),[60,620],'Water moves in orbits');
      H.call(ctx,o,'depth',particle(1080,230,o.t),[775,620],'Orbits shrink with depth');
      H.note(ctx,o,'Ideal deep-water wave; small net drift is omitted.');
    } else {
      const bed=[[60,590],[560,590],[780,545],[960,440],[1135,325],[1220,305]];
      const crest=[[60,315],[180,345],[300,300],[420,340],[540,295],[650,345],[760,285],[860,345],[930,310],[975,230],[1020,200],[1070,211],[1090,240],[1072,263],[1045,260],[1035,241],[1053,234],[1062,248],[1065,282],[1135,325],[1220,305]];
      window.EXPLAIN.parts.leaf(ctx,String("breaking-wave"),'region',()=> (H.item(ctx,o,0,1,640,430,()=> {
        window.EXPLAIN.parts.fragment(ctx,'crest','region',null,()=>{ctx.beginPath();F.spline(ctx,crest);for(const a of bed.slice().reverse())ctx.lineTo(a[0],a[1]);ctx.closePath();ctx.fillStyle=F.rgba(C.blue,0.4);window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill()));
        ctx.beginPath();F.spline(ctx,crest);ctx.strokeStyle=H.color(o,'crest',C.tealLt);ctx.lineWidth=5;window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.stroke()));});
        window.EXPLAIN.parts.fragment(ctx,'bottom','region',null,()=> (H.path(ctx,bed.concat([[1220,610],[60,610]]),H.color(o,'bottom',C.tealDk),1,true,true)));
        window.EXPLAIN.parts.fragment(ctx,'bottom','region',null,()=> (H.path(ctx,bed,C.tealLt,4)));
        // Flatter near-bottom orbital paths. Mean position stays fixed.
        for(let i=0;i<3;i++) {
          const x=570+i*100,y=490-i*15,a=o.t*1.5+i;
          window.EXPLAIN.parts.fragment(ctx,'particle','region',null,()=> (H.ellipse(ctx,x,y,38,10,C.blueLt,false,2)));
          window.EXPLAIN.parts.fragment(ctx,'particle','region',null,()=> (H.dot(ctx,x+38*Math.cos(a),y+10*Math.sin(a),5,C.amber)));
        }
        for(let i=0;i<18;i++) {
          const u=F.mod(i/18+o.t*0.13,1);
          window.EXPLAIN.parts.fragment(ctx,'foam','region',null,()=> (H.dot(ctx,1050+u*78,270+u*51+Math.sin(i*2.7)*9,2+i%3,F.rgba(C.blueLt,0.75))));
        }
      })));
      window.EXPLAIN.parts.part(ctx,String("energy"),'region',()=> (H.item(ctx,o,1,3,650,210,p=>H.flow(ctx,[[300,215],[720,215]],p,o.t,C.amber,{energy:true}))));
      H.call(ctx,o,'crest',[1060,217],[855,150],'Crest topples');
      H.call(ctx,o,'particle',[670,475],[60,640],'Flatter particle orbits');
      H.call(ctx,o,'bottom',[998,415],[850,590],'Shallower water');
      H.text(ctx,o,'Waves slow; wavelength shortens.',60,140);
      H.note(ctx,o,'Schematic breaker snapshot; no scale or forecast.');
    }
    ctx.restore();
  }
  H.register('oceanWaves',{draw,particle,period:F.TAU/OMEGA,wavelength:600});
})();
