/* plan.js: the shot list, the section palettes and the scene files of "Action Potential" (MUSIC-VIDEO.md, "The plan").
   The scene files read it; they don't change it.

   AP.SHOTS = [{scene, start, end, opts, cut}] covers 0..256.4 s with no gaps. It is written below as bars per section
   (AP.PLAN) and expanded against the timeline's bar lines, so every cut lands on a downbeat. Pacing: verses about
   every 2 bars, hooks every 1-2 bars, the breakdown 4-6 bars, verse 3 2-3 bars (the type carries the speed), the
   intro and outro 3-4 bars.

   opts (all optional):
     v        a variant name the scene reads (b.opts.v): the same scene, another composition or moment
     emph     the key terms of the lines in this shot, drawn in the accent colour at 1.5x (>= 80 px): lyric words only
     lyric    {pos: 'bl'|'bc'|'br'|'center'|'right'|'tl'|'tr', size, weight, emphColor, emphCase: 'asis', band: false}
     cam      {zoom: 1|-1, rate (scale per bar), pan (radians), panPx (px per bar), roll, punch, shake: false}
     pulse    the strength of the skeleton's light pulse in this shot (1 by default; 0 turns it off)
     pal      a palette id from AP.PAL to use instead of the section's
     cut      how the shot starts: 'cut' (default), 'flash' (2 frames) or 'zap' (2 frames, an electric bolt) */
(function () {
  'use strict';
  const AP = window.AP, T = window.AP_TIMELINE;

  /* ---------- the one signal colour, all song: the spike, the threshold, every "Fire!" ---------- */
  AP.END_SILENCE = 255.72;    // the sound stops here: the last lyric line leaves with it
  AP.SIGNAL = '#ffd34d';
  AP.SODIUM = '#ff8a3d';      // Na+ (orange spheres)
  AP.POTASSIUM = '#2fd2c4';   // K+ (teal spheres)

  /* ---------- the skeleton's per-song settings ---------- */
  AP.SWITCH_SECTIONS = ['verse3'];   // verse 3 opens on the beat switch: its first downbeat shakes like a hook drop
  AP.LAYOUT_BY_SECTION = { verse2: { pos: 'br' }, verse3: { pos: 'bl', size: 56 } };   // the words in verses 2 and 3

  /* ---------- one palette per section (switched on its first downbeat). Every colour is saturated: sky = the
     setting's gradient (top, middle, bottom); deep = shadows and the lyric band; accent = key terms; glow = the light
     pulse and rim light; warm/cool = the two sides of anything (in/out, go/whoa, alarm/calm); hi = highlights. ---------- */
  AP.PAL = {
    intro: { name: 'midnight static', sky: ['#05061a', '#0d1036', '#1a1550'], deep: '#04040f', hi: '#bfe9ff', accent: '#6fe3ff', glow: '#2f7bff', warm: '#ff9a5a', cool: '#6fe3ff', flash: '#d8f4ff' },
    hook1: { name: 'voltage magenta', sky: ['#1c0430', '#43105e', '#7a1a78'], deep: '#12021f', hi: '#ffd6f0', accent: '#ffd34d', glow: '#ff3fa4', warm: '#ff8a3d', cool: '#43e0ff', flash: '#fff0c8' },
    verse1: { name: 'membrane plum', sky: ['#2a0b3d', '#3f1257', '#22082f'], deep: '#1a0526', hi: '#ffb3d1', accent: '#ffd34d', glow: '#ff7a3d', warm: '#ff8a3d', cool: '#2fd2c4', flash: '#fff1d6' },
    prehook1: { name: 'warm against cool', sky: ['#160c2c', '#2a1648', '#3a1e5e'], deep: '#0e0820', hi: '#fff0e0', accent: '#ffb347', glow: '#ffb347', warm: '#ff7a2f', cool: '#4fb8ff', flash: '#ffffff' },
    hook2: { name: 'neuron forest', sky: ['#021a1c', '#06343a', '#0b5a55'], deep: '#011214', hi: '#c8fff0', accent: '#ffd34d', glow: '#2ff2c2', warm: '#ffb347', cool: '#5ff7d6', flash: '#f0fff8' },
    verse2: { name: 'practice dusk', sky: ['#1d0d2e', '#4a1c45', '#a8434a'], deep: '#150822', hi: '#ffe1b8', accent: '#ffcf5a', glow: '#ff6b5a', warm: '#ff9a3d', cool: '#7fd8ff', flash: '#fff4e0' },
    prehook2: { name: 'warm against cool, night', sky: ['#0c0d30', '#1c1a52', '#2c1e66'], deep: '#080822', hi: '#f0f4ff', accent: '#ffb347', glow: '#7f9bff', warm: '#ff7a2f', cool: '#4fb8ff', flash: '#ffffff' },
    hook3: { name: 'cortex blue', sky: ['#040c2e', '#0b2466', '#1b4aa8'], deep: '#020820', hi: '#d8ecff', accent: '#ffd34d', glow: '#4fb2ff', warm: '#ff9a4d', cool: '#7fe0ff', flash: '#eef6ff' },
    breakdown: { name: 'alarm red to calm blue', sky: ['#0c0410', '#2a0a1e', '#4a1030'], deep: '#08030a', hi: '#ffd0d8', accent: '#ff4a5a', glow: '#ff2a3d', warm: '#ff2a3d', cool: '#5fb4ff', calm: '#a8dcff', flash: '#ffe0e4' },
    verse3: { name: 'night lavender', sky: ['#2a1a55', '#5a3893', '#7f58bd'], deep: '#1c1040', hi: '#fff1c9', accent: '#ffd36b', glow: '#b07cff', warm: '#ffb26b', cool: '#7fd3ff', flash: '#fff8e8' },
    finalhook: { name: 'full spectrum', sky: ['#0f0326', '#3a0a5e', '#0b4a8a'], deep: '#0a0219', hi: '#ffffff', accent: '#ffd34d', glow: '#ff4fd8', warm: '#ff6a3d', cool: '#3de0ff', extra: ['#ff3f6c', '#ffd34d', '#3dffb5', '#3db8ff', '#b05bff'], flash: '#ffffff' },
    outro: { name: 'resting charge', sky: ['#03040c', '#0a0f2a', '#141c48'], deep: '#020309', hi: '#ffe9b0', accent: '#ffd34d', glow: '#ffb347', warm: '#ffb347', cool: '#5fa8ff', flash: '#fff6dc' },
  };

  /* ---------- the plan: [scene, bars, opts] per section, in song order ---------- */
  const hook = (world, extra = {}) => [
    // the hook motif and its world, cut on the bar. Lines: 1 "Action potential! (Fire!) All or nothin'..." (pickup into
    // bar 0), 2 the same call into bar 4, 3 "Fire together, wire together..." about bar 6, 4 "What you practice..." bar 9
    ['hook-spike', 2, Object.assign({ world, v: 'call', emph: ['Action potential'], cut: 'zap' }, extra)],
    ['hook-world', 2, { world, v: 'wide' }],
    ['hook-spike', 1, { world, v: 'call', emph: ['Action potential'], cut: 'flash' }],
    ['hook-world', 1, { world, v: 'cross', emph: ['cross the line'] }],
    ['hook-world', 2, { world, v: 'wire', emph: ['wire together'] }],
    ['hook-spike', 1, { world, v: 'hit' }],
    ['hook-world', 2, { world, v: 'path', emph: ['faster'] }],
    ['hook-spike', 1, { world, v: 'math', emph: ['math'] }],
  ];
  AP.PLAN = [
    { section: 'intro', shots: [
      ['intro', 2, { v: 'question', emph: ['thought'] }],                 // head + 2 bars: "You ever wonder what a thought is?"
      ['intro', 2, { v: 'electric', emph: ['electric'] }],                // "It's electric."
      ['intro', 2, { v: 'chemical', emph: ['chemical', 'practice'] }],    // "It's chemical." "And it's practice."
      ['intro', 2, { v: 'lightsoff', emph: ['fire'] }],                   // "Lights off. Watch it fire." then the zap
    ] },
    { section: 'hook1', shots: hook('neuron').concat([
      ['hook-world', 2, { world: 'neuron', v: 'pullout' }],              // instrumental: pull out to many neurons
      ['hook-world', 2, { world: 'neuron', v: 'dark' }],                 // "Eighty-six billion" leads in over this
    ]) },
    { section: 'verse1', shots: [
      ['brain-galaxy', 2, { emph: ['billion', 'spark'] }],                // 9-10 86 billion neurons; every thought a spark
      ['neuron-tree', 2, { emph: ['dendrites', 'votes'] }],               // 11-12 dendrites catch; the cell body votes
      ['axon', 2, { v: 'threshold', emph: ['threshold'] }],               // 13-14 minus seventy -> THRESHOLD (the reference scene)
      ['axon', 2, { v: 'ions', emph: [{ w: 'sodium', col: '#ff8a3d' }, { w: 'potassium', col: '#2fd2c4' }] }], // 15-16 Na in, flip, K out, reset
      ['spike-train', 2, { emph: ['same size', 'more times'] }],          // 17-18 all or nothin'; louder = more spikes
      ['myelin-highway', 2, { v: 'sleeve', emph: ['myelin', 'node to node'] }], // 19-20 the sleeve of fat; node to node
      ['myelin-highway', 2, { v: 'speed', emph: ['two-seventy', "crawlin'"] }], // 21-22 270 mph; strip it and it crawls
      ['synapse-dock', 2, { emph: ['nanometers', 'chemistry'] }],         // 23-24 20 nm; lightning to chemistry
    ] },
    { section: 'prehook1', shots: [
      ['prehook-balance', 2, { v: 'split', emph: [{ w: 'Glutamate', col: '#ff8a3d' }, { w: 'GABA', col: '#5fd8ff' }] }],   // go warm, stop cool
      ['prehook-balance', 2, { v: 'line', emph: ['balance'] }],
    ] },
    { section: 'hook2', shots: hook('forest') },
    { section: 'verse2', shots: [
      ['maze-print', 2, { emph: ['rep'] }],                               // 31-32 every rep leaves a print in the maze ("rep" lands in this shot; "maze" falls after the cut)
      ['hebb-chain', 2, { emph: ['Hebb', 'together'] }],                  // 33-34 1949, Hebb; cells firing together
      ['ltp-synapse', 2, { emph: ['potentiation', 'bigger answer'] }],    // 35-36 long-term potentiation
      ['spines-sprout', 3, { emph: ['spines', 'myelin'] }],               // 37-38 new spines; more myelin
      ['prune-garden', 2, { emph: ['prunes', 'lose it'] }],               // 39-40 the paths you never use are pruned
      ['dopamine-meter', 2, { v: 'myth', emph: ['dopamine', 'better than expected'] }], // 41-42
      ['dopamine-meter', 2, { v: 'error', emph: ['barely moves', 'dips'] }],           // 43-44
      ['surprise-lesson', 2, { emph: ['surprise', 'progression'] }],      // 45-46 surprise is the teacher
    ] },
    { section: 'prehook2', shots: [
      ['prehook-balance', 2, { v: 'split', emph: [{ w: 'Glutamate', col: '#ff8a3d' }, { w: 'GABA', col: '#5fd8ff' }], cam: { zoom: -1 } }],   // go warm, stop cool
      ['prehook-balance', 2, { v: 'line', emph: ['balance'] }],
    ] },
    { section: 'hook3', shots: hook('brain') },
    { section: 'breakdown', shots: [
      ['amygdala-alarm', 6, { v: 'threat', emph: ['amygdala', 'threat'], cut: 'flash' }],   // 53-55 the alarm fires first
      ['brakes-cortex', 4, { emph: ['brakes', 'soft'] }],                                   // 56-57 the front is the brakes
      ['amygdala-alarm', 6, { v: 'name', emph: ['name it', 'tame it', 'Breathe'], lyric: { emphColor: '#a8dcff' } }],   // 58-62 name it, the alarm turns down (calm blue)
    ] },
    { section: 'verse3', shots: [
      ['seahorse-writer', 2, { emph: ['hippocampus', 'tighter'], cut: 'zap' }],   // 63-64 the beat switch
      ['sleep-replay', 2, { v: 'rewind', emph: ['rewind', 'cortex'] }],           // 65-66
      ['sleep-replay', 2, { v: 'skip', emph: ['save', 'blank'] }],                // 67-68
      ['cab-streets', 2, { emph: ['streets', 'grew'] }],                          // 69-70 London cab drivers
      ['draft-page', 2, { emph: ['any age', 'draft'] }],                          // 71-72 not too late; a draft
      ['energy-myth', 2, { emph: ['twenty percent', 'myth'] }],                   // 73-74 2% weight, 20% energy; 10% myth
      ['chunk-memory', 2, { emph: ['four', 'chunk'] }],                           // 75-76 four at a time; chunk it
      ['repeat-grow', 3, { emph: ['grow', 'go'] }],                               // 77-78 what you repeat is who you grow
    ] },
    { section: 'finalhook', shots: hook('crowd', { cam: { rate: 0.016 } }).concat([
      ['hook-world', 2, { world: 'crowd', v: 'climax' }],
    ]) },
    { section: 'outro', shots: [
      ['outro-charge', 4, { v: 'rest', emph: ["Restin' potential"] }],             // 83-84 the charge you're holding
      ['outro-charge', 4, { v: 'cross', emph: ['Action potential'] }],             // 85 when you cross the line
      ['outro-charge', 3, { v: 'last', emph: ['moves'] }],                         // 86 the one that moves; last spark
    ] },
  ];

  /* ---------- the scene files (one per scene id; a file that doesn't exist yet leaves its shots on the placeholder) ---------- */
  const ids = [];
  for (const blk of AP.PLAN) for (const [scene] of blk.shots) if (!ids.includes(scene)) ids.push(scene);
  AP.SCENE_IDS = ids;
  AP.SCENE_FILES = ids.map((id) => AP.VIDEO + '/scenes/' + id + '.js');   // AP.VIDEO: this folder

  /* ---------- expand bars -> AP.SHOTS (times in seconds, on the timeline's bar lines) ---------- */
  const bars = T.bars, warn = [];
  AP.SHOTS = [];
  for (const blk of AP.PLAN) {
    const S = T.sections.find((s) => s.id === blk.section);
    if (!S) throw new Error('plan.js: no section ' + blk.section);
    let j = bars.findIndex((x) => x >= S.start - 0.02);
    let t = S.start, used = 0;
    blk.shots.forEach(([scene, n, opts], k) => {
      j += n; used += n;
      const last = k === blk.shots.length - 1;
      const end = last ? S.end : bars[j];
      const o = Object.assign({}, opts || {});
      const cut = o.cut; delete o.cut;
      AP.SHOTS.push({ scene, start: t, end, opts: o, cut });
      t = end;
    });
    const want = Math.round(S.bars);
    if (Math.abs(used - S.bars) > 0.6 && !(blk.section === 'intro' || blk.section === 'outro')) warn.push(blk.section + ': ' + used + ' bars planned, ' + S.bars + ' in the song');
    if ((blk.section === 'intro' || blk.section === 'outro') && Math.abs(used - want) > 1) warn.push(blk.section + ': ' + used + ' bars planned, about ' + want + ' in the song');
  }
  if (warn.length) console.warn('plan.js: ' + warn.join('; '));
})();
