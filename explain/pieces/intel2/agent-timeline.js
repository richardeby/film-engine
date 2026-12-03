/* EXPLAIN.agentTimeline.draw(ctx,V,{p,t,labels,highlight,alpha,
     person:'ames'|'hanssen',data,title,subtitle,note}). data may replace a case:
   {title,subtitle,start,end,events:[{id,year,text,sub,lx,ly,side}]}.
   Markers are date-proportional; the axis is NOT an uninterrupted spying span.
   highlight ids: began,arrest,plea. These are espionage cases, not examples of
   controlled double-agent operations. Public facts only. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, H = EX.intel2;
  const CASES = {
    ames: { title: 'Aldrich Ames · CIA officer', subtitle: 'Espionage for Soviet, then Russian intelligence', start: 1985, end: 1995,
      events: [
        { id: 'began', year: 1985, text: '1985', sub: 'Begins spying', lx: 60, ly: 215 },
        { id: 'arrest', year: 1994 + 51 / 365, text: '21 Feb 1994', sub: 'Arrested', lx: 600, ly: 490 },
        { id: 'plea', year: 1994 + 117 / 365, text: '28 Apr 1994', sub: 'Pleads guilty', lx: 1210, ly: 215, side: 'left' },
      ] },
    hanssen: { title: 'Robert Hanssen · FBI agent', subtitle: 'Espionage for Soviet, then Russian intelligence', start: 1979, end: 2002,
      events: [
        { id: 'began', year: 1979, text: '1979', sub: 'Begins spying', lx: 60, ly: 215 },
        { id: 'arrest', year: 2001 + 48 / 365, text: '18 Feb 2001', sub: 'Arrested', lx: 600, ly: 490 },
        { id: 'plea', year: 2001 + 186 / 365, text: '6 Jul 2001', sub: 'Pleads guilty', lx: 1210, ly: 215, side: 'left' },
      ] },
  };
  function draw(ctx, V, o) {
    H.scene(ctx, V, o, s => {
      const d = s.data && Array.isArray(s.data.events) ? s.data : CASES[s.person] || CASES.ames;
      H.heading(ctx, s, s.title || d.title, s.subtitle || d.subtitle);
      H.timeline(ctx, s, d.start, d.end, d.events);
      H.note(ctx, s, s.note || 'Spy cases; not controlled double-agent operations.');
      if (s.labels) H.words(ctx, 'Selected milestones · gaps include periods without spying', 60, 610, s.p,
        { color: window.FLAT.C.textDim, weight: 400 });
    });
  }
  EX.agentTimeline = { draw, CASES }; window.EXPLAIN.parts.attach(EX.agentTimeline,'agentTimeline'); EX.pieces.agentTimeline = EX.agentTimeline;
})();
