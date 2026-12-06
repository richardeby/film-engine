# Camera kit

The camera is a library piece from its first file. Load the normal manifest, then
use `EXPLAIN.camera` (also `EXPLAIN.pieces.camera`). It adds no renderer, FIGURE
camera, global, or replacement for an existing piece. `EXPLAIN.motion.camera`
remains the existing low-level interpolation helper; the new name does not clash.

The camera maps the 1280 by 720 design frame through the ordinary `{ox,oy,s}` view.
It changes where existing artwork is drawn. Titles, subtitles and lyrics retain
the scene's original view. Callouts attached to things use the action view.

## Make a shot sequence

```js
const V = {ox:0, oy:0, s:1};
const place = EXPLAIN.placeClassroom;
const cam = EXPLAIN.camera.make({
  place: {piece:'placeClassroom', V},
  shots: [
    {at:0, frame:'wide'},
    {at:1, frame:{mark:'board', zoom:2, pad:32},
      move:{kind:'push', arrive:TL.at('s02','nucleus')}},
    {at:10, frame:'wide', move:{kind:'cut'}}
  ],
  depth:{front:1.15},
  shake:[{at:12, amp:8, dur:.6}],
  seed:42
});

function draw(ctx,t) {
  const A = cam.view(V,t); // action is the default layer
  place.draw(ctx,cam.view(V,t,'back'),{t,p:1,layer:'back'});
  EXPLAIN.mover.draw(ctx,A,{
    place:{piece:'placeClassroom',V:A}, at:{mark:'board'},
    move:'idle',cast:'teacher',t,labels:false
  });
  place.draw(ctx,cam.view(V,t,'front'),{t,p:1,layer:'front'});
  // Screen text still uses V, not A.
  FLAT.label(ctx,'Inside a cell',V.ox+40*V.s,V.oy+46*V.s,1,{size:30*V.s});
}
```

Times are seconds. Shots must have strictly increasing `at` values. Before the
first shot, the view is wide. Each shot lasts until the next one; a new move can
interrupt a previous move at its exact current view. Inputs are copied at `make`.
Rebuild the camera after editing the authored specification. There is no last-frame
state, so seeking, reverse playback and repeated frames give the same result.

`move` is an object with `kind` and either `dur` or `arrive`. `arrive` is an
absolute finish time and takes precedence over `dur`. A string move is also
accepted with `dur` or `arrive` on the shot. Missing `move` means a cut; a move
object without `kind` means push. Moving transitions default to one second and
require at least half a second. A word-landing shot must start sufficiently early.

| Kind | Behaviour |
| --- | --- |
| `cut` | Changes immediately at `at`, then holds its framing. |
| `push` | Geometric zoom and eased translation through the existing `motion.camera`. |
| `pan` | Eased centre and scale interpolation through the existing `motion.camera`. Use equal endpoint zoom for a pure pan. |
| `follow` | Eases into framing a mover, then continues sampling that mover as time advances. |
| `hold` | Freezes the view inherited at `at`; its frame is ignored. |

Push, pan and follow acquisition use MOTION.md's default `FLAT.ease.inOut`.
There is no second easing catalogue. Static targets are captured at construction
and held; their mover time, when applicable, is the cut time or arrival time.

## Choose a frame

| Frame | Meaning |
| --- | --- |
| `'wide'` | The whole design frame; exactly the original V, including object identity, without shake. |
| `{mark:'board',zoom:2,pad:32}` | A floor mark from `spec.place`. A frame can override `place`. |
| `{part:['cell','nucleus'],V:cellV,o:cellOptions,pad:48,zoom:3}` | The named parts record of the actual library call, in design space. |
| `{mover:teacherOptions,pad:70,zoom:1.6}` | The same draw options, track and cues used for the person. Camera supplies `t`. |
| `{box:[x,y,w,h],pad:32,zoom:2}` | A rectangle in design units. |

`pad` defaults to 32 design units on each side; it must be nonnegative. For a
four-argument library piece, also supply `data`. `o` contains the piece options.
`V` on a part frame is its placement in the design frame, not the resulting camera
view. It defaults to identity. The camera queries `parts.list`, so renamed or
missing parts fail explicitly. Boxes follow PARTS.md's conservative geometry and
text-metric limitations. They are not visible-pixel segmentation.

`zoom` is the requested absolute zoom, constrained to **1 through 4** and reduced
as needed to fit a box plus padding. A mark defaults to zoom 2; other targets
default to their fit zoom. Wide has no padding or zoom option. Requests outside
1..4 clamp. The edges take priority over target centring: a mark near a design
edge cannot be centred if doing so exposes undrawn space. A box or padding that
extends beyond the whole design frame cannot be fully contained; choose a smaller
target/padding. The camera never invents artwork outside the design frame.

Follow calls the public `mover.draw` into a private paint sink and uses its returned
floor contact and height. It does not independently evaluate a path or assume that
a walk starts immediately: native turns, transitions and cue warps remain owned by
the mover. A three-sample symmetric window at `t-.12`, `t`, `t+.12`, weighted 1:2:1,
smooths floor motion without accumulating lag. It deliberately uses the floor
anchor rather than head bob. The framing envelope is .84 nominal heights wide and
1.17 high, with headroom above the foot anchor. This is intended for ordinary
standing/walking people, not arbitrary acrobatics, huge props or edited anatomy.
Without a place, the mean returned feet and the supplied height provide the anchor.
Keep deterministic track/cue options identical in the camera and draw call; an
explicit `beat` still overrides `t` as it does in the mover. Follow uses future
samples, suitable for this deterministic film engine rather than a live tracker.

## Reserve space for screen text

Set `safe:{top,right,bottom,left}` on the camera, or on an individual shot.
Insets are design-screen units measured inward from the 1280 by 720 output frame,
before the scene's outer V. They do not shrink with zoom. Missing values default
to zero. Shot fields override the camera fields individually; set a field to zero
to clear that inherited side. Negative/nonfinite insets or an empty usable area
throw. Omitted safe and explicit all-zero safe produce exactly the pre-feature
camera views, including wide identity.

```js
const cam = EXPLAIN.camera.make({
  safe:{top:96, left:24},
  shots:[
    {at:0, frame:'wide', safe:{top:0,left:0}},
    {at:.5, frame:{mover:teacherMotion,zoom:1.4,pad:65},
      move:{kind:'follow',dur:1.5}},
    {at:4.5, frame:{part:['cell','nucleus'],V:cellV,o:cellOptions,pad:48,zoom:3},
      safe:{left:0}, move:{kind:'push',arrive:6.5}}
  ]
});
```

The target's box plus its usual design-space padding is fitted into the usable
rectangle, then centred there. Translation is constrained both by that rectangle
and by the authored scene edges. The camera reduces zoom for the available fit;
it does not increase a requested zoom or go outside the existing 1..4 limit.
Safe insets reserve composition space; they do not draw a panel, hide artwork,
move subtitles, or constrain every unrelated object in the scene.

`cam.inspect(t).safe` returns `{insets,fits,overflow}`. Overflow has `top`, `right`,
`bottom`, `left` values in design-screen pixels, including padding and shake.
`fits:false` explicitly reports a target that cannot fit at the current zoom/view.
When the unshaken target fits, shake is reduced at the safe boundaries so it
cannot move that target into a reserved band. With zero insets, shake is unchanged.
During acquisition, the unshaken view remains allowed so the safe clamp cannot
snap the camera. Shake eases to zero within .2 seconds on either side of non-cut
shot changes involving safe insets; this avoids a pop when target constraints change.
For example, a target at design y=0 cannot be put below a positive top inset
without exposing space beyond the scene's top edge. An oversized target may also
fail at minimum zoom. During a move, the report describes the actual interpolated
view: an acquisition can temporarily fail while moving from an unsafe starting
composition. Continuity takes priority over jumping straight into the safe area.
A hold freezes its incoming view and padding and reports against its own insets.
Wide always remains wide; a full-design target cannot fit inside positive insets.

The proof uses a 96-unit top band for follow and push, and explicitly clears it
on both wide shots. Follow zoom is now 1.4 rather than 1.8: this leaves room for the
whole cell above the teacher as well as the tracked person's envelope. The checker
measures the actual cell bounds and teacher head on every frame 15..299, in
addition to checking the framed target plus padding. All proof shots meet their
configured insets, including acquisition. No change to the teacher track, cell
placement, narration, or push arrival was needed.

## Revised classroom parallax study

Segment 5 still occupies frames 720..899 (24..30 seconds). It now uses the
classroom, with no people, at 1.25 zoom. Both front desks remain visible throughout
an eased four-second pan. The action/back view travels 175 screen units and the
front view travels 227.5: exactly 1.3 times as far. Vertical edge clamping remains
active. The Node check measures the visible intersection of each real desk part
with the viewport, rather than checking only the depth factor.

Review segment 5 at **720, 750, 780, 810, 840, 870, 899** (24, 25, 26, 27, 28,
29, 29.9667 seconds), then watch 750..870 to compare desks with the board.
Review the proof's safe follow at **15, 30, 45, 60, 75, 90, 120, 134, 135**
(.5, 1, 1.5, 2, 2.5, 3, 4, 4.4667, 4.5 seconds). Frame **75** is the reported
subtitle collision; also check **165, 195** for the push and word arrival.
All frame numbers are at 30 fps. No diagnostic band is painted over the film.

[camera-before-safe.js](evidence/camera-before-safe.js) is a source snapshot of the
camera from before safe insets were added. The checker uses it to prove that
omitted and all-zero insets give exactly the earlier views.

## Keep the floor and people together

`cam.view(V,t,layer)` accepts `back`, `action` and `front`. Back and action are
always identical. The back pass contains the floor, so slower back parallax would
slide the floor under people's feet. Passing a different back/action depth throws.

Front depth defaults to **1.15**, and accepts 1..1.5. It multiplies translation away
from the centred view at the current zoom; it does not change zoom. Thus an
unclamped constant-zoom pan moves the front 1.15 times as far as the action, or
the factor you supply. Each layer's translation clamps independently so its
inverse viewport remains inside `[0,0,1280,720]`. At an edge the factor may reduce;
at wide there is no room for parallax or shake. Transparent gaps within authored
foreground furniture are intentional, not missing background coverage.

No optional `far` layer is provided. Although `only`/`except` can select the wall,
the common wall geometry overlaps the floor boundary (including side-wall panels
down to y=473), and other furnishings straddle it. The pack does not claim an exact
independent wall/floor matte for all ten places.

Pass the camera-composed place view in a mover's `place.V`, as shown above. For a
piece positioned separately, compose its design view B with action A:
`{ox:A.ox+B.ox*A.s, oy:A.oy+B.oy*A.s, s:A.s*B.s}`. Use that same placed view in
point/look references. Callout endpoints, label positions and sizes attached to
parts must use A too. Screen-pixel part offsets need the corresponding scene
composition when animated under a camera; arbitrary externally applied canvas
transforms are outside this V-based contract. Clip to the scene's viewport when
drawing into an inset rather than a full canvas.

The edge guarantee assumes the library places' full authored 1280x720 domain at
`p:1`, with the same design placement and their background/floor present. Hiding,
moving or fading away the background is an authored hole that a V cannot fill.

## Impacts, beat cuts and guides

Shake entries are `{at,amp,dur}`. Amplitude is 0..12 design-screen pixels and
duration is at least .2 seconds. Seeded smooth oscillation has a zero-ended,
decaying envelope; overlapping impacts are capped at 12 pixels per axis. Shake
changes position only and is clamped to the authored edges. It never rotates,
changes zoom, blurs, or keeps random state between frames. All random constants
come from `FLAT.rng(spec.seed ?? 1)` with a stable per-impact offset.

```js
const cutTimes = EXPLAIN.camera.beats(beatTimes,{every:4,offset:0});
const shots = cutTimes.map((at,i)=>({
  at,frame:i%2 ? 'wide' : {mark:'board',zoom:2},move:{kind:'cut'}
}));
```

Beat times must strictly increase. `every` is a positive integer; `offset` is the
nonnegative starting **beat index**, not seconds. This helper selects the measured
times directly; it invents no BPM grid. Pass the measured beat times of your music.
The showcase uses an explicitly synthetic half-second list and does not load or
change the music-video scene.

`EXPLAIN.camera.draw(ctx,V,{cam,t,p:1,alpha:1,labels:true})` draws the framed box,
target cross/box and thirds. Use the original V for an overview of the design
frame; use `cam.view(V,t)` to overlay guides on the shot. This is ordinary library
paint with `frame`, `target`, `thirds` and `title` parts, `only`, `except`, `parts`,
`highlight`, independent part build, and `labels:false` to hide the guide title.
The showcase draws the guides so the index generator captures this real piece.
`cam.inspect(t)` exposes `{view,box,target,shot,safe}` for tooling; it paints nothing.

## Proof and review

Run `node tools/check_camera_node.mjs`. It checks exact identity and full classroom
canvas logs, random-order purity, targets, a walker within the middle 80% of the
frame, non-cut boundaries, 30 fps step budgets, edges on all ten places in all
three palettes, actual mover foot/floor projections, front parallax, pinned text,
global isolation, the parts contract, and every frame of both scenes.

The authored review sequences use a maximum **100 design pixels per frame** at
the viewport corners and **0.1 zoom units per frame**, checked at 30 fps. The test
also probes both sides of non-cut shot boundaries at a 1e-7 second offset. These
are numerical acceptance bounds for these sequences, not a universal speed
limiter on arbitrary user tracks, short durations or teleporting targets. Author
continuous tracks and lengthen moves when a new sequence exceeds your budget.

`node --expose-internals tools/check_camera_node.mjs --build-library` also runs
the unchanged `scripts/build_library.cjs`. The checker temporarily virtualizes
its audit/back-up writes in memory, allowing only the generated `LIBRARY.md` to
reach disk. It restores fs methods afterwards. The generator normally also
writes `review/library-index.json` and preservation files. The Markdown is entirely generator output.

Showcase: `_assets-camera`, 48 seconds, **30 fps**, 1440 frames. End samples are the
last frame of a segment, not the first frame of the next one.

| Segment | Start / middle / end frames | Seconds |
| --- | --- | --- |
| Wide | 0 / 90 / 179 | 0 / 3 / 5.9667 |
| Push to mark | 180 / 270 / 359 | 6 / 9 / 11.9667 |
| Push to nucleus on word | 360 / 450 / 539 | 12 / 15 / 17.9667 |
| Follow walker | 540 / 630 / 719 | 18 / 21 / 23.9667 |
| Pan with front parallax | 720 / 810 / 899 | 24 / 27 / 29.9667 |
| Cut | 900 / 990 / 1079 | 30 / 33 / 35.9667 |
| Shake | 1080 / 1170 / 1259 | 36 / 39 / 41.9667 |
| Cuts on beats | 1260 / 1350 / 1439 | 42 / 45 / 47.9667 |

For cut adjacency also inspect 989/990, and beat-cut pairs 1274/1275,
1304/1305, 1334/1335, 1364/1365, 1394/1395, 1424/1425. For shake inspect
1164..1200 as a moving interval, not just one still.

Proof: `_camera-proof`, 20 seconds, **30 fps**, 600 frames. It preserves the
classroom staging, cell placement, teacher track/cues, held pointer/clipboard,
seated students, word-driven callouts and frozen final two seconds from
`_mover-proof.js`. Only the retake changes the camera and fps.

| Moment | Time | Frame |
| --- | --- | --- |
| Open wide | 0 | 0 |
| Follow starts | .5 | 15 |
| Follow acquisition completes | 2 | 60 |
| Push starts | 4.5 | 135 |
| Push lands on “nucleus” | 6.5 | 195 |
| Cut wide | 10 | 300 |
| Membrane callout, still wide | 12.5 | 375 |
| Frozen tail begins / final frame | 18 / 19.9667 | 540 / 599 |

Review adjacent frames 14/15, 134/135, 194/195 and 299/300, then watch the full
walk and push. These are silent proofs with fake sentence spans, not recorded
narration. Claude rendered both scenes in a browser and reviewed them, before and
after the classroom-pan and subtitle-safe revision above. Node command logs do not
establish pixels.

The camera itself adds no blur or depth-of-field effect. The unchanged places
helper already sets `blur(0.65px)` on front objects. That inherited artwork
behaviour remains: removing it would require changing a protected existing file.
