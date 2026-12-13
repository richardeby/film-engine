/* EXPLAIN.earthquake.draw(ctx,V,{p,t,labels,highlight,alpha,
     mode:'fault'|'shadow',waveAge:0..1})
   Common states: _helpers.js. waveAge defaults to mod(t/4,1); schematic
   wavefronts, not a travel-time model. Highlights: fault, focus, epicentre,
   pWave, sWave, outerCore, shadow. P/S strips show particle oscillation.
   shadow: direct S-wave shadow starts at roughly 103 degrees from source;
   no direct S ray enters the liquid core. No converted phases modeled. */
(function () {
  'use strict';
  
  const F=window.FLAT, EX=window.EXPLAIN,K=EX.kit,Q=EX.parts, H=EX.earthKit, C=F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  function particleStrip(ctx,o,isS,y) { return K.scope(ctx,{...O.region,id:isS ? "sWave" : "pWave"},() => {
    const id=isS?'sWave':'pWave',col=isS?C.coral:C.amber;
    K.scope(ctx,{...O.label,id:id},() => (H.label(ctx,o,id,isS?'S · transverse':'P · compressional',777,y-55)));
    K.scope(ctx,{...O.region,id:"particles"},() => (H.part(ctx,o,isS?2:1,3,980,y,()=>{
      H.line(ctx,[[770,y],[1195,y]],F.rgba(C.blueLt,0.35),2);
      for(let i=0;i<17;i++) { K.scope(ctx,{...O.region,id:"detail-" + i},() => {
        const x=784+i*24,ph=i*0.65-o.t*3;
        H.disk(ctx,x+(isS?0:9*Math.sin(ph)),y+(isS?20*Math.sin(ph):0),6,H.color(o,id,col));
      }); }
    })));
    K.scope(ctx,{...O.route,id:id},() => (H.flow(ctx,o,id,[[805,y+60],[1168,y+60]],{color:col,count:0})));
    K.scope(ctx,{...O.label,id:id+'Direction'},() => (H.label(ctx,o,id+'Direction','Wave travels →',985,y+110,{align:'center'})));
  }); }
  function fault(ctx,o) {
    K.scope(ctx,O.heading,() => (H.title(ctx,o,'Earthquakes · rupture and body waves')));
    K.scope(ctx,{...O.region,id:"fault"},() => (H.part(ctx,o,0,3,370,440,()=>{
      H.box(ctx,55,287,631,329,C.tealDk);
      for(let i=0;i<5;i++)K.scope(ctx,{...O.region,id:"detail-" + i},() => (H.line(ctx,[[70,325+i*52],[282+i*40,325+i*52]],C.teal,6)));
      for(let i=0;i<5;i++)K.scope(ctx,{...O.region,id:"detail-" + i},() => (H.line(ctx,[[300+i*40,344+i*48],[668,344+i*48]],C.blue,6)));
      H.line(ctx,[[55,287],[686,287]],C.tealLt,6);
      K.scope(ctx,{...O.route,id:'fault'},() => (H.line(ctx,[[260,287],[520,616]],H.color(o,'fault',C.coral),6)));
    })));
    const age=F.clamp(K.number(o.waveAge,{fallback:F.mod(o.t/4,1)}));
    K.scope(ctx,{...O.region,id:"wavefronts"},() => (H.part(ctx,o,1,3,385,445,()=>{
      ctx.save();ctx.beginPath();ctx.rect(55,287,631,329);ctx.clip();
      for(let i=0;i<3;i++) {
        const u=F.clamp(age-i*0.13); if(u<=0)continue;
        ctx.strokeStyle=F.rgba(C.amber,0.7*(1-u));ctx.lineWidth=3;
        ctx.beginPath();ctx.arc(385,445,300*u,0,F.TAU);ctx.stroke();
        ctx.strokeStyle=F.rgba(C.coral,0.65*(1-u));
        ctx.beginPath();ctx.arc(385,445,175*u,0,F.TAU);ctx.stroke();
      }
      ctx.restore();
      H.line(ctx,[[385,445],[385,287]],C.textDim,2,[7,7]);
      K.scope(ctx,{...O.ref,id:'focus'},() => (H.disk(ctx,385,445,11,H.color(o,'focus',C.amber))));
      F.glow(ctx,385,445,42,C.amber,0.35);
      K.scope(ctx,{...O.ref,id:'epicentre'},() => (H.disk(ctx,385,287,10,H.color(o,'epicentre',C.tealLt))));
    })));
    K.scope(ctx,{...O.ref,id:'fault'},() => (H.call(ctx,o,'fault','Fault',292,327,65,196)));
    K.scope(ctx,{...O.ref,id:'epicentre'},() => (H.call(ctx,o,'epicentre','Epicentre',385,287,430,156,{sub:'Above the focus'})));
    K.scope(ctx,{...O.ref,id:'focus'},() => (H.call(ctx,o,'focus','Focus (hypocentre)',385,445,74,546,{sub:'Rupture starts here'})));
    particleStrip(ctx,o,false,275);particleStrip(ctx,o,true,496);
    K.scope(ctx,O.note,() => (H.note(ctx,o,'Particle motion enlarged; P waves travel faster than S waves.')));
  }
  function shadow(ctx,o) {
    K.scope(ctx,O.heading,() => (H.title(ctx,o,'Why direct S waves have a shadow zone')));
    const x=367,y=365,r=225,core=r*3480/6371,inner=r*1221/6371;
    const point=(a,rr=r)=>[x+Math.sin(a)*rr,y-Math.cos(a)*rr];
    K.scope(ctx,{...O.region,id:"Earth"},() => (H.part(ctx,o,0,3,x,y,()=>{
      K.scope(ctx,{...O.ref,id:'mantle'},() => ((Q.enabled(ctx)?(()=>{ctx.beginPath();ctx.arc(x,y,r,0,F.TAU);ctx.moveTo(x+core,y);ctx.arc(x,y,core,0,F.TAU);ctx.fillStyle=H.color(o,'mantle',C.tealDk);ctx.fill('evenodd');})():H.disk(ctx,x,y,r,H.color(o,'mantle',C.tealDk)))));
      K.scope(ctx,{...O.ref,id:'outerCore'},() => ((Q.enabled(ctx)?(()=>{ctx.beginPath();ctx.arc(x,y,core,0,F.TAU);ctx.moveTo(x+inner,y);ctx.arc(x,y,inner,0,F.TAU);ctx.fillStyle=H.color(o,'outerCore',C.blue);ctx.fill('evenodd');})():H.disk(ctx,x,y,core,H.color(o,'outerCore',C.blue)))));
      K.scope(ctx,{...O.ref,id:'innerCore'},() => (H.disk(ctx,x,y,inner,C.amber)));
      // Coral surface arc: >103 degrees from the source in either direction.
      ctx.strokeStyle=H.color(o,'shadow',C.coral);ctx.lineWidth=12;
      ctx.beginPath();ctx.arc(x,y,r+10,(103-90)*Math.PI/180,(257-90)*Math.PI/180);ctx.stroke();
      H.disk(ctx,x,y-r,9,C.amber);
    })));
    K.scope(ctx,{...O.region,id:"S-wave-paths"},() => (H.part(ctx,o,1,3,x,y,()=>{
      // Illustrative paths remain outside the outer core, including the 103° rays.
      [-1,1].forEach(s=>K.scope(ctx,{...O.region,id:s < 0 ? "left" : "right"},() => ([0.72,1.2,103*Math.PI/180].forEach((a,i)=>{ return K.scope(ctx,{...O.region,id:"S-ray-" + i},() => {
        const end=point(s*a),mid=point(s*a*0.5,178-i*15);
        K.scope(ctx,{...O.route,id:'sWave'},() => (H.flow(ctx,o,'sWave',[[x,y-r],mid,end],{color:C.amber,smooth:false,count:2,speed:0.15})));
      }); }))));
      K.scope(ctx,{...O.route,id:'sWave'},() => (H.flow(ctx,o,'sWave',[[x,y-r+15],[x,y-core-8]],{color:C.amber,count:1})));
      H.line(ctx,[[x-9,y-core-7],[x+9,y-core+11]],C.coral,5);
      H.line(ctx,[[x+9,y-core-7],[x-9,y-core+11]],C.coral,5);
    })));
    K.scope(ctx,{...O.ref,id:'source'},() => (H.call(ctx,o,'source','Source',x,y-r,63,122)));
    K.scope(ctx,{...O.ref,id:'outerCore'},() => (H.call(ctx,o,'outerCore','Liquid outer core',x+60,y,738,210,{sub:'No shear-wave propagation'})));
    K.scope(ctx,{...O.ref,id:'shadow'},() => (H.call(ctx,o,'shadow','Direct S-wave shadow',...point(Math.PI,r+10),738,409,{sub:'Beyond ~103° from source',color:C.coral})));
    K.scope(ctx,{...O.label,id:'pWave'},() => (H.label(ctx,o,'pWave','P waves cross liquids.',738,561)));
    K.scope(ctx,O.note,() => (H.note(ctx,o,'Schematic rays; converted phases and 3D structure omitted.')));
  }
  function draw(ctx,V,o={}) {
    o=K.state({...o,p:pr(o.p || bd(o.p))});return K.view(ctx,{view:V,alpha:o.alpha,skip:pr(o.p || bd(o.p))<=0||o.alpha<=0},()=>{
    if(o.mode==='shadow')shadow(ctx,o);else fault(ctx,o);
    });
  }
  K.register('earthquake',{draw:draw});
})();
