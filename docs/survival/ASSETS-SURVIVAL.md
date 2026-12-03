# Survival: reusable explainer assets

Fifteen pieces cover all nine topics in `brief.md`. They are editable Canvas drawings with native movable parts, not videos. The two review scenes contain **23 asset stills and nine parts stills**. No narration, audio, browser, image generation, network access or installation is involved.

## Common call and states

```js
EXPLAIN.survivalShelterSnow.draw(ctx, {ox:0, oy:0, s:1}, {
  p:1, t:2.4, alpha:1, labels:true,
  highlight:'pad',
  parts:{'shelter/vent':{dx:70, dy:-20, highlight:1}}
});
```

Every API is also registered at `EXPLAIN.pieces.<name>`. Load `explain/_manifest.js`: the 16 survival files follow the original entries, with `_helpers.js` first. `EXPLAIN.survivalKit` is the pack helper namespace. All pieces use `draw(ctx,V,o={})`, with options at argument index 2. `V` defaults to identity. Coordinates are **1280×720 design pixels**; labels are 36 px or larger at `s:1` and scale with the design. Use the full design size for teaching; smaller parts thumbnails are diagnostic views.

| Option | Contract |
|---|---|
| `p` | Build progress, clamped 0–1; default 1. Shape fades and label entrances. Each paint/label resolves scoped progress inside its part. No parent source fade blocks a separately built child. |
| `t` | Caller seconds, default 0. Pure decorative motion; fixed `t` gives repeatable stills. It never measures treatment time, physiological state, airflow, fire intensity or travel speed. |
| `alpha` | Whole piece opacity 0–1, default 1. Zero hides everything, including controlled parts. |
| `labels` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | A source semantic ID string, array of IDs, or object mapping ID to 0–1. Keys are the colour-related local names in the source, e.g. `shade`, `pad`, `filter`, `fuel`, `polaris`, `cotton`. For precise control of any captured ID use `parts[id].highlight`. |
| `parts`, `only`, `except` | Exact [PARTS.md](../../PARTS.md) contract: translation in screen px, scale, rotation in radians, alpha, hide, independent progress and highlight; nearest ancestor progress/highlight is inherited. Unknown IDs have no effect. Containment is parenthood. |

Finite numeric inputs are guarded; absent/unknown modes use the documented default. A nonpositive view scale paints nothing. Semantic options, arrays and objects should follow the shared parts contract. Pieces do not paint a background, mutate inputs, retain animation state or use `parts.clip`.

## Pieces, states and limits

All rows below take the common options above. File paths are under `explain/pieces/survival/`.

| API / file | Additional options and review frames | Teacher-addressable parts | Scope and limitations |
|---|---|---|---|
| `survivalOverview` / `overview.js` | Frame 0. `t` pulses the priority marker. | `air`, `shelter`, `water`, `food` cards, each with `panel`, `time`, `meaning`; `priorities/marker`, `priorities/action`. | Rough rule of threes with explicit conditions and urgent-threat warning. Not survival deadlines or a rigid action order. |
| `survivalShelterDesert` / `shelter-desert.js` | Frame 1. `t` moves breeze cue. | `sun/disc`, `sun/rays`; `ground`; `shade/supports`, `shade/canopy`, `shade/shadow`, `shade/label`; `airflow/breeze`, `airflow/label`; `site`. | Shade and ventilation, flood/overhead hazards, cold nights. No construction dimensions or measured cooling. |
| `survivalShelterSnow` / `shelter-snow.js` | Frame 2. `t` moves vent cue. | `snow-ground`; `shelter/shell`, `shelter/chamber`, `shelter/entrance/opening`, `shelter/pad/insulation`, `shelter/vent/opening`, `shelter/vent/airflow`; labels belong to their related groups; `hazards`. | Cutaway only. No safe excavation, roof thickness, load or snow-strength prescription. Ventilation does not make indoor burning safe. |
| `survivalShelterJungle` / `shelter-jungle.js` | Frame 3. `t` moves symbolic rain. | `supports`, `ground`, `fly/fabric`, `net/mesh`, `hammock/straps`, `hammock/bed`, `rain`, `site`; fly/net/hammock own labels. | Humid-tropical raised bed, net, fly and underside-insulation reminder. Not a knot, load rating or wildlife barrier guarantee. |
| `survivalShelterTemperate` / `shelter-temperate.js` | Frame 4. `t` moves wind cue. | `ground`, `lean-to/supports`, `lean-to/roof/tarp`, `lean-to/pad/insulation`, `wind`, `site`; roof and pad own labels. | Simple open lean-to concept; wind/runoff/overhead hazards. Not sufficient for every storm or cold exposure. |
| `survivalWaterSources` / `water-sources.js` | Frame 5. `t` moves river cue. | `map/paper`, `map/terrain`, `map/river`, `map/flow`, `map/label`; `container/vessel`, `container/label`; `choices`. | Plan/collect/treat/store; clarity and flow do not prove purity. No invented location or promise of finding water. |
| `survivalWaterBoil` / `water-boil.js` | `phase:'boil'` (default) or `'cool'`; frames 6–7. `t` moves bubbles/flame only. | `pot/body`, `pot/water`, `pot/bubbles` in boil state, `pot/lid` in cool state, `pot/label`; `heat` in boil state; `method`. | Rolling-boil times and safe storage. No timer, vessel thermal model or chemical decontamination. Phase is selected by the timeline; it does not switch itself. |
| `survivalWaterFilter` / `water-filter.js` | Frame 8. `t` moves inlet/outlet water cues. | `source/water`, `source/label`; `filter/housing`, `filter/membrane`, `filter/label`; `inlet`, `outlet`; `receiver/container`, `receiver/label`; `limits`. | Rated portable filter concept. Pore layout is symbolic. No DIY gravel/cloth filter, product endorsement or universal virus/chemical removal. |
| `survivalWaterChemical` / `water-chemical.js` | `phase:'treat'` (default) or `'wait'`; frames 9–10. `t` pulses clock centre. | `product/bottle`, `product/label`, `product/label-2`; `water/container`, `water/label`; `dose/symbol`, `dose/label`; `contact-time/clock`; `instructions`. | Product-specific dosage, volume, contact time and pathogen coverage. Tablet is an icon, not a dose. Neither phase claims treatment is complete. |
| `survivalFire` / `fire.js` | `mode:'triangle'` (default) or `'lay'`; `remove:null|'heat'|'fuel'|'oxygen'`; `lit:false` for lay. Frames 11–12. | Triangle: `triangle`, `heat`, `fuel`, `oxygen` (each node/label), `flame`, `principle`. Lay: `site`, `fuel/logs`, `kindling/twigs`, `tinder/bundle`, `air-gap`, optional `flame`, `sequence`. | Combustion triangle or small teepee lay. Removing a triangle side hides flame. Lit lay is optional. No ignition method, safe spacing or emergency firefighting instruction. |
| `survivalSignalling` / `signalling.js` | `mode:'signals'` (default) or `'ground'`; frames 13–14. | `three-signals/signal-1..3` plus text; `mirror/reflector`, `mirror/sunlight`, `mirror/target`, labels; ground state `assistance/symbol`, `assistance/meaning`, `medical/symbol`, `medical/meaning`. | Three repeated signals; mirror concept; V and X ground-to-air symbols. Signal convention is not universal. No signalling range, beam width, symbol-size scale or rescue guarantee. |
| `survivalNavigation` / `navigation.js` | `mode:'stars'` (default) or `'sun'`; `day:0..1`, otherwise `t/12` cycles through illustrative daylight. Frames 15–16. | Stars: `dipper/pattern`, `dipper/handle`, named seven stars, `polaris/star`, `polaris/label`, `pointer`, named pointer labels, `leaders`, `method`. Sun: `horizon`, `sun-path`, `sun/disc`, `sun/rays`, `east`, `west`, `noon`, `limits`. | Northern sky orientation and a deliberately restricted equinox/40° N example. Not global celestial navigation, current sky, astronomical ephemeris or civil-time compass. `.stars` exposes approximate coordinates. |
| `survivalExposure` / `exposure.js` | `mode:'heat'` (default) or `'cold'`; frames 17–18. | `thermal-cue/thermometer`, `thermal-cue/heat-flow`; `signs/heading`, `signs/sign-*`; `first-steps/heading`, `first-steps/step-*`; `extra`, `scope`, `medical-help`. | Awareness and first steps only. Heat distinguishes milder illness from possible heatstroke; cold indicates possible hypothermia. Both end with **get medical help**. Not diagnosis, complete resuscitation or individualized care. |
| `survivalClothing` / `clothing.js` | `mode:'layers'` (default) or `'cotton'`; frames 19–20. | Layers: `shell/fabric`, `insulation/fabric`, `base/fabric`, `roles`, `layer-key/swatch-0..2`. Cotton: `cotton/shirt`, `cotton/wet-patches`, `cotton/label`, `heat-loss-left`, `heat-loss-right`, `risk`. | Cutaway layer system and wet-cotton risk specifically in cold conditions. No claim that cotton is always dangerous or that any fabric is sufficient in all weather. |
| `survivalClimate` / `climate.js` | `mode:'bands'` (default) or `'examples'`; frames 21–22. | `world/ocean`, `world/land`; `polar/north`, `polar/south`, `temperate/north`, `temperate/south`, `tropical/belt` (single full tropical band), zone swatches/labels, `boundaries`, `equator`, `angles`; examples `sahara`, `amazon`, `europe`, `greenland`, each with `pin`, `number`, `name`, `type`. | Uses the maps pack's actual generalized land geometry. **Simpler version:** thermal latitude zones and four environment examples, not a fabricated Köppen dataset. Deserts/rainforests are not universal latitude stripes. Latitude boundaries cannot forecast climate at a site or today's weather. |

Most pieces also expose `title`, `subtitle`, `notes/line-0`, `notes/line-1`. Guidance groups own `heading` and `step-*` label children. Query the actual mode: boiling bubbles and cooling lid, for example, are deliberately state-dependent parts. Exact captures for every showcase state are recorded by `scripts/survival_check.cjs` in its receipt's `inventory`; the `layouts` field records every painted teaching label.

## Part manipulation and timeline use

```js
const E=EXPLAIN, V={ox:0,oy:0,s:1};
const all=E.parts.capture(c => E.survivalShelterSnow.draw(c,V,{p:1,t:2.4}));
E.parts.debug(ctx,all);

// A deep child can build while everything else stays unbuilt.
E.survivalShelterSnow.draw(ctx,V,{
  p:0, only:['shelter/vent'], parts:{'shelter/vent':{p:1,dx:80}}
});

// Keep source clock fixed during a motion-kit pull-out.
E.motion.pullOutPart(ctx,progress,{
  id:'filter', base:{p:1,t:2.4,labels:true},
  draw:(c,o)=>E.survivalWaterFilter.draw(c,V,o),
  to:{x:970,y:350,scale:1.3}, shadow:false
});
```

The native motion-adapter example is a supported composition pattern from `MOTION.md`; the review scene itself uses `only/except` and explicit part transforms to avoid requiring CPU scratch surfaces in Node. No browser motion playback was performed. Labels and warnings do not automatically follow an isolated group if they are outside that group; an editor must retain the relevant safety context in a finished lesson.

## Review and verification

- [Showcase scene](../../scenes/_assets-survival.js) and [frame list](../../assets/survival/showcase.json): one or two frames per piece, at 24 fps, duration `23/24`. These are independent still selectors, not a one-second instructional video.
- [Parts scene](../../scenes/_parts-survival.js) and [frame list](../../assets/survival/parts.json): snow shelter, water filter and clothing; outlined, exploded and pulled out. Diagnostic IDs and top bars can use smaller text; instructional labels remain 36+ at full scale. Exploded states are not physical construction instructions.
- [Fact record](FACTS-SURVIVAL.md): claim bases, simplifications and offline verification limits.
- [Kit/audit notes](KIT-REQUESTS.md): exact trace-script adjustment and preservation scope.

Run with new tags; do not overwrite prior receipts:

```text
node scripts/survival_check.cjs <unique-tag>
node --expose-internals scripts/merge_audit.cjs survival-<unique-tag>
node scripts/merge_trace.cjs survival-<unique-tag>
```

The focused checker executes all asset/parts scenes, parameter states, finite geometry, scoped paint ownership, label visibility, independent child builds, exclusions, highlights/transforms, actual screen translations under scaled parents, forward/reverse/fresh-context traces, estimated text separation and file-preservation checks. Text measurements use the existing 0.55-em offline approximation. The baseline trace compares all 769 existing showcase frames and checks new frames in alternate pack-load orders. Earlier close-out differences remain separately classified as expected.

**All pieces are authored and available; rendered appearance and safety-source review remain pending.** There is no claim of pixel equality, actual font fit, watched playback, clinical approval or artistic acceptance. Claude should check every review frame, especially the snow cutaway, sky chart, map/legend, and medical text. No known API call is intentionally left unimplemented.
