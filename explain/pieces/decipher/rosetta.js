/* EXPLAIN.decRosetta.draw(ctx,V,{p,t,alpha,labels,highlight})
   One decree, readable Greek and a comparison of royal names.
   Source: decipher fact ledger D050-D071 [BM-S], [BM-O], [YPM], [LHL].
   Schematic slab and cartouches; sign positions illustrate shared sounds only.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.decipher,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    // Four comparisons repeat the same test: a proposed sound from Ptolemy
    // reaches Cleopatra, then the matching pair gains its amber result.
    H.title(ctx,o,'Rosetta Stone: royal names');
    H.part(ctx,o,'stone','slab',hot=>{
      H.text(ctx,'Rosetta Stone, 196 BC',48,115,hot||C.tealLt);
      H.box(ctx,48,137,284,211,hot||C.tealLt);
      ['Greek','Demotic','Hieroglyphic'].forEach((s,i)=>H.reveal(ctx,o,.17+i*.04,.17+i*.04,()=>{H.text(ctx,s,65,187+i*67,hot||C.text);if(i<2)H.line(ctx,[[64,205+i*67],[315,205+i*67]],hot||C.tealLt,2);}));
      H.reveal(ctx,o,0.28,0.28,()=>{
        H.line(ctx,[[350,150],[370,150],[370,335],[350,335]],hot||C.amber);
      H.lines(ctx,['Same','decree'],388,230,hot||C.amber);
      });
    },0);
    [['ptolemy','Ptolemy (Rosetta Stone)',121],['cleopatra','Cleopatra (Philae obelisk)',252]].forEach(([id,label,y],index)=>{
      H.part(ctx,o,id,'cartouche',hot=>{
        H.text(ctx,label,578,y,hot||C.tealLt);
        H.box(ctx,578,y+15,620,76,hot||C.tealLt,38);
        [0,1,2,0,1,2,0].forEach((s,i)=>H.sign(ctx,604+i*82,y+36,s,hot||C.tealLt));
      },index+1);
    });
    H.part(ctx,o,'shared-sounds','comparison',hot=>{
      ['p','t','o','l'].forEach((s,i)=>{
        const x=618+i*164;
        const start=1.2+i*3.2,end=start+2.2;
        [172,303].forEach(y=>H.resolve(ctx,y===172?1:H.progress(o,end,end+.7),[x-23,y-23,46,46],()=>{
          H.dot(ctx,x,y,22,hot||C.amber);H.text(ctx,s,x,y+12,C.ink,36,'center');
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
      H.text(ctx,'Schematic signs; shared p, t, o, l',578,389,hot||C.textDim);
    },3);
    H.part(ctx,o,'timeline','timeline',hot=>{
      const rows=[['196 BC','Decree'],['1799','Found'],['1802','British Museum'],['1815','Philae obelisk','found'],['1819','Young reads','royal names'],['1822',"Champollion's",'Lettre'],['1824','Précis']];
      rows.forEach((lines,i)=>H.reveal(ctx,o,[.32,.32,.32,.56,.49,.84,.87][i],[.32,.32,.32,.56,.49,.84,.87][i],()=>{
        const x=48+(i%4)*305,y=i<4?438:538;
        H.line(ctx,[[x,y-15],[x+260,y-15]],hot||C.blueLt,2);
        lines.forEach((s,j)=>H.text(ctx,s,x,y+18+j*38,hot||(j===0?C.amber:C.text)));
      }));
    },4);
    H.note(ctx,o,['Royal-name step only; not a reproduction.']);
  });}H.register('decRosetta',{draw});
})();
