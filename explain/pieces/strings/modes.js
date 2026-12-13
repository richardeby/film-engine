/* EXPLAIN.stringsModes.draw(ctx,V,{p,t,alpha,labels,highlight,
   kind:'open'|'closed',phase:optional radians,parts,only,except}).
   Three schematic vibration patterns, not an electron/photon mass spectrum.
   Open curves use a free-end cosine analogy; closed curves are periodic loops.
   phase overrides t*2. Parts: title, mode-a/b/c/{string,name,description},
   idea, note, status. With labels:false, mode names/descriptions remain; title, idea, note and the entire status banner hide. No physical scale.
   .points(kind,mode,phase,cx,cy) returns NEW polyline coordinates. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, K = EX.stringsKit,H=EX.kit;
  function points(kind, mode, phase, cx = 0, cy = 0) {
    mode = Math.round(F.clamp(H.num(mode, 1), 1, 3)); phase = H.num(phase);
    cx = H.num(cx); cy = H.num(cy);
    return Array.from({ length: 97 }, (_, i) => {
      const u = i / 96;
      if (kind === 'closed') {
        const a = u * F.TAU, r = 92 + 19 * Math.cos(mode * 2 * a) * Math.cos(phase);
        return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
      }
      return [cx - 135 + 270 * u, cy + 56 * Math.cos(mode * Math.PI * u) * Math.cos(phase)];
    });
  }
  function draw(ctx, V, o = {}) {
    K.stage(ctx, V, o, s => {
      const clock = F.clamp(s.t,0,16), closed = o.kind === 'closed';
      s.p = 1;
      // Rest in the original 16-second pose. One excitation, then two cycles
      // of one schematic standing wave; the other two patterns stay still.
      const rest = H.num(o.phase,32);
      K.title(ctx, s, 'The string idea: modes look like particles', closed ?
        'Closed strings form loops; patterns here are schematic' : 'Open strings have two ends; patterns here are schematic');
      ['a', 'b', 'c'].forEach((id, i) => K.part(ctx, s, 'mode-' + id, 'card', q => {
        const x = 56 + i * 402, cx = x + 182;
        K.box(ctx, q, x, 172, 364, 346, C.indigo);
        K.content(ctx, q, 'name', 'Mode ' + id.toUpperCase(), cx, 222, { align: 'center', size: 40 });
        K.part(ctx, q, 'string', 'region', r => {
          const start = 1.1 + i * 4.5;
          const phase = rest + (Number.isFinite(o.phase) ? 0 : 2*F.TAU*F.smooth(F.seg(clock,start+1.4,start+3.9)));
          const pts = points(closed ? 'closed' : 'open', i + 1, phase, cx, 354);
          K.line(ctx, r, pts, [C.tealLt, C.blueLt, C.amber][i], 7);
          if (!closed) for (const index of [0, pts.length - 1]) K.dot(ctx, r, ...pts[index], 6, C.text);
        });
        K.label(ctx, q, 'description', 'Schematic mode', cx, 502, { align: 'center', color: C.textDim });
      }, i, 3));
      K.label(ctx, s, 'idea', 'Different states can give different particle properties.', 56, 576);
      K.note(ctx, s, 'Vibration analogy; no physical size or speed is shown.');
      K.status(ctx, s);
      ['a','b','c'].forEach((id,i) => {
        const start = 1.1+i*4.5, cx = 238+i*402;
        const route = points(closed?'closed':'open',i+1,rest,cx,354).slice(0,49);
        EX.motion.mover(ctx,clock,{start,end:start+1.4,sample:time => ({
          point:EX.motion.moverPoint(route,F.smooth(F.seg(time,start,start+1.4))),
          alpha:F.smooth(F.seg(time,start,start+.18)) * (1-F.smooth(F.seg(time,start+1.25,start+1.4)))
        })});
        EX.motion.arrival(ctx,F.seg(clock,start+1.4,start+1.7),{x:cx-151,y:238,w:302,h:232});
      });
    });
  }
  H.register('stringsModes', { draw, points });
})();
