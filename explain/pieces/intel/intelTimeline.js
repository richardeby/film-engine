/* EXPLAIN.intelTimeline.draw(ctx,V,{p,t,labels,highlight,page,events,title})
   page 0 (1939-41) or 1 (1942-45); events: up to six {date,year,lines,icon} records.
   startYear/endYear: custom integer rail bounds, at most 7 evenly spaced year ticks.
   Three detailed cards per page; the 1939-45 rail remains on both pages.
   highlight: event index. Dates are historical; spacing of the rail is linear by year.
   Card connectors use year granularity, not an implied exact position within a year. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.intelHelpers,K=EX.kit;
  const events=[
    {date:'25–26 Jul 1939',year:1939,icon:'people',lines:['Polish breakthroughs','shared with British','and French partners']},
    {date:'18 Mar 1940',year:1940,icon:'process',lines:['First British Bombe','arrives at','Bletchley Park']},
    {date:'9 May 1941',year:1941,icon:'document',lines:['U-110 captured;','Enigma equipment','and material seized']},
    {date:'1 Feb 1942',year:1942,icon:'lock',lines:['M4 in Atlantic','U-boats: Shark','traffic blackout']},
    {date:'Dec 1942',year:1942,icon:'key',lines:['Bletchley resumes','reading Shark','U-boat messages']},
    {date:'8 May 1945',year:1945,icon:'globe',lines:['VE Day: war ends','in Europe; Pacific','war continues']}
  ];
  H.register('intelTimeline',(ctx,o)=>{
    const supplied=Array.isArray(o.events)?o.events.filter(e=>e&&typeof e==='object').slice(0,6):[];
    const all=supplied.length?supplied:events,page=o.page===1?1:0;
    const start=Math.round(K.num(o.startYear,1939)),end=Math.max(start+1,Math.round(K.num(o.endYear,1945))),span=end-start;
    const toX=year=>100+F.clamp((K.num(year,start)-start)/span)*1080;
    H.heading(ctx,o,supplied.length?'History timeline':'Bletchley Park and Enigma • 1939–1945',supplied.length?'Selected events • positions on the rail use year granularity':'Selected milestones • a wider Polish, British and Allied effort');
    H.line(ctx,[[100,225],[1180,225]],C.tealLt,4);
    const years=Array.from(new Set(Array.from({length:Math.min(7,span+1)},(_,i)=>Math.round(start+span*i/Math.min(6,span)))));
    for(const year of years){
      const x=toX(year);H.circle(ctx,x,225,6,C.tealLt);
      H.text(ctx,String(year),x,192,o.p,{align:'center'});
    }
    all.slice(page*3,page*3+3).forEach((event,i)=>{ return window.EXPLAIN.parts.part(ctx,String('event-'+event.date),'group',()=>{
      const index=page*3+i,p=window.EXPLAIN.parts.progress(H.part(o,i,3)),x=240+i*400,anchor=toX(event.year);
      H.line(ctx,F.sub(F.poly([[anchor,240],[anchor,264+i*14],[x,264+i*14],[x,320]]),0,F.ease.out(p)),H.on(o,index)?C.coral:C.blueLt,2);
      H.item(ctx,x,478,p,()=>{
        H.box(ctx,-186,-150,372,326,C.ink,H.on(o,index)?C.coral:C.tealDk);
        H.icon(ctx,event.icon,0,-100,62,C.tealLt,o.t);
        {H.text(ctx,event.date,0,-34,1,{align:'center',color:C.amber});H.lines(ctx,event.lines,0,32,1,{align:'center'});}
      });
    }); });
    H.note(ctx,o,supplied.length?'Selected events only; card order follows the supplied records.':'Bombe ≠ Colossus: Colossus attacked Lorenz, not Enigma.');
  },{events});
})();
