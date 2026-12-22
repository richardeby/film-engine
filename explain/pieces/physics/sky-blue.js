/* Rayleigh scattering: shared direct page zoom and straight light fields.
   Wavelength comparison is 400 nm versus 700 nm, not a universal color ratio.
   Physics ledger B001-B015. Distances, arrows and playback are schematic. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const FOCUS={x:530,y:310,w:240,h:220};
  const STOPS=[2.4,3,3.0001,8.1998,8.2,8.8],EYE=[838,462];
  const SUNLIGHT=[[[190,315],[1216,315]],[[190,345],[1216,355]],[[190,375],[1216,405]]];
  const SKY=[[350,375+160*30/1026],[750,315],
    [950,315],[1180,375+990*30/1026]];
  const RAYS=[['red',C.coral,376],['yellow',C.amberCore,400],['green',C.tealLt,424],['blue',C.blueLt,448]];
  const MOLECULES=[340,560,780,1000];
  function focus(c,o){H.part(c,o,'air-patch','region',hot=>{
    K.box(c,{...FOCUS,radius:12,fill:null,stroke:hot||C.amber,width:4});
    [[590,375],[650,425],[710,355]].forEach(([x,y])=>
      K.marker(c,{x,y,rx:5,fill:C.textDim,stroke:C.text,width:1}));
  });}
  function outer(c,o){
    const t=o.clock,n=SKY.filter((_,i)=>t>=9.9+i*1.1-1e-7).length;
    H.part(c,o,'sky','region',hot=>K.box(c,{x:64,y:160,w:1152,h:460,radius:12,
      fill:hot||H.mix(H.mix(C.navy,C.blueLt,.24),C.blue,n/4),stroke:null}));
    H.part(c,o,'ground','region',hot=>K.path(c,{points:[[64,620],[1216,620]],stroke:hot||C.tealDk,width:12}));
    SUNLIGHT.forEach((path,i)=>H.part(c,o,'sunlight-'+(i+1),'ray',hot=>
      K.path(c,{points:path,stroke:hot||H.mix(C.text,C.amberCore,.08),width:10,cap:'round'})));
    // The pulse starts behind the sun; it is transient light, not a named part.
    if(t<2.4)E.parts.unowned(c,()=>{
      const q=M.moverPoint([[245,345+55*10/1026],[650,345+460*10/1026]],F.seg(t,.6,2.4),{ease:'linear'});
      const tail=M.moverPoint([[190,345],q],Math.max(0,1-82/Math.hypot(q[0]-190,q[1]-345)));
      K.path(c,{points:[tail,q],stroke:C.text,width:18,cap:'round'});
    });
    SKY.forEach((source,i)=>{
      H.part(c,o,'sky-ray-'+(i+1),'ray',hot=>{
        const p=F.seg(t,8.8+i*1.1,9.9+i*1.1),q=M.moverPoint([source,EYE],p,{ease:'inOut'});
        K.path(c,{points:[source,q],width:10,cap:'round',stroke:hot||C.blueLt,arrow:true,head:36*p});
      });
      H.part(c,o,'scattering-point-'+(i+1),'mark',hot=>K.marker(c,{x:source[0],y:source[1],rx:6,fill:hot||C.textDim}));
    });
    H.part(c,o,'sun','mark',hot=>K.marker(c,{x:190,y:345,rx:70,fill:hot||C.text,stroke:C.amberCore,width:3}));
    focus(c,o);
    H.part(c,o,'viewer','person',hot=>{
      K.marker(c,{x:820,y:478,rx:27,fill:hot||C.text});
      K.path(c,{points:[[820,506],[820,566],[786,618]],stroke:hot||C.text,width:18,cap:'round'});
      K.path(c,{points:[[820,566],[850,618]],stroke:hot||C.text,width:18,cap:'round'});
      K.path(c,{points:[[820,530],[860,504]],stroke:hot||C.text,width:14,cap:'round'});
      K.marker(c,{x:EYE[0],y:EYE[1],rx:4,fill:C.ink});
    });
    H.part(c,o,'patch-name','label',hot=>H.text(c,'air',444,300,{color:hot||C.text}));
    H.part(c,o,'outer-factor','readout',hot=>H.text(c,'9-10x',1190,218,
      {align:'right',size:64,weight:600,color:hot||(t<4.8?C.textDim:t<8.2?C.amber:C.text)}));
    H.part(c,o,'outer-wavelengths','label',hot=>H.text(c,'more scattering at 400 nm than 700 nm',1190,260,
      {align:'right',color:hot||(t<4.8?C.textDim:C.text)}));
  }
  function inside(c,o){
    const t=F.clamp(o.clock,3,8.1998);
    H.part(c,o,'factor','readout',hot=>H.text(c,'9-10x',1200,235,
      {align:'right',size:64,weight:600,color:hot||(t<4.8?C.textDim:t<8.1998?C.amber:C.text)}));
    H.part(c,o,'wavelengths','label',hot=>H.text(c,'more scattering at 400 nm than 700 nm',1200,281,
      {align:'right',color:hot||(t<4.8?C.textDim:C.text)}));
    // All four color stripes remain parallel and cross the complete air view.
    RAYS.forEach(([id,ink,y])=>H.part(c,o,'colour-'+id,'ray',hot=>{
      K.path(c,{points:[[230,y],[1208,y]],stroke:hot||ink,width:hot?22:16,cap:'butt'});
    }));
    // One white light front traverses the whole bundle without focusing it.
    if(t<4.8)E.parts.unowned(c,()=>{
      const q=M.moverPoint([[230,412],[1290,412]],F.seg(t,3,4.8),{ease:'linear'});
      RAYS.forEach(([,ink,y])=>K.path(c,{points:[[Math.max(230,q[0]-82),y],[Math.min(1208,q[0]),y]],
        stroke:C.text,width:16,cap:'butt'}));
    });
    MOLECULES.forEach((x,i)=>{
      const p=F.seg(t,4.8+i*.85,5.65+i*.85);
      H.part(c,o,'blue-spray-'+(i+1),'ray',hot=>{
        for(let j=0;j<6;j++){
          const a=[-90,90,-135,135,-45,45][j]*Math.PI/180;
          const q=M.moverPoint([[x,412],[x+96*Math.cos(a),412+96*Math.sin(a)]],p,{ease:'linear'});
          K.path(c,{points:[[x,412],q],arrow:true,head:40*p,width:14,cap:'round',stroke:hot||C.blueLt});
        }
      });
      if(i===2)H.part(c,o,'red-scatter','ray',hot=>{
        const q=M.moverPoint([[x,412],[x-48,364]],p,{ease:'linear'});
        K.path(c,{points:[[x,412],q],arrow:true,head:28*p,width:hot?14:10,cap:'round',stroke:hot||C.coral});
      });
      H.part(c,o,'molecule-'+(i+1),'mark',hot=>
        K.marker(c,{x,y:412,rx:10,fill:hot||C.textDim,stroke:C.text,width:2}));
    });
    H.part(c,o,'molecule-name','label',hot=>H.text(c,'air molecules (not to scale)',400,550,{color:hot||C.textDim}));
    H.part(c,o,'molecule-link','edge',hot=>K.path(c,{points:[[560,423],[560,521]],stroke:hot||C.textDim,width:2}));
    H.part(c,o,'red-name','label',hot=>H.text(c,'red',82,386,{color:hot||C.text}));
    H.part(c,o,'blue-name','label',hot=>H.text(c,'blue',82,458,{color:hot||C.text}));
  }
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    M.zoom(ctx,o.clock,{direct:true,stops:STOPS,
      from:{draw:c=>outer(c,o),focus:c=>focus(c,o)},focus:FOCUS,
      frame:{x:48,y:156,w:1184,h:472},inside:c=>inside(c,o),
      overlay:c=>{
        H.title(c,o,'Why the sky is blue');
        H.stage(c,o,o.clock<2.4?'1. Sunlight looks white':o.clock<3?'2. Inside: tiny air molecules':
          o.clock<4.8?'3. White holds every color':o.clock<8.2?'4. Blue scatters more than red':
          o.clock<8.8?'Back out':'5. Blue arrives from all over the sky');
        if(o.labels)H.part(c,o,'note','label',hot=>{
          H.text(c,'Schematic, not to scale.',64,654,{color:hot||C.textDim});
          H.text(c,'9-10x compares 400 nm with 700 nm light.',64,694,{color:hot||C.textDim});
        });
      }});
  });}
  K.register('physicsSkyBlue',{draw});
})();
