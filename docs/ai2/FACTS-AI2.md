# FACTS: AI part 2 asset pack

For Claude's factual and visual review. Scene: `scenes/_assets-ai2.js`;
pieces: `explain/pieces/ai2/`. This record follows the local `FACTS.md` model:
on-screen labels and visuals, the claims they convey, their basis, and the
limits of the simplification. There is no narration or film script.

**Evidence status:** local kit, reference documentation and piece code were
read directly. The task prohibits network access. The bibliography below is
an offline basis from established textbook and research knowledge, **not a
claim that these publications were opened, searched or page-verified during
this task**. There are no direct quotations, unverifiable page numbers or
claims about current products. Historical period boundaries are approximate;
publication and historical claims still warrant source review before release.

## General visual conventions and numbers

| On screen / behavior | Meaning and limit |
|---|---|
| Navy ground; rounded teal/blue structures; amber flow; coral emphasis | Inherited `FLAT.C` conventions, not physical colors. Amber sparks are information-flow metaphors, not photons, neural action potentials or measured energy consumption. |
| Small seven-node model icons, lines, paper stacks, people, document marks, pauses, lock and magnifier | Symbolic icons. Counts, connections and sizes do not specify a real architecture, dataset size, annotator count or hardware. A lock in RLHF means frozen scorer parameters, not security or truth. A magnifier means inspection, not a validated causal explanation. |
| Staggered builds, slight overshoot, breathing nodes, rings and moving dots | Attention-guiding presentation motion, not factual time/compute scales. All animation is deterministic from `p` and `t`. |
| Same-sized cards, timeline spacing and arrows | Layout and logical relationships, not quantities, equal historical durations, equal costs or universal causal sequences. |
| Text controls (`labels:false`) | All text, including caveats, can be hidden for reuse. If a teaching scene does this, it must communicate the caveats elsewhere. |
| Custom data and labels | Authored inputs, not checked by these pieces. This record covers the defaults and the documented interpretation of controls. Callers must record new claims for custom examples. |
| `?`, `Pending`, placeholders, `Undated`, `Event`, `Passage`, `Document`, `No matches`, `No source shown`, `Your query`, `Your answer`, `[source id]` | UI/diagram states or explicit placeholders, not assertions that a specific model produced an answer. |

The only quantitatively computed teaching results are the toy correlation
matrix, context arithmetic and boolean evaluation count. All are independently
checked by `scripts/check_ai2.cjs`. Animation duration, diagram dimensions,
font sizes and review-frame indices are presentation specifications.

## 1. A short history of AI — frames 0 and 1

| On screen | Claim | Basis / simplification |
|---|---|---|
| `AI history: ideas, rules and setbacks` | These are selected aspects of AI history. | [RN], history of AI. **Simplified:** not exhaustive or a single unbroken line of progress. |
| `1956`, `Dartmouth`, `AI workshop`; people icon | The Dartmouth summer research project/workshop took place in 1956 and is a landmark in AI's institutional history. | [RN], [DART]. The proposal is dated **1955** and proposed the 1956 event. Not a claim that all work on machine intelligence began in 1956. |
| `1960s–80s`, `Expert systems`, `Rules + knowledge`; connected-rule icon | Rule/knowledge-based expert systems emerged in the 1960s and became prominent, including commercially, in the 1980s. | [RN], knowledge representation and the historical discussion of expert systems, including DENDRAL and MYCIN. **Simplified:** dates indicate emergence/prominence, not an extinction date; expert systems continue in use. Rules are a common design, not the only representation of expert knowledge. |
| `1970s; late` / `1980s–90s`, `AI winters`, `Funding setbacks`; pause bars | Periods of reduced expectations, investment and/or public funding affected AI research and business. | [RN], historical discussion. **Simplified:** conventional broad periods, not globally synchronized dates. Common accounts place one downturn in the mid-1970s and another beginning in the late 1980s; boundaries and effects differ by country and subfield. Research did not stop. |
| `Eras overlap; winter boundaries are approximate.` | The grouped categories are not disjoint successive periods. | [RN]. Expert systems overlap both downturns; a three-node diagram cannot encode all concurrent work. |
| `AI history: deep learning and language` | The second panel selects deep-learning and language-model landmarks. | [GBC], [RN], [ALEX], [ATTN], [GPT], [BERT], [GPT3]. |
| `2012`, `AlexNet`, `Image recognition`; feature-grid icon | AlexNet's 2012 ImageNet result was an important deep-learning milestone in image classification. | [ALEX]. **Simplified:** not the invention of CNNs or all image recognition. The icon is not the actual AlexNet architecture. No accuracy or error percentage is claimed. |
| `2017`, `Transformer`, `Attention layers`; connection icon | The 2017 transformer paper introduced an architecture based on attention without recurrence or convolution in its main sequence-transduction architecture. | [ATTN]. **Simplified:** self-attention has earlier antecedents; this is the named transformer milestone. Diagram is not a full encoder/decoder block. |
| `2018–2020`, `LLM scaling`, `GPT, BERT, GPT-3`; document icon | GPT (2018), BERT (2018 preprint) and GPT-3 (2020) are selected influential examples of pretrained language models and scaling. | [GPT], [BERT], [GPT3]. BERT's conference publication is 2019; the date range includes both. BERT is an encoder with a masked-language objective, not the decoder-only next-token model shown in the later training piece. |
| `Selected scaling examples; LLMs existed earlier.` | The interval is not a proposed birth date for language models or for all large language models. | [GBC], sequence modeling; [RN]; [GPT]/[BERT]/[GPT3] as the selected examples. No universal size threshold defining an LLM is asserted. |
| `Simplified selection; spacing is not elapsed time.`; equal horizontal positions | Time is categorical, not proportional to screen distance. | Authored layout convention, marked in both frames. Arrows/line do not claim that one event alone caused the next. |

## 2. Convolution — frames 2 and 3

| On screen | Claim | Basis / simplification |
|---|---|---|
| `Convolution: a sliding filter`, `Image`, `3 × 3 filter`, `Feature map` | A small filter is applied across local image patches to form a map of responses. | [GBC], chapter 9, convolutional networks. **Simplified:** single input channel and single filter; no batch, channel accumulation, bias or activation. |
| `Multiply`, `then sum`, `Patch sum = 3` at step 4 | Multiply corresponding patch/kernel entries, then sum the nine products. | Definition of cross-correlation in [GBC]. Exact arithmetic below; not a neural-network simulation. |
| Input: five identical rows `[0,0,1,1,1]`; filter: three identical rows `[-1,0,1]` | An authored intensity-step example with a horizontal-contrast filter. | The array is a fictional toy image, not a real photograph or measured data. It detects a vertical edge (variation along the horizontal axis). Filter weights are selected for teaching, not learned here. |
| Output rows `[3,3,0]`, `[3,3,0]`, `[3,3,0]` | The exact valid correlation output of those displayed arrays. | Independently asserted in the offline check. Cells appear in row-major scan order. No pooling or nonlinear activation is applied. |
| Amber patch moves; active output has a coral border | The current patch corresponds to one output cell. | **Simplified motion:** window transitions between discrete positions; while moving, no new current-cell value is committed. The drawing does not claim fractional-grid convolution. |
| `CNN convention: no kernel flip; stride 1; no padding.` | This operation is cross-correlation, often called convolution in CNN implementations. | [GBC], chapter 9. Mathematical convolution reverses the kernel; this code does not. No claim that every library offers only this convention. |
| `Toy values; zero bias; no activation.` | All numerical values are small artificial examples; those additional operations are omitted. | Explicit scope statement. Size calculation: `(5 − 3)/1 + 1 = 3` output positions along each axis. |
| `Convolutional networks: a feature hierarchy`, `Image`, `Edges`, `Shapes`, `Object cues` | Successive learned representations in image CNNs can move from local edge-like features toward compositions and more task-specific features. | [GBC], representation learning and CNNs; [ZF] for visualizing learned features. **Simplified:** not every channel is a human-named edge, shape or object, and this order is not universal. |
| Stacked maps, edge strokes, corners/roof and a house outline | Icons illustrating local features and their composition. | **Illustrative only:** not outputs of the preceding toy filter, not trained feature maps, no measured classifier or class probability. A single edge filter does not by itself learn shapes or objects. |
| `Simplified hierarchy; learned features vary.` / `Icons are illustrative, not outputs of the toy filter.` | The two modes must not be interpreted as a single computed network. | Explicit separation of numerical proof from conceptual illustration. |

At pinned scan step 4 (zero-based row 1, column 1), each input patch row is
`[0,1,1]`. With kernel row `[-1,0,1]`, each row contributes
`0×(−1) + 1×0 + 1×1 = 1`; three rows give **3**. Flipping this particular
kernel yields **−3**, a separate test that checks the convention. Custom
decimal labels round to two decimal places while computation retains the
original values; the defaults are exact integers.

## 3. RNNs against transformers — frames 4 and 5

| On screen | Claim | Basis / simplification |
|---|---|---|
| `RNNs and transformers: training positions`, `RNN`, `Sequential` | An ordinary recurrent layer computes a state from an input and previous state; recurrence imposes sequential dependence across positions. | [GBC], chapter 10; [ATTN], comparison of sequential operations. This is not a claim that every operation in RNN training is serial or that no optimized recurrent variants exist. |
| `Transformer`, `Parallel in layer`; multiple simultaneous input-to-state paths | In a transformer training pass, the known input positions of one attention layer can be computed in parallel. | [ATTN]. **Simplified:** layers still depend on previous layers; hardware and implementation determine actual performance. No wall-clock speedup factor is claimed. |
| `The`, `cat`, `sat`, `.`; four lower triangular sets of arrows, including self-edges | An illustrative four-position sequence and a causal mask: destination i only receives source positions j ≤ i. | [ATTN], decoder masking; [GPT]. These are supplied toy token labels. Ten permitted edges for four positions are drawn; they are dependencies, not ten learned weights or ten attention heads. |
| Dots above inputs | Recurrent hidden states or attention-derived representations at positions. | **Simplified:** one scalar-looking symbol stands for a vector. These dots are not emitted words or literal neurons. |
| `Causal attention: each position sees only its prefix.` | Positions do not access future tokens through the displayed causal attention edges. | [ATTN], masked decoder attention. "Prefix" here includes the current input position; the prediction target is shifted to the following token. Not a description of bidirectional BERT attention. |
| `Simplified layer; generation remains token by token.` | Training-position parallelism does not make ordinary autoregressive generation across new tokens fully parallel. | [ATTN], [GPT], [GPT3]. It still depends on previously generated tokens. Specialized parallel/speculative decoding methods are outside scope. |
| `RNNs and transformers: generating tokens`; `Sequential` for both; unavailable slots `?` | Both depicted autoregressive models build on the available prefix. Future representations are unfilled and no attention path targets a future position. | [GBC], autoregressive sequence models; [GPT]. Question marks are unknown inputs, not masked tokens that the generator can secretly read. |
| `Each new token depends on the available prefix.` / `Simplified dependencies; animation is not a speed test.` | Generation dependencies and presentation speeds are distinct. | Same bases. No full transformer stack, positional encodings, feed-forward blocks, logits, gates or KV cache are drawn. |

Neither connectivity nor animated edge brightness establishes an attention
weight or a causal explanation. That would require additional measurements.

## 4. Training an LLM — frames 6 and 7

| On screen | Claim | Basis / simplification |
|---|---|---|
| `Training a language model`, `Pre-training`, `Text`, `Next-token loss` | A common decoder-LM pre-training objective predicts the next token from preceding text and minimizes its prediction loss. | [GBC], autoregressive models and maximum likelihood; [GPT], [GPT3]. **Scope:** decoder language modeling, not BERT's masked-language objective or every multimodal model. |
| `Fine-tuning`, `Demonstrations`, `Supervised loss` | Supervised fine-tuning can train a pretrained model on examples of desired responses. | [GBC], transfer learning foundations; [INSTRUCT], supervised fine-tuning stage. Not all fine-tuning uses demonstrations, and not every model uses this exact recipe. |
| `RLHF`, `Preferences`, `Reward-guided RL` | A classic form of reinforcement learning from human feedback uses preferences to train a reward model and optimize a response policy with RL. | [PREF], [INSTRUCT]. This is one important recipe, not all preference optimization. DPO, for example, need not train an explicit reward model in this way. |
| `One common recipe for a decoder language model.` / `Simplified; stages and methods vary.` | The three boxes are neither exhaustive nor mandatory universal stages. | Explicit scope; [INSTRUCT] provides the chosen example. |
| `RLHF: preferences, reward, then policy`, `Human ranking`, `A > B` | Humans compare candidate responses; a selected preference is training evidence. | [PREF], [INSTRUCT]. A/B and their order are fictional. Candidate responses and prompts exist upstream but are not fully drawn in the ranking dataset. |
| `Fit reward model` | A reward/scoring model is fitted to human preference comparisons. | [INSTRUCT], reward modeling. Scores approximate the preference signal; they are not direct measurements of factual truth, human welfare or universal value. |
| `Freeze scorer`; lock icon | In the displayed classic policy-training phase, the fitted reward model is used with fixed parameters. | [INSTRUCT], RL fine-tuning. **Simplified:** later collection or retraining rounds can change the scorer in other workflows, but are not shown in this loop. |
| `Policy` → `Responses` → `Reward scores`; scorer feeds scores; scores loop to policy | Policy samples are scored, and that signal helps update policy parameters through RL. | [INSTRUCT]. The policy is the language model's conditional response distribution. Reward bars are abstract marks, not measured score values. There is no arrow that trains the reward model inside this lower loop. |
| `RL update; a penalty limits drift from a reference policy.` | Classic RLHF often combines learned reward with a KL penalty relative to a reference policy to discourage excessive divergence. | [INSTRUCT], RL objective. **Simplified:** the reference branch, PPO optimization, value model, prompt distribution, KL coefficient and other loss terms are omitted. The penalty does not guarantee no harmful change. |
| `Simplified classic RLHF; preferences are not truth.` | Learned preferences can be incomplete, biased or misaligned with factual accuracy and intended behavior. | [INSTRUCT], limitations; [PREF], reward learning limitations. No claim that RLHF solves alignment or ensures truthfulness. |

## 5. Retrieval-augmented generation — frames 8 and 9

| On screen | Claim | Basis / simplification |
|---|---|---|
| `Retrieval-augmented generation (RAG)` | Retrieval can provide external material as context to a generative model. | [RAG]; [RN], information retrieval and language-model foundations. **Simplified:** a generic retrieve-then-generate pattern, not an exact implementation of all the original paper's variants. |
| `Documents` → `Retrieve` ← `Query` | A retriever uses a query and document collection/index to select relevant material. | [RAG]. The magnifying glass does not prescribe lexical versus vector search, a particular index or a reranker. |
| `Retrieved` → `Generate`, and a separate original-query path to `Generate` | The generator receives selected context as well as the question. | [RAG]. No embedding dimensions, retrieval scores, token count, truncation or confidence is encoded. |
| `A: Hours`, `B: Garden`, `C: Map`; passages `Opens at 9.`, `Roses grow.`, `Gate is east.` | These are invented document fixtures for a fictional example. | **Authored example, not an external factual claim.** No real venue, hours, garden or map is referenced. Only the hours passage is displayed as retrieved context by default. |
| Query `Open` / `when?`; answer `Opens at 9.` / `[A]` | The authored answer agrees with the authored hours passage and cites its id. | Exact fixture relationship. `[A]` is a source marker, not an internet link or a verified real source. The piece does not itself run generation. |
| `Pending` in retrieval frame | The answer has not yet been revealed in this diagram state. | Presentation state, not a promise that a live model is running. |
| `Fictional example; retrieval does not update weights.` | In the depicted inference-time retrieval operation, providing passages changes the context, not the trained weights. | [RAG], separation of retrieval context from parametric memory. **Scope:** retrievers/generators can themselves be trained; this does not claim that RAG systems are never trained or fine-tuned. |
| `Simplified; citations help checking, not proof of truth.` | Source attribution helps inspect support, but retrieved content, answers and citation selection can still be wrong. | [RAG] as a grounding method, plus the elementary distinction between citing evidence and establishing its correctness. Source existence alone does not establish entailment or reliability. |

The custom-data caption `Supplied example; retrieval does not update weights.`
has the same scope. Custom answer/source agreement is the author's obligation;
the asset performs no semantic validation or external lookup.

## 6. Context windows and tokens — frames 10 and 11

| On screen | Claim | Basis / simplification |
|---|---|---|
| `Tokens: units of model input`, `Text`, `Tokens` | Tokenization represents text as discrete units processed by a language model. Units need not correspond one-to-one to words. | [GBC], language-model representations; [SUBWORD], subword units. Tokenizers can operate at word, character, byte or learned-subword levels. |
| `Rainbows glow.` split as `Rain`, `bows`, ` glow`, `.` | An illustrative segmentation that reconstructs the original string exactly when concatenated. | **Authored split:** not attributed to BPE, WordPiece, a specific vocabulary or an actual model. The third string starts with one space. Four is the count in this supplied illustration only. |
| `1`, `2`, `3`, `4` beneath token boxes | Positions in that sequence. | Exact ordinal labels, not vocabulary identifiers, probabilities or word counts. |
| `Illustrative splits; real splits depend on the tokenizer.` / `Numbers show positions, not vocabulary token IDs.` | Token identities and boundaries are model/tokenizer-dependent. | [SUBWORD], [BERT] for examples of differing subword approaches; explicit qualification of the invented split. |
| `Context: a shared token budget`, `Toy capacity: 8 tokens` | A bounded context can be visualized as a token budget. | [ATTN], [GPT3], finite model input sequences/context lengths. **Simplified:** eight is wholly invented for the diagram; no contemporary model limit is asserted. |
| `Instructions + history + documents + prompt` | Depending on the application, the input context may combine these types of content. | General prompt/conditioning construction; [INSTRUCT] for instructions/dialogue-style prompts; [RAG] for retrieved context. Not a claim that every system includes all four or retains all history. |
| Six teal slots, two amber output slots; labels `Input: 6`, `Output: 2`, `At capacity` | In this exact toy decoder budget, 6 + 2 = 8. | Arithmetic, checked independently. Slot numbers are positions. Output slots represent generated tokens, not free external storage. |
| `Toy budget; input and generated tokens share capacity.` | Ordinary autoregressive decoder context consists of the conditioned input and generated continuation, within the modeled sequence limit. | [ATTN], decoder sequence conditioning; [GPT3], context-window examples. **Simplified:** real APIs may impose additional distinct input/output limits, hidden-token accounting, caches or other policies. This is not provider-specific guidance. |
| `Simplified; overflow handling depends on the system.` | Exceeding a context limit has no single universal application behavior. | Scope statement. Rejection, truncation, sliding attention, retrieval or summarization are possible system choices; none is silently depicted as inevitable. |
| `Over capacity by N`, `N slots available` in other states | Exact arithmetic on the supplied toy capacity and counts. | `overflow = max(0, input + output − capacity)`. Only capacity slots fit visually; the excess is retained in the numbers, not silently discarded. |

## 7. Evaluation — frames 12 and 13

| On screen | Claim | Basis / simplification |
|---|---|---|
| `Evaluation: tests and human judgment`, `Training data`, `Benchmark`, `Model`, `Human review` | Evaluation can combine task-based measurement and human judgments. | [RN], learning/evaluation; [GBC], chapter 5; [INSTRUCT], model evaluation. **Simplified:** not a full lifecycle or exhaustive evaluation suite. |
| `Keep separate`, `Held-out tests`; no training arrow from the clean test card | Test data intended to estimate generalization should not be used to fit the evaluated model. | [GBC], train/validation/test separation. Repeated test-driven selection can also undermine independence, even without literal pre-training copies; not all such pathways are drawn. |
| Four result marks, three teal and one coral/slashed; `3 / 4 correct` | The authored toy has three successes out of four. | **Fictional data, exactly counted** from `[true,true,false,true]`. Not the performance of any real model or benchmark. Color/mark encodes a binary result only. |
| `Accuracy`, `Usefulness`, `Safety` in human-review card | These are example criteria for human assessment, depending on task and rubric. | [INSTRUCT], human evaluations; [RN], performance measures. They are not a universal rubric or automatic proof of factual accuracy or safety. |
| `Toy score; benchmarks measure specific tasks.` | A task score measures performance under that benchmark's data, metric and protocol, not every capability. | [GBC], evaluation and generalization. No cross-model ranking, statistical significance or general-intelligence score is claimed. |
| `Human judgments add evidence and can carry bias.` | Human evaluation is informative but can vary with raters, rubric, knowledge and preferences. | [INSTRUCT], limitations of annotator preferences and evaluation. No perfect consensus is asserted. |
| `Evaluation: when test data leaks`, `Contamination`; coral dashed path from test set to training; `Leaked tests` | Access to test material during fitting can compromise an independent evaluation. | [GBC] test-set principle; [GPT3] contamination analysis. **Simplified:** shows direct overlap; leakage can be indirect or occur through tuning and selection. |
| `Score at risk`; `Test data in training can inflate measured scores.` | Contamination can make evaluation appear better than true out-of-sample performance. | Same bases. **Can**, not **must**: effects depend on overlap and learning. There is no fabricated numeric increase. |
| `Simplified leakage; no score uplift is assumed.` | The diagram cannot diagnose contamination or quantify its effect. | Explicit scope statement. Underlying toy result marks remain an illustration; the clean numeric result is suppressed in this mode. |

## 8. AI safety basics — frames 14 and 15

| On screen | Claim | Basis / simplification |
|---|---|---|
| `AI safety: three useful lenses` | Alignment, robustness and interpretability are relevant, distinct perspectives for studying safer AI behavior. | [SAFETY], [RN], [GBC]. **Simplified:** not an exhaustive or exclusive taxonomy and not a policy prescription. |
| `Alignment`, `Match intended` / `behavior`; human-to-model icon | A broad aim is to make systems act in accordance with intended goals/constraints rather than merely exploit a proxy objective. | [RN], beneficial AI; [SAFETY], reward hacking/specification concerns; [HC]. **Simplified:** whose intentions, conflicting values and appropriate constraints are substantive problems not settled by this icon. |
| `Robustness`, `Handle changed` / `conditions`; paired input patches | Robustness concerns behavior under changes or perturbations, such as distribution shift or adversarial inputs. | [GBC], regularization/generalization; [ADV]; [SAFETY], distributional shift. Not all changed inputs should have the same output; desired invariances depend on the task. |
| `Interpretability`, `Study internal` / `mechanisms`; magnifier over a node network | Studying representations/computations can help understand how a model works. | [CIRCUITS]; [RN] and [GBC] for model/representation foundations. **Simplified:** inspectable parts do not automatically establish faithful causal explanations, prediction reliability or safety. |
| `Simplified aims; methods and trade-offs vary.` / `No single check establishes safety.` | These are research/evaluation aims with different methods and limitations. | [SAFETY] presents multiple distinct problems; no one diagram or diagnostic resolves all of them. This is not a guarantee or a quantitative risk judgment. |
| `Robustness: testing an input change`, `Original input`, `Changed input`, `Same model`, `Class label` | Comparing outputs of the same model under a controlled input change is one way to investigate sensitivity. | [ADV] for such sensitivity tests. The displayed comparison is a fabricated teaching fixture, not an executed experiment. |
| One cell in a 4×4 patch changes color; top class `A`, bottom class `B` | A hypothetical classifier can have a decision boundary such that an altered input changes its class. | **Authored counterexample**, motivated by [ADV]. Coral makes the changed cell visible; not an assertion that this is imperceptible noise, a real adversarial example or a measured perturbation norm. |
| `Toy failure: a changed input flips the class label.` / `Illustrative outputs; this is not a measured classifier.` | The supplied default labels intentionally demonstrate an undesirable sensitivity assuming the task should preserve its label under that change. | Explicit assumption and simplification. The piece computes no classifier; it reveals supplied labels. A label-changing input that truly changes the correct class would not itself be a failure. |
| `Toy example: both inputs keep the same class label.` in zero-change or same-label custom states | The supplied fixture's labels coincide in that case. | This is not a robustness certification over other inputs. `perturb=0` reuses the first output; positive perturbation selects the supplied second output, not a calibrated continuous prediction. |

## Offline bibliography

Textbook foundations:

- **[RN]** Stuart Russell and Peter Norvig, *Artificial Intelligence: A Modern
  Approach*, 4th edition, 2021. AI history, knowledge representation, learning,
  language, evaluation and beneficial AI. Historical date ranges are summaries,
  not page-specific quotations.
- **[GBC]** Ian Goodfellow, Yoshua Bengio and Aaron Courville, *Deep Learning*,
  MIT Press, 2016. Chapter 5: machine-learning basics; chapter 9: convolutional
  networks; chapter 10: sequence modeling; relevant representation-learning
  and transfer-learning discussions. The 2016 text predates transformers and
  modern RLHF; those claims also require the primary works below.
- **[HC]** Stuart Russell, *Human Compatible: Artificial Intelligence and the
  Problem of Control*, 2019. Broad intended-behavior/control framing. Used for
  conceptual context, not as empirical proof of a safety intervention.

Historical and primary research bases:

- **[DART]** John McCarthy, Marvin Minsky, Nathaniel Rochester and Claude
  Shannon, *A Proposal for the Dartmouth Summer Research Project on Artificial
  Intelligence*, 1955, proposing the summer 1956 project.
- **[ALEX]** Alex Krizhevsky, Ilya Sutskever and Geoffrey Hinton, *ImageNet
  Classification with Deep Convolutional Neural Networks*, NeurIPS, 2012.
- **[ZF]** Matthew Zeiler and Rob Fergus, *Visualizing and Understanding
  Convolutional Networks*, ECCV, 2014.
- **[ATTN]** Ashish Vaswani et al., *Attention Is All You Need*, NeurIPS, 2017.
- **[GPT]** Alec Radford et al., *Improving Language Understanding by
  Generative Pre-Training*, technical report, 2018.
- **[BERT]** Jacob Devlin et al., *BERT: Pre-training of Deep Bidirectional
  Transformers for Language Understanding*, preprint 2018; NAACL 2019.
- **[GPT3]** Tom Brown et al., *Language Models are Few-Shot Learners*,
  NeurIPS, 2020. Scaling examples, autoregressive context and test contamination.
- **[PREF]** Paul Christiano et al., *Deep Reinforcement Learning from Human
  Preferences*, NeurIPS, 2017.
- **[INSTRUCT]** Long Ouyang et al., *Training language models to follow
  instructions with human feedback*, NeurIPS, 2022. Supervised demonstrations,
  reward-model fitting, RL policy optimization and evaluation limitations.
- **[RAG]** Patrick Lewis et al., *Retrieval-Augmented Generation for
  Knowledge-Intensive NLP Tasks*, NeurIPS, 2020.
- **[SUBWORD]** Rico Sennrich, Barry Haddow and Alexandra Birch, *Neural
  Machine Translation of Rare Words with Subword Units*, ACL, 2016. A basis
  for subword tokenization, not the source of the invented `Rain`/`bows` split.
- **[SAFETY]** Dario Amodei et al., *Concrete Problems in AI Safety*, 2016.
- **[ADV]** Ian Goodfellow, Jonathon Shlens and Christian Szegedy, *Explaining
  and Harnessing Adversarial Examples*, ICLR, 2015.
- **[CIRCUITS]** Chris Olah et al., *Zoom In: An Introduction to Circuits*,
  Distill, 2020. A particular mechanistic-interpretability approach, not a
  claim that the field has a single established method or that attention maps
  alone explain decisions.

## Remaining factual and visual review

All built-in strings, numeric examples, symbolic icon meanings, animation
conventions and data limitations are inventoried above. Computation and
manifest checks are recorded separately from facts. Claude should verify the
offline bibliography and historical wording against source texts, inspect the
actual rendered stills and check that simplification notes remain legible.
No unrendered diagram in this pack has artistic or production acceptance yet.
