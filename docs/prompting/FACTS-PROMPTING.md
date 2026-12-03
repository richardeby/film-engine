# Facts and teaching limits: image and video prompting

This ledger covers the labels, shapes, numbers and motion in all ten assets and both review scenes. No model was run. No rendered image, generated result, empirical success rate, measured model improvement, or live product capability is claimed. Every example is original and hand-authored.

The work is offline, as required by `brief.md`. No web page or current product documentation was fetched. References below identify the conceptual basis and useful review sources; they are **not claims of newly verified documentation**. Tool-specific syntax, support, seed reproducibility, negative-conditioning behavior, reference fidelity and timecode obedience remain **UNVERIFIED for any particular tool/version**. Consequently the on-screen language is conditional or describes an intended result.

## Basis key

| Key | Basis and scope |
| --- | --- |
| B1 | The supplied `brief.md`: the requested ten teaching topics and tool-agnostic constraint. Six prompt ingredients and their example wording are an editorial teaching checklist, not an experimental result. |
| B2 | Local `EXPLAIN.md`, `explain/flat.js`, `PARTS.md`, and `MOTION.md`: palette, explicit clock, seeded toy randomness, semantic parts, and separation of command checks from visual approval. |
| B3 | Standard cinematography vocabulary: Joseph V. Mascelli, *The Five C's of Cinematography*; Blain Brown, *Cinematography: Theory and Practice*. References identify established shot-size and camera-motion concepts; no edition-specific quotation or page claim is made. |
| B4 | Definition and arithmetic: aspect ratio is width divided by height; time intervals and linear interpolation are checked directly against authored geometry and `promptingTiming.sample`. No empirical source is needed for these calculations. |
| B5 | Reproducible procedural randomness: local `FLAT.rng` (Mulberry32) supplies a repeatable sequence for the same seed in this toy. That is the only seed behavior executed here. Keeping other conditions fixed supports a controlled comparison; an image model's implementation can add other sources of variation. |
| B6 | Editorial workflow recommendations authored for these assets: inspect against intent, compare a targeted change, retain versions/settings, use editable type for exact copy, and review a repaired area. Recommendations have no claimed universal success rate. |
| B7 | Editorial responsibility recommendations: seek consent, check input/reuse rights, preserve sources, avoid implied endorsement and misleading presentation, disclose synthetic origin when context needs it. No law, jurisdiction, platform policy or legal entitlement is asserted. Actual legal/policy clearance is outside this artifact. |

## General visual conventions

- Navy ground, teal/blue structure, amber attention and coral emphasis use the existing kit (B2). These colours encode teaching roles, not real materials, quality scores or permission status.
- The courier is an original generic symbol: cap, coat, scarf, head, arms and legs. It depicts no named person or character. Its cap/coat/scarf are stable identity cues solely because the same authored geometry is reused. No learned identity retention is demonstrated.
- Borders, cards, arrows and attention dots organize the explanation. Pulses do not measure compute time, likelihood, confidence or compliance. Build fades are presentation transitions. All non-exact geometry is **schematic**.
- Titles identify topics. `Schematic`, `Desired result`, `Illustrative defect`, and comparable captions are explicit scope qualifiers. Source code's numeric layout coordinates, font sizes, opacity and animation periods are design values, not factual measurements about tools.
- `labels:false` hides qualifiers with the other text; when publishing an isolated unlabelled diagram, keep its qualification in the surrounding scene or narration. A caller must not present these cartoons as actual generated outputs.

## 1. Image prompt anatomy

| On screen | Meaning / basis | Simplification or limit |
| --- | --- | --- |
| “Anatomy of an image prompt”; “Six useful ingredients; no universal formula” | B1: six dimensions a prompt author can consider. | Selected checklist, not a standard schema, mandatory field list or prescribed order. |
| “Subject” / “A courier” | Names the depicted subject. | Original generic symbolic person. |
| “Style” / “Flat drawing” | Specifies a broad visual treatment; the sample uses flat kit shapes (B1/B2). | No artist's signature style or product syntax. |
| “Composition” / “Space on right” | Requests room to the subject's right. The courier is at x=560; the outlined space is farther right at x=672…787. | Diagram illustrates spatial intent; it is not generated from the displayed words. |
| “Lighting” / “Warm side light” | Requests illumination from a side; amber disc sits above/right of the subject. | A light-direction cue only. Surface shading, shadows and physically accurate light transport are omitted. |
| “Lens” / “Wide-angle feel” | Describes a desired lens-like look using familiar camera language (B1/B3). | No focal length, sensor, field of view, distortion or model fidelity is asserted. The sample does not simulate a wide-angle projection. |
| “Mood” / “Quiet, hopeful” | Authored expressive intent. | Subjective wording, not a measurable or guaranteed response. |
| “Schematic”; “Lens words suggest a look; they do not guarantee optics.” | Limits interpretation of the cartoon and wording. | No optics test or real image generator is present. |

Attention dots vary only with `t`; they do not claim any ingredient has greater causal weight.

## 2. Negative prompts

| On screen | Meaning / basis | Simplification or limit |
| --- | --- | --- |
| “Negative prompts”; “Describe what to avoid, where the tool supports it” | B1's requested topic, expressed conditionally. | Neither a universally available field nor a universal exclusion syntax is assumed. |
| “Describe the target” / “One courier, empty plaza” | Positive statement of intended visible content. | Plain-language example, not instructions submitted to a model. |
| “Optional exclusions” / “Crowds in the background” | Identifies an unwanted visual element. | Models may ignore, reinterpret or lack this control; negative text is not a hard filter. |
| “A preference, not a ban”; “Desired result” | The target cartoon depicts desired intent. | It is not a before/after experiment. Two small background figures stand for a crowd. |
| “Illustrated intent only. Inspect the actual result.” | B6: assessment is needed. | No claimed automatic validation or repair. |

`avoid` fades the two authored background figures. This **schematic** removal is not a measured negative-prompt effect. Arrow/marker motion is an attention cue, not inference or generation latency.

## 3. Ratios and framing

| On screen | Meaning / basis | Simplification or limit |
| --- | --- | --- |
| “Aspect ratios and framing”; “Aspect ratio = width : height” | B4: definition. | The colon notation denotes a proportion, not a pixel count. |
| “16:9” / “Landscape” | 512/288 = 16/9 exactly. | Rectangle centreline/interior definition; a 3 px outline surrounds it. “Landscape” describes orientation, not a mandated format. |
| “1:1” / “Square” | 288/288 = 1 exactly. | No quality/resolution comparison. |
| “9:16” / “Portrait” | 162/288 = 9/16 exactly. | “Portrait” is the orientation, not a claim that a person must be shown. |
| “Equal heights shown. Recompose for the intended frame.” | All three heights are 288 design px; B4/B6. | They have different areas. These are independently composed illustrations, not a fixed-source crop comparison. |

The subject's x-coordinate is `frame.x + frame.width*focusX`. Its height is unchanged among these diagrams. The deliberate viewport clip may crop it at extreme positions. Attention underlines do not change ratio or geometry.

## 4. Iteration loop

| On screen | Meaning / basis | Simplification or limit |
| --- | --- | --- |
| “Iterate with a clear target”; “Generate, assess against your intent, then refine” | B6: useful workflow order. | Other workflows are possible. The diagram does not execute these operations. |
| “Generate” / “Try a candidate” | First illustrative composition. | Hand-authored output placeholder, not a model sample. |
| “Assess” / “Check space” | Coral outlined sliver emphasizes insufficient room to the right relative to the stated goal. | A specific compositional judgment, not a general bad-image score. |
| “Refine” / “Move left” | The same subject is placed farther left to demonstrate the requested change. | Deterministically authored; no guaranteed model response or improvement. |
| “Compare one change; keep useful versions and settings.” | B6: isolate a change for comparison and retain useful work. | A recommendation, not a claim that only one parameter can ever change. |

Loop arrows indicate revisitable order. Two-second stage emphasis is a presentation clock, **not real generation or review time**. `stage` allows explicit timeline control.

## 5. Character consistency

| On screen | Meaning / basis | Simplification or limit |
| --- | --- | --- |
| “Consistency: seeds and references”; “Keep settings; compare identity cues across images” | B1/B5/B6. | No implementation is assumed to expose either control. |
| “Seed” / “Randomness input” | B5: seed initializes procedural pseudo-randomness. | The coloured 7×4 dot pattern is a toy generated with local seed 17; it is not diffusion noise or a model latent. |
| “Keep model and” / “settings fixed” | B5/B6: preserve conditions for a meaningful comparison. | Holding these fixed does not establish bitwise reproducibility in every implementation or environment. |
| “Reference image” / “Cap, coat, scarf” | Stable visible cues in the authored courier. | The reference card is an illustration; no image-conditioning algorithm is run. |
| “New pose” / “Compare cues” | One arm changes pose while the same geometry/colors are reused. | No empirical model identity retention or turn/occlusion capability is demonstrated. |
| “A seed alone does not lock character identity.” | A randomness control is not specified here as an identity constraint (B5). | No quantitative comparison of seeds or tools is asserted. |
| “Schematic. Seed and reference support vary by tool.” | Explicitly leaves actual capability/repeatability tool-specific. | Current support for any named tool is unverified. |

The arm moves using the supplied `pose`, or a sine of `t`. This is authored pose interpolation, not a generated motion clip.

## 6. Camera language

| On screen | Meaning / basis | Simplification or limit |
| --- | --- | --- |
| “Camera language for video” | B3 vocabulary useful for describing intended camera behavior. | These are physical-language concepts, not a universal video-model grammar. |
| “Pan and tilt rotate from a fixed position” | Camera optical-centre marks remain fixed while body/lens rotate. | Idealized single rotation. Real rigs may combine translations. |
| “Pan”; “Top view”; “Rotate left / right” | Horizontal aiming rotation, depicted from above. | Screen-plane rotation represents yaw; it is not a camera roll or side-to-side translation. |
| “Tilt”; “Side view”; “Rotate up / down” | Vertical aiming rotation, depicted in elevation. | Screen-plane rotation represents pitch. |
| “Dolly and crane move the camera through space” | Translations are shown by movement of both camera and centre dot. | Only forward dolly and upward crane are sampled; backward, downward and compound paths also exist. |
| “Dolly”; “Camera moves forward” | Camera advances horizontally toward the stationary subject. | No image magnification, parallax or optical zoom is simulated. |
| “Crane”; “Camera moves up” | Camera rises; y decreases in Canvas coordinates. | No actual boom geometry or arc; vertical travel is a schematic version of a crane move. |
| “Subject”; “Schematic paths. Describe direction and pace.” | Fixed teal subject marks give positional context; B3/B6. | Subject is an abstract marker, not a projected scene. |

Angles ±0.55 rad, 140 px dolly travel, 150 px crane rise, four-second phase loop and dashed aiming guides are **design choices**, not standardized speeds or distances. Phase endpoints and invariant rotation centres are checked offline. The loop reset is not continuous camera motion; a timeline should supply finite `phase`.

## 7. Shot sizes

| On screen | Meaning / basis | Simplification or limit |
| --- | --- | --- |
| “Shot sizes”; “Choose how much of the subject fills the frame” | B3: framing vocabulary. | Not solely a lens specification. |
| “Wide” / “Body + setting” | Whole courier plus environmental room/building symbol. | Representative wide framing, not a universal distance threshold. |
| “Medium” / “About waist up” | Upper portion of the same courier fills the viewport. | Approximate boundary, as signalled by “about”. |
| “Close-up” / “Face detail” | Face dominates the frame. | No expression analysis or anatomical realism. |
| “Illustrative boundaries; shot-size terms vary.” | B3: contextual framing terms. | No exhaustive shot taxonomy. |

All frames are 320×320; source geometry is scaled and clipped. This **schematic** comparison cannot establish optical equivalence between zooming and moving a real camera. Pulsing corner ticks do not move the camera.

## 8. Motion and timing

| On screen | Meaning / basis | Simplification or limit |
| --- | --- | --- |
| “Motion and timing in a video prompt”; “A six-second example: hold, move right, hold” | B1/B4: explicitly authored desired beat sheet. | No tool-specific syntax and no guaranteed model adherence. |
| “Fixed camera” | Stage coordinates and background stay fixed while subject x changes. | The subject slides as a diagram marker; no gait, physics or foot contact is claimed. |
| “Hold”, “Move right”, “Hold” | Exact intervals 0–1, 1–5, 5–6 seconds. | Durations selected for this example only. |
| “0 s”, “1 s”, “5 s”, “6 s” | Axis maps seconds to `x=100+180*time`; widths are 180,720,180 (1:4:1). | Display scale is design px per second, not scene metres or model tokens. |
| “Desired timing only. Review the full generated clip.” | B6: desired behavior must be assessed in actual output. | No output was generated or watched here. |

For 1–5 s, subject x=`160+960*(time-1)/4`; before/after it is held at 160/1120. At 3 s it is at x=640. The amber playhead uses the same clock. `t` clamps at six seconds; it does not silently restart. Exact arithmetic and boundary behavior are checked.

## 9. Failure modes

| On screen | Meaning / basis | Simplification or limit |
| --- | --- | --- |
| “Common failure modes: hands” / “…text” | Topics requested by B1 for inspection and repair workflows. | No prevalence, ranking or claim that every current model fails is made. |
| “Inspect details; choose a repair, then check again” | B6: review after editing. | No automatic validation. |
| “Illustrative defect” | Authored extra digit or faulty sample lettering. | Not a real model result or documented incident. |
| “Inspect the repaired hand” | Corrected generic symbol has four fingers plus thumb. | Typical five-digit hand convention, not a claim that all human hands have this anatomy. The drawing omits joints, nails and anatomy details. |
| “Try a clearer pose, a reference, or a local edit.” | B6: possible workflow actions where supported. | No guarantee that any one action repairs a model's anatomy. |
| “Check joints, finger count, grip and contact.” | B6: inspect structural relationships, not just finger totals. | The simplified hand sample does not demonstrate joints/grip/contact testing. |
| “CAFE?” → “CAFE”; “Typeset after generation” | An invented unwanted question mark versus deliberately authored exact text. | Not a real misspelling sample or benchmark of any text-capable model. |
| “Use editable type for exact wording.” / “Proofread spelling and check layout.” | B6: text can be edited directly in a layout; editorial review remains necessary. | This code draws text; it does not supply a full typography editor or fix image text automatically. |
| “Schematic; no failure rate or automatic fix implied.” | Explicit qualification. | The extra digit fades out and lettering crossfades only to compare authored states. |

`repair` is an illustrative transition. Its intermediate state is **not an anatomically possible hand** or an inpainting process. Endpoint checks confirm only the invented extra digit disappears; the four fingers and thumb remain.

## 10. Likeness, copyright and disclosure

| On screen | Meaning / basis | Simplification or limit |
| --- | --- | --- |
| “Likeness, copyright and disclosure”; “Questions to resolve before sharing” | B7: editorial review categories. | Not a complete release checklist or jurisdiction-specific law. |
| “Likeness”; “Seek consent for a real person's likeness. Avoid implying their endorsement.” | B7: respect the depicted person's agency and avoid misleading attribution. | A recommended practice; no claim about consent's legal sufficiency, exceptions or universal statutory necessity. |
| “Copyright”; “Check rights to inputs and reuse. Keep records of your sources.” | B7: review provenance and intended use. | No assertion that possession, attribution, a prompt, payment, or an AI output automatically grants copyright or reuse rights. No determination about any particular work. |
| “Disclosure”; icon “AI”; “Label AI media when needed for context. Do not mislead viewers.” | B7: communicate synthetic origin where context calls for it. | No universal disclosure mandate, compliance claim, or assertion that a label alone cures misleading content. |
| “Review prompts. Check applicable rules for your use.” | Scope qualifier. | Current laws, policies, licenses and contract terms are not assessed by this offline artifact. |

The three icon types (person, document, AI badge) are **symbols**, not certifications or granted permissions. Focus dots convey attention, not clearance. All advice is editorial and conditional; no legal recommendation is tailored to a particular situation.

## Review captions, parts and acceptance

All 18 showcase captions in `assets/prompting/showcase.json` summarize the corresponding entries above. “Exact” refers only to aspect-ratio arithmetic; “halfway” refers to t=3 s within the four-second 1–5 s move. “Seed controls randomness, not identity” is shorthand for the qualified seed/reference distinction above, not an experiment.

The nine parts labels are piece names plus `outlined`, `exploded` or `pulled-out`. They name editing demonstrations, not content facts. Debug labels are the actual scoped part IDs. Exploded layouts and pull-outs intentionally change a diagram's composition for inspection; do not use them as realistic camera, anatomy or image-generation behavior.

No browser, screen capture, render, video, audio, network or install was used. Command determinism, finite geometry and source hashes cannot establish typography, pixel quality or watched playback. Claude's render/visual review remains pending for every piece.
