/* EXPLAIN.audioMix.draw(ctx,V,{p,t,alpha,labels,highlight,
   tracks:[{id:'bass',name:'Bass',level:-6,pan:-.6}, ...]}).
   Up to three mono channels, stable unique IDs (invalid/duplicate IDs get slot-N).
   level clamped -36..0 dB; pan -1 left..+1 right. gains(level,pan) -> {left,right}:
   equal-power law gL=a*cos((pan+1)*pi/4), gR=a*sin(...), a=10^(level/20).
   Stage positions depict stereo image only, not physical sources or distance.
   Meters are gain settings, NOT audio measurements; t moves symbolic routing dots.
   Parts: stage, channel-ID own source, routes/left/right, fader, pan and captions.
   No stereo bus summation/headroom calculation, meters, phase or playback engine. */
(function(){
  'use strict';const EX=window.EXPLAIN,K=EX.kit,H=EX.audioKit,F=window.FLAT,C=F.C;
  const defaults=[{id:'bass',name:'Bass',level:-6,pan:-.6},{id:'voice',name:'Voice',level:-3,pan:0},{id:'keys',name:'Keys',level:-9,pan:.65}];
  function gains(level=0,pan=0){const a=H.gain(H.clamp(level,0,-36,0)),theta=(H.clamp(pan,0,-1,1)+1)*Math.PI/4;return {left:a*Math.cos(theta),right:a*Math.sin(theta)};}
  function tracks(o={}){const seen=new Set(),input=Array.isArray(o.tracks)&&o.tracks.length?o.tracks.slice(0,3):defaults;
    return input.map((v,i)=>{v=v&&typeof v==='object'?v:{};let id=typeof v.id==='string'&&/^[a-z][a-z0-9-]*$/.test(v.id)?v.id:'slot-'+i;
      if(seen.has(id))id='slot-'+i;while(seen.has(id))id+='-copy';seen.add(id);
      return {id,name:typeof v.name==='string'?v.name.slice(0,14):'Channel '+(i+1),level:H.clamp(v.level,-6,-36,0),pan:H.clamp(v.pan,0,-1,1)};});}
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    const data=tracks(o);
    H.title(ctx,o,'A mix: levels and stereo placement','Mono channels • equal-power pan law • symbolic stage');
    H.part(ctx,o,'stage','group',(p,c)=>{
      H.box(ctx,60,165,1160,185,F.mixHex(C.ink,C.blue,.2),p);
      H.line(ctx,[[180,300],[1100,300]],c,3,p);
      H.label(ctx,o,'left','L',105,226,{size:44});H.label(ctx,o,'right','R',1145,226,{size:44});
      H.label(ctx,o,'center','Center',640,342,{align:'center'});
    });
    data.forEach((tr,i)=>{const x=75+i*400,w=330,sx=190+900*(tr.pan+1)/2,sy=195+i*42,g=gains(tr.level,tr.pan);
      H.part(ctx,o,'channel-'+tr.id,'group',()=>{
        H.part(ctx,o,'source','node',(p,c)=>{H.dot(ctx,sx,sy,13,c,p);H.label(ctx,o,'name',tr.name,sx,sy-21,{align:'center'});},[C.tealLt,C.amber,C.blueLt][i]);
        H.part(ctx,o,'routes','group',()=>{
          [['left',g.left,140],['right',g.right,1140]].forEach(([id,v,tx])=>H.part(ctx,o,id,'edge',(p,c)=>{
            H.line(ctx,[[sx,sy],[tx,300]],F.rgba(c,.25+.6*v),1+5*v,p);
            const u=H.phase(o,2);H.dot(ctx,F.lerp(sx,tx,u),F.lerp(sy,300,u),4,c,p);
          },[C.tealLt,C.amber,C.blueLt][i]));
        });
        H.part(ctx,o,'fader','group',(p,c)=>{
          H.label(ctx,o,'name',tr.name,x,405);
          H.line(ctx,[[x+22,455],[x+22,600]],C.textDim,5,p);
          const fy=455+145*(-tr.level/36);H.box(ctx,x+4,fy-8,36,16,c,p,4);
          H.label(ctx,o,'value',H.fmt(tr.level)+' dB',x+70,477);
          H.label(ctx,o,'gain','L '+H.fmt(g.left,2)+' / R '+H.fmt(g.right,2),x+70,533);
        });
        H.part(ctx,o,'pan','group',(p,c)=>{
          H.line(ctx,[[x+70,578],[x+w,578]],C.textDim,3,p);
          H.dot(ctx,x+70+(w-70)*(tr.pan+1)/2,578,8,c,p);
          H.label(ctx,o,'value','Pan '+H.fmt(tr.pan,2),x+70,630);
        },C.amber);
      });
    });
    H.note(ctx,o,'Center: L = R ≈ 0.707× gain • stereo image, not distance.');
  });}
  K.register('audioMix',{draw,gains,tracks,defaults});
})();
