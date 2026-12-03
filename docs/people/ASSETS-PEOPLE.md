# People and stand-ins asset pack

Built 26 November 2026 from `brief.md`, after reading `EXPLAIN.md`, `FACTS.md`, the style kit, renderer, six existing pieces and the existing review scene. All work stayed inside `people-lab`. No network, installs, browser, app control, narration, audio or video generation was used.

**Current state: fix round 1 implemented; 17 browser-free check groups pass; the revised appearance and playback await Claude's next render.** Claude rendered the preceding version's 16 frames without errors and reported that expressions, roles, crowds, interactions and skin-tone coverage worked. That review is evidence for the preceding version, not visual acceptance of these changes. The original kit and original six pieces remain untouched.

## Fix round 1 — 26 November 2026

Inspected `review/people-sheet.png`, all 16 `review/people-frames/*-475.png` images and the full-size open-mouth narrator frame. These supplied renders remain unchanged and show the pre-fix version. The main visible defects were thin forearms, a nearly standing walk pose, excessive side-view compression, flat materials, intrusive callouts and a mouth marker covering the narrator's expression.

- **Bodies:** arms are now filled, tapered upper-arm and forearm shapes, with rounded elbows, sleeve cuffs, wider palms, short fingers and thumbs. Thighs and calves have shaped volume and bent knees. The body drawings use slightly larger heads; profile heads retain their width independently of torso depth. Slender waists, broader shoulders and rounder midsections remain distinct within the same eight cast identities.
- **Walking:** a longer step, a lifted and bent swing leg, opposite arm swing and a slight forward lean replace the minimal movement. Travel is no longer squeezed horizontally by the profile view. The existing `phase` and `t` controls are unchanged; phase 0 is the showcase's clear stride moment. This remains an authored stationary cycle, not a biomechanical simulation or root-travel solver.
- **Depth and detail:** soft gradients on skin, hair, garments and limbs, a shadow side, fine light rims, a soft ground shadow and foot contact shadows. Collars, cuffs, seams, hems, hairlines, shoe uppers, laces and soles add detail without new kit colours.
- **Labels:** plain eased captions below their figures/groups. No leader, underline or circular label marker is drawn anywhere in the showcase. Crowd legends now sit beneath the grid. Explicit `lx`, `ly`, `side`, `labels` and `label` options still work; defaults are centred below the figure. This intentionally replaces the brief's original leader-line convention in response to the fix request.
- **Second narrator:** inherits the body improvements and uses stronger mouth contours with a light tooth strip and tongue shape when open. The envelope calculation, sample values, character identity and public call are unchanged. For the shown 430 px body at a 475 px frame width, the open-mouth outline measures approximately 12.3 × 13.7 px in the drawing geometry. This is a size check, not a claim of rendered readability.

Changed the nine files in `explain/pieces/people/`, `scenes/_assets-people.js`, `scripts/check_people.cjs` and this document. The frame count/catalogue, manifest, cast descriptors and `FACTS-PEOPLE.md` are unchanged. The reviewed source version is retained as a small explicit snapshot in `assets/people/revisions/round1-before/`, with paths, sizes and hashes in its `receipt.json`; it is not a workspace copy. All prior check receipts and review images are retained.

Latest fix-round receipt: `assets/people/checks/2026-11-26T17-48-53-604Z.json`: **17 check groups passed, 3,351 draws**. Added checks cover stride separation/counter-swing/lean in both directions and all three views, caption placement and no-callout execution on all 16 frames, estimated caption overlap, narrator mouth size at 475 px, and preservation of cast identities and public API entry points. The existing handover contact, crowd arithmetic, envelope, build, state and kit-preservation checks also pass. No browser rendering or watched playback was performed for this revision.

Round-1 disk check before writes: 308,867,555,328 bytes free; a 16,777,216-byte maximum additional output budget left 308,850,778,112 bytes projected, above the 53,687,091,200-byte reserve. Changes and the small source snapshot stayed inside this folder. No files were deleted.

## Files and load order

`explain/_manifest.js` loads these after the original narrator:

| File under `explain/pieces/people/` | Registered API | State / showcase frames |
|---|---|---|
| `_helpers.js` | `EXPLAIN.peopleHelpers` | Shared drawing core; internal API |
| `cast.js` | `EXPLAIN.peopleCast` | Eight original characters, three views each; 0–1 |
| `poses.js` | `EXPLAIN.peoplePoses` | All nine requested pose/gesture settings; 2–3 |
| `expressions.js` | `EXPLAIN.peopleExpressions` | All seven expressions; 4–5 |
| `roles.js` | `EXPLAIN.peopleRoles` | All nine requested roles; 6–7 |
| `crowd.js` | `EXPLAIN.peopleCrowd` | Exact whole-figure counts and highlights; 8–9 |
| `historical.js` | `EXPLAIN.peopleHistorical` | Four scoped period-dress presets; 10–11 |
| `narrator2.js` | `EXPLAIN.narrator2` | Full-body second guide, hands, expressions, envelope; 12–13 |
| `interactions.js` | `EXPLAIN.peopleInteractions` | Handover, argument, working, teaching; 14–15 |

Each also registers the same object in `EXPLAIN.pieces`. Other files:

- `scenes/_assets-people.js`: 16 independent review stills, `explain: true`, `fps: 24`, `duration: 16/24`. Each pair of frames reviews one asset category. This duration is a frame catalogue, **not a playable explainer film**.
- `assets/people/showcase.json`: matching frame numbers and review descriptions.
- `FACTS-PEOPLE.md`: claims, labels, limitations and textbook basis to check.
- `scripts/check_people.cjs`: dependency-free, browser-free contract checker.
- `assets/people/checks/*.json`: separate dated results; failed runs are retained.

## Common drawing contract

Except the face-only and crowd pieces, use:

```js
EXPLAIN.peopleCast.draw(ctx, 640, 620, 360, {
  character: 'ari', view: 'threeQuarter', pose: 'presenting',
  expression: 'happy', p: 1, t: 1.1, highlight: 0.7,
  labels: true, label: 'Ari', lx: 640, ly: 674
});
```

`x, feetY` are screen pixels; `height` is nominal standing height in pixels, based on a 240-unit drawing. Hair, hats, hands and equipment can extend beyond this nominal height. In sitting poses, feet stay at the same baseline and the head lowers. Callers supply the explicit height; a character's `stature` is metadata used by the showcase, not an automatic hidden scale multiplier. Reserve up to about 0.9 × height of width for open-arm poses, plus props and labels.

| Option | Meaning |
|---|---|
| `p` | Build progress, clamped 0–1; default 1. At 0 nothing paints. Parts fade and scale in with `FLAT.stagger` and `FLAT.ease.back`. |
| `t` | Seconds, default 0. Drawing has no accumulated frame state. |
| `alpha` | Opacity 0–1, default 1. Zero paints nothing. |
| `motion` | Secondary motion amount 0–1, default 1. Zero freezes breathing, blinking and small gesture oscillation; `phase` still controls the explicit walking cycle. |
| `highlight` | 0–1 coral marker and ground ellipse. Crowds instead take a discrete highlighted count or index list. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `label`, `lx`, `ly`, `side` | Caption override and baseline coordinates. With no side specified, captions are centred below the feet (face-only: below the head). `right` extends text rightward from `lx`; `left` extends it leftward, preserving the previous explicit alignment meaning. Uses `FLAT.label`, minimum 36 px, with no leader or marker. Arbitrary caller placement is not auto-laid-out. |
| `character` | Library ID or descriptor object merged over a matching/default character. Unknown ID defaults to Ari. |
| `view`, `facing` | `front`, `threeQuarter` or `side`; facing 1 or -1. Side view has one visible eye and a nose silhouette; three-quarter uses asymmetry and depth compression. These are discrete drawings, not continuous 3D turns. |
| `pose`, `expression` | Names below. Unknown names fall back to standing/neutral. |
| `from`, `blend` | Previous pose and 0–1 eased transition fraction. `blend` defaults 1; it is independent of build progress `p`. |
| `target` | Screen `[x,y]` for the pointing direction. Arm extension is bounded; a distant target is indicated, not touched. |
| `mouth` | Direct opening in [0,1]. Other than the narrator, default 0. Surprised keeps an open mouth as part of that expression. |
| `skin`, `hair`, `shirt`, `trousers` | Six-digit hex overrides. Invalid colours fall back to the character palette. Roles intentionally override some clothing colours. |

Single bodies return screen-space anchors `{head,chest,L,R,footL,footR,feet}`. `L` and `R` identify the drawing's native hands; mirroring swaps their screen sides. These are wrist/palm origins, not fingertip contact surfaces. Anchors are calculated even when hidden. Skin and hair use natural material colours; clothing, props, highlights and backgrounds use `FLAT.C`. No new global kit colours or methods were added. No kit request is needed for this implementation.

### Cast

`peopleCast.draw(ctx,x,feetY,height,o)` draws one person. `peopleCast.get(id)` returns a fresh descriptor. `peopleCast.characters` is the frozen library. `peopleCast.views(ctx,x,feetY,height,{character,gap,...o})` draws the same person in front, three-quarter and side views about the supplied centre, with a stagger. The caller must fit the chosen `gap` and labels into the frame.

| ID / name | Fictional age category | Body | Hair | Clothes | Stature |
|---|---|---|---|---|---|
| `pip` / Pip | child | small | copper crop | striped T-shirt | .76 |
| `remy` / Remy | teen | slender | brown sweep | hoodie | .91 |
| `jo` / Jo | adult | broad | brown bob | jacket | .97 |
| `sol` / Sol | older adult | round | grey balding | cardigan, glasses | .95 |
| `ari` / Ari | adult | slender | dark bun | long tunic | 1.04 |
| `nia` / Nia | adult | round | dark curls | sweater | 1.00 |
| `kit` / Kit | older adult | broad | grey crop | vest, glasses | 1.02 |
| `dev` / Dev | adult | slender | dark coils | shirt | 1.08 |

Eight skin colours span very light through very deep; any six-digit skin colour can be supplied. This is broad coverage, not an exhaustive population, racial classification or demographic sample. Age and names are fictional author-assigned metadata. Body, hair, clothes and role can be recombined with descriptor objects (`body`, `hairStyle`, `outfit`, `glasses`, `age`, colours). No likeness reference or real person was used.

### Poses and gestures

`peoplePoses.draw(ctx,x,feetY,height,o)` accepts `standing`, `walking`, `pointing`, `presenting`, `thinking`, `celebrating`, `worried`, `talkingPair`, `sitting`.

- Walking uses `phase` in cycles, default `t * 0.8`. It alternates a planted foot and a lifted, bent swing leg, with opposite arm swing and slight forward lean. Phases 0 and .5 show the separated stride; .25 and .75 are passing poses. Stride travel retains its width in profile. It is a stationary symbolic cycle; root translation, speed and stride matching must be authored by the scene. It is not a physically solved gait. `from`/`blend` interpolate joint positions and do not enforce fixed bone lengths.
- Thinking brings the near hand to the chin. Presenting opens both hands; celebrating lifts both arms; worried brings hands inward. They are acting conventions, not proof of a mental state.
- `talkingPair` centres two people at `x`, takes `partner`, and alternates illustrative mouth/gesture activity every two seconds. It returns `{left,right,chest}`. There is no audio synchronization in this preset.
- `sitting` includes a chair and a desk with laptop. This is generic furniture, not an ergonomic or typing demonstration.

### Expressions

`peopleExpressions.draw(ctx,cx,cy,radius,o)` draws a close-up head and returns its centre. Names: `neutral`, `happy`, `sad`, `surprised`, `angry`, `confused`, `thinking`. The same names work on bodies, roles and the narrator. The eyes, brows and mouth distinguish them; pale eye fields keep the eyes visible across skin tones. The showcase includes 100 px body thumbnails for later readability review.

### Roles

`peopleRoles.draw(ctx,x,feetY,height,{role,...o})`: `scientist`, `doctor`, `soldier`, `spy`, `teacher`, `construction`, `astronaut`, `pilot`, `programmer`. All work with all characters and views. Props/clothing are a white coat and badge; stethoscope; plain uniform and helmet; trench-style coat and hat; book; hard hat and vest; helmet ring, backpack and chest panel; cap and stylized wing pin; or laptop/desk respectively.

These are visual costume cues, not credentials, universal job uniforms or certified protective equipment. The astronaut is a simplified costume, not a pressure-tight suit diagram. The soldier has no weapon, rank or national insignia. The spy costume is a fiction convention. Teacher and programmer do not imply that everyone with a book/laptop has that occupation.

### Crowd

```js
EXPLAIN.peopleCrowd.draw(ctx, 100, 160, {
  count: 40, columns: 10, highlight: 12, unit: 1000000,
  cellW: 66, cellH: 91, p: 1, t: 1.1, labels: false
});
```

`x,y` are the grid's upper-left corner. `count` is floored/clamped to 0–200 (default/nonfinite fallback 40); `columns` to 1–20 (default 10). `unit` is a whole value per icon, floored/clamped to 1–1e12 (default 1). `highlight` is a whole count from the start of row-major order, or an array of unique valid zero-based indices. Bad indices are discarded; negative counts become zero. `cellW` is 20–300, `cellH` 35–400. Default labels show the legend, selected/total figures, and selected/total represented values. Their positions are `labelX`, `labelY`, `selectedLabelY`, `legendY`; `unitLabel` defaults to `people`.

`summary(o)` and `draw` return `{count,selected,total,selectedTotal,indices,unit}`. The icon count stays exact throughout build-on; a partially built display is not a completed data reading. No fractional figures, population estimation, percentage rounding, demographic encoding or data import is provided. Validate a real dataset before authoring a scene. The supplied examples are invented arithmetic examples only.

### Historical stand-ins

`peopleHistorical.draw(ctx,x,feetY,height,{period,...o})` accepts:

- `ancient`: ancient Mediterranean-inspired belted tunic and draped strip.
- `medieval`: medieval European-inspired belted long tunic.
- `1800s`: European-inspired coat, neckwear and brimmed tall hat.
- `1940s`: civilian-inspired collared clothes, tie and cap.

These simplify selected garment traditions. Footwear, colours, patterns, fastenings and proportions are modern diagram conventions. They cannot establish an exact year, class, ethnicity, region, nation or archaeological reconstruction. No claim that these clothes represent everyone in an era is intended. Continuous turns and specialist historical reconstructions are not included.

### Second narrator

```js
EXPLAIN.narrator2.draw(ctx, 400, 640, 440, {
  character: 'nia', pose: 'presenting', expression: 'happy',
  p: 1, t: sceneSeconds,
  envelope: mouthSamples, envelopeFps: 24, envelopeStart: 2,
  labels: false
});
```

The default guide is Nia. This is a new full-body piece; the old narrator remains intact. The stronger closed/open contours, tooth strip and tongue are graphic readability cues, not phoneme shapes. `mouthAt(env,fps,seconds)` accepts arrays/typed arrays, linearly interpolates between samples, clamps each sample to [0,1], treats malformed samples as zero, returns zero before the envelope and at/after `length/fps`, and holds the last sample during its last frame interval. Invalid/nonpositive fps or nonfinite time returns zero. A finite `mouth` explicitly overrides the envelope. `envelopeStart` offsets scene time. No audio reading or speech generation is provided. The showcase's `[0,.2,.8,.4,0]` is synthetic control data, not a recording.

### Interactions

`peopleInteractions.draw(ctx,x,feetY,height,{kind,left,right,u,p,t,...o})` uses `x` as the pair midpoint, with selectable character IDs/descriptors. `u` is action progress 0–1; if absent it is clamped `t/3`. Returns `{left,right,item}`.

- `handover`: one amber parcel travels from donor to receiver. Donor hand follows its left edge through `u=.65`; receiver hand reaches its right edge by `.4`, follows thereafter. Both contact it for `.4–.65`. Contact assertions apply at fully built `p=1`. During build-on the appearance easing is presentation, not a physical grasp. No collision solver or finger wrapping is provided.
- `argument`: one pointing and one presenting figure with different expressions and illustrative speaking turns. No violence or assertion that disagreement always looks like this.
- `working`: seated collaborators around a shared desk and laptop. No real software or typing shown.
- `teaching`: a pointing teacher, listener, and three-node connection diagram. Nodes/edges are symbolic and encode no factual network topology.

## Verification and handoff

Run `node scripts/check_people.cjs`. It uses Node's built-in VM and a strict mock Canvas2D API, without creating any images. It checks real module initialization in manifest order; finite geometry and nonnegative radii; balanced transforms/saves; registrations; all 1,512 cast/view/pose/expression combinations; all 216 role/character/view combinations; staged builds; zero opacity; both mirrors; repeatable command traces after out-of-order calls; walk ground contact; 101 handover samples; envelope edges; crowd arithmetic; and every showcase frame with estimated text bounds and minimum font size.

Initial-build checkpoint (superseded by the fix-round receipt above): `assets/people/checks/2026-11-26T17-39-01-680Z.json`: **12 check groups passed, 3,230 draws**, including malformed custom-character descriptors. The two earlier failed receipts and earlier passing receipt are retained. The first caught furniture still issuing invisible drawing calls at alpha zero, now short-circuited. Both earlier failed runs also exposed transcription typos in expected preservation hashes, corrected against the original pre-edit output; the source files themselves were unchanged.

The checker does **not** prove actual font metrics, browser Canvas implementation, occlusion quality, attractive silhouettes, readability at scene size, convincing motion or watched playback. Estimated text bounds and caption separation passed; the revised shading, silhouette, joins and mouth readability still require a real render. No missing drawing API or nonfinite-coordinate failure remains in the checked combinations. In a manually assembled page, loading people pieces before `_helpers.js`/`flat.js`/`film.js` would throw; use the manifest. As with the existing pieces, the caller must supply a real Canvas2D context. The largest known creative limits are symbolic walking, discrete views, costume-level period accuracy and bounded interaction staging.

Disk guard: 308,952,907,776 bytes free before writes; peak additional task output bounded at 16,777,216 bytes, leaving 308,936,130,560 bytes projected, above the 53,687,091,200-byte reserve. No files were copied or deleted. Workflow's external guard was outside this task's authorized folder, so a read-only `shutil.disk_usage('.')` check was used inside the folder instead. No workspace clone, backup tree, cache generation or rendering was needed.

After the final code check, C: had 308,881,940,480 bytes free. The 19 task artifact files (including the modified manifest and all check receipts) totalled 122,070 bytes before this small documentation update. System-wide free-space change is not attributed solely to this task.

## Parts

Implemented for every piece in this pack. The ordinary drawing path is unchanged. A person owns torso, arms, legs and head; hands and facial features can be moved separately. Paired vignettes use left-person/right-person. Crowd figures use figure-1, figure-2, and so on.

Use the existing options argument: `only: ['person/head']`, `except: ['person/head']`, or `parts: {'person/head': {dx: 120, dy: -30, scale: 1.2, alpha: .7, p: 1, highlight: true}}`. Options are resolved by the shared parts service, and parent transforms/fades include descendants. Query the exact view with `EXPLAIN.parts.capture(ctx => EXPLAIN.peopleCast.draw(ctx, ...args))`; IDs and bounds reflect that view's optional objects. See [PARTS.md](../../PARTS.md) for pivots, rotation and independent builds. Explicit data IDs are preferred; repeated identical elements use deterministic suffixes.

Review: [scene](../../scenes/_parts-people.js), [nine stills](../../assets/people/parts.json), [scoped inventory](../../review/parts-index-a.json), [survey](../../review/parts-survey-a.json). Each of three examples has an outline, explosion and 1.6× pull-out beside a source faded to 35%. Node checks prove command parity, finite geometry, ownership and control behavior; browser pixels, font appearance and artistic review remain pending. Outlines are measured envelopes, not pixel segmentation. Existing anatomical, feather-vane and portal clips can constrain a moved subpart; move the enclosing structure to carry its clip. Continuous illustrated surfaces are retained as one part. No parts-kit clip fallback is used.

## Library close-out dependency

The strength lifter now reuses `EXPLAIN.peopleHelpers.face`, `hand`, `limb` and `shade` from [people/_helpers.js](../../explain/pieces/people/_helpers.js). Load that helper before drawing a lift; the merged manifest includes it. Resolution occurs at draw time so whole-pack load order can vary. The people pack has no reciprocal dependency. Lift joints, phases, complete bar paths and muscle highlights remain authored by strength; the posterior torso silhouette is neutral through the hinge. The new appearance needs Claude?s render review.
