/* EXPLAIN.musicRhythm.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'meter'|'values',meter:'4/4'|'3/4'|'2/4'|'6/8',bpm:60}).
   model(o) gives pulsesPerBar, beatsPerBar, beatUnit, secondsPerBar, activePulse.
   BPM counts quarter-note beats in simple meters, dotted-quarter beats in 6/8.
   t is real seconds: amber emphasis advances through the measure. Values mode
   shows whole/half/quarter/eighth/sixteenth in quarter-note units, same bar scale.
   Parts: title, signature/{numerator,denominator,meaning}, measure/pulse-1..N,
   group-1..2 for 6/8, tempo, note; or value-whole etc. with symbol/name/duration/bar.
   No audio, rests, swing, tuplets, ties, tempo changes, or staff notation. */
(function(){
  'use strict';const F=window.FLAT,H=EXPLAIN.musicKit,C=F.C,K=window.EXPLAIN.kit;
  function model(o={}){const meter=o.meter===undefined?'4/4':o.meter;
    if(!['2/4','3/4','4/4','6/8'].includes(meter))return {error:'Supported meters: 2/4, 3/4, 4/4, 6/8.'};
    const compound=meter==='6/8',pulsesPerBar=Number(meter[0]),beatsPerBar=compound?2:pulsesPerBar,bpm=H.clamp(o.bpm,60,20,240),secondsPerBar=beatsPerBar*60/bpm;
    return {meter,compound,pulsesPerBar,beatsPerBar,beatUnit:compound?'dotted quarter':'quarter',bpm,secondsPerBar,activePulse:Math.floor(F.mod(H.time(o),secondsPerBar)/secondsPerBar*pulsesPerBar)};
  }
  function draw(ctx,V,o={}){return H.stage(ctx,V,o,()=>{
    const mode=o.mode===undefined?'meter':o.mode;if(!['meter','values'].includes(mode))return H.error(ctx,o,'mode: meter or values.');
    if(mode==='values'){
      const time=K.unit(o.p)*16; o={...o,p:1};
      const starts=[1.2,7.3,10.6,12.5,13.7];
      H.title(ctx,o,'Note values','Durations in quarter-note units • no tempo assumed.');
      [['whole',4,'4'],['half',2,'2'],['quarter',1,'1'],['eighth',.5,'1/2'],['sixteenth',.25,'1/4']].forEach(([name,value,label],i)=>H.part(ctx,o,'value-'+name,'card',(p,hot)=>{
        const x=80+i*235;
        H.part(ctx,o,'symbol','mark',(q,h)=>H.noteSymbol(ctx,x+100,300,value,H.color(C.tealLt,Math.max(hot,h)),q));
        H.text(ctx,o,'name',name,x+100,385,{align:'center'});
        H.text(ctx,o,'duration',label,x+100,453,{align:'center',size:44,color:C.amber});
        H.part(ctx,o,'bar','bar',(q,h)=>H.box(ctx,x,500,value*50,28,H.color(C.blueLt,Math.max(hot,h)),q,4));
        const start=starts[i],end=start+value*1.4;
        // Equal travel speed on the common scale makes each duration half as long.
        const swept=F.seg(time,start,end),release=1-F.smooth(F.seg(time,end,end+.45));
        EXPLAIN.parts.unowned(ctx,()=>{
          if(swept>0&&release>0)K.box(ctx,{x,y:500,w:value*50*swept,h:28,radius:4,fill:C.amber,fillAlpha:release});
        });
        EXPLAIN.motion.mover(ctx,time,{start,end,path:[[x,514],[x+value*50,514]],ease:'linear'});
        EXPLAIN.motion.arrival(ctx,F.seg(time,end,end+.3),{x:x+100,y:300,r:36});
      }));
      H.annotation(ctx,o,'bar-scale','Relative duration: each value is half the previous one.',640,600,{align:'center'});
      H.note(ctx,o,'Whole note = 4 quarters; measure lengths vary.');return;
    }
    const m=model(o);if(m.error)return H.error(ctx,o,m.error);
    H.title(ctx,o,'Rhythm: '+m.meter+' time',m.compound?'Two dotted-quarter beats, each split into three.':'Simple meter: the quarter note is the beat unit.');
    H.part(ctx,o,'signature','group',()=>{
      H.text(ctx,o,'numerator',m.meter[0],140,280,{size:90,align:'center'});
      H.text(ctx,o,'denominator',m.meter[2],140,380,{size:90,align:'center'});
      (H.annotationEnabled(o, "meter-explanation") ? H.text(ctx,o,'meaning',m.compound?'6 eighth-note units per bar':m.pulsesPerBar+' quarter-note beats per bar',345,225) : undefined);
    });
    const left=370,right=1160,n=m.pulsesPerBar,X=i=>left+(right-left)*(i+.5)/n;
    H.part(ctx,o,'measure','group',()=>{for(let i=0;i<n;i++)H.part(ctx,o,'pulse-'+(i+1),'node',(p,hot)=>{
      const x=X(i),active=i===m.activePulse;
      H.part(ctx,o,'symbol','mark',(q,h)=>H.noteSymbol(ctx,x,369,m.compound ? .5 : 1,H.color(active?C.amber:C.tealLt,Math.max(hot,h)),q));
      H.text(ctx,o,'count',m.compound?['1','la','li','2','la','li'][i]:i+1,x,449,{align:'center',color:active?C.amber:C.text});
    });});
    if(m.compound)for(let g=0;g<2;g++)H.part(ctx,o,'group-'+(g+1),'edge',(p,hot)=>{
      H.line(ctx,[[X(g*3)-40,480],[X(g*3)-40,500],[X(g*3+2)+40,500],[X(g*3+2)+40,480]],H.color(C.blueLt,hot),3,p);
      H.text(ctx,o,'beat','Beat '+(g+1),(X(g*3)+X(g*3+2))/2,552,{align:'center'});
    });
    (H.annotationEnabled(o, "tempo-caption") ? H.text(ctx,o,'tempo',H.fmt(m.bpm)+' BPM • '+m.beatUnit+' beat',640,618,{align:'center',color:C.amber}) : undefined);
    H.note(ctx,o,m.compound?'6/8: two main beats • three subdivisions per beat.':'Top: beats per bar • bottom 4: quarter-note unit.');
  });}
  K.register('musicRhythm',{draw,model});
})();
