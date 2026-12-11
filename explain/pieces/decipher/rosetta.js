/* EXPLAIN.decRosetta.draw(ctx,V,{p,t,alpha,labels,highlight})
   One decree, readable Greek and a comparison of royal names.
   Source: decipher fact ledger D050-D071 [BM-S], [BM-O], [YPM], [LHL].
   Schematic slab and cartouches; sign positions illustrate shared sounds only.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.decipher,C=window.FLAT.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'Rosetta Stone: royal names');
    H.part(ctx,o,'stone','slab',hot=>{
      H.text(ctx,'Rosetta Stone, 196 BC',48,115,hot||C.tealLt);
      H.box(ctx,48,137,284,211,hot||C.tealLt);
      ['Greek','Demotic','Hieroglyphic'].forEach((s,i)=>{H.text(ctx,s,65,187+i*67,hot||C.text);if(i<2)H.line(ctx,[[64,205+i*67],[315,205+i*67]],hot||C.tealLt,2);});
      H.line(ctx,[[350,150],[370,150],[370,335],[350,335]],hot||C.amber);
      H.lines(ctx,['Same','decree'],388,230,hot||C.amber);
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
        [172,303].forEach(y=>{H.dot(ctx,x,y,22,hot||C.amber);H.text(ctx,s,x,y+12,C.ink,36,'center');});
      });
      H.text(ctx,'Schematic signs; shared p, t, o, l',578,389,hot||C.textDim);
    },3);
    H.part(ctx,o,'timeline','timeline',hot=>{
      const rows=[['196 BC','Decree'],['1799','Found'],['1802','British Museum'],['1815','Philae obelisk','found'],['1819','Young reads','royal names'],['1822',"Champollion's",'Lettre'],['1824','Précis']];
      rows.forEach((lines,i)=>{
        const x=48+(i%4)*305,y=i<4?438:558;
        H.line(ctx,[[x,y-15],[x+260,y-15]],hot||C.blueLt,2);
        lines.forEach((s,j)=>H.text(ctx,s,x,y+18+j*38,hot||(j===0?C.amber:C.text)));
      });
    },4);
    H.note(ctx,o,['Royal-name step only; not a reproduction.']);
  });}H.register('decRosetta',{draw});
})();
