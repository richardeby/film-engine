/* EXPLAIN.dna.draw(ctx,V,{p=1,t=0,alpha=1,labels=true,highlight,
   sequence:'ATGCCGTA',turn:t*0.45,unzip:0..1}). sequence is the top strand,
   5'->3' left to right (4..12 A/C/G/T bases; invalid input uses the default).
   turn is radians; an explicit turn freezes rotation. Unzipping starts at the
   right end, separates paired bases but never breaks either backbone.
   EXPLAIN.dna.model(o) returns strand positions and complementary bases.
   Highlights: backbone,bases,unzip. Schematic projection, not molecular scale. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, B=EX.bio, C=F.C,K=EX.kit;
  const complement={A:'T',T:'A',C:'G',G:'C'};
  const colors={A:C.amber,T:C.blueLt,C:C.tealLt,G:C.coral};
  function sequence(value) {
    const s=typeof value==='string'?value.toUpperCase().replace(/\s/g,''):'';
    return /^[ACGT]{4,12}$/.test(s)?s:'ATGCCGTA';
  }
  function model(o={}) {
    const seq=sequence(o.sequence), t=B.number(o.t,0), turn=B.number(o.turn,t*0.45), unzip=K.unit(o.unzip,0);
    return Array.from(seq,(base,i)=>{
      const u=i/(seq.length-1), a=u*Math.PI*3+turn;
      const open=F.smooth(F.clamp((unzip-(1-u)*0.8)/0.2));
      const y=F.lerp(Math.sin(a)*93,-155,open);
      return {x:F.lerp(-365,365,u),y,z:Math.cos(a)*(1-open),open,base,mate:complement[base]};
    });
  }
  function draw(ctx,V,o) {
    o=B.state(o); const clock=F.clamp(o.t,0,16);
    // Keep the complete helix at its original 16-second pose. Three readings
    // of a template base produce its complement; this is not replication.
    o={...o,p:1,t:16,turn:B.number(o.turn,7.2)};
    if (!o.alpha) return;
    const rows=model(o); B.begin(ctx,V,o);
    const pairs=rows.filter(r=>Math.abs(r.y)>60&&r.open===0).filter((r,i)=>i===1||i===2||i===3);
    // Rungs behind backbones; the half at the viewer's side is drawn last.
    rows.forEach((r,i)=>window.EXPLAIN.parts.items(ctx, String('bases'), 'region', i, () => (B.part(ctx,o,i,rows.length,r.x,0,()=>{
      const y0=r.y,y1=-r.y;
      const halves=[{y:y0,b:r.base},{y:y1,b:r.mate,mate:true}];
      if(r.z<0) halves.reverse();
      for(const h of halves) { const _partToken2 = window.EXPLAIN.parts.begin(ctx, String('bases'), 'group'); try {
        const sign=h.y<0?-1:1, tip=F.lerp(0,h.y-sign*35,r.open);
        EX.parts.semantic(ctx,"bases",()=>window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => {
          const index=pairs.indexOf(r),start=1.4+index*4.4;
          const growth=h.mate&&index>=0?F.smooth(F.seg(clock,start+2.4,start+3.4)):1;
          // Guanine is already coral, so its native highlight needs contrast.
          const color=h.b==='G'?F.mixHex(colors[h.b],C.amber,0.8*B.hot(o,'bases')):B.color(o,'bases',colors[h.b]);
          // The full rung is a quiet scaffold from frame one. The returning
          // complementary base causes its own half to fill from the join.
          if(growth<1)B.line(ctx,[[r.x,h.y],[r.x,tip]],F.rgba(color,.28),8);
          if(growth>0)B.line(ctx,[[r.x,F.lerp(tip,h.y,growth)],[r.x,tip]],color,8);
        }));
        if (Math.abs(y0)>52) window.EXPLAIN.parts.leaf(ctx, "label-h-b", 'label', () => (B.text(ctx,h.b,r.x+22,h.y*0.65+12,colors[h.b],36)));
      } finally { window.EXPLAIN.parts.end(_partToken2); } }
      if(r.open>0 && r.open<1) {
        ctx.save(); ctx.setLineDash([3,6]);
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[r.x,y0+35],[r.x,y1-35]],F.rgba(C.textDim,1-r.open),2))); ctx.restore();
      }
    }))));
    for(const side of [-1,1]) window.EXPLAIN.parts.items(ctx, String('backbone'), 'region', 0, () => (B.part(ctx,o,0,rows.length,0,0,()=>{
      const path=rows.map(r=>[r.x,r.y*side]);
      const built=F.sub(F.poly(F.sample(path,false,12)),0,F.ease.out(o.p));
      EX.parts.semantic(ctx,"backbone",()=>(window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,built,B.color(o,'backbone',side===1?C.teal:C.blue),7)))));
      rows.forEach((r,i)=>window.EXPLAIN.parts.items(ctx, String('region-9'), 'region', i, () => (B.part(ctx,o,i,rows.length,r.x,r.y*side,()=>{
        window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,r.x,r.y*side,8,8,C.tealLt))); // sugar symbol
        if(i<rows.length-1) {
          const next=rows[i+1];
          // Phosphate lies on the actual spline midway in this x interval.
          const sampled=F.sample([path[Math.max(0,i-1)],path[i],path[i+1],path[Math.min(rows.length-1,i+2)]],false,12);
          const mid=sampled[18] || [(r.x+next.x)/2,(r.y+next.y)*side/2];
          window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,mid[0],mid[1],5,5,C.blueLt)));
        }
      }))));
    })));
     {
      const first=rows[0],last=rows[rows.length-1];
      const endY=(y,side)=>(Math.abs(y)>28?y:(y>0?32:-32))*side+12;
      window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (B.text(ctx,"5'",first.x-47,endY(first.y,1)))); window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (B.text(ctx,"3'",last.x+47,endY(last.y,1))));
      window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (B.text(ctx,"3'",first.x-47,endY(first.y,-1)))); window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (B.text(ctx,"5'",last.x+47,endY(last.y,-1))));
      if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-a-pairs-with-t", 'label', () => (B.text(ctx,'A pairs with T',-225,235,C.text,36)));
      if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-c-pairs-with-g", 'label', () => (B.text(ctx,'C pairs with G',225,235,C.text,36)));
    }
    pairs.forEach((r,i)=>{
      const start=1.4+i*4.4,x=r.x-34,from=[x,r.y*.65],to=[x,-r.y*.65];
      ctx.save();ctx.font=F.font(36,600);const width=ctx.measureText(r.mate).width+24;ctx.restore();
      EX.motion.mover(ctx,clock,{start,end:start+3.4,
        alpha:1-F.smooth(F.seg(clock,start+3.15,start+3.4)),sample:t=>{
        const move=F.smooth(F.seg(t,start+.6,start+2.4));
        return {point:EX.motion.moverPoint([from,[x,0],to],move),
          label:t<start+.6?null:r.mate,
          width:F.lerp(28,width,F.smooth(F.seg(t,start+.6,start+.9))),
          height:F.lerp(28,46,F.smooth(F.seg(t,start+.6,start+.9))),
          scale:F.smooth(F.seg(t,start,start+.25))*(1-F.smooth(F.seg(t,start+3.1,start+3.4))),
          textAlpha:F.smooth(F.seg(t,start+.6,start+.9))*(1-F.smooth(F.seg(t,start+2.9,start+3.1)))};
      }});
      EX.motion.arrival(ctx,F.seg(clock,start+.6,start+.95),{x:r.x,y:r.y*.65,r:22});
      EX.motion.arrival(ctx,F.seg(clock,start+2.4,start+2.85),{x:r.x,y:-r.y*.65,r:22});
    });
    ctx.restore();
    const opened=K.unit(o.unzip,0)>0, first=rows[0], last=rows[rows.length-1];
    const paired=rows.find(r=>r.open<0.05);
    B.labels(ctx,V,o,[['backbone','Sugar-phosphate',first.x,-Math.abs(first.y),-590,-205,'right','backbone'],
      ...(opened?(paired?[['bases','Paired bases',paired.x,0,-590,150,'right',null,[[-390,0],[-390,95],[-350,130],[-350,164]]]]:[]):
        [['bases','Paired bases',last.x,0,590,-205,'left',null,[[455,0],[455,-175]]]]),
      ...(opened?[['unzip','Strands separate',last.x,last.y,590,-205]]:[])]);
  }
  K.register('dna',{draw,model,complement,sequence,colors});
})();
