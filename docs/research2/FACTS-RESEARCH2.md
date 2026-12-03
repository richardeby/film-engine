# Facts and simplifications: research practices

This record covers every teaching label, numerical mark, geometry convention and animation in the ten research2 assets and their 18 showcase states. It is not a narration script. The exact displayed strings and approximate boxes are also recorded in `assets/research2/text-inventory.json`; calls and limitations are in [ASSETS-RESEARCH2.md](ASSETS-RESEARCH2.md).

**Source verification limit:** the brief prohibits network access. The references below identify established primary, official and methodological bases from prior knowledge; no source text or website was fetched in this task. Exact source pages, bibliographic details and current platform documentation remain **UNVERIFIED**. No quotation or invented page citation is presented. Locally calculated examples were checked independently in Node. Historical published percentages are distinguished from calculated synthetic data.

## Basis key

| Key | Basis / relevant subject |
|---|---|
| SEARCH | NLM PubMed User Guide (Boolean logic/search construction); APA PsycINFO documentation; Crossref metadata documentation; Cochrane Handbook chapter on searching for and selecting studies. Official documentation supplies the basis for database names and coverage distinctions. Current syntax/features were not checked. |
| READ | S. Keshav, “How to Read a Paper” (2007), a multipass reading strategy; Greenhalgh, *How to Read a Paper*, critical appraisal; the supplied `research/paper-anatomy.js` and `docs/research/FACTS-RESEARCH.md`, conventional section functions. The rendered sequence is an adaptation, not a verbatim recipe. |
| NOTE | Scholarly provenance/citation practice and the source-versus-interpretation distinction in critical reading. The four-note structure is this pack's editorial teaching design, not a measured effect or an attributed universal method. |
| CITE | Zotero documentation on item metadata, inserting citations and bibliographies; APA publication guidance on author-date citations; ICMJE/NLM guidance on numbered references. Broad style families only; the displayed reference is fictional and simplified. |
| PRE | Nosek and colleagues, “The preregistration revolution” (2018); Center for Open Science preregistration guidance. Prospective plans distinguish confirmatory tests from exploration, with transparent deviations/amendments. |
| REPRO | National Academies, *Reproducibility and Replicability in Science* (2019): reproducibility using the same input data/computational steps versus replication with new data; Wilson and colleagues, “Good enough practices in scientific computing” (2017): data, software, project organization and version control. |
| OSC | Open Science Collaboration, “Estimating the reproducibility of psychological science,” *Science* (2015), article aac4716. Project of 100 studies; published approximately 36% significant replication results versus 97% significant original results. The project used multiple replication assessments. |
| FORK | Simmons, Nelson and Simonsohn, “False-positive psychology” (2011); Gelman and Loken, “The garden of forking paths” (2013 methodological essay); ASA statement on p-values (2016). Result-dependent choices, reporting selection and limits of threshold interpretation. |
| PRISMA | Page and colleagues, PRISMA 2020 statement and flow-diagram materials (2021): records, reports and studies, retrieval, screening and inclusion accounting. The drawing is a simplified route, not the official full template. |
| META | Cochrane Handbook chapters on meta-analysis; standard inverse-variance common-effect synthesis of independent normal estimates with known/treated-as-known SE. Forest-plot conventions: estimate square, interval line, pooled diamond and null line. |

## Shared visual conventions

- Palette, rounded cards, 36 px labels, arrows, easing and background come from the supplied FLAT kit. Teal/blue organize information; amber is an active/reference accent; coral means emphasis, not necessarily error, quality or statistical significance.
- Cards, graph positions, process spacing and arrow lengths are **schematic, not to scale**. They do not encode durations, effort, completeness, evidence quality or event probabilities. Card area is not a score.
- Build order teaches the diagram. During p<1, marks fade or arrows draw on; intermediate visibility does not mean changing data/counts. `t` moves an attention dot or breathes a highlighted border; it never changes a numerical finding.
- Every text block can be hidden. With `labels:false`, the host must supply the omitted scope/caveats. The geometry alone is insufficient to teach statistical interpretation.
- Pull-out/exploded frames are editorial arrangements of existing parts, not new scientific states. Diagnostic part IDs are authoring metadata.
- All illustrative data are explicitly marked as invented or fictional. Future custom data/headings need their own fact review; validation of type/range is not factual endorsement.

## 1. Literature search — frames 0–1

| Displayed labels / visual claim | Basis and scope |
|---|---|
| “Build a literature search”; “Choose databases for the question; keep a search log” | SEARCH: information sources and search strategy depend on the question; recording searches supports transparency and rerunning them. This does not promise a complete search. |
| “PubMed”, “PsycINFO”, “Crossref” | SEARCH: examples of distinct scholarly information sources. PubMed primarily indexes biomedical literature; PsycINFO covers psychology-related literature; Crossref provides scholarly metadata. These are not interchangeable full-text collections, equal-coverage sources or recommendations that those three alone suffice. No current feature comparison is asserted. |
| `sleep`; `(sleep OR insomnia)`; `AND`; `(memory OR recall)` | SEARCH: generic Boolean notation. OR accepts either term in a group (including both); AND requires the groups to be satisfied. Parentheses explicitly group alternatives. The concepts and alternative terms are an illustrative search, not a validated exhaustive vocabulary. |
| “Start with a concept”; “OR includes either term”; “OR includes either; AND requires both groups” | SEARCH: progressive explanation of the displayed generic logic. Database parsers, field restrictions, phrase rules, automatic term mapping and precedence may differ. |
| “Next: record the query and filters”; “Log: database + date + exact query + filters” | SEARCH: minimum useful elements of the schematic search log. A production systematic search may record platform, coverage dates, exported results, searcher, deduplication and other details as well. |
| “Illustrative query; each database has its own syntax”; “Database coverage differs; no single source is complete” | SEARCH: explicit scope and simplification. The diagram does not execute these strings against a live database, claim identical semantics across systems, or invent result counts. |

## 2. Reading in passes — frames 2–3

| Displayed labels / claim | Basis and simplification |
|---|---|
| “Read a paper in passes”; “A flexible reading strategy; revisit earlier sections” | READ: multiple passes can organize reading and appraisal. This is advice/organization, not an experimentally quantified improvement or a universal order. |
| “1 Orient / Question + main claim”; “2 Inspect / Methods + evidence”; “3 Interrogate / Assumptions + limits” | READ, adapted. Orienting forms an initial understanding; inspection examines design/results; interrogation tests the interpretation, assumptions and limits. Later work can return to any earlier section. These stages do not guarantee valid appraisal. |
| “Abstract”, “Introduction”, “Methods”, “Results”, “Discussion”, “References” | Same conventional section keys as the existing paper-anatomy asset: overview, rationale, design, findings, interpretation and cited sources respectively. |
| “What is being claimed?”; “Does the evidence support the claim?”; “What would change your conclusion?” | READ: questions supporting orientation, evaluation and critical revision. A question displayed is not a conclusion about a particular paper. |
| “Linked to the paper-anatomy section map”; “Simplified IMRaD layout; reading order and formats vary” | The link is exact in the exported section names and mapping. **Simplified:** six equal visual rows do not represent section lengths. The abstract and references are included around the IMRaD core. Supplementary information, figures, appendices and other formats are not individually mapped. |
| Amber sections change by pass | Editorial focus, not a claim that only these sections should be read in that pass. The final pass covers the whole map. No arbitrary time budget is prescribed. |

## 3. Linked notes — frame 4

| Labels / relationships | Basis and simplification |
|---|---|
| “Notes that link”; “Keep the source, interpretation and open question distinct” | NOTE: maintaining provenance and separating evidence from one's interpretation supports inspectability. No causal claim about learning performance is made. |
| “Question / Sleep and recall?”; “Source A / Citation + location”; “My interpretation / What did A find?”; “Open issue / What else explains it?” | Invented note contents. “Source A” is a placeholder, not a real paper. The question does not establish an effect of sleep on recall. A source note should retain a citation plus a page, section or other appropriate locator. |
| “Arrows: links to related notes” | Arrows trace references/questions: question seeks a source, source informs an interpretation, interpretation raises an issue, issue revisits the question. They are not causal arrows, evidence weights or automated discovery. |
| “Invented example; links do not establish a causal effect”; “Keep quotations separate from your own interpretation” | NOTE: literal quotations and paraphrase/interpretation need distinct handling and attribution. No direct quotation is used in the asset. |

## 4. Citation management — frames 5–6

| Labels / formats | Basis and simplification |
|---|---|
| “One source record, different formats”; “Import metadata, check it, then cite from the record”; “Check authors, year, title and source identifier” | CITE: citation managers store metadata and generate citations/references according to a selected style. Imported metadata can be wrong, incomplete or mismatched and must be checked. The graphic is a workflow, not an actual application interface. |
| Record: “Lee, A.”, “2024”, “A worked example”, “Example Journal” | **Fictional metadata.** Volume 2 and pages 10–15 in the reference also belong to this invented example. None of these fields claim a real publication exists. |
| `(Lee, 2024)`; `Lee, A. (2024). A worked example.` / `Example Journal, 2, 10-15.` | CITE: an author-date family connects author/year in text to a bibliographic reference. Simplified punctuation and plain upright typography; not an exact APA entry. |
| `[1]`; `1. Lee A. A worked example.` / `Example Journal. 2024;2:10-15.` | CITE: a numeric family connects the cited number to its numbered reference. One source is shown, so citation-order sorting is not demonstrated. Simplified style, not an exact journal-specific Vancouver/NLM formatter. |
| “Author-date family; simplified, fictional reference” / “Numeric family; simplified, fictional reference”; “Exact punctuation and typography depend on the chosen style” | Explicit scope. No invented DOI, real identifier or claim of a checked publication. A production bibliography needs the actual source and target style. |

## 5. Preregistration — frames 7–8

| Labels / claim | Basis and simplification |
|---|---|
| “Preregistration: make the plan inspectable”; “Record intended decisions before seeing the outcomes” | PRE: specifying the intended design/analysis before observing outcomes helps separate predictions from decisions shaped by those results. Some registrations concern already collected but not yet accessed/analyzed data; the caption does not falsely require that no data exist. |
| “Hypothesis / research question”; “Primary outcome”; “Sampling and stopping rule”; “Exclusion rules”; “Planned analyses” | PRE: representative decisions affecting inference. **Simplified:** the diagram is not an exhaustive registration form or an evaluation of whether choices are precise enough. Fields vary by design. |
| “Time-stamped plan”; “Original retained”; “Change logged”; “Run study and analyse” | PRE: a preserved prospective record allows comparison with what was done. Amendments/deviations should retain their relationship and timing relative to the original plan. This is not a platform guarantee or a real timestamp. |
| “Locks in a record; changes must be transparent”; “Distinguish planned tests from exploratory analyses” | PRE: preregistration makes prior intentions inspectable; it need not forbid justified deviations or exploration. Neither registration nor following a plan guarantees valid methods, good measurement or true results. |
| Plan → registration → study arrows, amendment card | A simplified conceptual workflow. Amendments can occur at different times and need clear disclosure; this picture is not a complete chronological log, registered-report acceptance or ethical approval process. |

## 6. Reproducibility — frames 9–10

| Labels / visual claim | Basis and simplification |
|---|---|
| “Make a result reproducible”; “Same data and analysis; preserve the versions used” | REPRO: computational reproducibility concerns obtaining consistent computational results using the same data and analytical steps. Terminology can vary across disciplines; this pack explicitly uses the National Academies distinction. |
| “Open data + data dictionary”; “Open code + instructions”; “Environment + dependencies” | REPRO: data definitions, executable analytical instructions and the environment matter. Openly releasing these is useful when appropriate, but having them alone does not establish a working reproduction. Random seeds, hardware effects, licenses and complete provenance may also matter and are not separately drawn. |
| “Versioned snapshot”; “data v1”, “code c2”, “env e1” | REPRO: bind a result to the actual input/code/environment versions. These are arbitrary version labels, not genuine Git identifiers, cryptographic hashes or evidence that a release was preserved. Versioning by itself does not back up data. |
| “Rerun analysis”; “Ready to run”; “Compare results” | The package and rerun states show intended operations. There is no fabricated pass mark or implied successful equality. Numeric tolerances and environment differences can matter when comparing outputs. |
| “Sharing alone does not guarantee reproducibility”; “Protect sensitive data; document access conditions” | REPRO: transparent access restrictions can coexist with reproducibility efforts. This is a general research-practice caveat, not a legal determination that particular data may be released. No upload or access change occurs. |
| Input arrows, moving dot on highlighted connector | Symbolic input/provenance flow and attention. Not transfer speed, a live dependency graph or reproduction using new data. |

## 7. Replication crisis — frames 11–12

| Labels / quantities | Basis and exact scope |
|---|---|
| “Replication in psychology: the 2015 project”; “Open Science Collaboration: 100 selected studies” | OSC: the project replicated 100 experimental/correlational studies from a bounded selection of psychology articles. This is a historical project, not a random survey of all science or every area of psychology. |
| “~36% of replication results”; “97% of original results”; “Statistically significant by this criterion” | OSC: reported percentages achieving statistical significance. The often-used “36% replicated” shorthand needs this criterion attached. The project also considered effect sizes, confidence intervals and other assessments; a significance decision is not the sole definition of replication. Exact denominator/study-level reconstruction was not fetched here. |
| 100 grid slots, 36 or 97 filled | **Simplified numerical encoding of rounded published percentages.** Each slot is one percentage point in this picture, not a named original study or reconstructed data row. The ordering is arbitrary, not topic, quality or outcome rank. Consequently the graphic does not claim exactly 36 identified study-level successes with a verified common denominator. |
| “Selected psychology studies; not a rate for all science” | OSC: necessary sampling/discipline boundary. The remaining percentage cannot be labeled fraudulent, false or disproven. Power, uncertainty, context and implementation differences are among possible contributors; this asset does not assign causes. |
| “Grid encodes rounded percentages, not study-level data”; “Significance is only one way to assess replication” | Explicit simplification and criterion caveat. Non-significance is not proof of no effect, and significance does not establish truth or practical importance. |

## 8. P-hacking / forking paths — frames 13–14

| Labels / numbers | Basis and simplification |
|---|---|
| “P-hacking and the garden of forking paths”; “Choices guided by results can distort inference” | FORK: data-dependent analytical decisions can invalidate the nominal interpretation of an isolated unadjusted test. The garden-of-forking-paths argument includes contingent choices without conscious intent to manipulate or testing every alternative. |
| “Same data”; “Outcome A”, “Outcome B”; “Model 1”, “Model 2” | Two schematic outcome choices followed by two model choices. Real analytical flexibility includes much more, such as exclusions, stopping and transformations. Tree geometry/branch lengths carry no probability. |
| p=.18, .03, .21, .11 | **Invented illustration**, not calculated tests, random draws or observed findings. One of four numbers is below .05; that arithmetic is not an estimate of a false-positive rate. Outcomes/models can be correlated; no independence assumption is made. |
| “Report only p = .03? The other paths matter.” | FORK: selecting a favorable result and hiding relevant choices/multiplicity can mislead. This is a question illustrating selection, not an instruction to do it. A p-value is not P(null is true) or the probability the result is due to chance. |
| “Report the choices; label exploratory results.” | FORK/PRE: transparent reporting distinguishes exploration from prespecified confirmation. Disclosure is necessary context, not a mathematical guarantee of corrected inference or removal of all bias. |
| “Invented values; branches need not be independent”; “Exploration is useful; selective reporting is the problem” | Scope and simplification. This four-leaf example shows visible possible analyses; the broader concept does not require every potential branch to have been executed. No multiplicity correction or universal decision rule is implemented. |

## 9. PRISMA — frame 15

| Labels / counts | Basis / calculation |
|---|---|
| “A systematic review: follow the counts”; “Simplified PRISMA 2020; database-search route only” | PRISMA: transparently describe identification, screening, retrieval, eligibility and inclusion. PRISMA is reporting guidance, not proof a review was well conducted. This drawing is an abridged new-review/database route. |
| “Records found: 1,000”; “Removed: 200 / Duplicates”; “Records screened: 800” | Invented count conservation: 1,000 − 200 = 800. A record is a database entry about a report. This example omits other reasons for pre-screening removal. |
| “Excluded: 700 / Title / abstract”; “Reports sought: 100” | 800 − 700 = 100. Screening removes records, and reports for the retained records are sought. A report is the document supplying information about a study. The example assumes one retrieval request for each retained record after deduplication. |
| “Not retrieved / 10 reports”; “Reports assessed: 90” | 100 − 10 = 90 retrieved reports assessed for eligibility. “Not retrieved” is separate from ineligible after assessment. |
| “Excluded: 60 / Wrong design: 40 / Wrong topic: 20”; “Reports included: 30” | 40 + 20 = 60; 90 − 60 = 30. Exclusion reasons are mutually exclusive primary assignments in this invented example, so the totals sum without double counting. They are not actual decisions about real studies. |
| “Invented example: 30 reports describe 25 studies”; “Records, reports and studies are different counting units” | PRISMA: a study can have multiple reports, so 30 reports need not mean 30 studies. This example assumes each report contributes to one study and 25 distinct included studies. The correspondence is illustrative; no individual mapping is drawn. |
| Arrows and count validation | Forward arrows carry remaining items; side arrows carry removals/exclusions at that stage. Every downstream number is derived, not separately typed. A production flow may also need registers, other methods, automation, updated reviews and additional removal reasons. These are **deliberately omitted**, not silently assumed zero in a purported complete official template. |
| “Check review counts”; “Counts must be nonnegative integers.” / “Counts do not reconcile along the flow.”; “No flow is drawn for inconsistent input.” | Validation messages describe this piece's bounded schema, not a scientific finding. Limits and zero/nonzero study/report assumptions are in the asset guide. |

## 10. Forest plot — frames 16–17

| Labels / geometry | Basis and simplification |
|---|---|
| “A meta-analysis forest plot”; “Invented data; common-effect, inverse-variance model” | META: combine independent estimates of a common underlying effect using inverse-variance weights. **Simplified assumptions:** compatible estimand, independent normally distributed estimates, supplied SE treated as known, no between-study heterogeneity. |
| “Study”; “Effect and 95% CI”; “Weight”; “Study A/B/C/D”; “Pooled” | Each row is an invented estimate and its normal confidence interval. Study labels are placeholders, not citations. “Weight” is analytical weight, not study quality or necessarily sample size. |
| “Difference scale / 0 = no difference”; amber dashed vertical line at zero | META: zero is the no-difference null on an additive scale. The unit is unspecified; no treatment direction, meaningful-benefit threshold, odds ratio or logarithmic scale is asserted. |
| Horizontal CI bars and end caps | For each study, effect ± 1.959963984540054 × SE. The same scale maps all coordinates; intervals are not cropped. Their widths encode uncertainty under the stipulated model. |
| “Square area = weight; diamond width = pooled 95% CI” | Standard forest convention. In code square side = 30 × sqrt(weight / maximum weight), so **area** ratios equal normalized weight ratios. The diamond's center is the pooled estimate; its tips are the pooled CI limits. Vertical diamond height is decorative. |
| “Assumes a common effect; pooling does not remove bias” | META: additional studies can reduce sampling uncertainty under the model without eliminating bias or resolving inappropriate combination. A narrow interval is not proof the underlying studies are valid. |
| “Check study data”; “Supply 2 to 5 independent estimates.” / “Check IDs, labels, effects and SEs.”; “No estimates are drawn for invalid input” | Bounded interface messages only. Invalid inputs are not silently discarded or presented as zero effects. |

The default numbers are calculated from these synthetic inputs:

| Study | Effect | SE | Normal 95% CI (rounded) | Normalized weight |
|---|---:|---:|---|---:|
| A | 0.20 | 0.15 | −0.093995 to 0.493995 | 23.966447% → 24.0% |
| B | 0.50 | 0.20 | 0.108007 to 0.891993 | 13.481126% → 13.5% |
| C | −0.10 | 0.25 | −0.589991 to 0.389991 | 8.627921% → 8.6% |
| D | 0.35 | 0.10 | 0.154004 to 0.545996 | 53.924506% → 53.9% |
| Pooled | 0.2954463751 | 0.07343330695 | 0.1515197382 to 0.4393730120 | 100% |

Raw weights sum to 185.4444444444. Pooled effect is Σ(w×effect)/Σw; SE is 1/√Σw; pooled limits use the same 95% normal multiplier. Default axis is −1, 0, +1, chosen to contain all intervals plus margin. Numeric mark positions, diamond endpoints, normalized weights and square areas are tested against those calculations. The independent equal-SE check with effects 1 and 3, each SE=1, yields pooled mean 2 and SE=1/√2.

The asset does not estimate heterogeneity, fit random effects, calculate a prediction interval, evaluate publication bias, handle dependent outcomes or decide whether meta-analysis is justified. No clinical recommendation or inference from real participant data is made.

## Verification boundaries

Offline checks verify the example arithmetic, p=0/1 behavior, part ownership and controls, stable IDs, finite commands, 36 px design labels, approximate layout, preservation and command-order determinism. They do not verify the source pages, actual rendered font appearance, statistical interpretation by a viewer, watched animation or artistic acceptance. Those gates remain separate. Claude should render the exact indexed stills and return any visual corrections against this candidate.
