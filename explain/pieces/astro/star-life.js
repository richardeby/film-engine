/* EXPLAIN.starLife.draw(ctx,V,{p=1,t=0,labels=true,highlight,
     track:'sunlike'|'massive',stage=0..1,remnant:'both'|'neutronStar'|'blackHole'}).
   stage focuses a step (does not represent elapsed physical lifetime); absent
   stage cycles focus slowly with t. All stages build with p. Highlight accepts
   stage ids below. The two remnant arrows are ALTERNATIVES, never two remnants
   from one star. Seeded nebula/ejecta details; no physical mass threshold claim. */
(function () {
  'use strict';
  
  const F=window.FLAT,EX=window.EXPLAIN,K=EX.kit,Q=EX.parts,H=EX.astro,C=F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  const sunlike=[['nebula','Nebula','',135],['main','Main','sequence',365],['giant','Red giant','',600],['shell','Shed outer','layers',840],['dwarf','White dwarf','',1100]];
  const massive=[['nebula','Nebula','',125],['main','Main','sequence',360],['supergiant','Supergiant','',600],['supernova','Supernova','',835]];
  function icon(ctx,key,x,y,p,t,growth=1) { return H.scope(ctx, key, 'region', () => {
    H.scope(ctx, "stage", 'region', () => (H.pop(ctx,x,y,p,()=>{
      if(key==='nebula') {
        const rng=F.rng(19);
        H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,0,0,105,C.blue,.42)));H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,-18,-8,68,C.tealLt,.35)));
        for(let j=0;j<30;j++) { H.scope(ctx, "detail-" + j, 'region', () => {
          const a=rng()*F.TAU,r=rng()*57,rad=12+rng()*16;
          H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,Math.cos(a)*r+Math.sin(t*.5+j)*1.5,Math.sin(a)*r,rad*1.6,j%2?C.teal:C.blue,.16)));
        }); }
        H.leaf(ctx, "poly", 'region', () => (H.poly(ctx,[[-60,8],[-28,-6],[-4,4],[20,-12],[43,-10],[3,18],[-28,13]],C.ink,.32)));
        for(let j=0;j<18;j++){ H.scope(ctx, "particle-" + j, 'region', () => {const x=(rng()-.5)*95,y=(rng()-.5)*80;H.leaf(ctx, "circle", 'region', () => (H.circle(ctx,x,y,1.1+rng(),C.blueLt,.65)));if(j%6===0)H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,x,y,8,C.blueLt,.35)));}); }
      } else if(key==='shell') {
        for(let j=0;j<6;j++)H.scope(ctx, "ring-" + j, 'region', () => (H.ellipse(ctx,0,0,36+j*6,25+j*6,C.tealLt,3,.45-j*.055)));
        H.leaf(ctx, "radiant", 'region', () => (H.radiant(ctx,0,0,7,C.blueLt,1,t)));H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,0,0,70,C.teal,.15)));
      } else if(key==='supernova') {
        const rng=F.rng(24),pulse=.5+.5*Math.sin(t*1.2);
        for(let j=0;j<24;j++) { H.scope(ctx, "detail-" + j, 'region', () => {
          const a=j/24*F.TAU,l=45+rng()*30+3*pulse;
          H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[Math.cos(a)*24,Math.sin(a)*24],[Math.cos(a)*l,Math.sin(a)*l]],j%2?C.coral:C.amber,3,.7)));
        }); }
        H.leaf(ctx, "radiant", 'region', () => (H.radiant(ctx,0,0,18,C.amberCore,1,t)));H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,0,0,98,C.coral,.6)));
      } else if(key==='blackHole') {
        H.leaf(ctx, "circle", 'region', () => (H.circle(ctx,0,0,26,C.ink))); H.leaf(ctx, "ellipse", 'region', () => (H.ellipse(ctx,0,0,27,27,C.coral,2,.8)));
      } else if(key==='neutronStar') {
        H.leaf(ctx, "radiant", 'region', () => (H.radiant(ctx,0,0,12,C.blueLt,1,t)));
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[-6,22],[6,-22]],C.tealLt,2,.8)));
      } else {
        // not yet in EXPLAIN.kit: stellar radius/envelope/cooling artwork.
        const r=key==='dwarf'?F.lerp(24,10,growth):key==='giant'?F.lerp(32,66,growth):key==='supergiant'?76:F.lerp(24,32,growth);
        const color=key==='giant'||key==='supergiant'?C.coral:key==='dwarf'?F.mixHex(C.amber,C.blueLt,growth):C.amber;
        H.leaf(ctx, "radiant", 'region', () => (H.radiant(ctx,0,0,r,color,1,t)));
      }
    })));
  }); }
  function draw(ctx,V,o={}) {
    const s=H.begin(ctx,V,{...o,p:1,t:16});if(!s)return;
    const clock=Number.isFinite(o.stage)?16*K.unit(o.stage):K.number(o.t,{min:0,max:16});
    const big=o.track==='massive',list=big?massive:sunlike;
    const stops=[0,3.4,6.6,10,13.6];
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,s,big?'A massive star: possible life path':'A Sun-like star: life path','Stages shown together; sizes and lifetimes are NOT TO SCALE.')));
    H.leaf(ctx, "starfield", 'region', () => (H.starfield(ctx,[56,239,1168,205],pr(s.p || bd(s.p)),s.t,312,75)));
    // not yet in EXPLAIN.motion/kit: original concave arrowheads; draw fully from frame one.
    for(let i=0;i<list.length-1;i++)H.scope(ctx, "ray-" + i, 'region', () => (F.arrow(ctx,[[list[i][3]+82,355],[list[i+1][3]-85,355]],1,{color:C.tealLt,width:4,head:10})));
    list.forEach(([key,line1,line2,x],i)=>{ return H.scope(ctx, key, 'region', () => {
      const p=K.progress(s.p || bd(s.p),{...O.progress,i:i,n:list.length});icon(ctx,key,x,355,p,s.t,i?F.smooth(F.seg(clock,stops[i],stops[i]+1.1)):1);
      H.leaf(ctx, "text", 'label', () => (H.content(ctx,s,line1,x,505,p,{align:'center'})));if(line2)H.leaf(ctx, "text", 'label', () => (H.content(ctx,s,line2,x,547,p,{align:'center'})));
      if(i===list.length-1||K.hot(typeof s.highlight==='object'&&!Array.isArray(s.highlight)?{[key]:+!!s.highlight?.[key]}:s.highlight,{id:key}))H.leaf(ctx, "highlight", 'region', () => (H.highlight(ctx,x,355,key==='supergiant'?80:key==='giant'?70:78,p,s.t)));
    }); });
    H.reference(ctx, "main", 'label', () => (H.callout(ctx,s,{route:[[big?360:365,315],[big?360:365,230]],lx:250,ly:197,text:'Core hydrogen fusion',color:C.amber})));
    if(big) {
      const rem=['both','neutronStar','blackHole'].includes(o.remnant)?o.remnant:'both';
      [['neutronStar',245,'Neutron star',183],['blackHole',465,'Black hole',562]].forEach(([key,y,label,ly],i)=>{ return H.scope(ctx, key, 'region', () => {
        if(rem!=='both'&&rem!==key)return;
        const p=K.progress(s.p || bd(s.p),{...O.progress,i:4,n:5});
        H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx,[[910,355],[967,355],[1040,y]],F.ease.out(p),{color:C.tealLt,width:3,head:9})));
        icon(ctx,key,1110,y,p,s.t);H.leaf(ctx, "text", 'label', () => (H.content(ctx,s,label,1110,ly,p,{align:'center'})));
        if(K.hot(typeof s.highlight==='object'&&!Array.isArray(s.highlight)?{[key]:+!!s.highlight?.[key]}:s.highlight,{id:key}))H.leaf(ctx, "highlight", 'region', () => (H.highlight(ctx,1110,y,32,p,s.t)));
      }); });
      if(rem==='both')H.leaf(ctx, "OR", 'label', () => (H.content(ctx,s,'OR',1120,367,pr(s.p || bd(s.p)),{align:'center',color:C.coral})));
      H.leaf(ctx, "Remnant depends on the final core and mass loss.", 'label', () => (H.text(ctx,s,'Remnant depends on the final core and mass loss.',56,622)));
      H.leaf(ctx, "Simplified: some stars collapse without a bright supernova.", 'label', () => (H.text(ctx,s,'Simplified: some stars collapse without a bright supernova.',56,690,pr(s.p || bd(s.p)),{color:C.textDim})));
    } else {
      H.leaf(ctx, "Outer gas disperses, exposing the white-dwarf core.", 'label', () => (H.text(ctx,s,'Outer gas disperses, exposing the white-dwarf core.',56,620)));
      H.leaf(ctx, "Simplified: protostar and intermediate burning stages are omitted.", 'label', () => (H.text(ctx,s,'Simplified: protostar and intermediate burning stages are omitted.',56,690,pr(s.p || bd(s.p)),{color:C.textDim})));
    }
    for(let i=1;i<list.length;i++){
      const end=stops[i],start=i===1?1.2:stops[i-1]+1.2;
      EX.motion.mover(ctx,clock,{start,end,path:[[list[i-1][3],355],[list[i][3],355]]});
      EX.motion.arrival(ctx,F.seg(clock,end,end+.4),{x:list[i][3],y:355,r:i===2?74:80});
    }
    H.end(ctx);
  }
  K.register('starLife',{draw,tracks:{sunlike,massive}});
})();
