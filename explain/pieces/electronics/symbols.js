/* EXPLAIN.electronicsSymbols.draw(ctx,V,{page:'passive'|'semiconductors',p,t,labels,alpha,highlight})
   Three symbol/physical pairs per page: resistor, nonpolar capacitor, cell;
   diode, LED, NPN transistor. IEC rectangular resistor convention. t pulses
   match dots only. Physical sketches not to scale or pinout diagrams. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.electronicsKit,C=window.FLAT.C;
  function draw(ctx,V,options={}){return H.stage(ctx,V,options,o=>{
    const active=o.page==='semiconductors',items=active?['diode','led','npn']:['resistor','capacitor','cell'];
    H.title(ctx,o,'Symbols matched to physical parts','Symbols show connections • physical layouts vary');
    H.text(ctx,o,'symbol-heading','Symbol',260,176,{align:'center'});H.text(ctx,o,'part-heading','Physical example',715,176,{align:'center'});
    items.forEach((id,i)=>H.part(ctx,o,id,'group',()=>{
      const y=267+i*161;
      H.part(ctx,o,'symbol','region',(_,col)=>{
        if(id==='resistor')H.resistor(ctx,260,y,col(C.tealLt));
        if(id==='capacitor')H.capacitor(ctx,260,y,col(C.tealLt));
        if(id==='cell'){ctx.save();ctx.translate(260,y);ctx.rotate(Math.PI/2);H.cell(ctx,0,0,col(C.tealLt));ctx.restore();H.text(ctx,o,'positive','+',292,y-40);}
        if(id==='diode'||id==='led'){H.diode(ctx,260,y,col(C.tealLt),id==='led');H.text(ctx,o,'anode','A',170,y+58);H.text(ctx,o,'cathode','K',335,y+58);}
        if(id==='npn'){
          H.line(ctx,[[210,y],[250,y]],col(C.tealLt));H.line(ctx,[[250,y-36],[250,y+36]],col(C.tealLt));
          H.line(ctx,[[250,y-20],[300,y-52]],col(C.tealLt));H.line(ctx,[[250,y+20],[300,y+52]],col(C.tealLt));
          H.arrow(ctx,[[267,y+31],[292,y+47]],col(C.tealLt));H.text(ctx,o,'b','B',165,y+12);H.text(ctx,o,'c','C',320,y-38);H.text(ctx,o,'e','E',320,y+56);
        }
      });
      H.part(ctx,o,'match','edge',()=>{H.line(ctx,[[420,y],[510,y]],C.textDim,2,[4,9]);H.dot(ctx,465,y,4+Math.sin(o.t*2),C.amber);});
      H.part(ctx,o,'physical','group',()=>{
        H.part(ctx,o,'leads','edge',()=>{
          if(id==='resistor'||id==='diode'){H.line(ctx,[[570,y],[630,y]],C.blueLt,5);H.line(ctx,[[790,y],[850,y]],C.blueLt,5);}
          else if(id==='cell'){H.line(ctx,[[590,y],[625,y]],C.blueLt,5);H.line(ctx,[[800,y],[835,y]],C.blueLt,5);}
          else {H.line(ctx,[[680,y],[680,y+57]],C.blueLt,5);H.line(ctx,[[740,y],[740,y+57]],C.blueLt,5);if(id==='npn')H.line(ctx,[[710,y],[710,y+57]],C.blueLt,5);}
        });
        H.part(ctx,o,'body','region',(_,col)=>{
          if(id==='resistor'){H.box(ctx,630,y-25,160,50,col(C.amberCore),20);[655,685,715,765].forEach((x,i)=>H.box(ctx,x,y-24,8,48,['#92542c','#161616','#e53232','#c7a24a'][i],1));}
          if(id==='diode'){H.box(ctx,630,y-25,160,50,col(C.ink),16);H.box(ctx,760,y-23,12,46,C.blueLt,1);}
          if(id==='capacitor')H.dot(ctx,710,y-10,43,col(C.amber));
          if(id==='led'){H.box(ctx,666,y-52,88,80,col(C.coral),40);H.line(ctx,[[663,y+27],[757,y+27]],C.coral,6);}
          if(id==='npn')H.box(ctx,658,y-48,104,65,col(C.ink),26);
          if(id==='cell'){H.box(ctx,625,y-36,175,72,col(C.blue),10);H.box(ctx,800,y-14,14,28,C.blueLt,3);H.text(ctx,o,'positive','+',772,y+13);}
        });
      });
      H.text(ctx,o,'name',({resistor:'Resistor',capacitor:'Nonpolar capacitor',cell:'Cell',diode:'Diode',led:'LED',npn:'NPN transistor'})[id],885,y-2);
      H.annotation(ctx,o,'detail',({resistor:'IEC rectangle',capacitor:'Two plates',cell:'Long plate: +',diode:'Bar / band: K',led:'Arrows: light out',npn:'Arrow: emitter out'})[id],885,y+46,{color:C.textDim});
    }));
    H.note(ctx,o,'Physical shapes vary • check the transistor pinout.');return {page:active?'semiconductors':'passive'};
  });}
  H.register('electronicsSymbols',{draw});
})();
