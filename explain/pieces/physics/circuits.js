/* EXPLAIN.circuits.draw(ctx,V,o): topology:'series'|'parallel' (series).
   voltage:12 V (positive), resistance:4 ohm, bulbResistance:8 ohm, closed:true.
   solve(o) -> equivalent,I,IR,IB,VR,VB,power. Ideal DC steady state.
   The bulb is modelled as a FIXED resistor; brightness is illustrative.
   p,t,labels,highlight:'battery'|'resistor'|'bulb'|'current',alpha.
   Amber markers show conventional current, blue markers show metal electrons;
   neither marker timing nor spacing measures drift speed or charge density. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.physics,C=F.C;
  function solve(o={}){
    const voltage=H.range(o.voltage,12,0,100),R=H.range(o.resistance,4,0.1,1000),B=H.range(o.bulbResistance,8,0.1,1000),parallel=o.topology==='parallel',closed=o.closed!==false;
    const equivalent=parallel?1/(1/R+1/B):R+B,I=closed?voltage/equivalent:0;
    const IR=parallel?(closed?voltage/R:0):I,IB=parallel?(closed?voltage/B:0):I;
    return {voltage,R,B,parallel,closed,equivalent,I,IR,IB,VR:IR*R,VB:IB*B,power:IB*IB*B};
  }
  function resistor(ctx,x,y,col){ return H.scope(ctx, "resistor", 'region', () => {H.leaf(ctx, "box", 'region', () => (H.box(ctx,x-50,y-22,100,44,C.ink,9)));H.leaf(ctx, "box", 'region', () => (H.box(ctx,x-47,y-19,94,38,col,7)));for(let i=-1;i<=1;i++)H.scope(ctx, "detail-" + i, 'region', () => (H.line(ctx,[[x+i*20,y-17],[x+i*20,y+17]],C.tealDk,5)));}); }
  function bulb(ctx,x,y,power,col){ return H.scope(ctx, "bulb", 'region', () => {if(power>0)H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,x,y,75,C.amber,0.2+Math.min(power/30,0.5))));H.leaf(ctx, "dot", 'region', () => (H.dot(ctx,x,y,32,col)));H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x-16,y-18],[x+16,y+18]],C.ink,3)));H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x+16,y-18],[x-16,y+18]],C.ink,3)));}); }
  function carriers(ctx,pts,t,rate,p){ return H.scope(ctx, "carriers", 'region', () => {
    const P=F.poly(pts);
    for(let j=0;j<4;j++)for(const sign of [1,-1]){ H.scope(ctx, "particle-" + sign, 'region', () => {
      const q=F.at(P,F.mod(j/4+sign*t*rate,1)),offset=sign===1?-9:9;
      H.leaf(ctx, "dot", 'region', () => (H.dot(ctx,q[0]-q[3]*offset,q[1]+q[2]*offset,5,sign===1?C.amber:C.blueLt)));
    }); }
    const a=F.at(P,0.55),b=F.at(P,0.72);H.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,a,b,C.amber,p,3)));
    const c=F.at(P,0.48),d=F.at(P,0.32);H.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[c[0],c[1]+22],[d[0],d[1]+22],C.blueLt,p,3)));
  }); }
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    const s=solve(o),l=180,r=730,top=245,bot=520,mid=390;
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,s.parallel?'Parallel circuit':'Series circuit',s.closed?'Closed switch • ideal steady DC':'Open switch • steady current is zero',o)));
    H.part(ctx,o,0,4,450,380,()=>{
      H.reference(ctx, "wires", 'edge', () => (H.line(ctx,[[l,355],[l,top],[285,top]],C.tealLt,5)));
      H.reference(ctx, "wires", 'edge', () => (H.line(ctx,[[350,top],[r,top],[r,bot],[l,bot],[l,415]],C.tealLt,5)));
      // Battery: long top plate is positive; external current leaves it.
      H.reference(ctx, "battery", 'edge', () => (H.line(ctx,[[l-32,370],[l+32,370]],H.color(o,'battery',C.blueLt),6)));
      H.reference(ctx, "battery", 'edge', () => (H.line(ctx,[[l-19,399],[l+19,399]],C.blueLt,6)));
      H.reference(ctx, "battery", 'edge', () => (H.line(ctx,[[l,355],[l,370]],C.tealLt,5)));H.reference(ctx, "battery", 'edge', () => (H.line(ctx,[[l,399],[l,415]],C.tealLt,5)));
      H.reference(ctx, "battery/positive", 'label', () => (H.content(ctx,'+',118,371,o,{color:C.amber})));H.reference(ctx, "battery/negative", 'label', () => (H.content(ctx,'−',118,410,o,{color:C.blueLt})));
      H.reference(ctx, "switch", 'region', () => (H.dot(ctx,285,top,6,C.text)));H.reference(ctx, "switch", 'region', () => (H.dot(ctx,350,top,6,C.text)));
      H.reference(ctx, "switch", 'edge', () => (H.line(ctx,[[285,top],[350,s.closed?top:top-45]],C.blueLt,5)));
      if(s.parallel){H.reference(ctx, "branch-wire", 'edge', () => (H.line(ctx,[[400,top],[400,mid],[r,mid]],C.tealLt,5)));H.scope(ctx, "resistor", 'region', () => (resistor(ctx,540,top,H.color(o,'resistor',C.teal))));H.scope(ctx, "bulb", 'region', () => (bulb(ctx,540,mid,s.power,H.color(o,'bulb',C.amber))));H.reference(ctx, "junction", 'region', () => (H.dot(ctx,400,top,7)));H.reference(ctx, "junction", 'region', () => (H.dot(ctx,r,mid,7)));}
      else{H.scope(ctx, "resistor", 'region', () => (resistor(ctx,470,top,H.color(o,'resistor',C.teal))));H.scope(ctx, "bulb", 'region', () => (bulb(ctx,r,mid,s.power,H.color(o,'bulb',C.amber))));}
    });
    if(s.closed&&s.I>0)H.scope(ctx, "current", 'region', () => (H.part(ctx,o,2,4,450,520,()=>{
      // Carriers only on uninterrupted wire segments; none inside the battery/load.
      carriers(ctx,[[r,bot],[l,bot],[l,430]],H.time(o),0.12,window.EXPLAIN.parts.progress(H.p(o)));
      if(s.parallel){carriers(ctx,[[405,top],[460,top]],H.time(o),0.08,window.EXPLAIN.parts.progress(H.p(o)));carriers(ctx,[[405,mid],[480,mid]],H.time(o),0.08*s.IB/s.IR,window.EXPLAIN.parts.progress(H.p(o)));}
    })));
    H.reference(ctx, 'resistor', 'label', () => (H.call(ctx,o,`${H.fmt(s.R)} Ω resistor`,s.parallel?540:470,top,410,175,{name:'resistor'})));
    H.reference(ctx, 'switch', 'label', () => (H.call(ctx,o,'switch',285,top,100,175,{color:C.blueLt})));
    H.reference(ctx, 'battery', 'label', () => (H.call(ctx,o,'battery',l,385,70,600,{name:'battery',color:C.blueLt})));
    H.reference(ctx, 'bulb', 'label', () => (H.call(ctx,o,`${H.fmt(s.B)} Ω bulb`,s.parallel?540:r,mid,430,600,{color:C.amber,name:'bulb'})));
    H.reference(ctx, "battery/voltage", 'label', () => (H.content(ctx,`${H.fmt(s.voltage)} V`,70,470,o)));
    H.reference(ctx, "Ohms-law", 'label', () => (H.text(ctx,'V = IR',875,210,o,{size:44})));
    H.reference(ctx, "equivalent-resistance", 'label', () => (H.text(ctx,`R eq = ${H.fmt(s.equivalent,2)} Ω`,875,280,o)));
    H.reference(ctx, "current/reading", 'label', () => (H.text(ctx,`I total = ${H.fmt(s.I,2)} A`,875,335,o)));
    H.reference(ctx, "resistor/current", 'label', () => (H.text(ctx,`I resistor = ${H.fmt(s.IR,2)} A`,875,390,o)));
    H.reference(ctx, "bulb/current", 'label', () => (H.text(ctx,`I bulb = ${H.fmt(s.IB,2)} A`,875,445,o)));
    H.reference(ctx, "bulb/voltage", 'label', () => (H.text(ctx,`V bulb = ${H.fmt(s.VB)} V`,875,500,o)));
    H.reference(ctx, 'current', 'edge', () => (H.arrow(ctx,[875,550],[930,550],H.color(o,'current',C.amber),window.EXPLAIN.parts.progress(H.p(o)))));H.reference(ctx, "current/conventional", 'label', () => (H.content(ctx,'conventional I',955,562,o,{color:C.amber})));
    H.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[930,600],[875,600],C.blueLt,window.EXPLAIN.parts.progress(H.p(o)))));H.reference(ctx, "current/electrons", 'label', () => (H.content(ctx,'electrons',955,612,o,{color:C.blueLt})));
    H.leaf(ctx, "Fixed-resistance bulb • electron flow shown only in metal wires.", 'label', () => (H.note(ctx,'Fixed-resistance bulb • electron flow shown only in metal wires.',o)));
  });}
  H.register('circuits',{draw,solve});
})();
