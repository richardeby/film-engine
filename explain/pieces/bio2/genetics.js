/* EXPLAIN.genetics.draw(ctx,V,{p,t,labels,highlight,mode:'mono'|'di',cross}).
   cross = ['Aa','Aa'] or ['AaBb','AaBb']; matched A/a, B/b loci only.
   square(cross) computes gamete multiplicity, every equally likely combination,
   genotype counts and phenotype counts. Invalid crosses fall back in draw().
   highlight: dominant|recessive|both|first|second|neither or a genotype string.
   Complete dominance; two-locus view assumes independent assortment. */
(function () {
  'use strict';
  const C = window.FLAT.C, H = window.EXPLAIN.bio2,K=window.EXPLAIN.kit;
  function gametes(parent) {
    if (typeof parent !== 'string' || !/^[Aa]{2}([Bb]{2})?$/.test(parent)) throw new Error('bio2 genetics: use AA/Aa/aa, optionally followed by BB/Bb/bb');
    let g = [''];
    for (let i = 0; i < parent.length; i += 2) g = g.flatMap((s) => [s + parent[i], s + parent[i + 1]]);
    return g;
  }
  const pair = (a, b) => a === a.toUpperCase() ? a + b : b + a;
  function square(cross = ['Aa', 'Aa']) {
    if (!Array.isArray(cross) || cross.length !== 2 || typeof cross[0] !== 'string' || typeof cross[1] !== 'string' || cross[0].length !== cross[1].length) throw new Error('bio2 genetics: two parents with the same loci required');
    const rows = gametes(cross[0]), cols = gametes(cross[1]), di = cross[0].length === 4;
    const genotypes = {}, phenotypes = di ? { both: 0, first: 0, second: 0, neither: 0 } : { dominant: 0, recessive: 0 };
    const cells = rows.map((r) => cols.map((c) => {
      let genotype = ''; for (let k = 0; k < r.length; k++) genotype += pair(r[k], c[k]);
      const A = genotype.includes('A'), B = genotype.includes('B');
      const phenotype = di ? (A ? (B ? 'both' : 'first') : (B ? 'second' : 'neither')) : (A ? 'dominant' : 'recessive');
      genotypes[genotype] = (genotypes[genotype] || 0) + 1; phenotypes[phenotype]++;
      return { genotype, phenotype };
    }));
    return { parents: cross.slice(), rows, cols, cells, genotypes, phenotypes, total: rows.length * cols.length, di };
  }
  function draw(ctx, V, options = {}) {
    H.draw(ctx, V, { ...options, p:1, t:16 }, (o) => {
      const F=window.FLAT, M=window.EXPLAIN.motion, time=K.unit(options.p,1)*16;
      const fallback = o.mode === 'di' ? ['AaBb', 'AaBb'] : ['Aa', 'Aa'];
      let data; try { data = square(o.cross || fallback); } catch (_) { data = square(fallback); }
      const di = data.di, n = data.rows.length, size = di ? 112 : 170, x0 = 155, y0 = di ? 214 : 257;
      const span=12.8/(n*n);
      const colors = { dominant: C.teal, recessive: C.blue, both: C.teal, first: C.blue, second: C.dusk, neither: C.tealDk };
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, di ? 'A two-gene Punnett square' : 'Dominant and recessive alleles', data.parents.join(' × ') + '  |  Expected probabilities, not a guaranteed litter')));
      data.cols.forEach((g, i) => window.EXPLAIN.parts.part(ctx, "column-gamete-" + g, 'label', () => (window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.content(ctx, o, g, x0 + (i + 0.5) * size, y0 - 20, { align: 'center' }))))));
      data.rows.forEach((g, j) => window.EXPLAIN.parts.part(ctx, "row-gamete-" + g, 'label', () => (window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.content(ctx, o, g, x0 - 24, y0 + (j + 0.5) * size + 12, { align: 'right' }))))));
      data.cells.forEach((row, j) => window.EXPLAIN.parts.part(ctx, 'row-' + (j + 1), 'row', () => (row.forEach((cell, i) => {
        const p = H.build(o, j * n + i, n * n), x = x0 + (i + 0.5) * size, y = y0 + (j + 0.5) * size;
        const start=1.2+(j*n+i)*span, at=start+span*.7;
        const growth=F.smooth(F.seg(time,at,at+span*.16));
        window.EXPLAIN.parts.leaf(ctx, cell.phenotype, 'group', () => (H.pop(ctx, x, y, p, () => {
          window.EXPLAIN.parts.leaf(ctx, cell.phenotype, 'mark', () => (H.box(ctx, -size / 2 + 3, -size / 2 + 3, size - 6, size - 6, colors[cell.phenotype], H.level(o, cell.phenotype) || H.level(o, cell.genotype) ? C.coral : C.blueLt, 17)));
          // not yet in EXPLAIN.kit: reveal a computed full-size genotype
          // through its cell's rising clip, without shrinking the lettering.
          ctx.save();
          if(growth<1){ctx.beginPath();ctx.rect(-size/2+3,-size/2+3,size-6,(size-6)*growth);ctx.clip();}
          window.EXPLAIN.parts.leaf(ctx, "label-genotype", 'label', () => (H.content(ctx, Object.assign({}, o, { p: 1 }), cell.genotype, 0, 13, { align: 'center', size: di ? 36 : 46 })));
          ctx.restore();
        })));
      }))));
      const traitAnchor = (id) => {
        for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if (data.cells[j][i].phenotype === id)
          return [x0 + (i + 0.88) * size, y0 + (j + 0.12) * size];
        return null;
      };
      if (di) {
        const labels = { both: 'A_B_', first: 'A_bb', second: 'aaB_', neither: 'aabb' };
        Object.entries(data.phenotypes).forEach(([id, count], i) => { return window.EXPLAIN.parts.part(ctx, id, 'group', () => {
          const y = 259 + i * 71;
          window.EXPLAIN.parts.leaf(ctx, "specimen", 'group', () => (H.pop(ctx, 698, y - 12, H.build(o, i, 4), () => window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, -14, -14, 28, 28, colors[id], C.blueLt, 6))))));
          window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.content(ctx, o, labels[id] + '   ' + count + '/' + data.total, 732, y)));
        }); });
        const both = traitAnchor('both');
        if (both) window.EXPLAIN.parts.leaf(ctx, "label-two-dominant-traits", 'label', () => (H.call(ctx, o, 'both', both[0], both[1], 711, 576, 'Two dominant traits')));
        else window.EXPLAIN.parts.leaf(ctx, "label-trait-classes-above", 'label', () => (H.text(ctx, o, 'Trait classes above', 711, 576)));
        window.EXPLAIN.parts.leaf(ctx, "label-either-allele", 'label', () => (H.text(ctx, o, '_ = either allele', 714, 642)));
        window.EXPLAIN.parts.leaf(ctx, "label-complete-dominance-at-both-loci-independent-assortment", 'label', () => (H.note(ctx, o, 'Complete dominance at both loci; independent assortment.', 707)));
      } else {
        const dominant = traitAnchor('dominant'), recessive = traitAnchor('recessive');
        if (dominant) window.EXPLAIN.parts.leaf(ctx, "label-a-is-dominant", 'label', () => (H.call(ctx, o, 'dominant', dominant[0], dominant[1], 661, 228, 'A is dominant', { sub: 'AA and Aa show its trait' })));
        else { window.EXPLAIN.parts.leaf(ctx, "label-a-is-dominant", 'label', () => (H.text(ctx, o, 'A is dominant', 661, 228))); window.EXPLAIN.parts.leaf(ctx, "label-aa-and-aa-show-its-trait", 'label', () => (H.text(ctx, o, 'AA and Aa show its trait', 661, 286))); }
        if (recessive) window.EXPLAIN.parts.leaf(ctx, "label-a-is-recessive", 'label', () => (H.call(ctx, o, 'recessive', recessive[0], recessive[1], 661, 404, 'a is recessive', { sub: 'aa shows its trait' })));
        else { window.EXPLAIN.parts.leaf(ctx, "label-a-is-recessive", 'label', () => (H.text(ctx, o, 'a is recessive', 661, 404))); window.EXPLAIN.parts.leaf(ctx, "label-aa-shows-its-trait", 'label', () => (H.text(ctx, o, 'aa shows its trait', 661, 462))); }
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.text(ctx, o, 'Trait ratio ' + data.phenotypes.dominant + ':' + data.phenotypes.recessive, 661, 557, { size: 42 })));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.text(ctx, o, 'Genotypes: ' + Object.entries(data.genotypes).map(([g, c]) => g + ' ' + c + '/4').join('   '), 48, 642)));
        window.EXPLAIN.parts.leaf(ctx, "label-dominant-does-not-mean-better-stronger-or-more-common", 'label', () => (H.note(ctx, o, 'Dominant does not mean better, stronger or more common.')));
      }
      // Pair one column and row heading, then carry that combination into its
      // result slot. Fixed probabilities and the whole grid remain readable.
      data.cells.forEach((row,j)=>row.forEach((cell,i)=>{
        const x=x0+(i+.5)*size,y=y0+(j+.5)*size,start=1.2+(j*n+i)*span;
        const rail=y-(di?34:57), left=x0-71;
        M.mover(ctx,time,{start,end:start+span*.28,
          path:[[x,y0-80],[left,y0-80],[left,rail]]});
        M.mover(ctx,time,{start:start+span*.28,end:start+span*.38,point:[left,rail],echoes:0});
        M.mover(ctx,time,{start:start+span*.38,end:start+span*.7,
          path:[[left,rail],[x,rail]],label:cell.genotype});
        M.arrival(ctx,F.seg(time,start+span*.7,start+span*.86),
          {x:x-size/2+3,y:y-size/2+3,w:size-6,h:size-6});
      }));
    });
  }
  K.register('genetics', { draw, gametes, square });
})();
