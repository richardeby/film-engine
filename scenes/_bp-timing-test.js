/* [enginefilm-lab] Test of the cue-word helper (BLUEPRINT.voice) and the film plan (ENGINEFILM.make) against the FAKE
   timing file explain/enginefilm-fake/timing.json (voice-file format; quirks on purpose: n4 "64" aligned as
   "sixty-four", n12 "ten-minute" aligned as two words, n14 missing). Render frame 0: every check prints PASS or FAIL. */
(function () {
  'use strict';
  const BP = window.BLUEPRINT, F = window.FLAT, rows = [];
  const check = (name, fn) => { try { const r = fn(); rows.push([r === true ? 'PASS' : 'FAIL', name + (r === true ? '' : '  -> ' + r)]); } catch (e) { rows.push(['FAIL', name + '  -> ' + e.message]); } };
  const near = (a, b, eps = 1e-6) => Math.abs(a - b) < eps || `${a} vs ${b}`;
  function run() {
    const EF = window.ENGINEFILM, data = window.EXPLAIN.data['enginefilm-fake'].timing, T = {};
    for (const L of data.lines) T[L.id] = L;
    const VO = BP.voice(data, { lines: EF.LINES });
    const w = (id, i, k = 'start_ms') => T[id].words[i][k] / 1000;
    check('n1 reads timing.json', () => VO.source('n1') === 'timing.json' || VO.source('n1'));
    check('n1 duration = duration_ms', () => near(VO.dur('n1'), T.n1.duration_ms / 1000));
    check('n1 "people" = start of "people,"', () => near(VO.at('n1', 'people'), w('n1', 2)));
    check('n1 "AI" end (f=1) = end of "AI,"', () => near(VO.at('n1', 'AI', 1), w('n1', 5, 'end_ms')));
    check('n1 "know#3" = the third "know"', () => near(VO.at('n1', 'know#3'), w('n1', 8)));
    check('n1 "tech" = start of "tech."', () => near(VO.at('n1', 'tech'), w('n1', 9)));
    check('n3 phrase "approve the script" spans 3 words', () => near(VO.at('n3', 'approve the script', 1), w('n3', 8, 'end_ms')));
    check('n4 "64 topic packs" matches "sixty-four"', () => near(VO.at('n4', '64 topic packs'), w('n4', 12)));
    check('n12 "ten-minute" joins "ten" + "minute"', () => near(VO.at('n12', 'ten-minute', 1), T.n12.words.find((x) => x.w === 'minute').end_ms / 1000));
    check('n12 "ninety minutes" after the split stays aligned', () => near(VO.at('n12', 'ninety minutes'), T.n12.words.find((x) => x.w === 'ninety').start_ms / 1000));
    check('n14 missing -> estimate', () => VO.source('n14') === 'estimate' || VO.source('n14'));
    check('a phrase not in the line throws', () => { try { VO.at('n2', 'banana'); return 'no throw'; } catch (e) { return /no "banana" in n2/.test(e.message) || e.message; } });
    const P = EF.make('enginefilm-fake');
    check('plan source = mixed (n14 estimated)', () => P.source === 'mixed' || P.source);
    check('segments are contiguous from 0 to total', () => { let t = 0; for (const s of P.segments) { if (Math.abs(s.start - t) > 1e-9) return s.id + ' starts at ' + s.start + ', not ' + t; t = s.end; } return near(t, P.total); });
    check('result beat (card + slot) = 10 s', () => near(P.beats.result.end - P.beats.result.start, 10));
    check('opening card holds 2.4 s after the slot', () => { const s = P.segments.find((x) => x.id === 'opening' && x.kind === 'card'); return near(s.end - s.start, 2.4); });
    check('end card starts exactly at n14', () => near(P.segments.find((x) => x.id === 'end').start, P.lines.n14.start));
    check('cue = line start + word time', () => near(P.cue('n3', 'question'), P.lines.n3.start + w('n3', 4)) === true && near(P.cue('n2', 'engine'), P.lines.n2.start + VO.at('n2', 'engine')));
    check('built has 5 groups, n6/n7 in group 1', () => (P.beats.built.groups.length === 5 && P.beats.built.groups[1].lines.join() === 'n6,n7') || JSON.stringify(P.beats.built.groups.map((g) => g.lines)));
    check('lines never overlap and keep order', () => { const ids = EF.LINES.map((l) => l.id); for (let i = 1; i < ids.length; i++) if (P.lines[ids[i]].start < P.lines[ids[i - 1]].end) return ids[i] + ' overlaps'; return true; });
    const VE = BP.voice(null, { lines: EF.LINES });
    check('no timing file -> every line estimated, 155 wpm', () => (EF.LINES.every((l) => VE.source(l.id) === 'estimate') && near(VE.dur('n8'), 6 * 60 / 155 + 0.2)) || 'not all estimated');
    rows.push(['INFO', `fake plan total ${P.total.toFixed(2)} s; estimate-only plan total ${EF.make('no-such-film').total.toFixed(2)} s`]);
    window.TEST_ROWS = rows;
  }
  window.SCENE = {
    explain: true, fps: 24, duration: 1 / 24,
    scripts: ['scenes/enginefilm/plan.js'],
    prepare: () => BP.boot(window.SCENE).then(run),
    draw(ctx) {
      BP.sheet(ctx, 1280, 720, { tint: 'sand' });
      const fails = rows.filter((r) => r[0] === 'FAIL').length;
      BP.text(ctx, `Cue-word helper vs the fake timing file: ${rows.length - 1 - fails} pass, ${fails} fail`, 40, 52, { size: 26, weight: 700 });
      rows.forEach((r, i) => BP.text(ctx, r[0] + '  ' + r[1], 40, 92 + i * 27, { size: 18, weight: r[0] === 'FAIL' ? 700 : 500, color: r[0] === 'FAIL' ? BP.C.vermilion : BP.C.ink }));
    },
  };
})();
