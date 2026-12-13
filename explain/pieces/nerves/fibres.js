/* EXPLAIN.nervesFibres.draw(ctx,V,o={page:0|1,p,t,alpha,labels,highlight,
   animate:true}). A-alpha/beta/gamma on page 0; A-delta/B/C on page 1.
   Approximate human PNS ranges in m/s; overlapping classifications, not bounds
   for every axon. Animated dot uses printed example speed over a 1 m path at
   100x slower time: u=clamp(speed*t/100), no wrapping. Equal drawn lengths.
   A/B myelinated; C unmyelinated. Calls the existing EXPLAIN.neuron.draw for a
   generic myelinated multipolar neuron inset, NOT a morphology of every class. */
(function(){
  'use strict';const K=window.EXPLAIN.kit,EX=window.EXPLAIN,F=window.FLAT,H=EX.nervesKit,C=F.C;
  const types=[
    {id:'A-alpha',name:'A\u03b1',range:'80\u2013120',speed:100,role:'Motor; proprioception',myelin:true},
    {id:'A-beta',name:'A\u03b2',range:'35\u201375',speed:50,role:'Touch / pressure',myelin:true},
    {id:'A-gamma',name:'A\u03b3',range:'15\u201335',speed:25,role:'Muscle-spindle motor',myelin:true},
    {id:'A-delta',name:'A\u03b4',range:'5\u201330',speed:15,role:'Fast pain; cold',myelin:true},
    {id:'B',name:'B',range:'3\u201315',speed:7,role:'Preganglionic',myelin:true},
    {id:'C',name:'C',range:'0.5\u20132',speed:1,role:'Slow pain; autonomic*',myelin:false}
  ];
  function draw(ctx,V,o={}){H.begin(ctx,V,o);try{
    const page=K.num(o.page)===1?1:0;
    H.group(ctx,'base-neuron','group',()=>{
      H.group(ctx,'illustration','region',()=>H.paint(ctx,o,()=>EX.neuron.draw(H.insetContext(ctx),{ox:240,oy:207,s:.24},{t:0,alpha:ctx.globalAlpha,grow:H.q(o),next:0,labelsOff:true})));
      H.text(ctx,'label','Generic myelinated neuron',65,121,o,{color:C.tealLt});
      H.lines(ctx,'scope',['Compare its axon','with these fibres.'],868,195,o);
    });
    H.group(ctx,'headings','legend',()=>{H.content(ctx,'class','Class / selected role',65,309,o,{color:C.textDim});H.content(ctx,'path','Equal 1 m paths',730,309,o,{align:'center',color:C.textDim});H.content(ctx,'range','Range (m/s)',1092,309,o,{align:'center',color:C.textDim});});
    types.slice(page*3,page*3+3).forEach((r,i)=>H.group(ctx,r.id,'row',()=>{
      const y=358+i*91,col=H.col(o,r.id,C.tealLt);
      H.content(ctx,'class',r.name,65,y+2,o,{size:42,color:col});H.content(ctx,'role',(o.labels === false ? r.role.replace(/\*/g, '') : r.role),168,y+2,o);
      H.group(ctx,'axon','edge',()=>{H.stroke(ctx,[[613,y],[918,y]],col,5,o);});
      H.group(ctx,'sheath','region',()=>{if(r.myelin)for(let j=0;j<6;j++)H.box(ctx,620+j*49,y-12,39,24,H.col(o,'sheath',C.blue),o,8);});
      H.group(ctx,'signal','mark',()=>{if(o.animate!==false)H.oval(ctx,613+305*F.clamp(Math.max(0,H.time(o))*r.speed/100),y,7,7,H.col(o,'signal',C.amber),o);});
      H.content(ctx,'range',r.range,1090,y+2,o,{align:'center',size:40});
      H.content(ctx,'example',(o.labels === false ? r.speed+' m/s' : r.speed+' m/s example'),762,y+43,o,{align:'center',color:C.textDim});
    }));
    H.note(ctx,page?['A / B: myelinated; C: unmyelinated. *Postganglionic output.','Approximate ranges; example dots use time slowed 100\u00d7.']:['Generic axon shapes; ranges overlap and vary with conditions.','Approximate ranges; example dots use time slowed 100\u00d7.'],o);
  }finally{ctx.restore();}}
  K.register('nervesFibres',{draw,types});
})();
