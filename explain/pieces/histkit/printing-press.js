/* Four persistent metal blocks make two example words. Ledger R001-R014.
   Shared page clock and Flow path sampling; a typical wooden hand press. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const letters=[['R',234,398,756],['E',122,398,644],['A',234,286,532],['D',122,286,420]];
  const cycles=[[5,6.2,7.2],[7.2,8.3,9.1],[12,13,13.8]];
  const stages=[[0,'1. Set the letters backwards'],[4,'2. Ink, press, lift'],
    [7.2,'3. Ink again, press again'],[9.1,'4. Move the same letters'],[11.3,'5. A new page, no new type']];
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock,part=(id,kind,paint)=>H.part(ctx,o,id,kind,paint);
    H.title(ctx,o,'How a printing press worked');
    H.stage(ctx,o,stages.filter(([at])=>t>=at).at(-1)[1]);
    // Every change of position is sampled by the shared Flow component.
    const point=(path,a,b)=>M.moverPoint(path,F.seg(t,a,b),{ease:F.smooth});
    const progress=(a,b)=>point([[0,0],[1,0]],a,b)[0];
    const cycle=cycles.find(([a,b])=>t>=a&&t<b);
    let drop=0;
    if(cycle){const [a,b]=cycle,m=(a+b)/2;
      drop=t<m?point([[0,0],[0,146]],a,m)[1]:point([[0,146],[0,0]],m,b)[1];}
    part('frame','press',hot=>{
      for(const x of [310,828])K.box(ctx,{x,y:170,w:28,h:464,radius:3,fill:C.tealDk,stroke:hot||C.teal,width:3});
      K.box(ctx,{x:300,y:164,w:566,h:35,radius:4,fill:C.teal,stroke:hot||C.tealLt,width:2});
      K.box(ctx,{x:300,y:622,w:566,h:20,radius:3,fill:hot||C.teal});
    });
    part('type-case','tray',hot=>{
      K.box(ctx,{x:64,y:228,w:226,h:226,radius:4,fill:C.navy,stroke:hot||C.teal,width:5});
      K.path(ctx,{points:[[177,228],[177,454]],stroke:hot||C.teal,width:4});
      K.path(ctx,{points:[[64,341],[290,341]],stroke:hot||C.teal,width:4});
    });
    part('type-name','label',hot=>H.text(ctx,'metal type',177,505,{align:'center',color:hot||C.textDim}));
    part('bed','bed',hot=>{
      K.box(ctx,{x:348,y:548,w:470,h:36,radius:4,fill:C.tealDk,stroke:hot||C.tealLt,width:3});
      for(const x of [420,532,644,756])K.box(ctx,{x:x-50,y:450,w:100,h:100,radius:3,fill:C.navy,stroke:hot||C.blue,width:2});
    });
    // Fresh ink before every copy: left, back right, and left again for the new word.
    const ball=t<4?[866,482]:t<5?point([[866,482],[320,482]],4,5):
      t<6.2?[320,482]:t<11.3?point([[320,482],[866,482]],6.2,7.2):point([[866,482],[320,482]],11.3,12);
    for(let i=0;i<4;i++){
      const [letter,x,y,slot]=letters[i],start=.6+.85*i,end=start+.85;
      // The nearest letter goes first, so no block crosses one still in the case.
      const route=[[x,y],...(i===3?[[234,286]]:[]),...(i>1?[[234,398]]:[]),[360,400],
        ...(i<3?[[slot-56,400]]:[]),[slot,500]];
      let pos=point(route,start,end);
      // One lane above the row: R steps back to the case, D crosses, R returns.
      if(letter==='R'&&t>=9.1)pos=t<10.6?point([[756,500],[756,400],[234,398]],9.1,9.95):
        point([[234,398],[360,400],[420,400],[420,500]],10.6,11.3);
      if(letter==='D'&&t>=9.85)pos=point([[420,500],[420,400],[756,400],[756,500]],9.85,10.65);
      const moving=t>=start&&t<end||letter==='R'&&(t>=9.1&&t<9.95||t>=10.6&&t<11.3)||letter==='D'&&t>=9.85&&t<10.65;
      const inked=t>=5||t>=4&&slot>=ball[0];
      part('block-'+letter,'type',hot=>{
        const [xx,yy]=pos;
        K.box(ctx,{x:xx-48,y:yy-48,w:96,h:96,radius:5,fill:C.blue,stroke:hot||(moving?C.amber:C.blueLt),width:3});
        K.box(ctx,{x:xx-42,y:yy-42,w:84,h:81,radius:3,fill:C.blueLt,stroke:null});
        // Reflect the glyph itself as well as reversing the order of blocks.
        ctx.save();ctx.translate(xx,yy+27);ctx.scale(-1,1);
        H.text(ctx,letter,0,0,{size:76,weight:700,align:'center',color:hot||(inked?C.ink:C.blue)});
        ctx.restore();
      });
    }
    part('ink-ball','tool',hot=>{
      const [x,y]=ball;
      K.path(ctx,{points:[[x,y-32],[x,y-76]],stroke:hot||C.tealLt,width:17});
      K.marker(ctx,{x,y:y-13,rx:43,ry:35,fill:C.ink,stroke:hot||(t>=4&&t<5||t>=6.2&&t<7.2||t>=11.3&&t<12?C.amber:C.blueLt),width:4});
      H.text(ctx,'ink',x,y-1,{align:'center',color:hot||C.text});
    });
    // The screw, pull bar and plate are one connected press assembly.
    part('screw','screw',hot=>{
      K.box(ctx,{x:570,y:198,w:36,h:74+drop,radius:2,fill:C.blueLt,stroke:hot||C.blue,width:2});
      for(let y=205;y<262+drop;y+=14)K.path(ctx,{points:[[572,y],[604,y+10]],stroke:hot||C.blue,width:3});
      K.path(ctx,{points:[[508,232+drop],[668,232+drop]],stroke:hot||(drop>0?C.amber:C.tealLt),width:10});
    });
    part('platen','plate',hot=>K.box(ctx,{x:362,y:268+drop,w:452,h:25,radius:3,fill:hot||C.tealLt,stroke:C.tealDk,width:3}));
    for(const [id,y] of [['read',252],['dear',534]])part('pile-'+id,'pile',hot=>
      K.box(ctx,{x:936,y:y-65,w:232,h:130,radius:3,fill:null,stroke:hot||C.blue,width:2}));
    // Three blank sheets hang under the plate and travel with it; the front one
    // meets the type, comes off and turns over. Its top never covers the plate.
    for(let i=2;i>=0;i--){
      const [a,lift,land]=cycles[i],q=progress(lift,land),done=t>=land;
      const dest=[1052+i%2*8,i===2?534:252-i*8];
      const press=t>=a&&t<lift?drop/146:0,w=436-204*q,h=46+74*press+84*q;
      const pos=t<lift?[588,296+drop+h/2]:point([[588,319],dest],lift,land);
      const turn=done?1:Math.max(.025,Math.abs(1-2*q));
      part('sheet-'+(i+1),'paper',hot=>{
        ctx.save();ctx.translate(pos[0],pos[1]);ctx.scale(turn,1);
        K.box(ctx,{x:-w/2,y:-h/2,w,h,radius:3,fill:C.text,stroke:hot||C.blueLt,width:2});
        // Ink is on the hidden face after lifting; turning exposes the print.
        if(t>=lift&&q>=.5)H.text(ctx,i===2?'DEAR':'READ',0,25,
          {size:72,weight:700,align:'center',color:hot||C.ink});
        ctx.restore();
      });
    }
    const copies=cycles.slice(0,2).filter(([, ,land])=>t>=land).length;
    part('copies-name','label',hot=>H.text(ctx,'copies of READ',1052,366,{align:'center',color:hot||C.textDim}));
    part('copies','number',hot=>H.text(ctx,copies?String(copies):'?',1052,430,
      {align:'center',size:56,weight:650,color:hot||(copies&&t<9.1?C.amber:C.text)}));
    ctx.save();ctx.font=F.font(36,500);
    const note=ctx.measureText('Schematic of an early wooden hand press. Example words.').width<=1152?
      'Schematic of an early wooden hand press. Example words.':'Schematic hand press. Example words.';
    ctx.restore();H.note(ctx,o,note);
  });}
  K.register('histkitPrintingPress',{draw},{prefix:'histkit'});
})();
