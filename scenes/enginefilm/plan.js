/* scenes/enginefilm/plan.js [enginefilm-lab, skeleton, 2026-12-02]: the engine film's narration, title cards and
   beat plan, and the helper that turns the voice timing file into film times. Owned by the skeleton: beat builders
   read it (b.cue, b.after, ...), they don't edit it. See FILM-RECIPE.md. */
(function () {
  'use strict';
  const EF = window.ENGINEFILM = window.ENGINEFILM || { beats: {} };
  const F = window.FLAT;

  /* the film shows no words outside the script: a library piece's own labels, numbers and headers are dropped
     everywhere (BLUEPRINT.skin and drawOn); script words are drawn with BLUEPRINT.text / label / dim / titleBlock */
  window.BLUEPRINT.defaults.text = false;

  /* the settled narration, word for word. Never change a word. */
  EF.LINES = [
    { id: 'n1', text: 'I know people, I know AI, and I know tech.' },
    { id: 'n2', text: 'This film was made by an engine I built with AI.' },
    { id: 'n3', text: 'I give it a question and approve the script.' },
    { id: 'n4', text: 'It voices the narration and builds every scene from a library of 64 topic packs.' },
    { id: 'n5', text: 'I built it because I learn visually.' },
    { id: 'n6', text: 'Early in the design, I realized the first packs were being built as separate sets.' },
    { id: 'n7', text: 'So I redirected the design to one library, built so every component is interchangeable: every piece breaks into parts that move, swap and make transitions possible.' },
    { id: 'n8', text: 'I run it as a team.' },
    { id: 'n9', text: 'Codex writes the code, Claude reviews and renders, and a render farm built with Gemini handles the heavy lifting.' },
    { id: 'n10', text: 'I set the direction and make the calls.' },
    { id: 'n11', text: 'When a shortcut would have let an AI work outside its sandbox, I took the safer path.' },
    { id: 'n12', text: 'Every merge is checked frame by frame, and my first ten-minute film went from approved script to finished cut in about ninety minutes.' },
    { id: 'n13', text: "I'm looking for a role translating between AI, technology and the people who use them." },
    { id: 'n14', text: "Here's what else I've built." },
    // 2026-12-02 ~22:56: the end card names four builds, one shot each (the demo gate is dropped)
    { id: 'n15', text: 'Offer to Day One: an agent-assisted onboarding demo.' },
    { id: 'n16', text: 'A goal-oriented agent harness, run from a kanban board.' },
    { id: 'n17', text: 'ConLang Studio: invent a writing system, then type in it.' },
    { id: 'n18', text: 'An intelligence-agency game, played by GPS at real gyms.' },
  ];

  /* the three look D title cards, text exactly as the script (*word* = a lime keyword) */
  EF.CARDS = {
    opening: { field: 'vermilion', lines: ['I know *people*.', 'I know *AI*.', 'I know *tech*.'] },
    result: { field: 'cobalt', lines: ['One *question*,', 'one *ten-minute film*.'] },
    end: { field: 'vermilion', lines: ['Here’s what else', 'I’ve *built*.'], sub: 'thecodingrecruiter.com' },
  };

  /* the beat plan (seconds). lead: sheet time before a beat's first line; tail: after its last line; gap: between two
     lines of a beat; groupGap: between the five parts of "How it was built". Tune these, not the beat files. */
  EF.PLAN = {
    /* tuned 2026-12-02 20:15 to the real voice (clips carry 80 ms pads, so a 0.25 gap is ~0.41 s of silence).
       22:15: the end card holds the builds reel (end-reel.js, EF.cardFx.end), so its tail after n14 went 2.6 -> 7.0.
       22:30: the result beat plays the quantum film's opening in a player (bar 0:00 / 10:40) with its own sound, then
       races to 10:40, so it went fixed 9.4 -> 13.0 (content 7.2 -> 10.8 s); everything after moves +3.6 s.
       22:56: named builds: the end card's reel is four shots, one per line n15-n18 (endCard.reel below;
       the card's tail is now made by the reel, not a fixed number). The fourth build hands off to the URL. */
    gap: 0.25, groupGap: 0.45, wipe: 0.45,
    beats: [
      { id: 'opening', name: 'Opening', tint: 'cyan', lines: ['n1'], lead: 0.9, tail: 0.7, cardAfter: { card: 'opening', hold: 2.2 } },
      { id: 'engine', name: 'What the engine is', tint: 'cream', lines: ['n2', 'n3', 'n4'], lead: 0.5, tail: 0.6 },
      { id: 'built', name: 'How it was built', tint: 'mint', groups: [['n5'], ['n6', 'n7'], ['n8', 'n9', 'n10'], ['n11'], ['n12']], lead: 0.6, tail: 0.6, titleBlock: 'Nov 25–29, 2026' },
      { id: 'result', name: 'The result', tint: 'lilac', fixed: 13.0, cardBefore: { card: 'result', hold: 2.2 } },
      { id: 'looking', name: "What I'm looking for", tint: 'blush', lines: ['n13', 'n14'], lead: 0.5,
        endCard: { card: 'end', at: 'n14',
          /* the named builds: shot k opens `after` past n14's clip (then back to back), its line starts `lead` into the
             shot, the shot holds `hold` past the line's clip and lasts at least `min`; then `out` (the fourth build
             hands off to the URL) and `land` (the URL holds to the end of the film). P.reel has the resulting times. */
          reel: { lines: ['n15', 'n16', 'n17', 'n18'], after: 0.3, lead: 0.4, hold: 0.5, min: 3.4, out: 0.7, land: 2.6 } } },
    ],
  };

  /* the voice timing: Modal bundles set window.ENGINEFILM_TIMING; locally explain_sync puts
     explain/<film>/timing.json into EXPLAIN.data[<film>].timing (a copy of the voice tool's timing file) */
  EF.timingData = (film) => {
    if (window.ENGINEFILM_TIMING) return window.ENGINEFILM_TIMING;
    const D = window.EXPLAIN && window.EXPLAIN.data && window.EXPLAIN.data[film];
    return (D && D.timing) || null;
  };

  /* EF.make(film) -> the film plan P:
     P.total (s), P.source ('timing.json' | 'estimate' | 'mixed'), P.voice (BLUEPRINT.voice),
     P.lines[id] = {start, end, dur, source} in film seconds (where each narration clip starts: the audio mix uses it),
     P.beats[id] = {id, name, tint, start, end (whole beat, title cards included), content: {start, end} (the slot),
       lines: [ids], groups: [{index, lines, start, end}]},
     P.segments = [{kind: 'beat' | 'card', id, beat, start, end}] in order, contiguous, ending at P.total,
     P.cue(id, phrase, f) -> film seconds, P.segmentAt(t), P.lineAt(t) */
  EF.make = (film = 'enginefilm') => {
    const BP = window.BLUEPRINT, VO = BP.voice(EF.timingData(film), { lines: EF.LINES });
    const lines = {}, beats = {}, segments = [];
    let t = 0, reel = null;
    const place = (id) => { const d = VO.dur(id); lines[id] = { id, start: t, end: t + d, dur: d, source: VO.source(id) }; t += d; };
    for (const B of EF.PLAN.beats) {
      const beat = beats[B.id] = { id: B.id, name: B.name, tint: B.tint, titleBlock: B.titleBlock || null, start: t, lines: [], groups: [] };
      if (B.cardBefore) { segments.push({ kind: 'card', id: B.cardBefore.card, beat: B.id, start: t, end: t + B.cardBefore.hold }); t += B.cardBefore.hold; }
      const cs = t;
      if (B.fixed) t = beat.start + B.fixed;
      else {
        t += B.lead || 0;
        (B.groups || [B.lines]).forEach((g, gi) => {
          if (gi) t += EF.PLAN.groupGap;
          const gs = t;
          g.forEach((id, li) => { if (li) t += EF.PLAN.gap; place(id); beat.lines.push(id); });
          beat.groups.push({ index: gi, lines: g.slice(), start: gs, end: t });
        });
      }
      if (B.endCard) {
        const E = B.endCard, L = lines[E.at], ce = L.start;
        if (E.reel) {
          const R = E.reel, shots = [];
          t = L.end + R.after;
          R.lines.forEach((id) => {
            const s0 = t;
            t += R.lead; place(id); beat.lines.push(id);
            t = Math.max(s0 + R.min, t + R.hold);
            shots.push({ line: id, start: s0, end: t });
          });
          const out = { start: t, end: t + R.out };
          t = out.end + R.land;
          reel = { shots, out, land: out.end, end: t };
        } else t = L.end + E.tail;
        segments.push({ kind: 'beat', id: B.id, beat: B.id, start: cs, end: ce });
        segments.push({ kind: 'card', id: B.endCard.card, beat: B.id, start: ce, end: t });
        beat.content = { start: cs, end: ce };
      } else {
        if (!B.fixed) t += B.tail || 0;
        segments.push({ kind: 'beat', id: B.id, beat: B.id, start: cs, end: t });
        beat.content = { start: cs, end: t };
        if (B.cardAfter) { segments.push({ kind: 'card', id: B.cardAfter.card, beat: B.id, start: t, end: t + B.cardAfter.hold }); t += B.cardAfter.hold; }
      }
      beat.end = t; beat.dur = t - beat.start;
    }
    const srcs = new Set(Object.values(lines).map((l) => (l.source === 'estimate' ? 'estimate' : 'timing.json')));
    const P = {
      film, voice: VO, lines, beats, segments, total: t,
      reel,   // the end card's named builds: {shots: [{line, start, end}], out: {start, end}, land, end} (film s)
      source: srcs.size > 1 ? 'mixed' : [...srcs][0],
      cue: (id, phrase, f = 0) => { const L = lines[id]; if (!L) throw new Error('enginefilm: no line ' + id); return L.start + VO.at(id, phrase, f); },
      segmentAt(time) { for (const s of segments) if (time < s.end) return s; return segments[segments.length - 1]; },
      lineAt(time) { for (const id in lines) { const L = lines[id]; if (time >= L.start && time < L.end) return L; } return null; },
      prevBeat(id) { const i = segments.findIndex((s) => s.kind === 'beat' && s.id === id); const p = segments[i - 1]; return p && p.kind === 'beat' ? p : null; },
    };
    return P;
  };

  /* the beat context b handed to a beat's draw(ctx, b): everything in film seconds unless it says local */
  EF.context = (P, id, t, W = 1280, H = 720) => {
    const beat = P.beats[id], c = beat.content, dur = c.end - c.start;
    const b = {
      id, name: beat.name, tint: beat.tint, sheet: window.BLUEPRINT.tint(beat.tint), W, H, t,
      start: c.start, end: c.end, dur, lt: t - c.start, p: F.clamp((t - c.start) / dur),
      beat, lines: beat.lines, groups: beat.groups,
      line: (lid) => P.lines[lid],
      group: (k) => beat.groups[k],
      cue: (lid, phrase, f = 0) => P.cue(lid, phrase, f),                    // film time of a cue word
      since: (lid, phrase, f = 0) => t - P.cue(lid, phrase, f),              // seconds since it (negative before)
      after: (lid, phrase, d = 0.6, f = 0) => F.clamp((t - P.cue(lid, phrase, f)) / d),   // 0..1 over d seconds from it
      seg: (a, z) => F.seg(t, a, z),                                         // 0..1 between two film times
      local: (a, z) => F.seg(t - c.start, a, z),                             // 0..1 between two local times
    };
    return b;
  };

  /* a title card that draws itself (EF.cardFx[id] = {draw(ctx, c), cues(c, cue)}): the skeleton hands it this card
     context c instead of drawing BLUEPRINT.card. Everything in film seconds unless it says local. */
  EF.cardFx = EF.cardFx || {};
  EF.cardContext = (P, s, t, W = 1280, H = 720) => {
    const dur = s.end - s.start;
    return {
      id: s.id, card: EF.CARDS[s.id], W, H, t, start: s.start, end: s.end, dur, lt: t - s.start, p: F.clamp((t - s.start) / dur), P,
      line: (lid) => P.lines[lid],
      cue: (lid, phrase, f = 0) => P.cue(lid, phrase, f),
      since: (lid, phrase, f = 0) => t - P.cue(lid, phrase, f),
      after: (lid, phrase, d = 0.6, f = 0) => F.clamp((t - P.cue(lid, phrase, f)) / d),
      seg: (a, z) => F.seg(t, a, z),
      local: (a, z) => F.seg(t - s.start, a, z),
    };
  };
})();
