/* A first number shifts a schematic reasonable range and the resulting deal.
   Shared transformation; no measured salaries or fixed conversion rate. N001-N014. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const stages=[{label:'Before a first number',transition:'A first number lands'},
    {label:'First number fixed',transition:'What seems reasonable shifts'},
    {label:'Reasonable range shifted',transition:'The counter and the deal'},
    {label:'The first number shifts what seems fair'}];
  // Authored beats feed the shared transformation's equal holds and changes.
  const beats=[0,.6,2,2.05,6.25,6.3,13.3,16];
  const clock=[0,2,14/3,20/3,28/3,34/3,14,16];
  function beatTime(t){let i=0;while(i<beats.length-2&&t>beats[i+1])i++;
    return F.lerp(clock[i],clock[i+1],F.seg(t,beats[i],beats[i+1]));}
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'Anchoring in a salary talk');
    M.transformation(ctx,beatTime(o.clock),{duration:16,hold:2,ease:'linear',stages,draw(c,s){
      const progress=i=>s.from>i?1:s.from===i&&s.to>i?s.p:0;
      const land=F.smooth(progress(0)),shift=F.smooth(progress(1)),finish=progress(2);
      const counter=F.ease.out(F.seg(finish,0,3.3/7));
      const deal=F.smooth(F.seg(finish,3.3/7,4.6/7));
      const pull=F.smooth(F.seg(finish,4.6/7,5.8/7));
      const trace=F.seg(finish,5.8/7,1);
      const left=F.lerp(370,570,shift),width=F.lerp(260,300,shift);
      const pinY=F.lerp(350,430,land),counterX=F.lerp(1000,870,counter);
      const dealX=F.lerp(500,700,deal),pullX=F.lerp(512,700,pull);
      const label=o.clock<.6?'A number can pull a deal':o.clock<2.05?'1. A first number lands':
        o.clock<6.3?'2. What seems reasonable shifts':o.clock<9.6?'3. The counter moves away, then stops':
        o.clock<12.1?'4. The deal lands above the ghost':o.clock<13.3?
        '5. Pulled, but not to the first number':'The first number shifts what seems fair';
      H.stage(c,o,label);
      H.part(c,o,'reasonable-band','range',hot=>K.box(c,{x:left,y:360,w:width,h:140,radius:22,
        fill:hot||H.mix(C.navy,C.blue,.6),stroke:hot||(shift>0&&shift<1?C.amber:C.blueLt),width:3}));
      H.part(c,o,'reasonable-name','label',hot=>H.text(c,'seems reasonable',left+width/2,340,
        {align:'center',color:hot||C.text}));
      H.part(c,o,'salary-scale','scale',hot=>{
        K.path(c,{points:[[100,430],[1180,430]],stroke:hot||C.blueLt,width:12});
        // Trace the remaining distance on the bar; no extra opening dot or arrow.
        K.path(c,{points:[[700,430],[F.lerp(700,1000,trace),430]],
          stroke:hot||(o.clock>=12.1&&o.clock<13.3?C.amber:C.blueLt),width:12});
      });
      H.part(c,o,'lower-name','label',hot=>H.text(c,'lower',100,500,{color:hot||C.textDim}));
      H.part(c,o,'higher-name','label',hot=>H.text(c,'higher',1180,500,{align:'right',color:hot||C.textDim}));
      H.part(c,o,'ghost-tick','mark',hot=>{
        c.save();c.setLineDash([10,9]);
        K.path(c,{points:[[500,370],[500,490]],stroke:hot||C.text,width:5});
        c.restore();
      });
      H.part(c,o,'ghost-name','label',hot=>H.text(c,'no first number',500,578,
        {align:'right',color:hot||C.text}));
      H.part(c,o,'first-number','pin',hot=>{
        const ink=hot||(land<1?C.amber:C.textDim);
        K.path(c,{points:[[1000,pinY-126],[1000,pinY]],stroke:ink,width:10});
        K.marker(c,{x:1000,y:pinY-156,rx:30,fill:C.navy,stroke:ink,width:5});
      });
      H.part(c,o,'first-name','label',hot=>H.text(c,'first number',950,pinY-143,
        {align:'right',color:hot||C.text}));
      H.part(c,o,'counter-marker','mark',hot=>{
        K.path(c,{points:[[counterX,406],[counterX+24,430],[counterX,454],[counterX-24,430]],
          closed:true,fill:C.navy,stroke:hot||(counter>0&&counter<1?C.amber:C.blueLt),width:5});
      });
      H.part(c,o,'counter-name','label',hot=>H.text(c,'counter',counterX,538,
        {align:'center',color:hot||C.text}));
      H.part(c,o,'settled-marker','mark',hot=>{
        K.marker(c,{x:dealX,y:430,rx:26,fill:hot||(deal>0&&deal<1?C.amber:C.text),stroke:C.ink,width:4});
      });
      H.part(c,o,'settled-name','label',hot=>H.text(c,'deal',dealX,538,
        {align:'center',color:hot||C.text}));
      H.part(c,o,'pull-bracket','span',hot=>{
        const ink=hot||(o.clock>=10.9?C.coral:C.textDim);
        K.path(c,{points:[[500,594],[500,606],[pullX,606],[pullX,594]],stroke:ink,width:5});
      });
      H.part(c,o,'pull-name','label',hot=>H.text(c,"the anchor's pull",(500+pullX)/2,646,
        {align:'center',color:hot||(o.clock>=10.9?C.coral:C.textDim)}));
    }});
    cNote(ctx,o);
  });}
  function cNote(c,o){
    c.save();c.font=F.font(36,500);
    const text='Schematic: no real salaries; most studies are role-plays.';
    const fit=Math.min(1,1152/c.measureText(text).width);
    c.translate(64,0);c.scale(fit,1);c.translate(-64,0);H.note(c,o,text);c.restore();
  }
  K.register('hiringAnchoring',{draw},{prefix:'hiring'});
})();
