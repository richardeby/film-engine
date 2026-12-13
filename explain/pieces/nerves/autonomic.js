/* EXPLAIN.nervesAutonomic.draw(ctx,V,o={page:0|1,p,t,alpha,labels,highlight}).
   Two pages of selected organ effects, not an exhaustive or binary on/off map.
   t pulses an emphasis edge, never an invented physiological rate. page 0:
   pupil/heart/airways/gut; page 1:bladder/saliva/sweat/vessels. .organs is data.
   Airway sympathetic dilation is mainly circulating adrenaline, not a direct
   paired nerve supply. Most vessels and sweat glands lack parasympathetic supply. */
(function(){
  'use strict';const K=window.EXPLAIN.kit,EX=window.EXPLAIN,F=window.FLAT,H=EX.nervesKit,C=F.C;
  const organs=[
    {id:'pupil',name:'Pupil',sym:['Dilates'],para:['Constricts']},
    {id:'heart',name:'Heart',sym:['Rate increases'],para:['Rate decreases']},
    {id:'airways',name:'Airways',sym:['Dilate*'],para:['Constrict']},
    {id:'gut',name:'Gut',sym:['Less motility'],para:['More motility']},
    {id:'bladder',name:'Bladder',sym:['Favours storage'],para:['Favours emptying']},
    {id:'saliva',name:'Salivary',sym:['Protein-rich','secretion'],para:['Watery secretion']},
    {id:'sweat',name:'Sweat glands',sym:['More sweating'],para:['No direct supply']},
    {id:'vessels',name:'Most vessels',sym:['Constrict'],para:['Little direct supply']}
  ];
  function draw(ctx,V,o={}){H.begin(ctx,V,o);try{
    const page=K.num(o.page)===1?1:0;
    H.group(ctx,'column-headings','legend',()=>{H.content(ctx,'organ','Organ',72,159,o,{color:C.textDim});H.content(ctx,'sympathetic','Sympathetic',382,159,o,{size:40,color:C.tealLt});H.content(ctx,'parasympathetic','Parasympathetic',804,159,o,{size:40,color:C.blueLt});});
    organs.slice(page*4,page*4+4).forEach((r,i)=>H.group(ctx,r.id,'row',()=>{
      const y=194+i*102;
      H.box(ctx,55,y,1170,94,H.col(o,r.id,C.navy),o,15);
      H.content(ctx,'organ-label',r.name,74,y+58,o);
      H.group(ctx,'sympathetic','cell',()=>{H.box(ctx,348,y+12,6,70,H.col(o,'sympathetic',C.teal),o,3);H.contentLines(ctx,'effect',(o.labels === false ? r.sym.map(line=>line.replace(/\*/g, '')) : r.sym),380,y+(r.sym.length===1?58:35),o);});
      H.group(ctx,'parasympathetic','cell',()=>{H.box(ctx,774,y+12,6,70,H.col(o,'parasympathetic',C.blue),o,3);H.contentLines(ctx,'effect',r.para,804,y+58,o);});
      H.group(ctx,'emphasis','mark',()=>{const hot=H.hot(o,r.id);if(hot)H.stroke(ctx,[[65,y+89],[1215,y+89]],F.rgba(C.coral,.5+.25*Math.sin(H.time(o)*2)),3,o);});
    }));
    H.note(ctx,page?['Selected effects; receptor and tissue context matter.','Both divisions stimulate salivary secretion.']:['*Airway dilation: mainly circulating adrenaline.','Selected effects; the divisions can be active together.'],o);
  }finally{ctx.restore();}}
  K.register('nervesAutonomic',{draw,organs});
})();
