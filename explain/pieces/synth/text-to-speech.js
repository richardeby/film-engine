/* EXPLAIN.synthTextToSpeech.draw(ctx,V,{p,t,alpha,labels,highlight})
   Text-to-speech as a transformation of one sentence, "Your total is $18.50",
   on one shared time axis with three lanes: text, spectrogram, sound wave.
   All three lanes are there from the first frame; each change fills the next
   lane from the one above, one thing moving at a time. Step 1 spells out
   "$18.50" as the words a voice says: the chip splits and its pieces move into
   spoken order, one at a time, each opening into its word (eighteen dollars
   fifty cents). Steps 2-3 predict the spectrogram one time slice after another
   (the slice being predicted is outlined, its word lit). Step 4, the vocoder,
   turns the slices into the sound wave, left to right. Uses
   EXPLAIN.motion.transformation and EXPLAIN.synthSpectrogram. Schematic
   spectrogram and wave from a simple voice model, not a recording. Source:
   synth ledger, text-to-speech section. Design frame 1280 x 720. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit,EX=window.EXPLAIN,H=EX.synthKit,F=window.FLAT,C=F.C,M=EX.motion,P=EX.parts,S=EX.synthSpectrogram;
  // The spoken words and their sounds ([kind, length, f1, f2]; see synthSpectrogram).
  const WORDS=[
    ['Your',[['l',.6,300,2200],['v',1.2,480,880]]],
    ['total',[['s',.7],['v',1,500,900],['s',.6],['v',.7,450,1150],['l',.6,360,1000]]],
    ['is',[['v',.8,400,2000],['f',.8,3500]]],
    ['eighteen',[['v',1,550,1900],['l',.4,350,2200],['s',.6],['v',1.2,300,2300],['n',.7]]],
    ['dollars',[['s',.5],['v',1,700,1150],['l',.6,400,1000],['v',.6,500,1300],['f',.7,3500]]],
    ['fifty',[['f',.7,1500],['v',.7,400,2000],['f',.6,1500],['s',.5],['v',.7,300,2300]]],
    ['cents',[['f',.8,4000],['v',.9,550,1800],['n',.6],['s',.4],['f',.8,4000]]]
  ];
  const SOUNDS=[],SPANS=[];let end=0;
  WORDS.forEach(([,s],i)=>{if(i){SOUNDS.push(['g',.5]);end+=.5;}const a=end;s.forEach(x=>{SOUNDS.push(x);end+=x[1];});SPANS.push([a,end]);});
  const X0=290,X1=1230,TY=212,xOf=u=>X0+u/end*(X1-X0),mid=i=>xOf((SPANS[i][0]+SPANS[i][1])/2);
  const G={x:X0,y:262,w:X1-X0,h:250,cols:48,bands:20},W={x:X0,y:556,w:X1-X0,h:92};
  // "$18.50" as four pieces, in written order, and the spoken word each becomes.
  const CHIP=(xOf(SPANS[3][0])+xOf(SPANS[6][1]))/2;
  // Waiting pieces sit clear of the words that open before them.
  const PIECES=[['$',-44,-96,4],['18',-14,-34,3],['.',12,235,6],['50',38,92,5]];
  const ORDER=[1,0,3,2];   // spoken order: 18, $, 50, . (eighteen dollars fifty cents)
  const wide=s=>s.length*19+24;
  const stages=[{label:'Written text: "$18.50" needs spelling out',transition:'Step 1: spell out "$18.50" as spoken words'},
    {label:'Step 1 done: words a voice can say',transition:'Steps 2-3: the spectrogram, slice by slice'},
    {label:'Spectrogram: loudness of each pitch band',transition:'Step 4: a vocoder turns each slice into sound'},
    {label:'The sound wave the speaker plays'}];
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'How text becomes a voice');
    M.transformation(ctx,o.clock,{stages,hold:1.3,ease:'linear',draw(c,s){
      const st=s.from,q=s.phase==='change'?s.p:0;
      const c0=st>=1?1:st===0?q:0,c1=st>=2?1:st===1?q:0,c2=st>=3?1:st===2?q:0;
      const slice=Math.min(G.cols-1,Math.floor(c1*G.cols)),wslice=Math.min(G.cols-1,Math.floor(c2*G.cols));
      // Which word the active head is under (lit amber while its slices are made).
      const headU=c1>0&&c1<1?(slice+.5)/G.cols*end:c2>0&&c2<1?c2*end:-1;
      const active=headU<0?-1:SPANS.findIndex(([a,b])=>headU>=a-.25&&headU<=b+.25);
      H.stage(c,o,s.label);
      if(o.labels)H.part(c,o,'lanes','label',hot=>{
        H.text(c,'Text',64,TY,{color:hot||C.textDim});
        H.text(c,'Spectrogram',64,G.y+G.h/2+13,{color:hot||C.textDim});
        H.text(c,'Sound wave',64,W.y+W.h/2+13,{color:hot||C.textDim});
      });
      H.part(c,o,'sentence','group',hot=>{for(let i=0;i<3;i++)H.text(c,WORDS[i][0],mid(i),TY,{align:'center',color:hot||(i===active?C.amber:C.text)});});
      H.part(c,o,'rewrite','group',hot=>{
        // "$18.50" (amber: the part that must change) splits, all four pieces at once; then one piece at a time
        // moves into spoken order and opens into its word, which settles to plain text with a blue underline.
        const split=F.smooth(F.seg(c0,0,.08));
        PIECES.forEach(([glyph,x0,x1,word],n)=>{
          const k=ORDER.indexOf(n),step=F.seg(c0,.08+k*.23,.08+(k+1)*.23),move=F.smooth(F.seg(step,0,.55)),open=F.smooth(F.seg(step,.55,1));
          const x=F.lerp(CHIP+F.lerp(x0,x1,split),mid(word),move),text=WORDS[word][0],lit=word===active;
          const w=open>0?F.lerp(wide(glyph),wide(text),open):wide(glyph);
          // The piece on the move carries a soft amber outline, so even the "." is easy to follow.
          if(step>0&&step<1&&!hot)P.unowned(c,()=>K.box(c,{x:x-w/2,y:TY-42,w,h:58,radius:14,fill:null,stroke:C.amber,width:3,strokeAlpha:F.bump(step,.5,.5),isolate:true}));
          if(open<=0){H.text(c,glyph,x,TY,{align:'center',weight:600,color:hot||C.amber});return;}
          K.path(c,{points:[[x-w/2+8,TY+16],[x+w/2-8,TY+16]],stroke:hot||C.blue,width:3,isolate:true});
          c.save();c.beginPath();c.rect(x-w/2,TY-44,w,62);c.clip();
          H.text(c,text,x,TY,{align:'center',color:hot||(lit?C.amber:H.mix(C.amber,C.text,open))});c.restore();
        });
      });
      H.part(c,o,'spectrogram','group',hot=>S.paint(c,{...G,sounds:SOUNDS,tint:'teal',to:c1>=1?G.cols:c1>0?slice:0,hot,
        lit:c1>0&&c1<1?slice:c2>0&&c2<1?wslice:-1}));
      H.part(c,o,'wave','group',hot=>S.wave(c,{...W,sounds:SOUNDS,to:c2,color:hot||C.tealLt}));
      // The vocoder's head: transient ink on the wave lane while step 4 runs.
      if(c2>0&&c2<1)P.unowned(c,()=>{const hx=X0+c2*(X1-X0);K.path(c,{points:[[hx,W.y-8],[hx,W.y+W.h+8]],stroke:C.amber,width:3,isolate:true});});
    }});
    H.note(ctx,o,'A wrong guess in step 1 is spoken just as smoothly.');
  });}
  K.register('synthTextToSpeech',{draw});
})();
