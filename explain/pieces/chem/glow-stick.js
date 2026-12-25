/* Two separated liquids meet; chemical energy reaches a dye before light leaves it.
   Shared page Zoom and retained shape changes. Schematic tokens, G001-G012. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const BLUE=H.mix(C.blueLt,C.navy,.45);
  const DULL=H.mix(H.mix(C.tealDk,C.textDim,.35),C.navy,.35);
  const TOKEN=H.mix(C.textDim,C.navy,.76);
  const FOCUS={x:578,y:406,w:124,h:124};
  const stages=[[0,'Two liquids kept apart'],[.6,'1. Bend the stick'],[1.5,'2. The inner tube breaks'],
    [2.6,'3. Inside: the liquids mix'],[5.2,'4. They react'],
    [6.8,'5. The dye takes the energy'],[8.6,'6. The dye gives off light'],
    [11,'7. The glow spreads']];
  function tubePoints(b){
    return Array.from({length:41},(_,i)=>{
      const x=175+930*i/40;
      return [x,400+b*(70-110*((x-640)/465)**2)];
    });
  }
  function glassPoints(t){
    const split=F.smooth(F.seg(t,1.5,2.1)),gap=15*split;
    const left=[[230,365-14*split],[640-gap,365+70*split],
      [636-gap,385+70*split],[647-gap,401+70*split],
      [635-gap,420+70*split],[640-gap,435+70*split],[230,435-14*split]];
    const right=[[640+gap,365+70*split],[1050,365-14*split],
      [1050,435-14*split],[640+gap,435+70*split],
      [648+gap,415+70*split],[638+gap,398+70*split],[648+gap,382+70*split]];
    return {left,right,split};
  }
  function outer(c,o,focusOnly=false){
    const t=o.clock,b=F.smooth(F.seg(t,.6,2.6)),line=tubePoints(b);
    const {left,right,split}=glassPoints(t);
    const lit=t>=10.4,spread=F.smooth(F.seg(t,11,13.2));
    H.part(c,o,'plastic-tube','tube',hot=>{
      K.path(c,{points:line,stroke:hot||C.textDim,width:210});
    });
    H.part(c,o,'liquid','liquid',hot=>{
      K.path(c,{points:line,stroke:hot||DULL,width:198});
      if(lit){
        const reach=40+425*spread;
        const glowing=F.sub(F.poly(line),.5-reach/930,.5+reach/930);
        K.path(c,{points:glowing,stroke:hot||C.tealLt,width:192});
      }
    });
    H.part(c,o,'glass-tube','tube',hot=>{
      // One continuous glass sleeve before the snap, two jagged halves after it.
      const intact=[[230,365],[1050,365],[1050,435],[230,435]];
      const contours=t<1.5?[intact]:[left,right];
      contours.forEach(points=>K.path(c,{points,closed:true,
        fill:t<3.2?BLUE:null,stroke:hot||(lit?C.navy:C.textDim),width:hot?7:4}));
    });
    if(focusOnly)return;
    H.part(c,o,'plastic-name','label',hot=>{
      H.text(c,'plastic tube',135,602,{color:hot||C.text});
      K.path(c,{points:[[220,562],[220,508-25*b]],stroke:hot||C.textDim,width:2});
    });
    H.part(c,o,'glass-name','label',hot=>{
      H.text(c,'thin glass tube',900,275,{align:'right',color:hot||C.text});
      const top=365+70*split-84*split*(870-640-15*split)/(410-15*split);
      K.path(c,{points:[[870,290],[870,top]],stroke:hot||C.textDim,width:2});
    });
  }
  // Outline of a row of capsules (left, right, radius): along the top, back along the bottom.
  // The same number of points every time, so two rows can morph into each other smoothly.
  function capsules(row,n=96){
    const a=row[0][0],b=row.at(-1)[1],top=[];
    for(let i=0;i<=n;i++){
      const x=a+(b-a)*(1-Math.cos(Math.PI*i/n))/2;
      const h=Math.max(...row.map(([l,r,q])=>x<l||x>r?0:
        Math.sqrt(Math.max(0,q*q-Math.max(0,l+q-x,x-r+q)**2))));
      top.push([x,420-h]);
    }
    return [...top,...top.slice(1,-1).reverse().map(([x,y])=>[x,840-y])];
  }
  const JOINED=capsules([[330,610,80],[610,810,80]]),PRODUCT=capsules([[420,760,90]]);
  function inside(c,o){
    const t=F.clamp(o.clock,3.2,10.4),mix=F.smooth(F.seg(t,3.2,5.2));
    const merge=F.smooth(F.seg(t,5.2,6.8));
    const hand=F.smooth(F.seg(t,6.8,8.6)),light=F.smooth(F.seg(t,8.6,10.4));
    const seam=500+150*mix;
    H.part(c,o,'outer-liquid','liquid',hot=>{
      K.box(c,{x:64,y:180,w:1152,h:460,radius:12,fill:hot||DULL});
    });
    H.part(c,o,'peroxide-liquid','liquid',hot=>{
      K.path(c,{points:[[64,180],[500,180],[500,300],[seam,330],
        [seam+34*mix,420],[seam,510],[500,540],[500,640],[64,640]],
        closed:true,fill:hot||BLUE,stroke:null});
    });
    H.part(c,o,'broken-glass','glass',hot=>{
      [[[480,180],[480,300],[463,322],[484,342]],
        [[520,180],[520,290],[539,310],[516,328]],
        [[480,640],[480,540],[464,520],[486,498]],
        [[520,640],[520,550],[538,530],[516,510]]].forEach(points=>
        K.path(c,{points,stroke:hot||C.textDim,width:hot?9:6}));
    });
    // Transient reactants use shared travel; one shared morph joins their bodies.
    const p=M.moverPoint([[250,420],[470,420]],mix);
    E.parts.unowned(c,()=>{
      if(t<5.2){
        [[p[0],280,'peroxide'],[710,200,'ester']].forEach(([x,w,name])=>{
          K.box(c,{x:x-w/2,y:340,w,h:160,radius:80,fill:TOKEN,stroke:C.textDim,width:3});
          H.text(c,name,x,433,{align:'center',color:C.text});
        });
      }else{
        M.morph(c,JOINED,PRODUCT,merge,{ease:'linear',fillA:TOKEN,
          strokeA:t<6.8?C.amber:C.textDim,width:t<6.8?10:3});
        const name=merge<.45?'':t<6.8?'high energy':t<8.6?'':'used up';
        if(name)H.text(c,name,590,433,{align:'center',color:C.text});
      }
    });
    H.part(c,o,'dye','dye',hot=>{
      K.marker(c,{x:1060,y:420,rx:90,fill:hot||H.mix(TOKEN,C.tealLt,light),
        stroke:hot||(light>0?C.tealLt:C.textDim),width:hot?8:4});
      H.text(c,'dye',1060,433,{align:'center',color:light>.5?C.ink:hot||C.text});
      if(light>0){
        for(let i=0;i<12;i++){
          const a=i*F.TAU/12,r=97+48*light;
          K.path(c,{points:[[1060+97*Math.cos(a),420+97*Math.sin(a)],
            [1060+r*Math.cos(a),420+r*Math.sin(a)]],stroke:hot||C.tealLt,width:hot?9:6});
        }
      }
    });
    if(t>=6.8&&t<=8.6)E.parts.unowned(c,()=>{
      // The energy edge uncoils along the clear space above the token words,
      // then closes on dye's perimeter. It never sweeps across a label.
      const mid=PRODUCT.findIndex(q=>q[0]>=590);
      const source=[...PRODUCT.slice(mid),...PRODUCT.slice(0,mid+1)];
      const bridge=[[source[0][0],260],[1060,260],[1060,330]];
      const rim=Array.from({length:49},(_,i)=>{
        const a=-Math.PI/2+i*F.TAU/48;
        return [1060+90*Math.cos(a),420+90*Math.sin(a)];
      });
      const route=F.poly([...source,...bridge,...rim.slice(1)]);
      const a=F.poly(source).len,b=F.poly([source.at(-1),...bridge]).len;
      const d=F.poly(rim).len,total=a+b+d;
      K.path(c,{points:F.sub(route,hand*(a+b)/total,(a+hand*(b+d))/total),
        stroke:C.amber,width:10});
      H.text(c,'energy',825,244,{align:'center',color:C.amber});
    });
  }
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    M.zoom(ctx,o.clock,{direct:true,stops:[2.6,3.2,3.2001,10.3998,10.4,11],
      from:{draw:c=>outer(c,o),focus:c=>{
        c.save();c.beginPath();c.rect(FOCUS.x,FOCUS.y,FOCUS.w,FOCUS.h);c.clip();
        outer(c,o,true);c.restore();
      }},focus:FOCUS,
      frame:{x:48,y:160,w:1184,h:490},lit:C.textDim,border:C.textDim,
      inside:c=>inside(c,o),overlay:c=>{
        H.title(c,o,'Inside a glow stick');
        const stage=stages.filter(([at])=>o.clock>=at).at(-1)[1];
        H.stage(c,o,stage);
        if(o.labels)H.part(c,o,'note','label',hot=>{
          const full='Schematic. Plain tokens, not real molecule shapes.';
          c.save();c.font=F.font(36,500);
          const note=c.measureText(full).width<=1152?full:'Schematic. Tokens, not real molecules.';c.restore();
          H.text(c,note,64,694,{color:hot||C.textDim});
        });
      }});
  });}
  K.register('chemGlowStick',{draw},{prefix:'chem'});
})();
