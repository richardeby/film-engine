/* EXPLAIN.govPowers.draw(ctx,V,{p,t,labels,highlight,view:'laws'|'courts'}).
   US federal example. Highlight legislative|executive|judicial|check0|check1.
   Two selected checks per view; .checks exposes their labels/directions.
   Pulses illustrate relations, not the actual speed or frequency of checks. */
(function () {
  'use strict';
  const EX=window.EXPLAIN,K=EX.govKit,C=window.FLAT.C;
  const checks={
    laws:[['President','Congress',['Veto a bill']],['Congress','President',['Override a veto','2/3 in each house']]],
    courts:[['President + Senate','Federal judges',['Nominate / confirm']],['Federal courts','Laws / exec. acts',['Constitutional review','in cases before them']]],
  };
  function draw(ctx,V,o={}) {
    const s=K.begin(ctx,V,o), view=o.view==='courts'?'courts':'laws';
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (K.title(ctx,s,'Separation of powers','US federal government · selected checks and balances')));
    [['legislative','Legislative','Congress','Makes laws','building'],['executive','Executive','President','Executes laws','leader'],['judicial','Judicial','Federal courts','Interprets laws','scales']].forEach((d,i)=>{ return window.EXPLAIN.parts.part(ctx, String(d[0]), 'card', () => {
      const x=230+i*410,p=window.EXPLAIN.parts.progress(K.part(s,i+1));
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (K.box(ctx,x-180,155,360,223,p,C.blue,K.hot(s,d[0]))));
      window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (K.icon(ctx,d[4],x,207,76,p,s.t,K.hot(s,d[0]))));
      window.EXPLAIN.parts.leaf(ctx, "label-d-1", 'label', () => (K.nameCall(ctx,s,x-75,220,x-150,288,d[1],null,p)));
      { window.EXPLAIN.parts.leaf(ctx, "label-d-2", 'label', () => (K.text(ctx,d[2],x,335,p,{align:'center'}))); window.EXPLAIN.parts.leaf(ctx, "label-d-3", 'label', () => (K.text(ctx,d[3],x,419,p,{align:'center',color:C.textDim}))); }
    }); });
    checks[view].forEach((d,i)=>{ return window.EXPLAIN.parts.part(ctx, String('check'+i), 'card', () => {
      const y=486+i*123,p=window.EXPLAIN.parts.progress(K.part(s,i+5)),hot=K.hot(s,'check'+i);
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (K.box(ctx,48,y-29,370,75,p,C.teal,hot))); window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (K.box(ctx,866,y-29,366,75,p,C.blue,hot)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (K.edge(ctx,[[432,y+8],[850,y+8]],p,s.t,hot,i*0.4)));
       {
        window.EXPLAIN.parts.leaf(ctx, "label-d-0", 'label', () => (K.text(ctx,d[0],233,y+19,p,{align:'center'}))); window.EXPLAIN.parts.leaf(ctx, "label-d-1", 'label', () => (K.text(ctx,d[1],1049,y+19,p,{align:'center'})));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (K.lines(ctx,s.labels||view==='laws'?d[2]:d[2].slice(0,1),640,y-23-(d[2].length-1)*40,p,{align:'center',leading:40})));
      }
    }); });
    if(s.labels) window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (K.text(ctx,view==='courts'?'Judicial review is not a policy veto; appointment roles differ.':'2/3 of votes in each chamber, with a quorum present.',48,694,window.EXPLAIN.parts.progress(K.part(s,7)),{color:C.textDim})));
    K.end(ctx);
  }
  K.register('govPowers',{draw,checks});
})();
