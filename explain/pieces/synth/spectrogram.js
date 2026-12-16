/* EXPLAIN.synthSpectrogram.draw(ctx,V,{p,t,alpha,labels,highlight,voice,sounds})
   One shared spectrogram and sound-wave drawing. A spectrogram is a grid:
   time runs across in short slices, pitch bands run up (mel-spaced from 125 Hz
   to 7.6 kHz, as in Tacotron 2, which uses 80 bands and a slice every 12.5 ms;
   drawn here as 20 bands), and each cell's light is how loud that band is in
   that slice. The sound wave under it is the waveform those slices describe.
   The showcase picture is the phrase "see you soon": its spectrogram, its
   sound wave and a playhead that reads the slices left to right (p 0 to 1).
   Schematic: the cells come from a simple voice model (the voice's pitch
   harmonics shaped by vowel resonances; hiss for s and f; a gap then a burst
   for t and d), not from a recording or any product's model.
   Library calls for other pieces (pure, deterministic, no frame history):
     VOICES: two voice settings {f0: pitch in Hz, scale: resonance shift}.
     energy(sounds,voice,cols,bands) -> {cells[col][band], loud[col]}, 0 to 1.
     paint(ctx,{x,y,w,h,cols,bands,sounds,voice,tint,to,rest,lit,hot}) paints
       the grid: slices before `to` (0..cols, default all) are lit in `voice`
       and `tint` ('teal' or 'blue'); later slices are empty slots, or `rest`
       ({voice,tint}) if given; slice `lit` gets an amber outline.
     wave(ctx,{x,y,w,h,sounds,voice,color,to,rest,width}) paints the waveform
       from the start to `to` (0..1, default 1); the rest is a flat line, or
       `rest` ({voice,color}) if given.
     waveAt(u,sounds,voice,cycles) -> sample from -1 to 1 at time u (0 to 1);
       cycles = carrier cycles across the whole axis (wave() sets it from its
       width, so every size keeps a readable wave).
   sounds: [[kind,length,f1,f2],...]. Kinds: v vowel (resonances f1, f2 Hz),
   l glide or liquid, n nasal, f hiss (f1 = lowest Hz of the hiss), s stop
   (closure, then burst), g silence. Lengths are relative.
   Source: synth ledger, spectrogram section. Design frame 1280 x 720. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit,EX=window.EXPLAIN,H=EX.synthKit,F=window.FLAT,C=F.C,P=EX.parts;
  const VOICES=Object.freeze([Object.freeze({f0:115,scale:1}),Object.freeze({f0:205,scale:1.14})]);
  const LO=125,HI=7600,mel=f=>2595*Math.log10(1+f/700),hz=m=>700*(10**(m/2595)-1);
  const hash=(i,j)=>{const s=Math.sin(i*12.9898+j*78.233)*43758.5453;return s-Math.floor(s);};
  const peak=(f,at,w)=>Math.exp(-((Math.log(f/at)/w)**2));
  // Where each slice falls: the sound under its centre and the position inside that sound.
  function slices(sounds,cols){
    const total=sounds.reduce((a,s)=>a+s[1],0),out=[];
    for(let c=0;c<cols;c++){
      let at=(c+.5)/cols*total,i=0;
      while(i<sounds.length-1&&at>sounds[i][1]){at-=sounds[i][1];i++;}
      out.push({seg:i,u:F.clamp(at/sounds[i][1])});
    }
    return out;
  }
  // Loudness of one band (frequency f) for one sound, before the edge ramps.
  function level(f,s,v,c,b){
    const [k,,a=500,z=1500]=s,sc=v.scale,tilt=1-.4*F.clamp(Math.log2(f/500)/4);
    const comb=()=>{const n=Math.max(1,Math.round(f/v.f0)),d=f-n*v.f0;return Math.exp(-((d/(.22*v.f0))**2));};
    if(k==='v'||k==='l'){
      const env=.12+Math.max(peak(f,a*sc,.22),.85*peak(f,z*sc,.18),.5*peak(f,2600*sc,.14),.3*peak(f,3500*sc,.12));
      return (k==='l'?.7:1)*env*comb()*tilt;
    }
    if(k==='n')return .6*(.1+Math.max(peak(f,260*sc,.3),.35*peak(f,2200*sc,.2)))*comb()*tilt;
    if(k==='f')return f>=a?.45+.4*hash(c,b):.04*hash(c,b);
    return 0;
  }
  function energy(sounds,voice=VOICES[0],cols=40,bands=20){
    const map=slices(sounds,cols),m0=mel(LO),dm=(mel(HI)-m0)/bands,cells=[],loud=[];
    for(let c=0;c<cols;c++){
      const {seg,u}=map[c],s=sounds[seg],kind=s[0],col=[];
      // Edge ramps keep each sound's start and end soft; a stop is silent, then bursts.
      let gain=F.smooth(F.clamp(Math.min(u,1-u)/.18));
      if(kind==='g')gain=0;
      for(let b=0;b<bands;b++){
        let e=0;
        if(kind==='s')e=u<.55?0:(.35+.4*hash(c,b))*(1-F.clamp((u-.55)/.45)*.6);
        else for(let i=0;i<6;i++){const f=hz(m0+(b+(i+.5)/6)*dm);e=Math.max(e,level(f,s,voice,c,b));}
        col.push(F.clamp(e*(kind==='s'?1:gain))**.65);   // a gentle curve, so quiet bands still show
      }
      cells.push(col);loud.push(kind==='g'?0:kind==='s'?(u<.55?0:.5):kind==='f'?.45*gain:kind==='n'?.55*gain:gain*(kind==='l'?.75:1));
    }
    return {cells,loud};
  }
  // Five light levels per tint; level 0 paints nothing (the empty slot shows).
  const RAMPS={
    teal:[null,H.mix(C.navy,C.tealDk,.55),C.tealDk,C.teal,C.tealLt,H.mix(C.tealLt,C.text,.55)],
    blue:[null,H.mix(C.navy,C.blue,.35),H.mix(C.navy,C.blue,.7),C.blue,C.blueLt,H.mix(C.blueLt,C.text,.5)],
    hot:[null,H.mix(C.navy,C.coral,.3),H.mix(C.navy,C.coral,.55),H.mix(C.navy,C.coral,.8),C.coral,H.mix(C.coral,C.text,.45)]
  };
  const SLOT=H.mix(C.ink,C.navy,.75);
  function paint(ctx,o){
    const {x,y,w,h,cols=40,bands=20,sounds,voice=VOICES[0],tint='teal',rest=null,lit=-1,hot=null}=o;
    const to=Math.round(F.clamp(K.number(o.to,{fallback:cols}),0,cols)),cw=w/cols,bh=h/bands;
    const main=energy(sounds,voice,cols,bands),after=rest?energy(sounds,rest.voice||voice,cols,bands):null;
    K.box(ctx,{x:x-6,y:y-6,w:w+12,h:h+12,radius:10,fill:C.ink,stroke:hot||C.tealDk,width:2,isolate:true});
    for(let c=0;c<cols;c++){
      const src=c<to?main:after,ramp=hot?RAMPS.hot:RAMPS[c<to?tint:(rest&&rest.tint)||tint];
      const cx=x+c*cw+1;
      if(!src){K.box(ctx,{x:cx,y,w:cw-2,h,radius:2,fill:SLOT,isolate:true});continue;}
      for(let b=0;b<bands;b++){
        const lv=Math.round(src.cells[c][b]*5);if(!lv)continue;
        ctx.save();ctx.fillStyle=ramp[lv];ctx.fillRect(cx,y+h-(b+1)*bh+1,cw-2,bh-2);ctx.restore();
      }
    }
    if(lit>=0&&lit<cols)P.unowned(ctx,()=>K.box(ctx,{x:x+lit*cw-1,y:y-4,w:cw+2,h:h+8,radius:4,fill:null,stroke:C.amber,width:3,isolate:true}));
  }
  function waveAt(u,sounds,voice=VOICES[0],cycles=voice.f0*1.4){
    const total=sounds.reduce((a,s)=>a+s[1],0);let at=F.clamp(u)*total,i=0;
    while(i<sounds.length-1&&at>sounds[i][1]){at-=sounds[i][1];i++;}
    const s=sounds[i],k=s[0],q=F.clamp(at/s[1]),gain=F.smooth(F.clamp(Math.min(q,1-q)/.18));
    const n=Math.floor(u*4000),noise=2*hash(n,7)-1,cyc=u*cycles,ph=F.TAU*cyc;
    if(k==='g')return 0;
    if(k==='f')return .42*gain*noise;
    if(k==='s')return q<.55?0:.7*(1-F.clamp((q-.55)/.45))*noise;
    const body=.72*Math.sin(ph)+.28*Math.sin(2*ph+.7*voice.scale)+.12*Math.sin(3*ph+1.3);
    return gain*(k==='n'?.5:k==='l'?.72:1)*body;
  }
  function wave(ctx,o){
    const {x,y,w,h,sounds,voice=VOICES[0],color=C.tealLt,rest=null,width=2.5}=o;
    // A carrier cycle every 6.5 px at the low voice, shorter for higher voices (softened, so a high voice still reads
    // as a wave in a small box), sampled at least 5 times a cycle.
    const period=v=>6.5*(115/v.f0)**.6,cyc=v=>w/period(v),restVoice=rest&&rest.voice||voice;
    const step=Math.max(.6,Math.min(1.5,Math.min(period(voice),period(restVoice))/5));
    const to=F.clamp(K.number(o.to,{fallback:1})),mid=y+h/2,a=h/2,pts=[],tail=[];
    for(let px=0;px<=w;px+=step){
      const u=px/w;
      if(u<=to)pts.push([x+px,mid-a*waveAt(u,sounds,voice,cyc(voice))]);
      else tail.push([x+px,rest?mid-a*waveAt(u,sounds,restVoice,cyc(restVoice)):mid]);
    }
    if(pts.length&&tail.length)tail.unshift(pts.at(-1));
    if(tail.length>1)K.path(ctx,{points:tail,stroke:rest?rest.color||C.blue:C.tealDk,width:rest?width:3,isolate:true});
    if(pts.length>1)K.path(ctx,{points:pts,stroke:color,width,isolate:true});
  }
  // Showcase: "see you soon".
  const SOUNDS=[['f',1.1,4000],['v',1.3,300,2300],['g',.5],['l',.5,300,2100],['v',1.2,320,900],['g',.5],['f',1.1,4000],['v',1.4,320,900],['n',.9]];
  const WORDS=[['see',0,2.4],['you',2.9,5.6],['soon',6.1,9.5]],TOTAL=9.5;
  const G={x:290,y:200,w:930,h:250,cols:44,bands:20},W={x:290,y:520,w:930,h:110};
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const voice=options.voice&&typeof options.voice==='object'?options.voice:VOICES[K.number(options.voice,{fallback:0,min:0,max:1,round:'round'})];
    const sounds=Array.isArray(options.sounds)&&options.sounds.length?options.sounds:SOUNDS;
    const p=F.clamp(o.p),moving=p>0&&p<1,col=Math.min(G.cols-1,Math.floor(p*G.cols));
    H.title(ctx,o,'A spectrogram and its sound wave');
    H.stage(ctx,o,'Brighter cells are louder; higher rows, higher pitch');
    if(o.labels)H.part(ctx,o,'axes','label',hot=>{
      H.text(ctx,'High',64,G.y+30,{color:hot||C.textDim});H.text(ctx,'pitch',64,G.y+70,{color:hot||C.textDim});
      H.text(ctx,'Low',64,G.y+G.h-44,{color:hot||C.textDim});H.text(ctx,'pitch',64,G.y+G.h-4,{color:hot||C.textDim});
      H.text(ctx,'Sound',64,W.y+48,{color:hot||C.textDim});H.text(ctx,'wave',64,W.y+88,{color:hot||C.textDim});
    });
    H.part(ctx,o,'spectrogram','group',hot=>paint(ctx,{...G,sounds,voice,hot,lit:moving?col:-1}));
    H.part(ctx,o,'words','label',hot=>WORDS.forEach(([word,a,b])=>H.text(ctx,word,G.x+(a+b)/2/TOTAL*G.w,G.y+G.h+52,{align:'center',color:hot||C.text})));
    H.part(ctx,o,'wave','group',hot=>wave(ctx,{...W,sounds,voice,color:hot||C.tealLt}));
    // The playhead: transient ink on the grid and the wave only, clear of the word labels between them.
    if(moving)P.unowned(ctx,()=>{const hx=G.x+p*G.w;for(const [a,b] of [[G.y-10,G.y+G.h+10],[W.y-6,W.y+W.h+6]])K.path(ctx,{points:[[hx,a],[hx,b]],stroke:C.amber,width:3,isolate:true});});
    H.note(ctx,o,'Schematic voice model, not a recording.');
  });}
  K.register('synthSpectrogram',{draw,energy,paint,wave,waveAt,VOICES});
})();
