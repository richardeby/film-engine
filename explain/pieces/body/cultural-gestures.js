/* EXPLAIN.bodyGestures.draw(ctx,V,{p,t,labels,highlight,alpha,
   gesture:'ring'|'v',parts,only,except}). Selected, non-exhaustive emblem uses:
   thumb/index ring: OK in some US contexts; money in some Japanese contexts.
   V: palm outward victory/peace; inward can insult in Britain. NOT rules about
   every member of a country. Parts: use-left,use-right; each owns hand/palm,
   fingers,thumb,orientation/caption. t animates emphasis only. Schematic hands. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.bodyKit,F=window.FLAT,C=F.C;
  function hand(ctx,S,x,y,gesture,back) {
    H.group(ctx,S,'hand','group',T=>{
      ctx.save();ctx.translate(x,y);ctx.scale(back?-1:1,1);x=0;y=0;
      try {
      H.paint(ctx,T,'palm','region',U=>H.box(ctx,x-53,y-52,106,124,H.color(U,C.tealLt),34));
      H.paint(ctx,T,'wrist','region',U=>H.box(ctx,x-31,y+48,62,75,H.color(U,C.teal),12));
      if(gesture==='v') {
        [['index',[-22,-35],[-47,-152]],['middle',[14,-36],[38,-155]]].forEach(([id,a,b])=>
          H.paint(ctx,T,id,'region',U=>H.capsule(ctx,[x+a[0],y+a[1]],[x+b[0],y+b[1]],14,H.color(U,C.tealLt))));
        H.paint(ctx,T,'folded-fingers','region',U=>{H.box(ctx,x+8,y-36,42,54,H.color(U,C.tealDk),15);});
        H.paint(ctx,T,'thumb','region',U=>H.capsule(ctx,[x-47,y+14],[x+19,y-3],14,H.color(U,C.teal)));
      } else {
        H.paint(ctx,T,'thumb-index-ring','region',U=>{
          ctx.lineWidth=15;ctx.strokeStyle=H.color(U,C.tealLt);ctx.beginPath();ctx.ellipse(x-49,y-60,28,35,-.35,0,F.TAU);ctx.stroke();
        });
        [['middle',-8,-146],['ring',26,-132],['little',53,-102]].forEach(([id,dx,dy])=>
          H.paint(ctx,T,id,'region',U=>H.capsule(ctx,[x+dx*.7,y-30],[x+dx,y+dy],11,H.color(U,C.tealLt))));
      }
      H.paint(ctx,T,'surface-detail','edge',U=>{
        if(back)for(const dx of [-20,5,29])H.line(ctx,[[x+dx,y-15],[x+dx+2,y+22]],H.color(U,C.tealDk),3);
        else H.line(ctx,[[x-25,y+19],[x,y+32],[x+24,y+13]],H.color(U,C.tealDk),3);
      });
      } finally {ctx.restore();}
    });
  }
  H.register('bodyGestures',(ctx,S)=>{
    const v=S.gesture==='v';
    H.header(ctx,S,'Gestures depend on cultural context','Selected uses; communities and situations vary');
    [0,1].forEach(i=>H.group(ctx,S,i?'use-right':'use-left','group',T=>{
      const x=i?955:325;hand(ctx,T,x,360,v?'v':'ring',v&&i===1);
      H.annotation(ctx,T,'context',v?(i?'Palm inward: Britain':'Palm outward'):(i?'Some Japanese uses':'Some US uses'),x,181,{align:'center'});
      H.annotation(ctx,T,'meaning',v?(i?'Can be insulting':'Victory / peace'):(i?'Money':'“OK”'),x,550,{align:'center',size:40});
    }));
    H.footer(ctx,S,v?'Orientation matters; neither meaning is universal.':'The same handshape can carry different learned meanings.');
  });
})();
