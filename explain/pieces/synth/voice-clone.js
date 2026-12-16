/* EXPLAIN.synthVoiceClone.draw(ctx,V,{p,t,alpha,labels,highlight})
   Classic three-part voice cloning as Flow: a short clip reaches a speaker
   encoder, its voiceprint fills, then travels into text-to-speech. The same
   sentence changes from the default voice to the clip's voice, slice by slice.
   Shared mover and arrival; every spectrogram and wave uses synthSpectrogram.
   Example sentences and schematic voices; 32 bars stand for 256 numbers.
   Source: synth ledger S015-S023. Design frame 1280 x 720. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,K=EX.kit,H=EX.synthKit,M=EX.motion,S=EX.synthSpectrogram,F=window.FLAT,C=F.C;
  const CLIP=[['f',.4,1500],['v',1,700,1100],['g',.3],['v',.6,400,2000],['s',.4],['f',.4,4000],['g',.3],['n',.6],['v',1,300,2300]];
  const WORDS=[['f',.8,4000],['v',1,300,2300],['g',.35],['l',.5,300,2100],['v',1,320,900],['g',.35],['v',.7,700,1600],['s',.5],['g',.35],['n',.6],['v',1,320,900],['n',.7]];
  const G={x:720,y:490,w:490,h:82,cols:40,bands:20},W={x:720,y:594,w:490,h:50};
  const stages=[[0,'A short clip and new words'],[1.2,'The clip enters the speaker encoder'],[3.6,'The encoder produces a voiceprint'],
    [5.4,'256 numbers describe the voice'],[7.6,'The voiceprint steers text-to-speech'],[9.8,'Same words, changing voice'],[13.8,"Same words, the clip's voice"]];
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock,q=F.seg(t,9.8,13.8),col=Math.min(G.cols-1,Math.floor(q*G.cols));
    H.title(ctx,o,'How AI voice cloning works');H.stage(ctx,o,stages.filter(([at])=>t>=at).at(-1)[1]);
    H.part(ctx,o,'routes','route',hot=>{
      for(const points of [[[324,280],[380,280],[380,337],[430,337]],[[650,337],[730,337],[730,290],[760,290]],
        [[980,350],[980,410],[274,410],[274,464]],[[484,552],[650,552],[650,530],[700,530]]])
        K.path(ctx,{points,stroke:hot||C.blue,width:3,arrow:true,head:10});
    });
    H.part(ctx,o,'clip','card',hot=>{
      K.box(ctx,{x:64,y:220,w:260,h:136,fill:C.navy,stroke:hot||C.tealDk,width:2});
      H.text(ctx,'3-second clip',64,200,{color:hot||C.text});
      S.wave(ctx,{x:80,y:238,w:228,h:54,sounds:CLIP,voice:S.VOICES[1],color:hot||C.tealLt});
      H.text(ctx,"Hi, it's me",194,338,{align:'center',color:hot||C.text});
    });
    H.part(ctx,o,'encoder','card',hot=>{
      K.box(ctx,{x:430,y:220,w:220,h:136,fill:C.navy,stroke:hot||C.blue,width:3});
      H.text(ctx,'Speaker',540,263,{align:'center',color:hot||C.text});
      H.text(ctx,'encoder',540,306,{align:'center',color:hot||C.text});
    });
    H.part(ctx,o,'voiceprint','group',hot=>{
      H.text(ctx,'Voiceprint',780,200,{color:hot||C.text});
      K.box(ctx,{x:760,y:220,w:456,h:130,fill:C.navy,stroke:hot||C.blue,width:2});
      H.text(ctx,'256 numbers',780,252,{color:hot||C.textDim});
      for(let i=0;i<32;i++){
        const x=772+i*13.5,v=16+(i*29%50),rise=H.sub(F.seg(t,5.4,7.2),Math.floor(i/8),4);
        K.box(ctx,{x,y:268,w:9,h:72,radius:3,fill:C.indigo});
        K.box(ctx,{x,y:340-(3+v*rise),w:9,h:3+v*rise,radius:3,fill:hot||C.tealLt});
      }
    });
    H.part(ctx,o,'synthesizer','card',hot=>{
      K.box(ctx,{x:64,y:464,w:420,h:180,fill:C.navy,stroke:hot||C.blue,width:3});
      H.text(ctx,'Text-to-speech',88,512,{color:hot||C.text});
      H.text(ctx,'New text:',88,561,{color:hot||C.textDim});
      H.text(ctx,'See you at noon.',88,612,{color:hot||C.text});
    });
    H.part(ctx,o,'output-label','label',hot=>H.text(ctx,q===1?"The clip's voice":q===0?'Default voice':'Changing voice',720,462,{color:hot||C.text}));
    H.part(ctx,o,'spectrogram','group',hot=>S.paint(ctx,{...G,sounds:WORDS,voice:S.VOICES[1],tint:'teal',to:q*G.cols,
      rest:{voice:S.VOICES[0],tint:'blue'},hot,lit:q>0&&q<1?col:-1}));
    H.part(ctx,o,'wave','group',hot=>S.wave(ctx,{...W,sounds:WORDS,voice:S.VOICES[1],color:hot||C.tealLt,to:q,
      rest:{voice:S.VOICES[0],color:hot||C.blueLt}}));
    // One shared scan position changes the two representations of the same audio.
    if(q>0&&q<1)EX.parts.unowned(ctx,()=>K.box(ctx,{x:W.x+q*W.w-6,y:W.y-4,w:12,h:W.h+8,radius:3,fill:null,stroke:C.amber,width:3}));
    M.mover(ctx,t,{start:1.2,end:3.2,path:[[324,280],[380,280],[380,337],[430,337]]});
    M.arrival(ctx,F.seg(t,3.2,3.5),{x:430,y:220,w:220,h:136});
    M.mover(ctx,t,{start:3.6,end:5.4,path:[[650,337],[730,337],[730,290],[760,290]]});
    M.arrival(ctx,F.seg(t,5.4,5.7),{x:760,y:220,w:456,h:130});
    M.mover(ctx,t,{start:7.6,end:9.6,path:[[980,350],[980,410],[274,410],[274,464]],label:'voiceprint'});
    M.arrival(ctx,F.seg(t,9.6,9.8),{x:64,y:464,w:420,h:180});
    H.note(ctx,o,'Example voices and words; 32 bars stand for 256 numbers.');
  });}
  K.register('synthVoiceClone',{draw});
})();
