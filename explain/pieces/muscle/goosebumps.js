/* A sympathetic nerve, smooth muscle and fixed-length hair.
   Shared direct page zoom; schematic anatomy and teaching time, G001-G014. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const FOCUS={x:218,y:274,w:132,h:290};
  const STOPS=[2,2.6,2.6001,8.1998,8.2,8.8];
  const SKIN=H.mix(H.mix(C.text,C.amber,.45),C.navy,.20);
  const OUTER=H.mix(SKIN,C.amberCore,.38),DEEP=H.mix(SKIN,C.navy,.16);
  const ROOTS=Array.from({length:8},(_,i)=>250+i*125);
  const SURFACE=366,EXIT=620,ANCHOR=[820,406];
  const NERVE=[[700,646],[700,540],[680,480],[769,420]];
  const SIGNAL=[[700,592],[700,540],[680,480],[769,420]];
  function hair(c,x,y,length,angle,ink,width){
    const a=angle*Math.PI/180;
    K.path(c,{points:[[x,y],[x+length*Math.cos(a),y-length*Math.sin(a)]],stroke:ink,width,cap:'round'});
  }
  function rowState(t,i){
    if(i===0)return t>=8.2?1:0;
    return F.smooth(F.seg(t,8.8+(i-1)*.5,10+(i-1)*.5));
  }
  const armY=x=>390-19*Math.sin(Math.PI*(x-32)/1216);
  function mound(x,y,p,w=44,h=20){return [[x-w/2,y],[x-w*.36,y-h*p*.22],
    [x-w*.20,y-h*p*.78],[x,y-h*p],[x+w*.20,y-h*p*.78],[x+w*.36,y-h*p*.22],[x+w/2,y]];}
  function outsideHair(c,o,i){
    const p=rowState(o.clock,i),x=ROOTS[i],y=armY(x);
    H.part(c,o,'bump-'+(i+1),'skin',hot=>K.path(c,{points:mound(x,y,p),smooth:true,
      stroke:hot||(p?C.coral:SKIN),width:5,cap:'round'}));
    H.part(c,o,'hair-'+(i+1),'hair',hot=>hair(c,x,y-20*p,104,28+56*p,hot||C.text,5));
  }
  function focus(c,o){
    const x=ROOTS[0],y=armY(x);
    H.part(c,o,'skin-patch','skin',hot=>K.path(c,{
      points:[[FOCUS.x,armY(FOCUS.x)],...mound(x,y,rowState(o.clock,0)),
        [350,armY(350)],[350,564],[218,564]],closed:true,fill:hot||SKIN,stroke:null}));
    outsideHair(c,o,0);
  }
  function outer(c,o){
    H.part(c,o,'forearm','skin',hot=>{
      const top=[[32,390]];
      ROOTS.forEach((x,i)=>top.push(...mound(x,armY(x),rowState(o.clock,i))));
      K.path(c,{points:[...top,[1248,390],[1248,644],[1110,647],[900,650],
        [640,647],[390,638],[180,625],[32,610]],closed:true,fill:hot||SKIN,stroke:null});
    });
    ROOTS.forEach((_,i)=>outsideHair(c,o,i));
    H.part(c,o,'cold-air','air',hot=>{
      const q=M.moverPoint([[132,235],[154,300]],F.seg(o.clock,.6,2),{ease:'inOut'});
      [-24,0,24].forEach(d=>K.path(c,{points:[[q[0]-65,q[1]+d-18],[q[0],q[1]+d],[q[0]+45,q[1]+d+45]],
        smooth:true,arrow:true,head:18,stroke:hot||C.blueLt,width:4}));
      H.text(c,'cold air',q[0]-62,q[1]-64,{color:hot||C.blueLt});
    });
  }
  function inside(c,o){
    const t=F.clamp(o.clock,2.6,8.1998);
    // A single mechanical pull drives the band, tube, shaft and surface mound.
    const pull=F.smooth(F.seg(t,5,7.6));
    const angle=M.moverPoint([[28,0],[84,0]],pull)[0],a=angle*Math.PI/180;
    const origin=[EXIT,SURFACE-20*pull];
    const root=[origin[0]-275*Math.cos(a),origin[1]+275*Math.sin(a)];
    const bulge=[origin[0]-110*Math.cos(a),origin[1]+110*Math.sin(a)];
    const tip=[origin[0]+200*Math.cos(a),origin[1]-200*Math.sin(a)];
    const surface=[[36,SURFACE],...mound(EXIT,SURFACE,pull,104,20),[1244,SURFACE]];
    H.part(c,o,'skin-section','skin',hot=>K.path(c,{
      points:[...surface,[1244,652],[36,652]],closed:true,fill:hot||DEEP,stroke:null}));
    H.part(c,o,'outer-skin-layer','skin',hot=>K.path(c,{
      points:[...surface,[1244,SURFACE+40],[36,SURFACE+40]],closed:true,fill:hot||OUTER,stroke:null}));
    H.part(c,o,'skin-surface','edge',hot=>K.path(c,{points:surface,smooth:true,stroke:hot||SKIN,width:4}));
    H.part(c,o,'tiny-muscle','muscle',hot=>K.path(c,{points:[bulge,ANCHOR],
      stroke:hot||(t>=5?C.amber:C.textDim),width:40+18*pull,cap:'round'}));
    H.part(c,o,'follicle','follicle',hot=>{
      c.save();
      c.beginPath();surface.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
      c.lineTo(1244,652);c.lineTo(36,652);c.closePath();c.clip();
      K.path(c,{points:[origin,root],stroke:hot||C.textDim,width:50,cap:'round'});
      K.path(c,{points:[origin,root],stroke:C.navy,width:38,cap:'round'});
      K.marker(c,{x:bulge[0],y:bulge[1],rx:29,ry:29,fill:C.navy,stroke:hot||C.textDim,width:3});
      K.path(c,{points:[origin,root],stroke:hot||C.text,width:9,cap:'round'});
      c.restore();
    });
    H.part(c,o,'inside-hair','hair',hot=>K.path(c,{points:[origin,tip],stroke:hot||C.text,width:9,cap:'round'}));
    H.part(c,o,'inside-bump','skin',hot=>K.path(c,{points:mound(EXIT,SURFACE,pull,104,20),smooth:true,
      stroke:hot||(pull?C.coral:SKIN),width:6,cap:'round'}));
    H.part(c,o,'sympathetic-nerve','nerve',hot=>{
      K.path(c,{points:NERVE,smooth:true,stroke:hot||C.blueLt,width:7,cap:'round'});
      K.path(c,{points:[[735,420],[803,420]],stroke:hot||C.blue,width:32,cap:'round'});
    });
    // The signal is transient ink; the nerve and its messenger dots persist.
    if(t<4)M.mover(c,t,{start:2.6,end:4,path:SIGNAL,label:'signal',height:90,minWidth:130,echoes:0});
    [735,769,803].forEach((x,i)=>H.part(c,o,'messenger-'+(i+1),'messenger',hot=>{
      const end=M.moverPoint([bulge,ANCHOR],.78+i*.10);
      const q=M.moverPoint([[x,420],end],F.seg(t,4,5),{ease:'inOut'});
      K.marker(c,{x:q[0],y:q[1],rx:7,fill:hot||(t>=4&&t<5?C.amber:C.text),stroke:C.navy,width:2});
    }));
    H.part(c,o,'hair-name','label',hot=>H.text(c,'hair',tip[0]+37,tip[1]+31,{color:hot||C.text}));
    H.part(c,o,'hair-link','leader',hot=>K.path(c,{
      points:[[tip[0]+28,tip[1]+20],[tip[0]+5,tip[1]+6]],stroke:hot||C.textDim,width:2}));
    H.part(c,o,'surface-name','label',hot=>H.text(c,'skin surface',430,330,{align:'right',color:hot||C.text}));
    H.part(c,o,'surface-link','leader',hot=>K.path(c,{
      points:[[420,340],[440,364]],stroke:hot||C.textDim,width:2}));
    H.part(c,o,'muscle-name','label',hot=>H.text(c,'tiny muscle',910,475,{color:hot||C.text}));
    H.part(c,o,'muscle-link','leader',hot=>K.path(c,{
      points:[[900,459],[845,421]],stroke:hot||C.textDim,width:2}));
    H.part(c,o,'nerve-name','label',hot=>H.text(c,'nerve',810,620,{color:hot||C.text}));
    H.part(c,o,'nerve-link','leader',hot=>K.path(c,{
      points:[[800,604],[704,604]],stroke:hot||C.textDim,width:2}));
    H.part(c,o,'messenger-name','label',hot=>H.text(c,'norepinephrine',800,350,{color:hot||C.text}));
    H.part(c,o,'messenger-link','leader',hot=>{
      const end=M.moverPoint([bulge,ANCHOR],.98);
      const q=M.moverPoint([[803,420],end],F.seg(t,4,5),{ease:'inOut'});
      K.path(c,{points:[[815,360],[q[0],q[1]-8]],stroke:hot||C.textDim,width:2});
    });
  }
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    M.zoom(ctx,o.clock,{direct:true,stops:STOPS,focus:FOCUS,lit:C.ink,border:C.ink,
      from:{draw:c=>outer(c,o),focus:c=>focus(c,o)},frame:{x:32,y:144,w:1216,h:508},
      inside:c=>inside(c,o),overlay:c=>{
        H.title(c,o,'Goosebumps');
        H.stage(c,o,o.clock<2?'1. Cold air hits the skin':o.clock<2.6?'2. Inside the skin':
          o.clock<5?'3. A nerve signal arrives':o.clock<8.2?'4. The tiny muscle contracts':'5. Bumps all over');
        H.note(c,o,'Schematic. In furry animals, raised fur traps warm air.');
      }});
  });}
  K.register('muscleGoosebumps',{draw},{prefix:'muscle'});
})();
