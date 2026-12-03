/* EXPLAIN.earthquake.draw(ctx,V,{p,t,labels,highlight,alpha,
     mode:'fault'|'shadow',waveAge:0..1})
   Common states: _helpers.js. waveAge defaults to mod(t/4,1); schematic
   wavefronts, not a travel-time model. Highlights: fault, focus, epicentre,
   pWave, sWave, outerCore, shadow. P/S strips show particle oscillation.
   shadow: direct S-wave shadow starts at roughly 103 degrees from source;
   no direct S ray enters the liquid core. No converted phases modeled. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.earthKit, C=F.C;
  function particleStrip(ctx,o,isS,y) { return H.scope(ctx, isS ? "sWave" : "pWave", 'region', () => {
    const id=isS?'sWave':'pWave',col=isS?C.coral:C.amber;
    H.leaf(ctx, id, 'label', () => (H.label(ctx,o,id,isS?'S · transverse':'P · compressional',777,y-55)));
    H.scope(ctx, "particles", 'region', () => (H.part(ctx,o,isS?2:1,3,980,y,()=>{
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[770,y],[1195,y]],F.rgba(C.blueLt,0.35),2)));
      for(let i=0;i<17;i++) { H.scope(ctx, "detail-" + i, 'region', () => {
        const x=784+i*24,ph=i*0.65-o.t*3;
        H.leaf(ctx, "disk", 'region', () => (H.disk(ctx,x+(isS?0:9*Math.sin(ph)),y+(isS?20*Math.sin(ph):0),6,H.color(o,id,col))));
      }); }
    })));
    H.reference(ctx, id, 'edge', () => (H.flow(ctx,o,id,[[805,y+60],[1168,y+60]],{color:col,count:0})));
    H.leaf(ctx, id+'Direction', 'label', () => (H.label(ctx,o,id+'Direction','Wave travels →',985,y+110,{align:'center'})));
  }); }
  function fault(ctx,o) {
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Earthquakes · rupture and body waves')));
    H.scope(ctx, "fault", 'region', () => (H.part(ctx,o,0,3,370,440,()=>{
      H.leaf(ctx, "box", 'region', () => (H.box(ctx,55,287,631,329,C.tealDk)));
      for(let i=0;i<5;i++)H.scope(ctx, "detail-" + i, 'region', () => (H.line(ctx,[[70,325+i*52],[282+i*40,325+i*52]],C.teal,6)));
      for(let i=0;i<5;i++)H.scope(ctx, "detail-" + i, 'region', () => (H.line(ctx,[[300+i*40,344+i*48],[668,344+i*48]],C.blue,6)));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[55,287],[686,287]],C.tealLt,6)));
      H.reference(ctx, 'fault', 'edge', () => (H.line(ctx,[[260,287],[520,616]],H.color(o,'fault',C.coral),6)));
    })));
    const age=F.clamp(H.number(o.waveAge,F.mod(o.t/4,1)));
    H.scope(ctx, "wavefronts", 'region', () => (H.part(ctx,o,1,3,385,445,()=>{
      ctx.save();ctx.beginPath();ctx.rect(55,287,631,329);ctx.clip();
      for(let i=0;i<3;i++) {
        const u=F.clamp(age-i*0.13); if(u<=0)continue;
        ctx.strokeStyle=F.rgba(C.amber,0.7*(1-u));ctx.lineWidth=3;
        ctx.beginPath();ctx.arc(385,445,300*u,0,F.TAU);H.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
        ctx.strokeStyle=F.rgba(C.coral,0.65*(1-u));
        ctx.beginPath();ctx.arc(385,445,175*u,0,F.TAU);H.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
      }
      ctx.restore();
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[385,445],[385,287]],C.textDim,2,[7,7])));
      H.reference(ctx, 'focus', 'region', () => (H.disk(ctx,385,445,11,H.color(o,'focus',C.amber))));
      H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,385,445,42,C.amber,0.35)));
      H.reference(ctx, 'epicentre', 'region', () => (H.disk(ctx,385,287,10,H.color(o,'epicentre',C.tealLt))));
    })));
    H.reference(ctx, 'fault', 'label', () => (H.call(ctx,o,'fault','Fault',292,327,65,196)));
    H.reference(ctx, 'epicentre', 'label', () => (H.call(ctx,o,'epicentre','Epicentre',385,287,430,156,{sub:'Above the focus'})));
    H.reference(ctx, 'focus', 'label', () => (H.call(ctx,o,'focus','Focus (hypocentre)',385,445,74,546,{sub:'Rupture starts here'})));
    particleStrip(ctx,o,false,275);particleStrip(ctx,o,true,496);
    H.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Particle motion enlarged; P waves travel faster than S waves.')));
  }
  function shadow(ctx,o) {
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Why direct S waves have a shadow zone')));
    const x=367,y=365,r=225,core=r*3480/6371,inner=r*1221/6371;
    const point=(a,rr=r)=>[x+Math.sin(a)*rr,y-Math.cos(a)*rr];
    H.scope(ctx, "Earth", 'region', () => (H.part(ctx,o,0,3,x,y,()=>{
      H.reference(ctx, 'mantle', 'region', () => ((EX.parts.enabled(ctx)?(()=>{ctx.beginPath();ctx.arc(x,y,r,0,F.TAU);ctx.moveTo(x+core,y);ctx.arc(x,y,core,0,F.TAU);ctx.fillStyle=H.color(o,'mantle',C.tealDk);ctx.fill('evenodd');})():H.disk(ctx,x,y,r,H.color(o,'mantle',C.tealDk)))));
      H.reference(ctx, 'outerCore', 'region', () => ((EX.parts.enabled(ctx)?(()=>{ctx.beginPath();ctx.arc(x,y,core,0,F.TAU);ctx.moveTo(x+inner,y);ctx.arc(x,y,inner,0,F.TAU);ctx.fillStyle=H.color(o,'outerCore',C.blue);ctx.fill('evenodd');})():H.disk(ctx,x,y,core,H.color(o,'outerCore',C.blue)))));
      H.reference(ctx, 'innerCore', 'region', () => (H.disk(ctx,x,y,inner,C.amber)));
      // Coral surface arc: >103 degrees from the source in either direction.
      ctx.strokeStyle=H.color(o,'shadow',C.coral);ctx.lineWidth=12;
      ctx.beginPath();ctx.arc(x,y,r+10,(103-90)*Math.PI/180,(257-90)*Math.PI/180);H.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
      H.leaf(ctx, "disk", 'region', () => (H.disk(ctx,x,y-r,9,C.amber)));
    })));
    H.scope(ctx, "S-wave-paths", 'region', () => (H.part(ctx,o,1,3,x,y,()=>{
      // Illustrative paths remain outside the outer core, including the 103° rays.
      [-1,1].forEach(s=>H.scope(ctx, s < 0 ? "left" : "right", 'region', () => ([0.72,1.2,103*Math.PI/180].forEach((a,i)=>{ return H.scope(ctx, "S-ray-" + i, 'region', () => {
        const end=point(s*a),mid=point(s*a*0.5,178-i*15);
        H.reference(ctx, 'sWave', 'edge', () => (H.flow(ctx,o,'sWave',[[x,y-r],mid,end],{color:C.amber,smooth:false,count:2,speed:0.15})));
      }); }))));
      H.reference(ctx, 'sWave', 'edge', () => (H.flow(ctx,o,'sWave',[[x,y-r+15],[x,y-core-8]],{color:C.amber,count:1})));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x-9,y-core-7],[x+9,y-core+11]],C.coral,5)));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x+9,y-core-7],[x-9,y-core+11]],C.coral,5)));
    })));
    H.reference(ctx, 'source', 'label', () => (H.call(ctx,o,'source','Source',x,y-r,63,122)));
    H.reference(ctx, 'outerCore', 'label', () => (H.call(ctx,o,'outerCore','Liquid outer core',x+60,y,738,210,{sub:'No shear-wave propagation'})));
    H.reference(ctx, 'shadow', 'label', () => (H.call(ctx,o,'shadow','Direct S-wave shadow',...point(Math.PI,r+10),738,409,{sub:'Beyond ~103° from source',color:C.coral})));
    H.leaf(ctx, 'pWave', 'label', () => (H.label(ctx,o,'pWave','P waves cross liquids.',738,561)));
    H.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Schematic rays; converted phases and 3D structure omitted.')));
  }
  function draw(ctx,V,o={}) {
    o=H.options(o);if(!H.begin(ctx,V,o))return;
    if(o.mode==='shadow')shadow(ctx,o);else fault(ctx,o);
    ctx.restore();
  }
  H.register('earthquake',draw);
})();
