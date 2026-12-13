/* EXPLAIN.decRosetta.draw(ctx,V,{p,t,alpha,labels,highlight})
   One decree, readable Greek and a comparison of royal names.
   Source: decipher fact ledger D050-D071 [BM-S], [BM-O], [YPM], [LHL].
   Schematic slab and cartouches; sign positions illustrate shared sounds only.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;const EX=window.EXPLAIN,H=EX.decipher,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    // Four comparisons repeat the same test: a proposed sound from Ptolemy
    // reaches Cleopatra, then the matching pair gains its amber result.
    (o.labels?H.part(ctx,o,'title','title',hot=>K.text(ctx,{text:'Rosetta Stone: royal names',x:48,y:62,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'}),6):undefined);
    H.part(ctx,o,'stone','slab',hot=>{
      K.text(ctx,{text:'Rosetta Stone, 196 BC',x:48,y:115,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});
      K.box(ctx,{x:48,y:137,w:284,h:211,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});
      ['Greek','Demotic','Hieroglyphic'].forEach((s,i)=>(()=>{K.text(ctx,{text:s,x:65,y:187+i*67,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});if(i<2)K.path(ctx,{points:[[64,205+i*67],[315,205+i*67]],stroke:hot||C.tealLt,width:2,isolate:false});})());
      (()=>{
        K.path(ctx,{points:[[350,150],[370,150],[370,335],[350,335]],stroke:hot||C.amber,width:3,isolate:false});
      K.text(ctx,{text:['Same','decree'],x:388,y:230,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct',leading:42});
      })();
    },0);
    [['ptolemy','Ptolemy (Rosetta Stone)',121],['cleopatra','Cleopatra (Philae obelisk)',252]].forEach(([id,label,y],index)=>{
      H.part(ctx,o,id,'cartouche',hot=>{
        K.text(ctx,{text:label,x:578,y:y,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});
        K.box(ctx,{x:578,y:y+15,w:620,h:76,fill:C.navy,stroke:hot||C.tealLt,radius:38,width:3,isolate:false});
        [0,1,2,0,1,2,0].forEach((s,i)=>H.sign(ctx,604+i*82,y+36,s,hot||C.tealLt));
      },index+1);
    });
    H.part(ctx,o,'shared-sounds','comparison',hot=>{
      ['p','t','o','l'].forEach((s,i)=>{
        const x=618+i*164;
        const start=1.2+i*3.2,end=start+2.2;
        [172,303].forEach(y=>H.resolve(ctx,y===172?1:H.progress(o,end,end+.7),[x-23,y-23,46,46],()=>{
          K.marker(ctx,{x:x,y:y,rx:22,fill:hot||C.amber,isolate:false});K.text(ctx,{text:s,x:x,y:y+12,color:C.ink,size:36,align:'center',weight:500,enter:'direct'});
        }));
        H.overlay(ctx,o,()=>EX.motion.mover(ctx,o.clock,{
        start:start,end:(end)+.2*o.clockScale,trail:.25*o.clockScale,
        label:s||undefined,color:hot||C.amber,minWidth:64,
        sample:time=>({
          point:EX.motion.moverPoint([[x,172],[x,225],[528,225],[528,303],[x,303]],H.progress({clock:time},start,end)),
          alpha:F.smooth(F.seg(time,start,(start)+.18*o.clockScale))*(1-F.smooth(F.seg(o.clock,end,(end)+.2*o.clockScale)))
        })
      }));
        H.overlay(ctx,o,()=>EX.motion.arrival(ctx,F.seg(o.clock,end,(end)+.3*o.clockScale),[x-27,276,54,54]));
      });
      K.text(ctx,{text:'Schematic signs; shared p, t, o, l',x:578,y:389,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});
    },3);
    H.part(ctx,o,'timeline','timeline',hot=>{
      const rows=[['196 BC','Decree'],['1799','Found'],['1802','British Museum'],['1815','Philae obelisk','found'],['1819','Young reads','royal names'],['1822',"Champollion's",'Lettre'],['1824','Précis']];
      rows.forEach((lines,i)=>(()=>{
        const x=48+(i%4)*305,y=i<4?438:538;
        K.path(ctx,{points:[[x,y-15],[x+260,y-15]],stroke:hot||C.blueLt,width:2,isolate:false});
        lines.forEach((s,j)=>K.text(ctx,{text:s,x:x,y:y+18+j*38,color:hot||(j===0?C.amber:C.text),size:36,align:'left',weight:500,enter:'direct'}));
      })());
    },4);
    (o.labels?H.part(ctx,o,'limits','label',hot=>K.text(ctx,{text:['Royal-name step only; not a reproduction.'],x:48,y:686,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct',leading:42}),7):undefined);
  });}K.register('decRosetta',{draw});
})();
