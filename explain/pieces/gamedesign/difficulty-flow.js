/* EXPLAIN.gamedesignDifficultyFlow.draw(ctx,V,o={p,t,alpha,labels,highlight,
   mode:'curve'|'flow',cursor:0..1}). Default curve. Schematic normalized axes,
   no measured difficulty or universal formula. cursor is a reading fraction;
   omitted cursor moves with t. Parts: axes,challenge or flow-channel,reader,
   anxiety,boredom,flow-label. Polygon is an illustrative flow band. */
(function(){'use strict';
  const K=EXPLAIN.kit, E=EXPLAIN,H=E.gamedesignKit,F=FLAT,C=F.C;
  const samples=[[0,.12],[.17,.35],[.30,.25],[.48,.62],[.62,.43],[.80,.85],[1,.65]];
  function draw(ctx,V,s={}){s=K.state(H.options(s));return K.view(ctx,{...H.V,view:V,alpha:s.alpha},()=>{
    const flow=s.mode==='flow',u=K.number(s.cursor,{fallback:F.mod(s.t*.1,1),min:0,max:1});
    H.heading(ctx,s,flow?'The flow channel':'A difficulty curve','Conceptual model; experience varies by player and task.');
    H.subtitle(ctx,s,flow?'Challenge and skill considered together':'One possible rhythm: challenge, relief, challenge');
    const X=x=>190+950*x,Y=y=>550-330*y;
    H.scope(ctx,s,'axes',()=>{
      H.line(ctx,s,'x',[[190,550],[1160,550]]);H.line(ctx,s,'y',[[190,550],[190,205]]);
      H.text(ctx,s,'challenge','Challenge',190,183);
      H.text(ctx,s,'horizontal',flow?'Skill →':'Progress →',1160,603,36,'right');
      H.text(ctx,s,'low','Low',167,565,36,'right',C.textDim);
    },'axis');
    if(flow){
      H.scope(ctx,s,'flow-channel',(p,h)=>K.paint(ctx,{p},()=>{
        const pts=[[X(0),Y(0)],[X(.16),Y(0)],[X(1),Y(.84)],[X(1),Y(1)],[X(.84),Y(1)],[X(0),Y(.16)]];
        E.parts.outline(ctx,pts);ctx.fillStyle=F.rgba(F.mixHex(C.teal,C.coral,h),.35);ctx.beginPath();F.line(ctx,pts);ctx.closePath();ctx.fill();
      }),'region');
      H.text(ctx,s,'anxiety','Anxiety',350,285,38,'center');
      H.text(ctx,s,'boredom','Boredom',965,506,38,'center');
      H.text(ctx,s,'flow-label','Flow channel',710,356,38,'center',C.tealLt);
      H.marker(ctx,s,'reader',X(u),Y(u));
    }else{
      const pts=samples.map(([x,y])=>[X(x),Y(y)]);H.line(ctx,s,'challenge',pts,C.amber,6);
      let i=0;while(i<samples.length-2&&samples[i+1][0]<u)i++;
      const a=samples[i],b=samples[i+1],v=F.lerp(a[1],b[1],(u-a[0])/(b[0]-a[0]));
      H.marker(ctx,s,'reader',X(u),Y(v));
      H.text(ctx,s,'relief','Relief',X(.58),Y(.43)+57,36,'center',C.textDim);
    }
  });}K.register('gamedesignDifficultyFlow',{draw},{prefix:'gamedesign'});
})();
