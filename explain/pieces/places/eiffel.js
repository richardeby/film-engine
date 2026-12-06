/* Eiffel Tower from the lawns. Shared places floor, parts and marks contract. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers,F=window.FLAT;
  const PALETTES={
    day:{keySide:-1,far:'#89cddd',wall:'#74a490',horizon:'#93b7b1',floor:'#c8b288',shade:'#315875',shadow:'#284c65',rim:'#fff0b7',haze:'#b3d4d6',light:'#fff0ba',accent:'#ad8157',trim:'#41565d',tower:'#8a705e',lawns:'#7aaf66',paths:'#e0cda6',trees:'#377f62',bench:'#a9754d',hedge:'#346e54',air:'#f7e5b1'},
    dusk:{keySide:-1,far:'#de9eaa',wall:'#777d94',horizon:'#9d8fa6',floor:'#b89c8c',shade:'#494c79',shadow:'#3f476b',rim:'#ffd39c',haze:'#c7aabb',light:'#ffdb9d',accent:'#b88267',trim:'#4e526c',tower:'#95715c',lawns:'#6e9279',paths:'#d3b096',trees:'#426f72',bench:'#a77a63',hedge:'#3e6266',air:'#f5d3ad'},
    night:{keySide:-1,far:'#253b68',wall:'#344c68',horizon:'#3c5574',floor:'#61717c',shade:'#253453',shadow:'#202f4f',rim:'#ffd28b',haze:'#617892',light:'#ffe2a3',accent:'#b88c58',trim:'#2a3f56',tower:'#b5935c',lawns:'#3f6c64',paths:'#7c8990',trees:'#285449',bench:'#806b54',hedge:'#21463f',air:'#a4c4ce'}
  };
  for(const C of Object.values(PALETTES))C.frontTrees=C.trees;
  function tree(g,x,y,s,col){const c=g.ctx;H.line(c,[[x,y],[x,y-84*s]],g.C.trim,7*s);H.oval(c,x,y-104*s,31*s,46*s,H.mix(col,g.C.shade,.16));H.oval(c,x+13*s,y-116*s,25*s,34*s,col);H.oval(c,x+20*s,y-127*s,12*s,22*s,H.mix(col,g.C.rim,.15));}
  const base=H.base(true,'yard',{pools:[[860,530,260,70]]});
  base[0].draw=(g,k)=>{const c=g.ctx;H.panel(c,0,0,1280,440,k,0);H.glow(c,1040,108,135,g.C.light,.27);H.oval(c,1040,108,30,30,g.C.light);g.part('horizon',g.C.horizon,a=>{for(let i=0;i<24;i++){const y=355+Math.sin(i*2.7)*12;H.panel(c,i*56,y,58,76,a,1);H.poly(c,[[i*56-3,y],[i*56+29,y-12],[i*56+61,y]],a);}});};
  base[1].draw=(g,k)=>{H.panel(g.ctx,0,394,1280,36,k,0);for(let i=0;i<30;i++)H.oval(g.ctx,i*46,401,29,16,H.mix(k,g.C.haze,.17));};
  H.register('placeEiffel',PALETTES,{path:[640,545,1],lawn:[405,555,1],bench:[1060,570,-1]},base.concat([
    {id:'tower',draw:(g,k)=>{const c=g.ctx;
      g.part('ironwork',k,a=>{
        H.poly(c,[[636,71],[644,71],[665,250],[615,250]],H.grad(c,615,71,50,179,a));
        for(const d of [-1,1]){
          H.poly(c,[[640+d*22,231],[640+d*40,231],[640+d*77,330],[640+d*55,330]],a);
          H.poly(c,[[640+d*55,322],[640+d*78,322],[640+d*139,419],[640+d*94,419]],H.grad(c,500,322,280,97,a));
          H.line(c,[[640+d*5,83],[640+d*24,229],[640+d*61,321],[640+d*119,415]],H.mix(a,g.C.rim,.32),2);
          for(let i=0;i<6;i++){const y=247+i*12,x=640+d*(28+i*4);H.line(c,[[x,y],[x+d*23,y+13],[x+d*5,y+13]],g.C.shade,1.4);}
          for(let i=0;i<4;i++){const y=338+i*18,x=640+d*(65+i*11);H.line(c,[[x,y],[x+d*29,y+16],[x+d*10,y+17]],g.C.shade,2);}
        }
        for(let i=0;i<11;i++){const y=99+i*12,w=5+i*1.3;H.line(c,[[640-w,y],[640+w,y+10],[640-w-1,y+10]],g.C.shade,1.2);}
        c.beginPath();c.moveTo(535,416);c.bezierCurveTo(554,312,726,312,745,416);c.strokeStyle=a;c.lineWidth=10;c.stroke();
        H.panel(c,551,316,178,13,a,1);H.panel(c,596,229,88,10,a,1);H.panel(c,627,73,26,8,a,1);H.line(c,[[640,31],[640,74]],a,4);
        H.line(c,[[549,314],[731,314]],g.C.rim,2);H.line(c,[[595,227],[685,227]],g.C.rim,1.4);
        for(let i=0;i<18;i++)H.line(c,[[555+i*10,313],[555+i*10,305]],a,1.5);
      });
      g.part('sparkles',g.C.light,a=>{if(g.time!=='night')return;const rand=F.rng(g.seed+130);for(let i=0;i<45;i++){const y=85+rand()*321,d=i%2?1:-1,x=640+d*(y<230?(y-70)*.13:y<324?23+(y-230)*.42:63+(y-324)*.65);const q=Math.pow(.5+.5*Math.sin(g.t*2.1+rand()*F.TAU),8);c.save();c.globalAlpha*=q;H.oval(c,x,y,2.1,2.1,a);if(i%6===0){H.line(c,[[x-4,y],[x+4,y]],a,1);H.line(c,[[x,y-4],[x,y+4]],a,1);}c.restore();}});
    }},
    {id:'lawns',draw:(g,k)=>{const c=g.ctx;H.poly(c,[[0,433],[564,433],[472,720],[0,720]],H.grad(c,0,430,560,290,k));H.poly(c,[[718,433],[1280,433],[1280,720],[813,720]],H.grad(c,718,430,562,290,k));for(let i=0;i<9;i++){const y=447+i*29;c.save();c.globalAlpha*=.12;H.line(c,[[0,y],[550-i*9,y]],g.C.rim,11);H.line(c,[[730+i*10,y],[1280,y]],g.C.rim,11);c.restore();}}},
    {id:'paths',draw:(g,k)=>{const c=g.ctx;H.poly(c,[[572,430],[708,430],[804,720],[482,720]],H.grad(c,482,430,322,290,k));H.poly(c,[[0,530],[1280,530],[1280,557],[0,557]],k);for(const pts of [[[572,430],[482,720]],[[708,430],[804,720]]])H.line(c,pts,H.mix(k,g.C.rim,.4),4);}},
    {id:'trees',draw:(g,k)=>{for(const d of [-1,1])for(let i=0;i<6;i++){const x=640+d*(191+i*63),y=422+i*9;g.part('row-'+d+'-'+i,k,a=>tree(g,x,y,.38+i*.11,a));}}},
    {id:'bench',draw:(g,k)=>{const c=g.ctx;H.shadow(c,1118,525,88,12,g.C.shadow);for(const x of [1052,1180])H.line(c,[[x,480],[x,532]],g.C.trim,6);for(let i=0;i<3;i++)H.panel(c,1040,470+i*11,155,7,k,2);H.slab(c,1035,511,165,9,k);}},
    {id:'air',draw:(g,k)=>H.dust(g,k)},
    {id:'hedge',layer:'front',draw:(g,k)=>{const c=g.ctx;for(const x of [0,1120]){H.panel(c,x,689,160,31,k,8);for(let i=0;i<8;i++)H.oval(c,x+i*24,687+Math.sin(i)*5,25,18,H.mix(k,g.C.rim,i%3*.04));}}},
    {id:'frontTrees',layer:'front',draw:(g,k)=>{tree(g,-24,694,1.65,k);tree(g,1300,700,1.72,k);}}
  ]));
})();
