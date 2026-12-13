/* EXPLAIN.govPowers.draw(ctx,V,{p,t,labels,highlight,view:'laws'|'courts'}).
   US federal example. Highlight legislative|executive|judicial|check0|check1.
   Two selected checks per view; .checks exposes their labels/directions.
   Pulses illustrate relations, not the actual speed or frequency of checks. */
(function () {
  'use strict';
  const {kit:K,govKit:H,parts:P,motion:M}=window.EXPLAIN,F=window.FLAT,C=F.C;
  const checks={
    laws:[['President','Congress',['Veto a bill']],['Congress','President',['Override a veto','2/3 in each house']]],
    courts:[['President + Senate','Federal judges',['Nominate / confirm']],['Federal courts','Laws / exec. acts',['Constitutional review','in cases before them']]],
  };
  function draw(ctx,V,o={}) {
    const s=K.state(o,{labels:'boolean'}), view=o.view==='courts'?'courts':'laws';
    // The site supplies build progress. Keep its clock, but draw the whole plate.
    const clock=s.p*16;
    s.p=1;s.t=0;
    s.highlight=H.selection(s.highlight);
    return K.view(ctx,{view:V},()=>{
    P.leaf(ctx,"title",'title',() => { if(s.labels) [
      ['Separation of powers',62,44,C.text],
      ['US federal government · selected checks and balances',112,36,C.textDim]
    ].forEach(([text,y,size,color],i)=>K.scope(ctx,{...H.row,label:text},()=>
      K.text(ctx,{text,x:48,y,size,color,p:K.progress(s.p,{i:i,n:8})}))); });
    [['legislative','Legislative','Congress','Makes laws','building'],['executive','Executive','President','Executes laws','leader'],['judicial','Judicial','Federal courts','Interprets laws','scales']].forEach((d,i)=>{ return P.part(ctx,d[0],'card',() => {
      const x=230+i*410,p=K.progress(s.p,{i:i+1,n:8});
      K.paint(ctx,{p,anchor:[x-180+180,266.5],...H.pop},()=>
        K.box(ctx,{...H.cards[C.blue][(K.hot(s.highlight,{id:d[0]}))?1:0],x:-180,y:-111.5,w:360,h:223}));
      H.icon(ctx,d[4],x,207,76,p,s.t,K.hot(s.highlight,{id:d[0]}));
      P.leaf(ctx,"label-d-1",'label',() => H.nameCall(ctx,s,x-75,220,x-150,288,d[1],p));
      { [
        ["label-d-2",d[2],x,335,p,{...H.center}],
        ["label-d-3",d[3],x,419,p,{...H.center,...H.dim}]
      ].forEach(([id,text,x,y,p,style])=>P.leaf(ctx,id,'label',()=>
        K.scope(ctx,{...H.row,label:text},()=>
          K.text(ctx,{text,x,y,p:P.progress(p),...style})))); }
    }); });
    checks[view].forEach((d,i)=>{ return P.part(ctx,'check'+i,'card',() => {
      const y=486+i*123,p=K.progress(s.p,{i:i+5,n:8}),hot=K.hot(s.highlight,{id:'check'+i});
      K.paint(ctx,{p,anchor:[233,y-29+37.5],...H.pop},()=>
        K.box(ctx,{...H.cards[C.teal][(hot)?1:0],x:-185,y:-37.5,w:370,h:75})); K.paint(ctx,{p,anchor:[1049,y-29+37.5],...H.pop},()=>
        K.box(ctx,{...H.cards[C.blue][(hot)?1:0],x:-183,y:-37.5,w:366,h:75}));
      K.path(ctx,{points:[[432,y+8],[850,y+8]],stroke:hot?C.coral:C.blueLt,width:2,alpha:.4});
       {
        [
        ["label-d-0",d[0],233,y+19,p,{...H.center}],
        ["label-d-1",d[1],1049,y+19,p,{...H.center}]
      ].forEach(([id,text,x,y,p,style])=>P.leaf(ctx,id,'label',()=>
        K.scope(ctx,{...H.row,label:text},()=>
          K.text(ctx,{text,x,y,p:P.progress(p),...style}))));
        P.leaf(ctx,"label",'label',() => {
        const growth=F.smooth(F.seg(clock,i?12.6:5.4,i?13.6:6.4));
        // not yet in EXPLAIN.kit: reveal the check's full-size result inside its fixed text slot.
        ctx.save();ctx.beginPath();ctx.rect(420,y-109,440*growth,100);ctx.clip();
        (s.labels||view==='laws'?d[2]:d[2].slice(0,1)).forEach((text,j)=>K.scope(ctx,{...H.row,label:text},()=>
          K.text(ctx,{text,x:640,y:y-23-(d[2].length-1)*40+j*40,p:P.progress(p),...H.center})));
        ctx.restore();
      });
      }
    }); });
    // One check, then the counter-check. The second result is a check on the
    // president, not a request for a signature after an override.
    M.mover(ctx,clock,{start:1.5,end:5.4,path:[[432,494],[850,494]],label:view==='laws'?'Veto':undefined});
    M.arrival(ctx,F.seg(clock,5.4,5.8),[866,457,366,75]);
    M.mover(ctx,clock,{start:7.5,end:12.6,path:[[432,617],[850,617]],label:view==='laws'?'2/3':undefined});
    M.arrival(ctx,F.seg(clock,12.6,13),[866,580,366,75]);
    if(s.labels) P.leaf(ctx,"label-text",'label',() => { const text=view==='courts'?'Judicial review is not a policy veto; appointment roles differ.':'2/3 of votes in each chamber, with a quorum present.'; return K.scope(ctx,{...H.row,label:text},()=>
        K.text(ctx,{text,x:48,y:694,p:K.progress(s.p,{i:7,n:8}),...H.dim})); });
    });
  }
  K.register('govPowers',{draw,checks});
})();
