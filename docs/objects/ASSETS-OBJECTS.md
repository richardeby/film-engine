# Objects pack

The pack contains 265 independent pieces extracted from the 349 FIGURE moves and 17 pairs. Objects are shared through the FIGURE library-prop path.

## Contents

| Category | Pieces | Public names |
| --- | ---: | --- |
| kitchen | 24 | `objMug`, `objCounter`, `objPot`, `objSpoon`, `objSink`, `objSoapDispenser`, `objTable`, `objPlate`, `objFork`, `objFood`, `objSponge`, `objDishRack`, `objChoppingBoard`, `objCarrot`, `objKnife`, `objFryingPan`, `objPancake`, `objGroceryItem`, `objServingTray`, `objGlass`, `objCoffeePot`, `objFridge`, `objBottle`, `objMarshmallow` |
| tools | 33 | `objSledgehammer`, `objWorkbench`, `objNail`, `objHammer`, `objPlank`, `objSaw`, `objDrill`, `objConveyor`, `objMetalScrap`, `objSortingBin`, `objRuler`, `objPencil`, `objPaintRoller`, `objPipe`, `objWrench`, `objMetalSheet`, `objCuttingTorch`, `objVisor`, `objHardHat`, `objGlove`, `objWeldingTorch`, `objWeldingMask`, `objGrinder`, `objCraneCab`, `objForklift`, `objSafetyBarrier`, `objHose`, `objWaterSpray`, `objBarrel`, `objPalletLoad`, `objIndustrialScale`, `objChoppingBlock`, `objAxe` |
| sports | 40 | `objBarbell`, `objBall`, `objDumbbell`, `objBow`, `objArrow`, `objPullupBar`, `objGolfClub`, `objStep`, `objLadder`, `objBaseballBat`, `objFootball`, `objExerciseBike`, `objJumpRope`, `objRowingMachine`, `objTennisRacket`, `objHockeyStick`, `objPuck`, `objSkateboard`, `objSkiPole`, `objSki`, `objPunchingBag`, `objKettlebell`, `objRopeAnchor`, `objBattleRope`, `objDart`, `objBench`, `objClimbingWall`, `objCanoe`, `objPaddle`, `objFrisbee`, `objPingPongTable`, `objPingPongPaddle`, `objBadmintonRacket`, `objShuttlecock`, `objSurfboard`, `objSnowboard`, `objHulaHoop`, `objHikingPole`, `objResistanceBand`, `objClimbingRope` |
| music | 12 | `objGuitar`, `objDrumstick`, `objMicrophone`, `objDjDeck`, `objPiano`, `objViolin`, `objViolinBow`, `objDrumKit`, `objBaton`, `objMicStand`, `objTrumpet`, `objMace` |
| science | 20 | `objSpecimen`, `objMagnifier`, `objBeaker`, `objFlask`, `objLiquidStream`, `objRefillSpout`, `objDrain`, `objPipette`, `objSampleBottle`, `objTestTubeRack`, `objMicroscope`, `objTelescope`, `objScale`, `objSample`, `objTestTube`, `objMortar`, `objPestle`, `objCircuitBoard`, `objSolderingIron`, `objSolderWire` |
| office | 19 | `objBook`, `objPen`, `objLaptop`, `objWhiteboard`, `objMarker`, `objPointer`, `objNotepad`, `objClipboard`, `objTablet`, `objStylus`, `objPaperStack`, `objDesk`, `objKeyboard`, `objComputer`, `objMouse`, `objJoystickConsole`, `objNewsDesk`, `objClicker`, `objCallButton` |
| everyday | 36 | `objSeat`, `objWall`, `objPhone`, `objBox`, `objShoppingCart`, `objDoor`, `objHairbrush`, `objWatch`, `objMap`, `objCamera`, `objUmbrella`, `objShoppingBag`, `objNewspaper`, `objKeys`, `objSofa`, `objGameController`, `objBasket`, `objTrashBag`, `objBin`, `objShoelaces`, `objKnittedCloth`, `objYarn`, `objKnittingNeedle`, `objPictureHook`, `objPictureFrame`, `objSoapBubble`, `objHat`, `objBackpack`, `objLogSeat`, `objBinoculars`, `objToothbrush`, `objSuitcase`, `objSteeringWheel`, `objBusStrap`, `objWrappedBundle`, `objStroller` |
| yard | 23 | `objBroom`, `objShovel`, `objSoil`, `objFishingRod`, `objFishingFloat`, `objMop`, `objIroningBoard`, `objIron`, `objLaundryStack`, `objCloth`, `objWateringCan`, `objPottedPlant`, `objRake`, `objLeaves`, `objWheelbarrow`, `objVacuum`, `objTree`, `objLog`, `objRoastingStick`, `objCampfire`, `objTrowel`, `objSeed`, `objSnowShovel` |
| health | 14 | `objStethoscope`, `objExerciseMat`, `objTrainingManikin`, `objThermometer`, `objPillBottle`, `objCountingSpatula`, `objCountingTray`, `objCapsule`, `objBandage`, `objWheelchair`, `objCrutch`, `objDispenserStand`, `objGelDrop`, `objWalker` |
| stage | 17 | `objControlConsole`, `objCheckout`, `objCanvas`, `objPaintPalette`, `objPaintbrush`, `objEasel`, `objTopHat`, `objMagicWand`, `objSpotlight`, `objSockPuppet`, `objPomPom`, `objSword`, `objShield`, `objStaff`, `objCape`, `objSpear`, `objArmWrestlingTable` |
| play | 16 | `objHopscotchGrid`, `objSwingSet`, `objKiteReel`, `objKite`, `objBubbleBottle`, `objBubbleWand`, `objSnowball`, `objSnowPatch`, `objSandcastle`, `objBucket`, `objStone`, `objYoyo`, `objPaperPlane`, `objScooter`, `objLasso`, `objTugRope` |
| effects | 11 | `objGlow`, `objLightTrail`, `objWaterDrops`, `objThumbOverlay`, `objSteam`, `objRain`, `objSmoke`, `objSparks`, `objWind`, `objWaterRipples`, `objSwordTrail` |

Every name is available as both EXPLAIN.objName and EXPLAIN.pieces.objName. Objects include furniture and equipment, physical effect items, and the source thumb overlays used to keep a hand over an instrument. The latter are explicitly named rather than silently omitted.

## Load order

The current manifest includes the pack; job46 does not edit the manifest. For standalone loading, load explain/flat.js, explain/film.js and explain/parts.js first, then these files in order:

```text
explain/pieces/objects/_helpers.js
explain/pieces/objects/_painters.js
explain/pieces/objects/kitchen.js
explain/pieces/objects/tools.js
explain/pieces/objects/sports.js
explain/pieces/objects/music.js
explain/pieces/objects/science.js
explain/pieces/objects/office.js
explain/pieces/objects/everyday.js
explain/pieces/objects/yard.js
explain/pieces/objects/health.js
explain/pieces/objects/stage.js
explain/pieces/objects/play.js
explain/pieces/objects/effects.js
```

Afterward, scenes/_assets-objects.js defines a 33-frame, 24 fps review sheet. Its first 30 frames contain every object once in a grid. The last three show outlines, exploded components and a pulled-out part. assets/objects/showcase.json is the frame catalogue. The scene alone adds captions; pieces never draw text, logos or facial features.

## Draw and hold

```js
const piece = EXPLAIN.objMug;
piece.draw(ctx, {ox: 400, oy: 300, s: 3}, {
  p: 1, t: 1.2, alpha: 1, labels: false,
  level: 0.6, colors: {liquid: '#824a38', handle: '#ffd078'}
});

const s = pixelsPerMetre / 100;
const [gx, gy] = piece.meta.grips.main;
ctx.save();
ctx.translate(handX, handY);
ctx.rotate(handAngle + optionalAngle);
piece.draw(ctx, {ox: -gx*s, oy: -gy*s, s}, options);
ctx.restore();
```

100 local units equal one metre. One FIGURE standing-height unit is 1.75 metres, matching FIGURE and the movers pack. The mug's default projected footprint, including its handle, is about 0.13 by 0.13 m; the broom is about 1.46 m high. meta.metres is the authored default-view bounding envelope, including strokes, not a product manufacturing specification. Each meta has metres, grips and upright. The default holding rotation is upright:0; the original source pose supplies the internal orientation. Large furniture also exposes the source hand contacts and seat contact where applicable. There are 737 checked grip coordinates in total.

The private source painters retain 3D coordinates and project into the public 2D local view. This preserves curved vessel silhouettes, foreshortened screens, depth-sorted surfaces and source stroke-width floors. No FIGURE or body solver is required to load or draw this pack. projection:{yaw,tilt} selects another affine view; the default is yaw -0.6, tilt 0.22, in radians. Public meta grips refer to that authored default projection. For migration to a different view, use the explicit binding described below.

Common options: p (0..1 build), t (seconds), alpha (0..1), labels (accepted, never paints text), highlight (true or a complete part ID), colors (named part or full part ID), palette:'flat', parts, only and except. Default palette preserves source colours. Flat palette uses FLAT.C. Descendant colour keys such as handle and liquid work across their private paint fragments. Source animation is deterministic; there is no random(), clock, DOM, network or persistent simulation.

## States

Explicit state options override autonomous time. Fractions such as level, load, lidOpen, open, opacity, foldAcross and foldAlong use 0..1. angle, spin, tilt, yaw and turns are radians. A scalar turns applies to both paper sheets; an array controls them separately. u is a source cycle phase; phase is a source angular phase. Per-part geometry remains available for exact moving configurations. Some effects have zero paint at an inactive phase, while their IDs remain declared.

| Piece | Source/default states |
| --- | --- |
| `objBook` | `flip: 0`, `ink: 0`, `inkL: 1` |
| `objPhone` | `screenOn: true` |
| `objLaptop` | `open: 1` |
| `objMug` | `level: 1` |
| `objDrill` | `spin: 0` |
| `objMetalScrap` | `spin: 0`, `visible: true` |
| `objWhiteboard` | `progress: 0`, `opacity: 1` |
| `objBeaker` | `level: 0.72` |
| `objFlask` | `level: 0.14` |
| `objLiquidStream` | `flow: 1` |
| `objLightTrail` | `u: 0` |
| `objDjDeck` | `angle: 0` |
| `objFootball` | `spin: 0` |
| `objDoor` | `yaw: 0`, `open: 0` |
| `objShovel` | `load: 0` |
| `objCloth` | `opacity: 1`, `foldAcross: 0`, `foldAlong: 0` |
| `objWateringCan` | `tilt: 0` |
| `objWrench` | `angle: 0.35` |
| `objGroceryItem` | `opacity: 1` |
| `objWheelbarrow` | `load: 1` |
| `objSki` | `yaw: 0.34` |
| `objBattleRope` | `phase: 0` |
| `objDart` | `opacity: 1` |
| `objRain` | `opacity: 1` |
| `objNewspaper` | `flip: 0` |
| `objKeys` | `angle: 0` |
| `objNotepad` | `progress: 0` |
| `objClipboard` | `ink: 0`, `progress: 0` |
| `objTestTube` | `tilt: 0` |
| `objTablet` | `ink: 0`, `progress: 0` |
| `objPaperStack` | `turns: [0,0]` |
| `objFrisbee` | `opacity: 1` |
| `objShuttlecock` | `opacity: 1` |
| `objCanvas` | `opacity: 1` |
| `objCoffeePot` | `tilt: 0.85`, `lidOpen: 0` |
| `objPictureFrame` | `tilt: 0.1` |
| `objFridge` | `yaw: -1.12`, `open: 0` |
| `objSparks` | `power: 1`, `u: 0` |
| `objGrinder` | `angle: 0` |
| `objForklift` | `angle: 0` |
| `objWaterSpray` | `u: 0` |
| `objBarrel` | `angle: 0` |
| `objSwingSet` | `angle: 0` |
| `objKite` | `phase: 0` |
| `objSoapBubble` | `opacity: 1` |
| `objSnowball` | `opacity: 1` |
| `objSandcastle` | `opacity: 1` |
| `objBucket` | `angle: 0` |
| `objStone` | `opacity: 1` |
| `objPaperPlane` | `opacity: 1` |
| `objWind` | `opacity: 1` |
| `objWaterRipples` | `opacity: 1` |
| `objLog` | `opacity: 1` |
| `objCapsule` | `visible: true` |
| `objWheelchair` | `angle: 0` |
| `objSwordTrail` | `opacity: 1` |
| `objClimbingRope` | `scroll: 0` |
| `objSteeringWheel` | `angle: 0` |
| `objSnowShovel` | `load: 0` |

In addition to the default state sweeps, actual paint changes were asserted for mug/beaker liquid, phone screen, laptop lid, coffee-pot lid, shovel and wheelbarrow load, cloth folds, door/fridge opening and DJ record time.

## Parts

The root is object. Its children name components, for example object/handle, object/shaft, object/load or object/keys. A self-contained source painter has a component wrapper: the mug's addressable handle is object/body/handle and its liquid is object/body/liquid. Guitar strings are object/guitar/strings. Private source-site fragments below other groups use stable suffixes; IDs do not depend on current paint order or phase. Parent scopes are declared before children, including invisible states. No parts.clip fallback is used. Original glass clipping is retained as part of its painter; moving its liquid can remain constrained by the glass clip.

```js
const V = {ox: 400, oy: 300, s: 3};
const parts = EXPLAIN.parts.list('objMug', V, {level: 0.6});
EXPLAIN.objMug.draw(ctx, V, {
  only: ['object/body/handle'],
  parts: {'object/body/handle': {dx: 60, dy: -10, highlight: 1}}
});
```

## Switching moves through FIGURE

FIGURE props use the shared object library through the bindings described below. INVENTORY.json records every object, chosen source painters, actual function/line locations, source hashes, metadata and all uses. MAP.json has 470 physical-object uses: 436 same and 34 substitute. It also maps every emitted source props[] slot: 1451 same and 54 substitute, 1505 total. Loops have separate occurrence indices. Those indices refer to the recorded maximal pose; use source file, function, line and loop occurrence to identify the live item when a move conditionally changes its array. Resolve joint strings and hip/chest frames using the existing rig before binding.

The same designation proves the recorded source painter calls when the supplied mapping is used, including source geometry/options and camera. A default standalone piece does not implicitly reproduce every differently sized prop or its choreography. Each row supplies an executable adapter, symbolic scale/angle/offset, a numerical reference binding, grip, attachment joint, source expression and painter. An affine source item uses s = X.px/175. The move's projected axis is already resolved, so the additional hand angle cancels the hand's angle. The offset moves from that joint to the source anchor. sourceScreen preserves the original screen-space arithmetic before cancelling the outer hold translation; this is necessary for collinear convex-hull tie breaking in the mug.

```js
const bound = EXPLAIN.objectKit.bind(entry, resolvedItem, X, handPoint, handAngle);
ctx.save();
ctx.translate(handPoint[0] + bound.offset[0], handPoint[1] + bound.offset[1]);
ctx.rotate(handAngle + bound.angle);
EXPLAIN[bound.piece].draw(ctx, bound.V, bound.options);
ctx.restore();
```

For a same assembly, retain its component paint order and the actor's interleaving. The mapping's component option draws only the selected authored component, with geometry containing its complete source fields; omitted fields retain the source painter's own defaults. This avoids a canonical object's default colour leaking into a source item. pass:'rim' adds the original silhouette to the current path, without painting it; bind carries X.ro. The host is still responsible for its rim-light compositing.

For a substitute assembly, replace the physical object once at the primary row. Rows marked covered-by-object belong to that replacement and draw nothing on their own. This prevents a two-part microphone becoming two microphones. Reasons are recorded per row. Examples include the rounded amber mug replacing the blue block mug, the richer watch replacing a two-ball cuff, merged phone variants, glass and bench variants, and removing the sock puppet's mouth slit. Review these substitutions before switching the moves.

## Tip metadata

Holdable pieces may expose `meta.tips:{main:[x,y]}` in the same default-projection
local units as `meta.grips` (100 units per metre). This adds no draw options or
paint. The mover's `point:{target,reach:'touch',with:'held'}` treats the selected
hold slot's main tip as its endpoint and returns `tips.L/R.main` in screen pixels.

Tips were added to `objPointer`, `objMarker`, `objPen`, `objStylus`, `objMagicWand`,
`objPaintbrush`, `objBaton`, `objDrumstick`, `objPencil`, `objKnittingNeedle`,
`objStaff` and `objBubbleWand`. Endpoints are projected from each original authored
stick endpoint (the ring centre for the bubble wand); neither geometry nor paint
was changed. Tips are reference endpoints, not the outside edge of a round cap.
They describe default geometry/projection, not arbitrary overridden/deformed geometry.
