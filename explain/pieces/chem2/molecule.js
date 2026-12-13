/* EXPLAIN.chem2Molecule.draw(ctx,V,{molecule:'methane'|library key|graph,p,t,
     labels,highlight:'group'|atom index string|number,alpha,atomSize:36})
   V maps molecule-local px, NOT a full topic artboard. Atoms are condensed
   groups {e,h,x,y}; h = attached H count, bonds = [atom index,atom index,order].
   labels:false hides annotation captions; chemical symbols remain.
   EXPLAIN.chem2Molecule.library, .validate(graph), .anchor(key,V,index).
   Flat connectivity diagrams; no orbital, size or 3D angle claim. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.chem2,K=EX.kit;
  const a = (e, h, x, y) => ({ e, h, x, y });
  const library = {
    methane: { name: 'methane', formula: 'CH₄', atoms: [a('C',0,0,0),a('H',0,-120,0),a('H',0,120,0),a('H',0,0,-120),a('H',0,0,120)], bonds:[[0,1,1],[0,2,1],[0,3,1],[0,4,1]], group:[0] },
    ethanol: { name:'ethanol', formula:'C₂H₆O', atoms:[a('C',3,-180,0),a('C',2,-60,0),a('O',0,60,0),a('H',0,180,0)], bonds:[[0,1,1],[1,2,1],[2,3,1]],group:[2,3] },
    ethanal: { name:'ethanal',formula:'C₂H₄O',atoms:[a('C',3,-125,30),a('C',0,0,30),a('O',0,0,-95),a('H',0,125,30)],bonds:[[0,1,1],[1,2,2],[1,3,1]],group:[1,2] },
    aceticAcid: { name:'ethanoic acid',formula:'C₂H₄O₂',atoms:[a('C',3,-180,30),a('C',0,-60,30),a('O',0,-60,-95),a('O',0,60,30),a('H',0,180,30)],bonds:[[0,1,1],[1,2,2],[1,3,1],[3,4,1]],group:[1,2,3,4] },
    methylamine: { name:'methylamine',formula:'CH₅N',atoms:[a('C',3,-70,0),a('N',2,70,0)],bonds:[[0,1,1]],group:[1] },
    methylAcetate: { name:'methyl ethanoate',formula:'C₃H₆O₂',atoms:[a('C',3,-180,30),a('C',0,-60,30),a('O',0,-60,-95),a('O',0,60,30),a('C',3,190,30)],bonds:[[0,1,1],[1,2,2],[1,3,1],[3,4,1]],group:[1,2,3] },
    butane: { name:'butane',formula:'C₄H₁₀',atoms:[a('C',3,-180,0),a('C',2,-60,0),a('C',2,60,0),a('C',3,180,0)],bonds:[[0,1,1],[1,2,1],[2,3,1]],group:[] },
    isobutane: { name:'2-methylpropane',formula:'C₄H₁₀',atoms:[a('C',1,0,0),a('C',3,-135,0),a('C',3,135,0),a('C',3,0,-125)],bonds:[[0,1,1],[0,2,1],[0,3,1]],group:[0] },
    cis2butene: { name:'cis-2-butene',formula:'C₄H₈',atoms:[a('C',0,-70,0),a('C',0,70,0),a('C',3,-165,-105),a('H',0,-165,105),a('C',3,165,-105),a('H',0,165,105)],bonds:[[0,1,2],[0,2,1],[0,3,1],[1,4,1],[1,5,1]],group:[2,4] },
    trans2butene: { name:'trans-2-butene',formula:'C₄H₈',atoms:[a('C',0,-70,0),a('C',0,70,0),a('C',3,-165,-105),a('H',0,-165,105),a('H',0,165,-105),a('C',3,165,105)],bonds:[[0,1,2],[0,2,1],[0,3,1],[1,4,1],[1,5,1]],group:[2,5] },
    ethylene: { name:'ethene (ethylene)',formula:'C₂H₄',atoms:[a('C',2,-70,0),a('C',2,70,0)],bonds:[[0,1,2]],group:[0,1] },
  };
  const sub = n => String(n).replace(/[0-9]/g,d=>'₀₁₂₃₄₅₆₇₈₉'[Number(d)]);
  const symbol = q => q.e + (q.h ? 'H' + (q.h > 1 ? sub(q.h) : '') : '');
  const resolve = key => typeof key === 'object' && key ? key : library[key] || library.methane;
  function validate(g) {
    const errors = [], valence = {C:4,H:1,O:2,N:3};
    if (!g || !Array.isArray(g.atoms) || !g.atoms.length || !Array.isArray(g.bonds)) return ['Expected atoms and bonds arrays'];
    const sums = g.atoms.map(q => Number.isInteger(q.h) && q.h >= 0 ? q.h : 0);
    g.atoms.forEach((q,i) => { if (!Number.isFinite(q.x)||!Number.isFinite(q.y)||!valence[q.e]||!Number.isInteger(q.h)||q.h<0) errors.push('Invalid atom '+i); });
    const seen = new Set();
    g.bonds.forEach(b => {
      if (!Array.isArray(b)||!Number.isInteger(b[0])||!Number.isInteger(b[1])||!g.atoms[b[0]]||!g.atoms[b[1]]||b[0]===b[1]||![1,2,3].includes(b[2])) { errors.push('Invalid bond'); return; }
      const key = [b[0],b[1]].sort((x,y)=>x-y).join(':'); if(seen.has(key)) errors.push('Duplicate bond'); seen.add(key);
      sums[b[0]] += b[2]; sums[b[1]] += b[2];
    });
    sums.forEach((n,i) => { if(n!==valence[g.atoms[i].e]) errors.push('Neutral valence mismatch at atom '+i); });
    return errors;
  }
  function draw(ctx, V, raw = {}) {
    const g = resolve(raw.molecule); if (validate(g).length) return; // custom malformed graph is a safe no-op
    H.panel(ctx,V,raw,o => {
      const size = Math.max(24,K.num(o.atomSize,36));
      const dims = g.atoms.map(q => { ctx.font=F.font(size); return Math.max(54,ctx.measureText(symbol(q)).width+24); });
      g.bonds.forEach((b,i) => { return H.scope(ctx, "bond-" + b[0] + "-" + b[1], 'edge', () => {
        const q=g.atoms[b[0]],r=g.atoms[b[1]], dx=r.x-q.x,dy=r.y-q.y,d=Math.hypot(dx,dy); if(d<1)return;
        // Intersect each capsule's conservative bounding box; bonds do not run through letters.
        const trim = j => Math.min(Math.abs(dx)>0.001?(dims[j]/2+5)*d/Math.abs(dx):Infinity, Math.abs(dy)>0.001?(size*0.8+5)*d/Math.abs(dy):Infinity);
        const t0=Math.min(d*0.45,trim(b[0])),t1=Math.min(d*0.45,trim(b[1]));
        for(let k=0;k<b[2];k++) { H.scope(ctx, "detail-" + k, 'region', () => { const off=(k-(b[2]-1)/2)*10; H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[q.x+dx/d*t0-dy/d*off,q.y+dy/d*t0+dx/d*off],[r.x-dx/d*t1-dy/d*off,r.y-dy/d*t1+dx/d*off]],window.EXPLAIN.parts.progress(H.part(o,i,g.bonds.length)),C.blueLt,5))); }); }
      }); });
      g.atoms.forEach((q,i) => { return H.scope(ctx, "atom-" + i, 'node', () => {
        const p=window.EXPLAIN.parts.progress(H.part(o,i,g.atoms.length)), hot=H.hot(o,String(i)) || ((g.group||[]).includes(i)?H.hot(o,'group'):0);
        const col=hot?C.coral:(q.e==='H'?C.indigo:q.e==='C'?C.tealDk:C.blue);
        H.leaf(ctx, "box", 'region', () => (H.box(ctx,q.x-dims[i]/2,q.y-size*0.8,dims[i],size*1.6,p,col,hot?C.coral:C.teal)));
        H.leaf(ctx, "text", 'label', () => (H.text(ctx,symbol(q),q.x,q.y+size*0.35,p,{align:'center',size})));
        // A breathing rim is emphasis, not a changing bond or molecular vibration model.
        if(hot&&p>0.8) {ctx.save();ctx.strokeStyle=F.rgba(C.coral,0.3+0.15*Math.sin(o.t*2));ctx.lineWidth=2;ctx.beginPath();F.rrect(ctx,q.x-dims[i]/2-5,q.y-size*0.8-5,dims[i]+10,size*1.6+10,24);H.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));ctx.restore();}
      }); });
      if(o.labels) { const bottom=Math.max(...g.atoms.map(q=>q.y))+105; H.leaf(ctx, "text", 'label', () => (H.text(ctx,g.name||'molecule',0,bottom,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'center'}))); }
    });
  }
  const anchor=(key,V,i=0)=>{const g=resolve(key),q=g.atoms[i]||g.atoms[0];return F.pt([q.x,q.y],V||{ox:0,oy:0,s:1});};
  K.register('chem2Molecule',{draw,library,validate,anchor,symbol});
})();
