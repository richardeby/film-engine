# Body-language assets

Nine reusable pieces, with movable parts from the first authored version. All nine
are implemented and have offline runtime/geometry checks. **Rendered appearance,
actual font layout and watched motion remain pending Claude's review.** This pack
contains review stills, not a narrated video.

Sources live in `explain/pieces/body/`; every public name starts with `body`.
`explain/_manifest.js` appends `_helpers.js` and the nine pieces after the existing
entries. Dependencies are `flat.js`, `film.js` and `parts.js` only. The people and
research packs supplied conventions; no body asset calls or modifies them. The
motion kit can drive these pieces and their native part controls without a new API.

## Shared call and states

```js
EXPLAIN.bodyPosture.draw(ctx, {ox:0, oy:0, s:1}, {
  p: FLAT.seg(t, 0, 1.2), t,
  mode: 'single', openness: .35, labels: true,
  highlight: 'posture/arm-left'
});
```

| Option | Contract |
|---|---|
| `V={ox:0,oy:0,s:1}` | Local 1280×720 coordinates to screen pixels. `s` clamps to .01..20; nonfinite fields use defaults. Translation and whole-piece scale move labels too. |
| `p=1` | Build 0..1, clamped. Leaf shapes and labels ease their alpha; bars and arrows also draw on. At zero there is no visible paint unless a part independently overrides progress. Geometry at partial build is an entrance, not a new research quantity. |
| `t=0` | Explicit seconds, finite. Drives gaze/mouth/turn animation and mirroring; in cue mode fidgeting is a small schematic lean. For static diagrams, it modulates an active highlight only. No simulation state, randomness, audio or wall clock. |
| `labels=true` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | Exact part ID, array of IDs, `{id:amount}`, or numeric amount for all parts. Amounts clamp 0..1. Groups pass highlight to children. Coral means attention, not suspicion, a diagnosis, certainty or evidence strength. |
| `alpha=1` | Whole-piece opacity, 0..1. Zero paints nothing. |
| `parts`, `only`, `except` | Unchanged [parts contract](../../PARTS.md): independent progress, highlight, opacity, hide, translations, rotation, scale and pivot. `except` takes precedence. |

Missing/null options and views receive defaults. Unknown mode strings fall back to
the primary view. This is not a freeform-text API: factual captions are fixed, and
changing them requires updating the facts record. Default labels are at least 36
local pixels; headings 44, the primary percentage 88. The review uses scale 1.
`parts.debug` retains the shared kit's 12 px technical IDs; they are diagnostics,
not teaching captions. Default text is checked with estimated metrics, never
shrunk or clipped to make it fit.

## The nine pieces

All calls below start `EXPLAIN.<name>.draw(ctx,V,o)`. Every piece also has `title`,
`scope-note`, and `research-caveat` parts, with separate text-line children. Listed
part IDs are relative to one call, not globally unique across several calls.

| File / public name | Options, states and review frames | Parts and limits |
|---|---|---|
| `lie-cues.js` / `bodyLieCues` | `mode:'accuracy'` default or `'cues'`. Frames **0–1**. Accuracy bar: .54 of a common 0–100% scale; dashed chance at .50. `.correctRate=.54`, `.chanceRate=.5`. | Accuracy: `accuracy` owns `track`, `bar`, `chance`, `axis` (line and ticks), `value`, `value-label`, `chart-label`, `chance-label`, `difference`. Cue mode: `gaze`, `fidgeting`, `posture` each own `person`, `caption`, `limit`. Pooled **correct judgments**, not P(lying), personal skill, a per-cue rate or a probability read from a pose. |
| `baseline-clusters.js` / `bodyBaseline` | `mode:'change'` default or `'clusters'`; `change=1` clamps 0..1 and blends the second pose from usual to folded arms. Frames **2–3**. | `usual`, `change` own same schematic person/captions; `compare` arrow and `context` card. Clusters: `person`, `cue-gaze`, `cue-arms`, `cue-posture`, `context`. Cards own panels and captions. Observations and possible explanations, **not a validated baseline/cluster lie detector**, numerical trajectory or evidence score. |
| `expressions.js` / `bodyExpressions` | `mode:'prototypes'` default or `'debate'`. `.names` has happiness, sadness, anger, fear, disgust, surprise. Frames **4–5**. | Each named prototype owns `face` and `caption`; each face has `outline`, two eyes, two brows, `nose`, `mouth`. Debate: `basic-emotions`, `constructionist`, each with an example face and an account card. Selected posed drawing conventions; not an exhaustive emotion taxonomy, FACS coding or a face-to-feeling classifier. Universality remains qualified in both modes. |
| `posture.js` / `bodyPosture` | `mode:'compare'` default or `'single'`; `openness=.5` clamps 0..1 in single mode. 0 folds arms; 1 spreads them. Frames **6–7**. | Compare: `arms-apart`, `arms-folded`, each owns `person` and caption. Single: `posture` figure, `alternatives` card. No trust, confidence, agreement, consent or personality inference. Geometric openness is an illustration control, not a psychological scale. |
| `proxemics.js` / `bodyProxemics` | Fixed zones; `highlight:'personal'` demonstrates selection. Frames **8–9**. `.zones` exposes fixed bounds; `.feetToMetres(n)` multiplies by .3048. | `intimate`, `personal`, `social`, `public` own `band`, `leader`, `name`, `feet`, `metres`; public also owns `continues`. `distance-axis` owns numeric ticks/units. Hall's approximate, historically situated US model. Linear distance at 65 px/ft, **not four equally wide bins**. Public continues beyond the drawn 16 ft. Does not assign a preferred distance to a person/culture. |
| `gaze-turns.js` / `bodyGaze` | `turn:'auto'` default or `'a'`/`'b'`; auto alternates three-second turns in a six-second cycle. `look=0..1` overrides the active speaker's smooth scripted gaze: 0 away, 1 toward. `t` animates the scripted speaker's mouth. Frames **10–11**. | `person-a`, `person-b`, `turn-a`, `turn-b`, `gaze-a`, `gaze-b`, `coordination`. Eyes belong to the head; labels explicitly identify the scripted state. Illustrative timing and front-facing diagrams, not observed gaze statistics, phoneme sync, a rule about polite eye contact or a lie cue. |
| `cultural-gestures.js` / `bodyGestures` | `gesture:'ring'` default or `'v'`. Frames **12–13**. | `use-left`, `use-right` each own `hand`, `context`, `meaning`. Ring hand: `palm`, `wrist`, `thumb-index-ring`, `middle`, `ring`, `little`, `surface-detail`. V hand: `palm`, `wrist`, `index`, `middle`, `folded-fingers`, `thumb`, `surface-detail`. Inward view reverses the thumb side and shows back-of-hand marks. Selected learned meanings; no national stereotype, exhaustive dictionary, anatomical hand rig or universal gesture translation. |
| `mirroring.js` / `bodyMirroring` | `matched:true` default; `lag=.6` seconds clamps 0..2. `t` drives smooth arm/lean cycles. Matched uses a delayed similar cycle; false uses a different cycle. Frames **14–15**. | `person-a`, `person-b`, `movement-a`, `movement-b`, `relationship`. Deliberately simple motion with an illustrative delay. Similarity does not establish rapport or its cause; dissimilarity does not establish poor rapport. No rapport meter or advice to copy someone mechanically. |
| `replication.js` / `bodyReplication` | `mode:'hormones'` default or `'outcomes'`. Frames **16–17**. | Hormones: `original`, `replication`, each owns panel, heading, outcome labels and scope. Outcomes: `felt-power`, `hormones`, each owns `pose`, heading and `result` card. Separates 2010 reported testosterone/cortisol changes from a 2015 non-replication, then distinguishes subjective feelings. No invented effect sizes; does not claim all posture effects failed. |

## Figure hierarchy and native motion

A figure group owns `leg-left`, `leg-right`, `torso`, `arm-left`, `arm-right`,
`head`. Each arm owns `upper`, `forearm`, `hand`. The head owns `outline`,
`left-eye`, `right-eye`, `left-brow`, `right-brow`, `nose`, `mouth`.
For example, `posture/arm-left/hand` is the hand in single-posture mode;
`arms-folded/person/arm-left/hand` is the corresponding comparison-mode hand.
The symbolic posture figures use simple round hands; the separate gesture asset
uses explicit fingers because those are the meaning-bearing parts.

Parenthood follows containment. Each label owns its `line-0`, `line-1`, etc.
Groups enter scopes without a global build gate, and each leaf resolves its own
`p` and highlight before drawing. This allows a hand to appear while the rest of
the person remains unbuilt. Parts use measured envelopes, not pixel segmentation;
no `parts.clip` fallback is used.

```js
const V={ox:0,oy:0,s:1};
const base={mode:'single',openness:.3,p:1,t:1.75,labels:false};
const inventory=EXPLAIN.parts.capture(c=>EXPLAIN.bodyPosture.draw(c,V,base));

EXPLAIN.bodyPosture.draw(ctx,V,{
  ...base,p:0,only:['posture/arm-left/hand'],
  parts:{'posture/arm-left/hand':{p:1,dx:70,dy:-15,highlight:1}}
});

// Optional host animation; supply a ground and a caveat in the host scene.
EXPLAIN.motion.pullOutPart(ctx,FLAT.seg(t,2,3),{
  id:'posture/arm-left',base,
  draw:(c,o)=>EXPLAIN.bodyPosture.draw(c,V,o),
  to:{x:980,y:350,scale:1.5},shadow:false
});
```

`inventory` is view/state-specific. Labels expand their parent's envelope when
enabled. Transforming a scale bar or zone during a parts demonstration temporarily
breaks its quantitative spatial meaning: the review captions explicitly identify
this as editing, not a change in the finding.

## Review files and validation

- [Showcase](../../scenes/_assets-body.js): `explain:true`, `fps:24`,
  `duration:18/24`; [18 frame labels](../../assets/body/showcase.json).
- [Parts scene](../../scenes/_parts-body.js): `explain:true`, `fps:24`,
  `duration:9/24`; [nine frame labels](../../assets/body/parts.json).
  Accuracy bar, posture arm and personal-distance band each get an outline,
  an explosion and a pull-out with a matching gap.
- [Facts record](FACTS-BODY.md): every visible claim/quantity, the selected source
  bases, and marked simplifications. External source-page verification is pending.
- [Checker](../../scripts/check_body.cjs): strict supported Canvas calls, finite
  inputs, balanced saves, estimated typography, all states/views, stable IDs,
  ownership, deep independent build, only/except/hide/highlight/alpha, screen-pixel
  displacement below a scaled parent, chart arithmetic and out-of-order frames.

Rerun with unique tags; existing receipts are never overwritten:

```text
node scripts/check_body.cjs <fresh-tag>
node --expose-internals scripts/merge_audit.cjs body-<fresh-tag>
node scripts/merge_trace.cjs body-<fresh-tag>
```

The trace checker required a small extension: a newly appended pack has no
historical baseline. It now records its added frames separately, checks their
runtime and reordered load traces, and still requires every historical frame of
an existing pack. No new pack is counted as historically equal. The original
script is preserved, hash-verified, at `assets/body/merge_trace.before.cjs`.
Only that script and the manifest are changed among pre-existing files; all other
original files are checked against `assets/body/before.json` (active session logs
excluded as external writers). The kit and all original scenes/pieces remain
byte-identical. Nothing was deleted or bulk-copied.

The planned bound was **67,108,864 bytes** including source, receipts, staging and
temporary output. The initial volume free space was **315,415,003,136 bytes**;
projected free space remained above the **53,687,091,200-byte** reserve. The external
Workflow guard was outside the authorized folder; Node's local `statfsSync('.')`
provided the read-only equivalent. There are no installs, caches, rendered media,
network transfers or full-workspace copies.

See [CHECKS-BODY.md](CHECKS-BODY.md) for final receipt identities and status.
No known render-time exception is left in exercised paths. Loading body scripts
without the shared kit, parts service or body helper would throw; use the manifest.
Actual Canvas/font behavior, visual crowding, gesture legibility and motion quality
remain unverified until rendered. The simplified face/hand illustrations deserve
particular scrutiny; runtime checks are not artistic acceptance.
