/* EXPLAIN.gamedesignLevelDesign.draw(ctx,V,o={p,t,alpha,labels,highlight,
   unlocked:false,cursor:0..1}). Default key gate closed. Cursor omitted: t-driven
   reading marker, stopped before the closed gate. Symbolic route and pacing,
   not a playable map. Parts: pacing (owns curve/rest/test/rest-again), route,
   key,gate,landmark,goal,player. Gate state never changes from t alone. */
(function(){'use strict';
  const {kit:K,gamedesignKit:H}=EXPLAIN,F=FLAT,C=F.C;
  function draw(ctx,V,s={}){s=K.state(H.options(s));return K.view(ctx,{...H.V,view:V,alpha:s.alpha},()=>{
    const open=s.unlocked===true,u=K.number(s.cursor,{fallback:F.mod(s.t*.1,1),min:0,max:1}),x=Math.min(140+1000*u,open?1140:635);
    H.heading(ctx,s,'Level design: pacing, gates, landmarks','Schematic route; pacing heights are illustrative.');
    H.subtitle(ctx,s,open?'State: key gate unlocked':'State: find the key before passing the gate');
    H.scope(ctx,s,'pacing',()=>{
      H.text(ctx,s,'name','Intensity',80,213);
      H.line(ctx,s,'curve',[[280,228],[420,200],[580,245],[750,182],[930,245],[1140,220]],C.blueLt,4);
      H.text(ctx,s,'rest','Rest',320,289,36,'center');
      H.text(ctx,s,'test','Test',750,289,36,'center');
      H.text(ctx,s,'rest-again','Rest',1110,289,36,'center');
    });
    H.scope(ctx,s,'route',()=>{
      H.line(ctx,s,'before-gate',[[140,435],[665,435]],C.tealLt,9);
      H.line(ctx,s,'after-gate',[[695,435],[1140,435]],C.tealLt,9,open?[]:[14,12]);
    },'edge');
    H.scope(ctx,s,'key',(p,h)=>{
      K.paint(ctx,{p},()=>{ctx.strokeStyle=F.mixHex(C.amber,C.coral,h);ctx.lineWidth=6;ctx.beginPath();ctx.arc(395,370,15,0,F.TAU);ctx.moveTo(410,370);ctx.lineTo(450,370);ctx.lineTo(450,383);ctx.moveTo(436,370);ctx.lineTo(436,380);ctx.stroke();});
      H.text(ctx,s,'name','Key',420,521,36,'center');
    },'mark');
    H.scope(ctx,s,'gate',(p,h)=>{
      K.paint(ctx,{p},()=>{ctx.strokeStyle=F.mixHex(C.blueLt,C.coral,h);ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(660,380);ctx.lineTo(680,380);ctx.lineTo(open?755:680,open?350:475);ctx.stroke();if(!open){for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(661,397+i*25);ctx.lineTo(699,397+i*25);ctx.stroke();}}});
      H.text(ctx,s,'name',open?'Open gate':'Key gate',680,521,36,'center');
    },'region');
    H.scope(ctx,s,'landmark',(p,h)=>{
      K.paint(ctx,{p},()=>{ctx.fillStyle=F.mixHex(C.teal,C.coral,h);ctx.beginPath();F.line(ctx,[[915,407],[915,353],[905,353],[905,332],[924,332],[924,346],[939,346],[939,332],[957,332],[957,353],[947,353],[947,407]]);ctx.closePath();ctx.fill();});
      H.text(ctx,s,'name','Landmark',930,566,36,'center');
    },'region');
    H.scope(ctx,s,'goal',(p,h)=>{
      K.paint(ctx,{p},()=>{ctx.strokeStyle=C.blueLt;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(1140,435);ctx.lineTo(1140,351);ctx.stroke();ctx.fillStyle=F.mixHex(C.blue,C.coral,h);ctx.beginPath();F.line(ctx,[[1140,351],[1182,369],[1140,386]]);ctx.closePath();ctx.fill();});
      H.text(ctx,s,'name','Goal',1140,521,36,'center');
    },'mark');
    H.marker(ctx,s,'player',x,435);
    H.annotation(ctx,s,'landmark-purpose','A visible landmark helps orientation.',80,615);
  });}K.register('gamedesignLevelDesign',{draw},{prefix:'gamedesign'});
})();
