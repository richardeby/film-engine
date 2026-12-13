/* EXPLAIN.screenplayFormat.draw(ctx,V,{p,t,alpha,labels,highlight,focus,sample,title,note}).
   focus: 'all' (default), 'setup' (heading/action/character), 'speech' (others).
   sample: partial object with heading, action, character, parenthetical,
   dialogue, transition strings. Six fixed slots, a magnified layout schematic.
   Content uses Courier New; kit font for annotations. Not print-ready formatting. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.story2, M=EX.motion, C=F.C;
  const defaults={heading:'INT. ARCHIVE - NIGHT',action:'Rain taps the glass.',character:'MARA',
    parenthetical:'(whispering)',dialogue:'The key is gone.',transition:'CUT TO:'};
  const rows=[['heading','Scene heading',118,210,680],['action','Action',118,280,680],
    ['character','Character',420,350,380],['parenthetical','Parenthetical',370,410,430],
    ['dialogue','Dialogue',320,470,480],['transition','Transition',590,570,210]];
  function draw(ctx,V,options) {
    const o=H.mechanism(options), sample=Object.assign({},defaults,o.sample&&typeof o.sample==='object'?o.sample:{});
    if(!H.begin(ctx,V,o)) return;
    H.title(ctx,o,'Screenplay format','Six common elements in a spec script');
    window.EXPLAIN.parts.part(ctx,String("page"),'region',()=> (H.group(ctx,o.p,460,385,()=>{
      H.box(ctx,80,157,770,470,C.navy,C.dusk);
      H.line(ctx,[[101,177],[101,607]],F.rgba(C.blueLt,0.2),2);
      for(let k=0;k<7;k++) H.line(ctx,[[817,180+k*61],[831,180+k*61]],F.rgba(C.blueLt,0.23),2);
    })));
    rows.forEach((row,i)=>{ return window.EXPLAIN.parts.fragment(ctx,String('page/'+row[0]),'group','page',()=>{
      const [id,label,x,y,width]=row, arrival=2.2+i*2.1, indent=F.smooth(F.seg(o.clock,arrival+.3,arrival+1)), p=window.EXPLAIN.parts.progress(H.part(o,i,6)),hot=H.hot(o,id);
      const show=o.focus==='setup'?i<3:o.focus==='speech'?i>=3:true;
      H.group(ctx,p,465,y-15,()=>{
        if(hot) H.box(ctx,110,y-39,691,51,F.rgba(C.teal,0.2),F.rgba(C.coral,hot));
        {
          ctx.save(); ctx.font='36px "Courier New", monospace'; ctx.fillStyle=C.text;
          ctx.textAlign=id==='transition'?'right':'left'; ctx.textBaseline='alphabetic';
          let value=H.str(sample[id],defaults[id]);
          while(value.length && ctx.measureText(value).width>width) value=value.slice(0,-1);
          // Custom overlong screenplay lines need author reflow; no invented punctuation.
          window.EXPLAIN.parts.leaf(ctx,String("label"),'label',()=> (ctx.fillText(value,id==='transition'?F.lerp(118+ctx.measureText(value).width,800,indent):F.lerp(118,x,indent),y))); ctx.restore();
        }
        if(show) H.callout(ctx,o,{x:830,y:y-12,lx:900,ly:y,text:label,width:315,p,color:hot?C.coral:C.amber});
        if(hot && o.labels) H.energy(ctx,830,y-12,o.t+i,hot);
        M.arrival(ctx,F.seg(o.clock,arrival,arrival+.3),[110,y-39,691,51]);
      });
    }); });
    window.EXPLAIN.parts.part(ctx,'format-token','mark',()=>{
      const position=t=>{
        let point=[94,174];
        for(let i=0;i<rows.length;i++){
          const end=2.2+i*2.1,start=end-.7,target=[94,rows[i][3]-12];
          if(t<start)return point;
          if(t<end)return M.moverPoint([point,target],F.smooth(F.seg(t,start,end)));
          point=target;
        }
        return point;
      };
      M.mover(ctx,o.clock,{start:1.5,end:14.3,position});
    });
    H.footer(ctx,o,'Magnified layout schematic; not a submission template.'); H.end(ctx);
  }
  EX.screenplayFormat={draw,defaults}; window.EXPLAIN.parts.attach(EX.screenplayFormat,'screenplayFormat'); EX.pieces.screenplayFormat=EX.screenplayFormat;
})();
