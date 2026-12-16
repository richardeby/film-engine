/* EXPLAIN.pqcHandshake.draw(ctx,V,{p,t,alpha,labels,highlight})
   Post-quantum key exchange as a comparison (EXPLAIN.motion.comparison): the
   same recorded traffic under two kinds of lock, on one clock. Classic: one
   X25519 lock. Hybrid: the same X25519 lock plus an ML-KEM lock. Today an
   eavesdropper records both; years later a hypothetical large quantum
   computer (none exists yet) runs Shor's algorithm. Its signal breaks the
   X25519 lock in both rows; in the classic row it reaches the recording,
   which becomes readable; in the hybrid row the ML-KEM lock stops it and the
   recording stays sealed. Only that difference is amber. Schematic locks and
   an invented example message; the locks stand for the key exchange that
   protects the traffic key, not for the traffic cipher itself.
   Source: PQC ledger Q001-Q015. Design frame 1280 x 720. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pqcKit,F=window.FLAT,C=F.C,M=E.motion;
  const ROWS=[{id:'classic',name:'Classic key exchange',y:146},{id:'hybrid',name:'Hybrid key exchange',y:364}];
  const L1=470,L2=612,CARD={x:700,w:496},BOX={x:64,y:236,w:240,h:292};
  const CIPHER='7X#9 Q@2!K',PLAIN='MEET AT 9';
  const labels={read:'Same traffic, two kinds of lock',0:'Today: an eavesdropper records it',1:'Years later, if a big quantum computer exists',
    2:"Shor's algorithm breaks the X25519 lock",3:'Classic opens; ML-KEM holds the hybrid',hold:'Same recording: one readable, one sealed'};
  // One padlock; open (0..1) lifts the shackle and swings it clear of the body.
  function padlock(c,x,y,open,color,fill){
    const lift=24*open,swing=26*open;
    K.path(c,{points:[[x-20,y-2],[x-20,y-34-lift],[x-12,y-48-lift],[x+12+swing,y-48-lift],[x+20+swing,y-34-lift],[x+20+swing,y-2-lift*.7]],
      stroke:color,width:7,cap:'round',join:'round',isolate:true});
    K.box(c,{x:x-38,y:y-4,w:76,h:62,radius:10,fill,stroke:color,width:4,isolate:true});
    K.marker(c,{x,y:y+22,rx:7,fill:color,isolate:true});
  }
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock;
    H.title(ctx,o);
    // The shared future machine: present and dim from the first frame; it is built (qubits light) while years pass.
    const built=F.smooth(F.seg(t,5.75,7.85));
    H.part(ctx,o,'computer','machine',hot=>{
      K.box(ctx,{x:BOX.x,y:BOX.y,w:BOX.w,h:BOX.h,radius:18,fill:C.navy,stroke:hot||C.blue,width:3,isolate:true});
      for(let r=0;r<4;r++)for(let q=0;q<4;q++){
        const lit=F.smooth(F.seg(built*4,r,r+1));
        K.marker(ctx,{x:BOX.x+48+q*48,y:BOX.y+62+r*52,rx:13,fill:hot||M.mixColor(C.indigo,C.tealLt,lit),isolate:true});
      }
    });
    H.part(ctx,o,'computer-label','label',hot=>{H.text(ctx,'Future quantum',64,BOX.y-50,{color:hot||C.text});H.text(ctx,'computer',64,BOX.y-12,{color:hot||C.text});});
    H.part(ctx,o,'computer-status','label',hot=>H.text(ctx,'none exists yet',64,BOX.y+BOX.h+44,{color:hot||C.textDim}));
    const s=M.comparison(ctx,t,{steps:4,setting:{label:'Key exchange',values:['classic','hybrid']},
      sample:(step,kind)=>step>=4&&kind==='classic'?100:0,
      drawCopy(c,s){
        const row=ROWS[s.index],y=row.y,hybrid=row.id==='hybrid',k=s.phase==='read'?-1:s.step,q=k<0?0:s.p;
        const recorded=k>0?1:k===0?q:0,attack=k>2?1:k===2?q:0,after=k===3?q:k>3?1:0,end=s.phase==='hold';
        const broken=F.smooth(F.seg(attack,.72,1)),reach=k>=3?(end?1:q):0,readable=!hybrid&&after>=1;
        H.part(c,o,row.id,'group',hot=>{
          K.box(c,{x:380,y,w:836,h:200,radius:20,fill:C.ink,stroke:hot||C.tealDk,width:2,isolate:true});
          H.part(c,o,'name','label',h=>H.text(c,row.name,CARD.x,y+44,{color:h||hot||C.text}));
          H.part(c,o,'x25519-lock','lock',h=>{padlock(c,L1,y+96,broken,h||hot||C.blueLt,C.navy);H.text(c,'X25519',L1,y+190,{align:'center',color:h||hot||C.textDim});});
          if(hybrid)H.part(c,o,'mlkem-lock','lock',h=>{padlock(c,L2,y+96,0,h||hot||C.tealLt,C.tealDk);H.text(c,'ML-KEM',L2,y+190,{align:'center',color:h||hot||C.tealLt});});
          H.part(c,o,'recording','card',h=>{
            const color=h||hot||(readable?C.amber:C.blue);
            K.box(c,{x:CARD.x,y:y+60,w:CARD.w,h:122,radius:14,fill:C.navy,stroke:color,width:readable?4:3,isolate:true});
            H.text(c,readable?'Recording: readable':hybrid&&end?'Recording: still sealed':'Recorded (example)',CARD.x+24,y+98,{color:h||hot||(readable?C.amber:C.textDim)});
            // The recorder writes the locked traffic as its head passes; later the classic copy decodes in place.
            const shown=Math.round(F.clamp(recorded*1.15)*CIPHER.length);
            const text=readable?PLAIN:recorded>0?CIPHER.slice(0,shown):'(nothing yet)';
            H.text(c,text,CARD.x+24,y+160,{size:44,weight:600,color:h||hot||(readable?C.amber:recorded>0?C.text:C.textDim)});
          });
        });
        // Transient ink: the recorder's head, then the attack signal. Both rows move together: that pairing IS the comparison.
        if(k===0&&q>0&&q<1)E.parts.unowned(c,()=>{const hx=CARD.x+24+q*CARD.w*.8;K.path(c,{points:[[hx,y+112],[hx,y+174]],stroke:C.amber,width:3,isolate:true});});
        if(k===2)M.mover(c,q*3,{start:0,end:2.2,path:[[BOX.x+BOX.w+6,y+120],[L1-60,y+120],[L1-30,y+120]]});
        if(k===3&&!end){
          const path=hybrid?[[L1+26,y+120],[L2-60,y+120],[L2-44,y+120]]:[[L1+26,y+120],[CARD.x-30,y+120],[CARD.x+6,y+136]];
          M.mover(c,q*3,{start:0,end:2.2,path});
          if(hybrid)M.arrival(c,F.seg(q*3,2.2,2.8),{x:L2-50,y:y+40,w:100,h:124},{color:C.tealLt});
          else M.arrival(c,F.seg(q*3,2.2,2.8),{x:CARD.x,y:y+60,w:CARD.w,h:122});
        }
      },
      drawGap(c,s){
        const end=s.phase==='hold';
        H.part(c,o,'gap','label',hot=>H.text(c,end?'Classic: readable. Hybrid: still sealed.':'Same recording; one setting differs.',380,612,{color:hot||(end?C.amber:C.textDim)}));
      }});
    H.stage(ctx,o,s.phase==='read'?labels.read:s.phase==='hold'?labels.hold:labels[s.step]);
    H.note(ctx,o,'ML-KEM-768 key: 1,184 bytes; X25519: 32 bytes');
  });}
  K.register('pqcHandshake',{draw});
})();
