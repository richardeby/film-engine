/* EXPLAIN.circuits.draw(ctx,V,o): topology:'series'|'parallel' (series).
   voltage:12 V (positive), resistance:4 ohm, bulbResistance:8 ohm, closed:true.
   solve(o) -> equivalent,I,IR,IB,VR,VB,power. Ideal DC steady state.
   The bulb is modelled as a FIXED resistor; brightness is illustrative.
   p,t,labels,highlight:'battery'|'resistor'|'bulb'|'current',alpha.
   Amber markers show conventional current, blue markers show metal electrons;
   neither marker timing nor spacing measures drift speed or charge density. */
(function(){
  'use strict';
  
  const F=window.FLAT,EX=window.EXPLAIN,K=EX.kit,Q=EX.parts,H=EX.physics,C=F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  function solve(o={}){
    const voltage=K.number(o.voltage,O.n0),R=K.number(o.resistance,O.n1),B=K.number(o.bulbResistance,O.n2),parallel=o.topology==='parallel',closed=o.closed!==false;
    const equivalent=parallel?1/(1/R+1/B):R+B,I=closed?voltage/equivalent:0;
    const IR=parallel?(closed?voltage/R:0):I,IB=parallel?(closed?voltage/B:0):I;
    return {voltage,R,B,parallel,closed,equivalent,I,IR,IB,VR:IR*R,VB:IB*B,power:IB*IB*B};
  }
  function resistor(ctx,x,y,col){ return K.scope(ctx,{...O.region,id:"resistor"},() => {H.box(ctx,x-50,y-22,100,44,C.ink,9);H.box(ctx,x-47,y-19,94,38,col,7);for(let i=-1;i<=1;i++)K.scope(ctx,{...O.region,id:"detail-" + i},()=>H.line(ctx,[[x+i*20,y-17],[x+i*20,y+17]],C.tealDk,5));}); }
  function bulb(ctx,x,y,power,col){ return K.scope(ctx,O.bulb,() => {if(power>0)F.glow(ctx,x,y,75,C.amber,0.2+Math.min(power/30,0.5));H.dot(ctx,x,y,32,col);H.line(ctx,[[x-16,y-18],[x+16,y+18]],C.ink,3);H.line(ctx,[[x+16,y-18],[x-16,y+18]],C.ink,3);}); }
  function carriers(ctx,pts,t,rate,p){ return K.scope(ctx,{...O.region,id:"carriers"},() => {
    const P=F.poly(pts);
    for(let j=0;j<4;j++)for(const sign of [1,-1]){ K.scope(ctx,{...O.region,id:"particle-" + sign},() => {
      const q=F.at(P,F.mod(j/4+sign*t*rate,1)),offset=sign===1?-9:9;
      H.dot(ctx,q[0]-q[3]*offset,q[1]+q[2]*offset,5,sign===1?C.amber:C.blueLt);
    }); }
    const a=F.at(P,0.55),b=F.at(P,0.72);H.arrow(ctx,a,b,C.amber,p,3);
    const c=F.at(P,0.48),d=F.at(P,0.32);H.arrow(ctx,[c[0],c[1]+22],[d[0],d[1]+22],C.blueLt,p,3);
  }); }
  function draw(ctx,V,o={}){const clock=K.number(o.t,{min:0,max:16});o=K.state({...o,p:1});K.view(ctx,{view:V,scaleMax:100,alpha:o.alpha,
      skip:o.alpha<=0},()=>{
    const s=solve(o),l=180,r=730,top=245,bot=520,mid=390;
    K.scope(ctx,O.heading,() => (H.title(ctx,s.parallel?'Parallel circuit':'Series circuit',s.closed?'Closed switch • ideal steady DC':'Open switch • steady current is zero',o)));
    H.part(ctx,o,0,4,450,380,()=>{
      K.scope(ctx,{...O.route,id:"wires"},()=>H.line(ctx,[[l,355],[l,top],[285,top]],C.tealLt,5));
      K.scope(ctx,{...O.route,id:"wires"},()=>H.line(ctx,[[350,top],[r,top],[r,bot],[l,bot],[l,415]],C.tealLt,5));
      // Battery: long top plate is positive; external current leaves it.
      K.scope(ctx,O.battery,() => (H.line(ctx,[[l-32,370],[l+32,370]],H.color(o,'battery',C.blueLt),6)));
      K.scope(ctx,O.battery,()=>H.line(ctx,[[l-19,399],[l+19,399]],C.blueLt,6));
      K.scope(ctx,O.battery,()=>H.line(ctx,[[l,355],[l,370]],C.tealLt,5));K.scope(ctx,O.battery,()=>H.line(ctx,[[l,399],[l,415]],C.tealLt,5));
      K.scope(ctx,{...O.ref,id:"battery/positive"},() => (H.content(ctx,'+',118,371,o,{color:C.amber})));K.scope(ctx,{...O.ref,id:"battery/negative"},() => (H.content(ctx,'−',118,410,o,{color:C.blueLt})));
      K.scope(ctx,{...O.ref,id:"switch"},()=>H.dot(ctx,285,top,6,C.text));K.scope(ctx,{...O.ref,id:"switch"},()=>H.dot(ctx,350,top,6,C.text));
      K.scope(ctx,{...O.route,id:"switch"},()=>H.line(ctx,[[285,top],[350,s.closed?top:top-45]],C.blueLt,5));
      if(s.parallel){K.scope(ctx,{...O.route,id:"branch-wire"},()=>H.line(ctx,[[400,top],[400,mid],[r,mid]],C.tealLt,5));K.scope(ctx,{...O.region,id:"resistor"},() => (resistor(ctx,540,top,H.color(o,'resistor',C.teal))));K.scope(ctx,O.bulb,() => (bulb(ctx,540,mid,s.power,H.color(o,'bulb',C.amber))));K.scope(ctx,{...O.ref,id:"junction"},()=>H.dot(ctx,400,top,7,C.tealLt));K.scope(ctx,{...O.ref,id:"junction"},()=>H.dot(ctx,r,mid,7,C.tealLt));}
      else{K.scope(ctx,{...O.region,id:"resistor"},() => (resistor(ctx,470,top,H.color(o,'resistor',C.teal))));K.scope(ctx,O.bulb,() => (bulb(ctx,r,mid,s.power,H.color(o,'bulb',C.amber))));}
    });
    if(s.closed&&s.I>0)K.scope(ctx,{...O.region,id:"current"},() => (H.part(ctx,o,2,4,450,520,()=>{
      // Carriers only on uninterrupted wire segments; none inside the battery/load.
      carriers(ctx,[[r,bot],[l,bot],[l,430]],16,0.12,K.progress(pr(o.p || bd(o.p)),{spread:.45}));
      if(s.parallel){carriers(ctx,[[405,top],[460,top]],16,0.08,K.progress(pr(o.p || bd(o.p)),{spread:.45}));carriers(ctx,[[405,mid],[480,mid]],16,0.08*s.IB/s.IR,K.progress(pr(o.p || bd(o.p)),{spread:.45}));}
    })));
    // The steady current is already established. One charge traces the same
    // series loop three times; arrival at the bulb marks energy delivery, not
    // a switching transient. Retained blue/amber wire marks stay stationary.
    if(s.closed&&s.I>0&&!s.parallel){
      for(let round=0;round<3;round++){
        const start=1.1+round*4.5;
        EX.motion.mover(ctx,clock,{start,end:start+2.5,ease:'linear',
          path:[[l,355],[l,top],[470,top],[r,top],[r,mid]]});
        EX.motion.arrival(ctx,F.seg(clock,start+2.5,start+3),{x:r,y:mid,r:37});
        EX.motion.mover(ctx,clock,{start:start+3,end:start+4.2,ease:'linear',
          path:[[r,mid],[r,bot],[l,bot],[l,415]]});
      }
    }
    K.scope(ctx,{...O.ref,id:'resistor'},() => (H.call(ctx,o,`${H.fmt(s.R)} Ω resistor`,s.parallel?540:470,top,410,175,{name:'resistor'})));
    K.scope(ctx,{...O.ref,id:'switch'},() => (H.call(ctx,o,'switch',285,top,100,175,{color:C.blueLt})));
    K.scope(ctx,{...O.ref,id:'battery'},() => (H.call(ctx,o,'battery',l,385,70,600,{name:'battery',color:C.blueLt})));
    K.scope(ctx,{...O.ref,id:'bulb'},() => (H.call(ctx,o,`${H.fmt(s.B)} Ω bulb`,s.parallel?540:r,mid,430,600,{color:C.amber,name:'bulb'})));
    K.scope(ctx,{...O.ref,id:"battery/voltage"},() => (H.content(ctx,`${H.fmt(s.voltage)} V`,70,470,o)));
    K.scope(ctx,{...O.ref,id:"Ohms-law"},() => (H.text(ctx,'V = IR',875,210,o,{size:44})));
    K.scope(ctx,{...O.ref,id:"equivalent-resistance"},() => (H.text(ctx,`R eq = ${H.fmt(s.equivalent,2)} Ω`,875,280,o)));
    K.scope(ctx,{...O.ref,id:"current/reading"},() => (H.text(ctx,`I total = ${H.fmt(s.I,2)} A`,875,335,o)));
    K.scope(ctx,{...O.ref,id:"resistor/current"},() => (H.text(ctx,`I resistor = ${H.fmt(s.IR,2)} A`,875,390,o)));
    K.scope(ctx,{...O.ref,id:"bulb/current"},() => (H.text(ctx,`I bulb = ${H.fmt(s.IB,2)} A`,875,445,o)));
    K.scope(ctx,{...O.ref,id:"bulb/voltage"},() => (H.text(ctx,`V bulb = ${H.fmt(s.VB)} V`,875,500,o)));
    K.scope(ctx,{...O.route,id:'current'},() => (H.arrow(ctx,[875,550],[930,550],H.color(o,'current',C.amber),K.progress(pr(o.p || bd(o.p)),{spread:.45}))));K.scope(ctx,{...O.ref,id:"current/conventional"},() => (H.content(ctx,'conventional I',955,562,o,{color:C.amber})));
    K.scope(ctx,O.arrow,() => (H.arrow(ctx,[930,600],[875,600],C.blueLt,K.progress(pr(o.p || bd(o.p)),{spread:.45}))));K.scope(ctx,{...O.ref,id:"current/electrons"},() => (H.content(ctx,'electrons',955,612,o,{color:C.blueLt})));
    K.scope(ctx,{...O.label,id:"Fixed-resistance bulb • electron flow shown only in metal wires."},() => (H.note(ctx,'Fixed-resistance bulb • electron flow shown only in metal wires.',o)));
  });}
  K.register('circuits',{draw,solve});
})();
