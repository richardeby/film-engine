/* Two round pipes, one twice as wide; same length, wall and flow speed.
   Width is the inside width and the walls count as thin: openings 80 and
   160 px wide, laid flat 251.3 and 502.7 px, one tank against four, one share
   125.7 px. Each flat wall is the floor its tanks stand on.
   Schematic water and tanks; ledger E001-E009. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const FLOOR=500,THICK=26,TANK=112,HIGH=116,LEFT=64,ALIGN=558,RING=232,WALL=6;
  // One setting differs between the copies: the pipe's width.
  const COPY={
    1:{id:'narrow',x:LEFT,ring:LEFT+63,name:'narrow pipe',nameX:LEFT+126,tanks:1},
    2:{id:'wide',x:500,ring:500+266,name:'twice as wide',nameX:500+368,tanks:4}
  };
  const rim=width=>Math.PI*80*width,share=rim(2)/4;
  const STAGES=[[0,'1. Twice as wide: twice the material'],[3.2,'2. Same speed: four times the water'],
    [6.8,'3. One share of the wall for each tank'],[8.8,'4. Half the material for one tank']];
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    const t=o.clock,part=(id,kind,paint)=>H.part(ctx,o,id,kind,paint);
    const ease=(a,b)=>F.smooth(F.seg(t,a,b)),line=t<13?C.amber:C.tealLt;
    H.title(ctx,o,'Economies of scale');
    H.stage(ctx,o,STAGES.filter(([at])=>t>=at).at(-1)[1]);
    const unroll=F.seg(t,.6,3),fill=F.seg(t,3.2,6.6),spread=ease(6.8,8.6),gap=F.seg(t,11,12.6);
    M.comparison(ctx,t,{start:.6,end:12.6,steps:1000,ease:'linear',
      setting:{label:'Pipe width',values:[1,2]},sample:(step,width)=>width/(width*width),
      drawCopy(c,s){
        const width=s.settingValue,q=COPY[width],r=40*width,y=RING,long=rim(width);
        // The pipe's open end: water inside, a wall of the same thickness on both.
        part(q.id+'-pipe','pipe',hot=>{
          K.marker(c,{x:q.ring,y,rx:r,ry:r,fill:hot||(t>=3.2&&t<6.6?C.teal:C.tealDk)});
          K.path(c,{points:arc(q.ring,y,r+WALL/2,0,1),stroke:hot||C.blueLt,width:WALL});
          if(unroll>0&&unroll<1)K.path(c,{points:arc(q.ring,y,r+WALL/2,0,unroll),stroke:hot||C.amber,width:WALL});
        });
        part(q.id+'-pipe-name','label',hot=>H.text(c,q.name,q.nameX,RING+12,{color:hot||C.text}));
        // The same wall laid flat: the floor under the tanks.
        part(q.id+'-floor-guide','guide',hot=>K.path(c,{points:[[Math.min(q.x+long*unroll,q.x+long-.5),FLOOR+THICK/2],[q.x+long,FLOOR+THICK/2]],
          stroke:hot||C.blue,width:unroll<1?3:.01,dash:[8,8]}));
        part(q.id+'-wall','strip',hot=>{
          const n=width===2?4:1,piece=long/n,pitch=piece+10*(width===2?spread:0);
          for(let i=0;i<n;i++){
            const w=F.clamp(long*unroll-piece*i,0,piece);
            if(w>.5)K.box(c,{x:q.x+pitch*i,y:FLOOR,w,h:THICK,radius:0,
              fill:hot||(unroll<1||width===2&&spread>0&&spread<1?C.amber:C.blueLt),stroke:null});
          }
        });
        const side=q.x+long+(width===2?30:0)+22;
        part(q.id+'-material-name','label',hot=>H.text(c,'material',side,FLOOR-34,{color:hot||C.textDim}));
        part(q.id+'-material','number',hot=>H.text(c,unroll===1?String(width):'?',
          side,FLOOR+THICK+4,{size:64,weight:650,color:hot||(unroll===1?C.text:C.textDim)}));
        for(let i=0;i<q.tanks;i++){
          const x=q.x+(width===2?(share+10*spread)*i+(share-TANK)/2:(share-TANK)/2),top=FLOOR-HIGH-6;
          if(fill>0&&fill<1)E.parts.unowned(c,()=>{
            // Every stream is the same width and falls at the same pace.
            const from=q.ring+(i-(q.tanks-1)/2)*36,lip=y+Math.sqrt(r*r-(from-q.ring)**2)+8;
            K.path(c,{points:[[from,lip],[x+TANK/2,top-6],[x+TANK/2,top+HIGH-(HIGH-4)*fill]],stroke:C.tealLt,width:12,
              dash:[26,12],dashOffset:-t*120});
          });
          part(q.id+'-tank-'+(i+1),'tank',hot=>{
            K.box(c,{x,y:top+HIGH-Math.max(2,(HIGH-4)*fill)-2,w:TANK,h:Math.max(2,(HIGH-4)*fill),radius:0,
              fill:hot||(fill>0&&fill<1?C.tealLt:C.teal),stroke:null});
            K.path(c,{points:[[x,top],[x,top+HIGH],[x+TANK,top+HIGH],[x+TANK,top]],stroke:hot||C.blueLt,width:4});
          });
        }
      },
      // The half that one tank no longer needs.
      drawGap(c){if(gap>0)part('saved-half','gap',hot=>K.box(c,{x:LEFT+share,y:ALIGN+2,w:Math.max(3,share*gap),h:THICK-4,
        // The highlight color is coral too, so a picked outline also gets thicker.
        radius:0,fill:null,stroke:hot||C.coral,width:hot?9:4}));}});
    // One tank's share of the wide wall goes under the narrow pipe's strip.
    const go=ease(8.8,11),landed=t>=11;
    part('one-tank-guide','guide',hot=>K.path(ctx,{points:[[LEFT,ALIGN+THICK/2],[LEFT+rim(1),ALIGN+THICK/2]],
      stroke:hot||C.blue,width:3,dash:[8,8]}));
    if(go>0)part('one-tank-share','strip',hot=>{
      const at=M.moverPoint([[COPY[2].x,FLOOR],[COPY[2].x-60,ALIGN],[LEFT,ALIGN]],go,{ease:x=>x});
      K.box(ctx,{x:at[0],y:at[1],w:share,h:THICK,radius:0,fill:hot||(landed?C.blueLt:C.amber),stroke:null});
    });
    // The result sits under its strip, clear of the share's path.
    part('one-tank-number','number',hot=>H.text(ctx,gap===1?'1/2':'?',LEFT,ALIGN+THICK+58,
      {size:64,weight:650,color:hot||(gap===1?C.text:C.textDim)}));
    part('one-tank-name','label',hot=>H.text(ctx,'material for one tank, wide pipe',LEFT+124,ALIGN+THICK+52,{color:hot||C.text}));
    H.note(ctx,o,'Same length, thin wall and flow speed. Schematic.');
  });}
  // Clockwise from the top, as points so the sweep and the ring share one shape.
  function arc(x,y,r,a,b){
    const n=Math.max(2,Math.ceil(72*(b-a)));
    return Array.from({length:n+1},(_,i)=>{const q=-Math.PI/2+F.TAU*(a+(b-a)*i/n);return [x+r*Math.cos(q),y+r*Math.sin(q)];});
  }
  K.register('econScalePipes',{draw},{prefix:'econ'});
})();
