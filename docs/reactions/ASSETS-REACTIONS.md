# Reactions: feelings for faceless people

Load `explain/_manifest.js`. The pack is an ordinary library pack from its first
registration: twelve pieces in `EXPLAIN` and `EXPLAIN.pieces`, plus the small
`EXPLAIN.reactions` data and drawing API. No existing mover, pose, place or camera
is patched. The painted/WebGL effects system is neither loaded nor used.

## The pieces

Each piece draws relative to an attachment point at the view's origin:

```js
EXPLAIN.reactPop.draw(ctx, {ox:640, oy:300, s:1}, {
  t:.16, p:1, alpha:1, seed:31, size:1, labels:false,
  only:['stem','dot'], highlight:'stem'
});
const parts = EXPLAIN.parts.list('reactPop', {ox:640,oy:300,s:1}, {t:.16});
```

`t` is **seconds since this firing**, not the movie's absolute time. `duration`
can override the lifetime below. At zero it starts transparent, reaches full
opacity at 20% of its duration, holds through 55%, then fades to zero at 100%.
Negative ages and ages past the end paint transparently. Use the fire frame plus
one frame to judge the first visible appearance. Each draw is independent of all
previous draws. Seeded variation uses only `FLAT.rng(seed)`.

`p` controls build, `alpha` controls opacity, and `size` scales the effect in design
units. `only`, `except`, `parts[id]` (including independent build and transforms)
and `highlight` use the existing parts kit. All paint belongs to named parts.
`labels:false` preserves the effect; there are no detached labels in these pieces.
The symbols `!` and `?` are drawn as paths, with no font dependency.

`pop`, `question` and the three `zzz` letters have a thin warm cream outline
(`FLAT.C.amberCore`, the flat figures' rim colour). Its outer band is 2.85 design
pixels, matching the figure renderer's `.0095 * 300` rim at the default actor
height: about 1.06 pixels when the frame is shown 475 pixels wide. The original
fills, motion, timing, anchors and map are unchanged. No shadow, glow or blur is
added. The legacy `zzz` part ID remains `bubbles`.

The Node checker samples the actual composited place background under each
symbol's conservative bounding box, including gradients and translucent lights.
It covers every registered place in day/dusk/night palettes, at the centre mover mark,
at 20% and 55% of the effect's life. At 475-pixel width it requires the stronger
of fill or outline to have at least **1.25:1** luminance contrast against every
sampled background pixel. This is a modest minimum, not a 3:1 accessibility
claim: unchanged amber and cream are both light colours. The chalkboard regression
also checks pixels inside the chalkboard surface: the outline must reach 2.5:1
and improve the minimum contrast ratio by more than 1 over the original teal.

Background pixels use a small Node software Canvas sampler with four coverage
samples per pixel, flattened curves, affine gradients and source-over blending.
It checks the back layer that is behind the effect, not foreground furniture
drawn over it. Native font rasterization and antialiasing are not measured.
The test covers full build/opacity and default colours; fades, custom colours,
arbitrary anchors, scales and backgrounds still need visual judgment. No finite
contrast floor is possible at the deliberately transparent fire/end frames.

| Effect / EXPLAIN suffix after `react` | Lifetime | Named parts | Attachment in default map |
| --- | ---: | --- | --- |
| burst / Burst | .60 s | core, rays | midpoint of the two pair contact points |
| dust / Dust | .80 s | puffs, grains | landing foot |
| speedLines / SpeedLines | .65 s | trails | chest |
| sweat / Sweat | 1.10 s | drops | head, outside its sides |
| pop / Pop | .80 s | stem, dot | above head |
| question / Question | 1.20 s | hook, dot | above head |
| idea / Idea | .85 s | flash, rays | above head |
| sparkle / Sparkle | 1.00 s | stars | around and above head |
| steam / Steam | 1.10 s | puffs, jets | beside head |
| gloom / Gloom | 1.30 s | cloud, rain | above head |
| shock / Shock | .70 s | tremble | beside chest |
| zzz / Zzz | 1.50 s | bubbles | above and beside head |

`Zzz` uses three small lowercase `z` letters, growing as they rise and fading
through the existing lifetime envelope. The revised character rule permits `z`
only for this effect, in addition to `!` and `?`. Its original `bubbles` part ID
is retained for compatibility with existing part selections. Position, colour,
lifetime and anchor are unchanged. Letters use `FLAT.font` and local fonts.
No effect draws a face, gradient, glow or blur. Colours come from `FLAT.C`.

At identity view and `size:1`, the checker requires the peak's longest extent to
be at least **24 pixels**, and its shortest extent at least **7 pixels**, after
scaling a 1280-wide frame to 475 pixels. The narrowest is the exclamation mark,
8.2 by 28.2 pixels. Arbitrarily shrinking `size` or the scene's view can defeat
those bounds. Geometry checks cannot establish contrast or artistic readability;
Claude's browser review confirmed that the effects read clearly and sit off the face.

## Moments: shared picture and sound timing

```js
const moments = EXPLAIN.reactions.moments(moverOptions, {from:0, to:20});
// {t, kind, who, move, point, ...sourceDetails}
```

The range includes `from` and excludes `to`, in seconds on the same clock as the
mover. `who` is a scene ID supplied on the mover options, defaulting to `person`.
The data contains no callbacks, rigs or canvas objects and round-trips through
JSON. Sound can consume this exact list without running automatic effect mapping.

- `accent` reads the actual move's `accent` phases. Data includes `phase` and
  `cycle`; a single move's `point` is `chest`, because accents do not themselves
  declare a body point. Effect mapping can select head or hands instead.
- `land` marks a descending sole reaching the floor, with `point:'foot-L'` or
  `'foot-R'`. Standing on the floor is not repeatedly reported as landing.
- `impact` reads each pair's `meet[].from`, with the actual contact point names
  in `point` and `peerPoint`, and the `contact` index. These are contact onsets,
  including gentle contacts; a scene or sound map decides how to treat them.

Single moves repeat on their native cycle. Pair accents and landings use
`who+'/a'` and `who+'/b'`; a pair impact uses the shared `who` once per contact.
Pair timing follows the authored contact window, including its tolerances; it is
not a new physics collision detector for arbitrary edited anatomy or gaps.

`bpm` and the mover's monotonic, nonlinear `cues:[{beat,at}]` clock work unchanged.
An explicit `beat` freezes the pose, so it yields no new time-based moments.
Native compiled tracks (without `place`) and clip arrays work, including place
marks, inserted turns, phase cuts, holds and native planned travel. For arrays in
a place, the query uses the same floor conversion and compilation options as the
mover. Do not replace the native track with an arbitrary pose callback.

Planned foot contacts use FIGURE's `plan.feet[].land` beat exactly. Other landings
are found from the solved heel/ball/toe heights at 1/128-beat intervals and refined
by bisection to a height threshold of `1e-10` figure units. The result carries
`source:'sole'` and `tolerance`; planned events carry `source:'plan'`. The jump
fixture lands about 4 microseconds before the mathematical .5-second boundary
under this threshold. An airborne interval narrower than 1/128 beat may be missed.
This is a bounded offline contact query, not symbolic root solving. Queries are
limited to 120 seconds and 16,384 beats; split longer films into ranges.

The moment list includes the main clip's move and explicit upper-body or native
prop-carry accent streams (`layer:'upper'` or `'carry'`). Entry blends can
attenuate a source accent visually; the list still reports its source phase.
Native planned travel's source clock is mirrored locally because that
clock is private; the pack never modifies FIGURE to expose it. Keep the Node
checks when updating the engine.

## Automatic cues and the complete default map

```js
const cues = EXPLAIN.reactions.auto(options, {from:0,to:20});
const map = {...EXPLAIN.reactions.defaultMap,
  startle:{accent:[{effect:'question',point:'head'}]}};
const alternative = EXPLAIN.reactions.auto(options, {map,from:0,to:20});
```

`map` is plain data keyed by exact move name, then moment kind, then an array of
`{effect,point,duration?,o?}` rules. Supply a complete replacement or copy and
change entries. `{}` disables all automatic effects. There are no wildcard,
substring or fallback guesses. A landing on an unlisted move gets no effect.
For landings, the actual foot overrides the rule's point; pair contacts use the
actual contact names. `o` supplies effect options such as `size`, `alpha` or parts.

| Exact moves | Accent | Land | Impact |
| --- | --- | --- | --- |
| startle | pop at head + shock at chest | dust | — |
| surprise | pop | — | — |
| freeze, flinch, scared | shock at chest | — | — |
| celebrate, cheer, victory | sparkle | — | — |
| angry | steam | — | — |
| thinking, shrug | question | — | — |
| idea | idea | — | — |
| sigh, sad, slump | gloom | — | — |
| deadlift, curls | sweat | — | — |
| run, sprint | speedLines at chest + sweat at head | — | — |
| spin | speedLines at chest | — | — |
| jump, stomp | — | dust | — |
| yawnstretch | zzz | — | — |
| highfive, fistbump, chestbump | — | — | burst |

Other accent effects attach to the head. Two feet can produce two dust cues at
the same instant. Simultaneous effects are intentional, not automatically merged.
A cue is `{t,effect,duration,anchor,seed,moment,o?}`. `auto()` does not draw or
mutate the supplied map/options. Precompute the cues once for a film or shot;
include a preceding lifetime when querying windows for effects already in flight.

Ordinary walking, running and sprinting produce no dust by default. Their `land`
moments remain available for footsteps and scene-specific effects. For a dusty
yard, opt in without changing the library map:

```js
const R = EXPLAIN.reactions;
const dustyYard = {...R.defaultMap};
for (const move of ['walk', 'run', 'sprint']) {
  dustyYard[move] = {...R.defaultMap[move], land:[{effect:'dust'}]};
}
const cues = R.auto(workerOptions, {map:dustyYard, from:0, to:20});
```

This preserves running/sprinting speed lines and sweat. The default map itself
keeps landing dust only for `jump`, `stomp` and `startle`.

## Anchors use the mover's actual draw result

`reactions.anchor(ref,V,drawn)` returns a screen point. `drawn` is a dictionary
of this frame's mover returns, keyed by `who`. `reactions.draw(ctx,V,{t,cues,drawn})`
draws the active cues and returns `{cue,anchor}` rows for inspection. It never
calls a mover, pose function or solver. Draw the mover once and pass its result.
The effect's origin is already in screen space, so it uses only `V.s` for size;
it does not apply the camera's translation twice.

| Anchor | Reference |
| --- | --- |
| Body | `{kind:'mover',who:'worker',point:'head'}`; also chest, pelvis, hand-L/R, foot-L/R |
| Pair contact | `{kind:'contact',who:'team',point:'palmR',peerPoint:'palmR'}` |
| Place mark | `{kind:'mark',place:{piece:'placeGym',V,o},mark:'center'}` |
| Piece part | `{kind:'part',piece:{name:'cell',V,o},id:'nucleus'}` |
| Design point | `{kind:'point',point:[640,300]}` |

For a pair, pass its return under `team` and its `.a`/`.b` results under `team/a`
and `team/b` when using those body cues. A contact projects named contact points
from those same returned rigs and takes their midpoint. Separate native pair
tracks can supply `{a:drawA,b:drawB}` under the shared ID. Use `p:1` and unedited
body-part transforms for pair anchors: the current pair wrapper does not return
post-edit points. Single-mover returned anchors include its supported part edits.
No protected engine file was changed to extend pair return values.

Mark/part references use their explicit `V`, or the supplied action view if
omitted. Supply the current camera-composed view and time/options for moving
pieces. Anchors are resolved each frame, so walking people and edited pieces
remain attached. Canvas transforms applied outside the V contract are not tracked.

## Worked camera example

```js
const EX=EXPLAIN, R=EX.reactions, V={ox:0,oy:0,s:1};
const worker={who:'worker',move:'deadlift',bpm:120,seed:31,
  place:{piece:'placeGym',V},at:{mark:'center'},labels:false};
const cues=R.auto(worker,{from:0,to:20});
const cam=EX.camera.make({shots:[{at:0,frame:'wide'},
  {at:.5,frame:{box:[420,230,440,370],zoom:1.25},move:{kind:'push',dur:2.5}}]});
function draw(ctx,t) {
  const A=cam.view(V,t);
  EX.placeGym.draw(ctx,cam.view(V,t,'back'),{t,p:1,layer:'back'});
  const info=EX.mover.draw(ctx,A,{...worker,t,place:{...worker.place,V:A}});
  R.draw(ctx,A,{t,cues,drawn:{worker:info}});
  EX.placeGym.draw(ctx,cam.view(V,t,'front'),{t,p:1,layer:'front'});
}
```

For narration, set a clock cue such as `{beat:0,at:TL.at('s03','surprised')}`
on a `startle` mover, then call `auto()` with the same options. For a hand-authored
design/part/mark cue, use `t:TL.at(...)` and one of the anchor references above.
The proof deliberately uses only `auto()`.

## Offline checks and review

Run `node tools/check_reactions_node.mjs`; add `--write-review` to refresh the
allowed showcase JSON and evidence frame list. The checker uses the existing
Node/vm harness, finite canvas guards and command hashes. It checks all source
accents and pair contacts, foot timing, actual mover returns, moving-camera
attachment, map isolation, part controls, and every frame of both scenes.

The unchanged camera checker regenerates the library safely with
`node --expose-internals tools/check_camera_node.mjs --build-library`; its
in-memory filesystem redirects all generator writes except `LIBRARY.md`.

All listed frames are at **30 fps**. Showcase `_assets-reactions` is 48 seconds;
each segment lasts four seconds. Peak/fade frames are rounded up to the next
displayable frame. Exact event times are in [review-frames.json](evidence/review-frames.json).

| Effect / causing move | Fire | Peak | Fade |
| --- | ---: | ---: | ---: |
| burst / highfive | 30 | 34 | 45 |
| dust / jump | 150 | 155 | 170 |
| speedLines / sprint | 270 | 274 | 286 |
| sweat / deadlift | 390 | 397 | 417 |
| pop / startle | 510 | 515 | 530 |
| question / thinking | 630 | 638 | 659 |
| idea / idea | 750 | 756 | 771 |
| sparkle / celebrate | 870 | 876 | 894 |
| steam / angry | 990 | 997 | 1017 |
| gloom / sigh | 1110 | 1118 | 1142 |
| shock / flinch | 1230 | 1235 | 1247 |
| zzz / yawnstretch | 1350 | 1359 | 1386 |

Proof `_reactions-proof`: 20 seconds, gym throughout, five four-second shots.
Peak frames: **37** sweat, **155** jump dust, **274** high-five burst, **395**
startle pop and shock, **402** startle landing dust, **516** celebration sparkle.
Also review **40** for sweat during the moving camera. Watch around each peak
to assess attachment and fade. Render at 1280 and 475 pixels wide.

Claude rendered and reviewed the showcase and gym proof in a browser, including
close-ups of the rising sleep letters, the dust-free sprint and the cream outlines.
The effects read clearly and sit off the face, and the proof uses `auto()`.
Existing places and movers keep their original rendering, including their
own lighting/foreground treatment. The new effects themselves add none of it.
The pack has no sound and no physical collision simulation.
