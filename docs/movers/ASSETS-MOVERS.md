# Movers

FIGURE people are available as `EXPLAIN.mover`, `EXPLAIN.moverPair` and `EXPLAIN.moverCrowd`, also through
`EXPLAIN.pieces`. Load `explain/_manifest.js` before the scene. No scene preparation or `await F.load()` is needed.
The manifest loads 349 single moves and 17 pairs from their existing index lists.

## One person

```js
const V={ox:0,oy:0,s:1};
const info=EXPLAIN.mover.draw(ctx,V,{
  move:'wavehello', x:400,y:600,height:300,view:'3q',facing:1,
  cast:'student',t:1.5,bpm:120,p:1,alpha:1,
  look:[950,250],point:{side:'R',target:[950,250]}
});
```

`V` maps 1280×720 design coordinates into screen pixels. `x,y` are the floor anchor (640,600 by default);
height defaults to 300 design units for a nominal 1.75 m person. FIGURE cast size still scales the figure.
Views are `side`, `3q`, `front` or radians; facing is 1 or -1. A single travelling move follows its root so it
stays near its floor anchor. A track retains its authored travel.

| Option | Contract |
| --- | --- |
| `move` | Registered FIGURE move name, default `idle`. Unknown names throw. |
| `track` | F.track clip array or compiled track. Overrides move. Array compilation uses seed and BPM; reuse a compiled track in repeated draws. |
| `cast` | F.CAST ID. Without one, F.person(seed) supplies a deterministic person. Unknown IDs throw. |
| `wardrobe` | `true` for seeded garments, or an object of FIGURE wardrobe/style overrides. |
| `seed` | Default 1, drives person and move variety. |
| `t,bpm,beat,cues` | Clock described below. |
| `p,alpha` | Build 0–1 and opacity; both default 1. Each fragment fades and rises from 24 design units below its final position. |
| `labels,label` | No text unless label is supplied; labels:false suppresses it. FLAT.label draws the caption below the feet. |
| `highlight` | Boolean/amount for the person, a short part name such as hand-R, a full ID, or an array of IDs. Uses the shared parts highlight. |
| `look` | A design target, part reference, or `'figure'` to select original FIGURE colours. |
| `point` | A design target/part reference, or `{side:'L'|'R',target,reach:'aim'|'touch',with:'hand'|'held'}`. Defaults: R, aim, hand. |
| `aimEase,aimWeight,aimBody` | FIGURE attention envelope ease in beats (default .5), overall weight (1), and chest participation (1). `aimFrom,aimTo` are optional absolute beat boundaries, default unbounded. |
| `place` | `{piece,V,o}`: place API or registered name, its view and draw options. Uses its floor perspective for placement and height. |
| `at` | With `place`, initial `{mark:'entrance'}` or `[x,y]` in the place's design coordinates. Otherwise `x,y` supply the initial design contact. |
| `props` | `all` (default), `held` (hand/wrist attachments only), or `none` (including explicit hold slots). |
| `hold` | `{L:{piece,o,grip,angle},R:{...}}`. Optional sides; detailed below. |
| `parts,only,except` | Standard PARTS.md controls with full stable IDs. |

Return: FIGURE's `{head,headR,top,hands:{L,R},feet:{L,R},chest,pelvis,px,rig,project}`, plus `beat`,
`held:{L?,R?}` and `objects:[{index,piece?,type?,anchor,side}]`. Objects include existing private props;
their anchor is the mean of their declared attachment points. Joint screen anchors include build rise.
Controlled draws additionally return transformed head/chest/hand/foot and held-slot anchors. `rig` and `project`
remain the original physical solution/projector, and `top`, `pelvis` and the object-list anchors describe the
underlying body placement rather than arbitrary part transforms. Use parts capture for the full edited geometry.

The default light uses FLAT amber-core rim and ink shade/shadow. Unfixed clothes use teal, blue, navy,
blue-light and amber. A cast's fixed colours, skin and hair are retained. `look:'figure'` preserves
F.style(F.CAST[id]) or F.style(F.person(seed)) colours. Wardrobe overrides remain explicit in either look.
People have no facial features or lettering.

A target is `[x,y]` in design coordinates or `{piece,id}`. `piece` may be a registered name, a captured records
array, or `{name,V,o}`. A bare name captures at the mover's V with default target options; use the descriptor
to match a separately positioned target. There is no last-frame anchor registry. The target is lifted onto
the camera-facing plane through the actor and passed to aim.js. FIGURE's anatomical aim limits still apply.

### Contact, edges and place travel

`point:{target,reach:'touch',with:'hand'}` solves hand-centre contact using arm IK.
`with:'held'` instead contacts the selected hand's explicit `hold` object's `meta.tips.main`.
It accounts for the selected grip, figure scale and actual painted object rotation. The wrapper
chooses a grip position and rotates the held object; no object geometry is stretched. Too-distant
targets clamp to the arm's reachable extent. `reach:'aim'` retains directional pointing; with a
held object its tip is oriented toward the target without promising contact. Existing point forms
retain their original output when the new options are absent.

Returns additionally include `tips:{L?:{main:[screenX,screenY]},R?:{...}}`. Touch and held-aim
returns include `point:{target,endpoint,distance,outOfReach,side,reach,with,weight}`. Distance is
the current screen-pixel residual, including build rise; outOfReach describes the full-weight
arm solution, independently of easing. At zero attention weight the source pose is retained and
`point` is absent. Tips use the object's authored default local projection. Contact rejects
held-object geometry, projection, origin3D or parts overrides; hand/held scope transforms after
IK are outside this contact contract. Existing `rig`/`project` still describe physical geometry.

Targets now accept `{piece,id,at:'anchor'|'edge'|'centre',toward}`. Anchor is the default;
centre is the captured box centre; edge is the closest point on any segment of the captured
closed path. `toward` is another design-coordinate target or part reference. Without it, the
mover uses its selected hand before the attention overlay, making resolution deterministic.
The captured path can be a conservative envelope; it is not always the visible silhouette.

```js
const target={piece:{name:'cell',V:cellV,o:{variant:'animal',p:1}},id:'membrane',at:'edge'};
const options={place:{piece:'placeClassroom',V:roomV,o:{time:'day'}},
  at:{mark:'entrance'},track:[{move:'walk',to:{mark:'board'},beats:8},{hold:30}],
  t,point:{target,reach:'touch',with:'held'},hold:{R:{piece:'objPointer'}},
  aimFrom:12,aimTo:20,aimEase:1,aimWeight:1,aimBody:0};
const actor=EXPLAIN.mover.draw(ctx,V,options);
const [x,y]=EXPLAIN.mover.resolve(target,V,options);
FLAT.callout(ctx,{x,y,lx:940,ly:315,text:'membrane',p:1});
```

`EXPLAIN.mover.resolve(target,V,o)` returns screen `[x,y]`. Give it the same mover options
to reproduce implicit hand-based edge selection, or supply `o.hand:[screenX,screenY]` explicitly.
It accepts the same registered-name, descriptor and captured-record-array pieces as pointing.

With `place`, clip `to:{mark}` and `to:[designX,designY]` map through the **place view** into
floor metres and then FIGURE stage units. `walkTo` and array `turnTo` destinations also map.
Numeric `to` remains a move phase. Place tracks require clip arrays; equivalent compiled tracks
are cached internally by their converted contents. Native track stepping turns/transitions may
add time before a travel segment. The current floor position determines the nominal height on
every frame; cast size remains a multiplier. `floor:{point,metres,height,depth}` in the return
exposes the screen contact, metric contact, nominal screen height and metric depth. In place
mode the floor owns nominal height; outside it the original `height` option remains unchanged.

`props:'held'` removes floor and body attachments. A shared piece split into several components
is excluded as a whole when any component attaches off-hand (e.g. a bench whose rail touches
one hand). Hand-anchored equipment remains, including equipment resting under the hand; this
is an attachment filter, not a furniture collision or semantic classification system.

## Pairs and crowds

Both use `draw(ctx,V,o)` and `.beat(o)`, with the same clocks, labels, palette, build and part controls.
Single-person aiming, hold slots and tracks belong to `mover`; pairs use native paired poses and crowds use
their native people/act descriptors.

`moverPair`: `move='handshake'`, `x=640,y=600,height=300`, `view='3q'`, `facing=1`, `seed=1`, `cast` as one
ID or `[idA,idB]`, `wardrobe`, `look:'figure'`, `gap`, `patch` (true unless false), plus common options.
Returns native `{a,b,views,poses,rigs,order,patched,repaints,phase,gap}`. Parts are `pair`,
`a/person` and `b/person`, each with all thirteen body/held/shadow children. Use full IDs to highlight a
specific partner, e.g. `a/person/hand-R`. `highlight:true` highlights pair. FIGURE uses size 1 for both
partners to preserve authored contacts; height scales the entire pair. The wrapper preserves native patching.

`moverCrowd`: `people` (optional FIGURE crowd array), or `layout='audience',count=12,move='idle',seed=1,layoutOptions`;
`x=640,y=600,height=180`, `view` as stage radians or side/3q/front, `facing=1`, `tilt=.2,dist=0`,
`cast,wardrobe,look`, plus common options. Existing people are cloned, not mutated. Returns native
`{drawn,culled,lite,pairs,n,order}`. Uses the full painter (`lod:0`) and disables culling so captures retain
off-screen participants. Parts are `crowd`, `person-<i>`, then each person's thirteen children. A paired crowd
entry has `person-<i>/a` and `person-<i>/b`. Use stable, unique person indices. Generated layout coordinates
remain native FIGURE stage units. Core geometric shadows replace sprite shadows so parts capture works.

## Time and words

All three expose `beat(o)` for inspection. Explicit beat overrides the seconds clock. Without cues,
beat = t*bpm/60; t defaults to zero and bpm to 120. A move's phase is beat divided by its authored beats.

```js
const cues=[{beat:0,at:0},{beat:3,at:TL.at('s01','hello')},{beat:8,at:6}];
EXPLAIN.mover.draw(ctx,V,{move:'wavehello',t,cues});
EXPLAIN.mover.draw(ctx,V,{track:preparedTrack,t,cues});
```

Cues are copied and sorted by at. Both at and beat must strictly increase; duplicate/conflicting knots throw.
The warp is monotone cubic Hermite with weighted harmonic interior slopes, exact knots and continuous first
derivative. Outside the range it extrapolates linearly at the endpoint slope. One cue offsets the BPM clock.
With two or more cues, the cue slopes determine the rate, including the tails. Compilation of a clip array
uses BPM for FIGURE's secondary motion clock. Cues warp track sampling as well as single-move phases.

## Holding objects

```js
EXPLAIN.mover.draw(ctx,V,{
  move:'idle',t,
  hold:{R:{piece:'myHoldable',o:{p:1},grip:'main',angle:0}}
});
// Inside a FIGURE move:
pose.props=[{piece:'myHoldable',o:{p:1},at:'handR',grip:'main',angle:0,dx:0,dy:0}];
```

The loaded piece must provide draw(ctx,V,o) and
`meta={metres:[w,h],grips:{main:[x,y],...},upright:angle}`. Local units are 100 per metre, with any origin.
Translate to the hand, rotate by its projected angle plus the optional angle, then draw with
`{ox:-gx*s,oy:-gy*s,s}`, where s = (screen pixels per metre)/100 = FIGURE pixel scale/175.
The metadata upright angle is descriptive, not an extra rotation. The piece draws its own palette.
Invalid metadata, unknown pieces and unknown grips throw. Offsets on FIGURE props are in screen-axis FIGURE
units before rotation; multiply by the person's screen pixel scale. The prop is sorted at its anchor depth.
Affine and projected painters support this form. drawLite uses the full painter only for these new props.
The objects pack supplies production holdable objects.

## Parts and review

Use `EXPLAIN.parts.list('mover',V,o)` or capture. The root is person. Its direct children are head, torso,
arm-L, arm-R, hand-L, hand-R, leg-L, leg-R, foot-L, foot-R, held-L, held-R, shadow. IDs do not change with
move, view, time or build. Held slots always exist, even empty. Garments belong to torso or head. Private
props are assigned to the nearest hand; new joint props explicitly select held-L/R. Held slots are independent
siblings of hands: moving a hand alone does not move its held-slot paint; transform both for an attached edit.

```js
EXPLAIN.mover.draw(ctx,V,{move:'wavehello',beat:3,p:0,
  only:['person/hand-R'],parts:{'person/hand-R':{p:1,dx:40,highlight:1}}});
```

Paths are measured conservative envelopes, not anatomical segmentation. Native pair patch clips can constrain
a displaced fragment; a single mover is the direct independent-body editing surface. Arbitrary library props
are depth-sorted with their owner, but pair.js cannot derive their cross-person overlap outline.

