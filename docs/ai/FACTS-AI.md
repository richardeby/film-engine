# FACTS: AI explainer assets

For Claude's review. `scenes/_assets-ai.js` selects sixteen stills; reusable code
is in `explain/pieces/ai/`. This is an asset pack, not narration or a claim about
a particular commercial model. Each row records the visible label/shape/motion,
its intended claim, its basis, and its deliberate simplifications.

This task was offline as required. The bibliographic references below are
textbook/research pointers from established knowledge; source texts were **not
retrieved or freshly checked** during this task. No page-number quotations or
claims of a new literature audit are made. Equations and toy numerical claims
were independently checked against the implementation with local calculations.

## General conventions and reference key

- **Colors are conventions:** navy ground, teal/blue structure, amber signal,
  coral emphasis, light text. They are not physical colors of AI computations.
- **Simplified time:** sparks, rolling balls, eased paths, flashing nodes, and
  sequential highlights teach relationships; they are not measured processor
  timing, electrical energy, biological signals, or a training speed forecast.
- **Simplified scale:** tiny networks, vocabularies, grids, and image plates are
  examples. None of their counts is asserted to be a typical production size.
- **Synthetic data:** all default numbers are deterministic toy inputs or actual
  calculations on those inputs. None is an observed result from a deployed model.
- **Presentation:** headings such as “A neural network” and “Which token comes
  next?” name the diagram's subject. Axis names and S/G identify variables or
  locations, not new empirical claims. All default visible text is covered below.
- Labels can be disabled for composition. Doing so removes the qualifications as
  well; an author must preserve those qualifications in the final teaching work.

| Key | Basis |
|---|---|
| DL | Goodfellow, Bengio & Courville, *Deep Learning* (MIT Press, 2016): machine-learning basics; deep feed-forward networks; optimization; representation learning. |
| PRML | Bishop, *Pattern Recognition and Machine Learning* (Springer, 2006): polynomial curve fitting, model complexity, and linear basis-function models. |
| NLP | Goldberg, *Neural Network Methods for Natural Language Processing* (2017): token representations, embeddings, and neural language modeling. |
| BPE | Sennrich, Haddow & Birch, “Neural Machine Translation of Rare Words with Subword Units” (ACL, 2016): subword tokenization. |
| Transformer | Vaswani et al., “Attention Is All You Need” (2017): scaled dot-product attention, causal decoder masking, position-wise feed-forward networks, residual connections and normalization. |
| Attention interpretation | Jain & Wallace, “Attention is not Explanation” (NAACL, 2019): limitations of interpreting attention weights as explanations. The claim here is narrower: these weights alone establish no causal explanation. |
| Diffusion | Prince, *Understanding Deep Learning* (MIT Press, 2023), diffusion-model treatment; Ho, Jain & Abbeel, “Denoising Diffusion Probabilistic Models” (2020), Gaussian forward marginals and learned reverse steps. |
| RL | Sutton & Barto, *Reinforcement Learning: An Introduction*, 2nd ed. (MIT Press, 2018): agent/environment interface, returns, epsilon-greedy control, and one-step Q-learning. |

## Frames 0–1: neural network

| On screen | Claim and basis | Simplification / limit |
|---|---|---|
| “A neural network”; “Input”, “Hidden”, “Output”; 3, 4, and 2 circles with adjacent-layer connections | A small fully connected feed-forward artificial network. Non-input layers apply a weighted affine transform and sigmoid. **DL**, feed-forward networks. | Counts are illustrative; circles are computational units, not biological cells. One hidden layer is shown by default. |
| “Toy sigmoid network • light stages a forward pass” | `a[l+1][j] = sigmoid(sum_i(w[l][j][i]*a[l][i]) + b[l][j])`. The same formula supplies every displayed activation. **DL**. | Spark travel is staged presentation, not time-resolved processor activity. Already computed numbers are printed while light reveals the computation. |
| “Thickness = |weight|”; thicker/thinner edges | Magnitude affects how strongly a source activation enters the destination's preactivation. **DL**, affine layer equation. | Width is an affine visual scale, `1 + 6*abs(w)/maxAbsWeight`, not a physical width. The minimum visible width is 1 px; zero weights are omitted. |
| “Dashed: negative weight • biases included in calculation” | Signed weights can contribute negatively; bias is included. **DL**. | Negative does not mean “bad”, nor is it a biological inhibitory synapse. Bias is not a separate visible input node. |
| “Light = activation”; numbers inside nodes | Input values are [.70,.20,.90]. With the seeded default weights/biases, hidden activations are approximately [.403367,.403661,.629250,.726065], outputs [.601083,.442007]. Exact arithmetic is in `forward()`. | Numbers display two decimals. Warm fill scales with activation after that stage arrives. Sigmoid outputs are not normalized over the two output units and are not automatically class probabilities. |
| Coral selected layer or node, breathing glow | Selected item is being emphasized. | A presentation state only; no mathematical data change. |

Default random values use `FLAT.rng(12)`, with seeded weights in [-1,1] and biases
in [-0.2,0.2]. This seed is an implementation fixture, not scientific evidence.
The tests also check a signed-weight fixture against an independently known
sigmoid result of 0.5.

## Frames 2–3: training and descent

| On screen | Claim and basis | Simplification / limit |
|---|---|---|
| “Training: learn from an answer”; “One example • y = w × x • squared-error loss” | Supervised prediction can be trained against a supplied target. **DL**, supervised learning and optimization. | A scalar linear model on one example, not the network in frames 0–1. Squared loss is one loss choice, not the universal loss for AI. |
| “Predict” → “Compare” → “Measure loss” → “Adjust weights”, then back to prediction | Training uses predictions and targets to compute a loss and update parameters. **DL**. | Comparison is conceptually separate from loss here; in code it is an error subtraction. No data-loading, minibatch, or optimizer state is shown. |
| “y = 0.20”, “target = 1.00”, “loss = 0.320”, “0.20 → 0.34” | At x=1, initial w=.2, target=1: prediction=.2, error=-.8, loss=.5×.8²=.32. Gradient is error×x=-.8; eta=.18 yields next weight .344 (display .34). | The rounding is display-only. Target is an answer from training data, not an independent guarantee of truth. |
| “learning rate = 0.18”; “Use the loss gradient” | `w_next = w - eta*dL/dw`. **DL**, gradient-based optimization. | This is exact scalar differentiation, not an illustration of full backpropagation through layers. |
| “Repeat on training data • validation does not update weights” | Training gradients use training data; a held-out validation loss is evaluated without taking gradient steps on that validation set. **DL**, model selection. | Validation can influence hyperparameter selection and stopping; it is not an untouched final test set. This caption concerns direct weight updates. |
| “Gradient descent”; “Toy convex loss • contours join equal loss”; “weight 1”, “weight 2” | Loss is `L(u,v)=.5*(u²+2v²)`; gradient `[u,2v]`. For a contour level c, ellipse radii are `sqrt(2c)` and `sqrt(c)` in parameter units. **DL**, gradient descent; direct algebra. | This is a top-down contour map, not a measured neural-network landscape or 3D surface. Screen x/y scales differ. |
| “Learning rate = 0.18”; path dots and ball moving toward “Minimum” | Exact discrete updates are `u_next=(1-eta)*u`, `v_next=(1-2eta)*v`, starting at [-3,1.6]. The minimum is [0,0]. The visible contours use c=.2,.5,1,2,3,4.5. | Eased interpolation between updates is not an extra optimization step. The ball has no momentum or inertia; its rotating spoke is decoration. |
| “Loss = …” | Loss is evaluated at the displayed interpolated position, using the same quadratic. | Fractional step positions are presentation interpolation. The trace is only the discrete path. |
| “Ball is a metaphor • updates follow the negative gradient” | The gradient identifies the steepest local increase under the chosen Euclidean coordinates; its negative is the update direction. **DL**. | Deep-network landscapes need not be convex; a ball rolling to this single minimum does not promise a global optimum for arbitrary training. |

The asset restricts eta to [0,.45]. For this quadratic the resulting coordinate
contractions make loss non-increasing. Tests check the recurrence and loss at
eta=0,.18,.45. A larger rate's divergence is outside this asset's scope.

## Frames 4–5: fitting and validation

| On screen | Claim and basis | Simplification / limit |
|---|---|---|
| “Underfitting and overfitting”; “Synthetic samples • three model families” | Capacity relative to data can produce underfitting or overfitting. **PRML** curve fitting; **DL** capacity and generalization. | These are chosen illustrative families on one synthetic regression problem. Complexity alone does not prove overfitting. |
| “Too simple” and a constant fit | The mean of the training targets misses the sine-shaped relation. **PRML**, least squares with a constant basis. | “Too simple” describes this default dataset, not all constant predictors. |
| “About right” and a smooth fit | Least-squares fitting of an intercept and `sin(2*pi*x)` recovers this fixture's underlying relation well. **PRML**, linear basis functions. | The family was deliberately matched to the synthetic generating function. This is not a universal best model. |
| “Too wiggly” and an oscillating interpolant | A degree-at-most-eight polynomial passes through all nine training samples and performs worse on held-out samples. **PRML**, polynomial fitting. | The visualization may clip the curve outside y in [-.1,1.1]; validation scores use the unclipped polynomial. Not every interpolation causes overfitting. |
| Solid teal “Training samples”; hollow blue “Validation samples” | Fitting uses only the solid samples; scores are computed on separate hollow samples. **DL** train/validation separation. | Both sets are synthetic, sparse, and generated from a known function. No final test set is supplied. |
| “Val MSE 0.0366”, “Val MSE 0.0002”, “Val MSE 0.0440” | Mean squared error on the 16 held-out samples is approximately .0366007153, .00018488355, .0439539824. The polynomial training MSE is zero. | Four decimals are displayed so the small nonzero error stays visible. Values are rounded; full values are retained in the check receipt. |
| “Watch the held-out loss”; “Illustrative curves • lower loss is better”; “Loss”, “Training epochs”, 0 and 40 | Evaluation loss measures the chosen predictive error; epochs count passes through training data. **DL**, learning curves. | These two curves are hand-specified illustrative values over integer epochs, not optimization traces from the three fits. Loss units are arbitrary and not labeled as accuracy. |
| Teal “Training” decreases; coral “Validation” first decreases then increases; amber minimum mark | A growing gap with worsening validation loss can suggest overfitting. **DL**, early stopping and generalization. | It is one possible pattern, not a guaranteed trajectory or a diagnosis from every increase. Epoch 19 is this fixture's minimum. No claim that the minimum is an untouched test result. |
| “Rising validation loss can signal overfitting” | The conditional wording reflects the diagnostic limitation above. | Validation noise, distribution changes, or other problems can also affect curves. |

Reproducible fixture: `truth(x)=.5+.27*sin(2*pi*x)`. Training x is i/8 for i=0..8;
noise is [.02,-.06,.07,-.04,.04,-.07,.055,-.03,.035]. Validation x=(i+.4)/16,
i=0..15, with noise `.018*cos(2.3*i)`. The separate history is
`train(e)=.8*exp(-e/8)+.035`,
`validation(e)=.6*exp(-e/8)+.13+.00055*max(0,e-12)^2`.

## Frames 6–7: tokens and embeddings

| On screen | Claim and basis | Simplification / limit |
|---|---|---|
| “Text becomes tokens”; “An illustrative split • tokenizers can split differently” | Text input can be represented as a sequence of discrete tokens, including subword units. **BPE**, **NLP**. | The asset displays supplied strings and is not a tokenizer. The exact split is not attributed to any model. |
| “The playful cat naps.” → `The`, `·play`, `ful`, `·cat`, `·naps`, `.` | The supplied token sequence exactly rejoins the sentence. “playful” is illustrated as two parts. | No vocabulary IDs or token counts of a real tokenizer are asserted. These six strings are just this example. |
| “A token may be a word part”; “Spaces shown as dots • supplied tokens rejoin exactly” | Token boundaries need not equal word boundaries. Spaces are explicitly retained. **BPE**. | Visible dots stand for spaces in this drawing, not an actual tokenizer's prescribed space marker. |
| “Embeddings: nearby meanings”; “Illustrative 2D projection • hand-placed example” | Learned vectors can represent useful semantic relations; a projection can help display a high-dimensional space. **NLP**, **DL** representation learning. | The plotted coordinates are authored, not learned vectors or the output of a fitted dimensionality reduction. Proximity is a metaphor here. |
| Nearby `cat`, `dog`, `kitten`; another group `bus`, `car`, `truck` | Semantically related terms can cluster in an embedding space. **NLP**. | These groups are illustrative only, not measured distances or a claim that all embedding models place them in this order. |
| “projection 1”, “projection 2”; selected-point arrow from origin | Two displayed coordinates specify a vector in the shown plane. | Axes are unnamed projection coordinates, not “animalness” or “vehicle-ness”. Origin choice and display scaling do not establish semantics. |
| “Real embeddings have many dimensions • context can matter” | Typical learned token vectors are high-dimensional; contextual representations vary with surrounding tokens. **NLP**, **Transformer**. | No universal dimensionality is claimed. A static embedding lookup and a contextual hidden representation are different objects; the diagram does not equate them. |

## Frames 8–9: attention and transformer

| On screen | Claim and basis | Simplification / limit |
|---|---|---|
| “Attention: which tokens contribute?”; “Causal • query → key • illustrative weights” | An attention head forms weights for key positions relative to a query; a causal mask excludes later positions. **Transformer**. | This view starts from authored weights, not computed Q/K dot products. No real model was run. Arrow/spark direction is the query-to-key lookup relationship, **not** value-vector transport. |
| The tokens “The animal slept because it was very tired”; “Query: it”; “Strongest: animal” | “it” is the selected query. The largest authored weight is on “animal”, a plausible antecedent in this example. | This is not evidence that a model understood a pronoun, nor a universal attention pattern. The words serve as supplied word-sized tokens, not a claimed real subword split. |
| 10%, 50%, 10%, 10%, 20%, 0%, 0%, 0%; variable-width arrows | Nonnegative normalized attention weights sum to one across the allowed keys. **Transformer**, softmax attention. | Future weights are zero under the causal mask; self-attention includes the query's 20% self-weight although no self-loop is drawn. Wider arrows use `2+10*weight` pixels, an affine visual scale. |
| “Attention weights are not a causal explanation” | A weight map alone does not establish which internal factors caused an output. **Attention interpretation**. | The caveat does not claim attention is useless to inspect or that no causal analysis is possible. This asset has no intervention experiment. |
| “A transformer block”; “One decoder block • causal self-attention” | Decoder-only architectures can compose causal self-attention and position-wise feed-forward sublayers. **Transformer**. | One simplified block; no encoder/cross-attention is included. This is not asserted to be the exact architecture of every transformer. |
| “Token vectors” → “Attention” → plus → “Feed-forward” → plus → “Updated vectors” | Attention combines value information across allowed positions; a feed-forward sublayer transforms each position; sublayer outputs can be added to residual inputs. **Transformer**. | Blocks stand for computations, not literal rectangular devices. No tensor values or latency are computed here. Feed-forward is position-wise, not a second token-mixing attention operation. |
| “Residual paths”; “Add vectors”; two bypasses entering plus circles | Residual connections add a sublayer input to its output with matching dimensionality. **Transformer**; **DL**. | Addition is not concatenation. Normalization placement differs across architectures and is not specified by this drawing. |
| “Simplified • normalization and positional information omitted” | Both are relevant components in actual transformer systems. **Transformer**. | Q/K/V projections, multiple heads, masks inside the block, dropout, and output heads are also omitted. Animation pulses are illustrative only. |

## Frames 10–11: next-token probabilities and temperature

| On screen | Claim and basis | Simplification / limit |
|---|---|---|
| “Which token comes next?”; `Context: “The quiet”`; candidate labels `cat`, `dog`, `bird`, `child`, `robot` | An autoregressive language model can provide a distribution over possible next tokens conditioned on prior context. **NLP**, **DL**. | These five candidates and logits [2,1.2,.4,-.2,-.8] are invented. No claim is made that they are real model predictions for this context. |
| “Temperature 0.50” and “Temperature 1.50” | `p_i = exp(z_i/T) / sum_j exp(z_j/T)`, computed stably by subtracting max(z). **DL**, softmax; direct rescaling identity. | Only positive T is implemented; T is clipped to [.05,5]. The T→0 limiting argmax case is not drawn as exactly zero temperature. |
| Bar lengths and percentages | At T=.5, percentages are approximately [79.4512,16.0409,3.2386,.9754,.2938]; at T=1.5, [43.1754,25.3287,14.8590,9.9603,6.6766]. | Bars use a shared 100% scale. Text rounds to one decimal, so displayed sums can differ from 100% by rounding. These are a complete toy vocabulary, not a partial top-k list. |
| “Sampled: cat” at .5; “Sampled: bird” at 1.5; amber marker | Inverse-CDF categorical sampling uses the same uniform quantile u=.73. It falls in cat's interval at .5 and bird's at 1.5. | A single sample is not a distributional guarantee. Rank order is preserved for fixed logits at positive T. |
| “Toy vocabulary • higher temperature flattens probabilities” | For fixed finite non-equal logits, increasing positive T makes softmax more uniform and raises entropy. Direct algebra; the tests check this fixture. | It does not guarantee novelty, truth, coherence, or quality. Equal logits already yield a uniform distribution. |

## Frames 12–13: diffusion schematic

| On screen | Claim and basis | Simplification / limit |
|---|---|---|
| “Diffusion: from noise to an image”; “Schematic denoising • hand-authored abstract image” | Diffusion generation typically starts from noise and applies a learned reverse process through multiple noise levels. **Diffusion**. | This asset is a simpler storyboard, not that learned process. It reveals a known hand-authored target through different noise levels. |
| Three plates: “Noise”, “Step 4 / 20” or “Step 16 / 20”, “Image”; “Denoising steps” | Different states can illustrate progressive refinement. | Twenty is an illustrative schedule length, not a typical/required inference step count. The clean endpoint is shown alongside the intermediate state for comparison. |
| Random RGB noise becoming palette-colored sun/hills/block (or an optional planet/ring/moon) | Gaussian noise corruption can be written `x = sqrt(alphaBar)*clean + sqrt(1-alphaBar)*epsilon`. **Diffusion**, Gaussian forward-process marginals. | The clean signal is known here; fixed noise is reused across levels. Reversing these marginals is **not** a learned reverse Markov chain or a model sampling trajectory. The authored schedule alpha=(step/steps)^2 is not a cited model schedule. |
| “Not a trained sampler • shown in pixel space” | The limitation is explicit on every labeled plate. Real generation needs learned denoising/score estimates and an appropriate solver or sampler. **Diffusion**. | No training, noise prediction, conditional guidance, latent space, or decoder is implemented. Many image systems diffuse in a latent representation, unlike this diagram. |
| Pixel tiles and color values | A 24×24 centered RGB array is mixed with seeded Gaussian noise; alpha=0 gives noise and alpha=1 gives the authored image. | RGB values are clipped only for display, so the shown noise is not an unclipped Gaussian numeric array. Pixel grids, colors, and geometry are our own code-drawn artwork, not fetched assets. |

No claim of “a real diffusion model implemented” should be attached to this piece.
The stronger implementation would require a model and training/sampling pipeline,
which is outside this offline reusable-asset task.

## Frames 14–15: reinforcement learning

| On screen | Claim and basis | Simplification / limit |
|---|---|---|
| “Reinforcement learning”; “Act, observe the outcome, then act again”; “Agent”, “Environment” | An agent interacts with an environment over time. **RL**, agent/environment interface. | Boxes abstract away the implementation, sensing, and policy representation. |
| Amber “action” agent→environment; teal “next state” and coral “reward” environment→agent | In a fully observed MDP, action A_t leads to next state S_(t+1) and reward R_(t+1). **RL**. | This is the fully observed state case; many applications supply partial observations instead. The separate visual channels do not assert separate real-time transmissions. |
| “The agent seeks expected cumulative reward” | Control aims at expected return over time, often discounted, not merely immediate reward. **RL**. | The loop omits the value/policy update, exploration scheduling, and terminal handling. |
| “Learning in a grid world”; “Toy Q-learning • greedy evaluation after training”; 5×4 grid with two walls | A small deterministic finite MDP demonstrates tabular Q-learning. **RL**, one-step Q-learning. | It is an actual tiny learner, but it does not establish competence outside this environment. |
| “S”, “G”, route, walls, amber agent/ring | Start=[0,3], goal=[4,0], walls=[2,1] and [2,2]. Four actions move one cell cardinally; blocked actions leave the state unchanged. | These are authored environment rules. Lines may revisit cells; they are full rollouts, not assumed simple paths. |
| “Goal: +10”; “Other moves: -1” | The terminal transition earns +10; every other transition, including a blocked action, earns -1. | This is a chosen reward function, not an inherent value of reaching a physical place. |
| “Episode 0 → 180”; “Moves: 12 → 7”; “Return: -1 → 4”; “Goal reached” | Seed 17 yields the displayed greedy evaluations before training and after 180 training episodes. Return is undiscounted reward sum: +10 minus 11 = -1 initially; +10 minus 6 = +4 finally. | Printed return is not the discounted Q-value. Both shown rollouts reach the goal. Seven moves attains the Manhattan lower bound of four right plus three up moves and is feasible around these walls. |
| “Dashed: earlier path • episodes need not improve one by one” | Faint dashed blue is the initial evaluation; solid amber is the later evaluation. Learning/exploration need not improve monotonically each episode. **RL**. | The fixed seed demonstrates improvement, not a universal guarantee. Other grids or hyperparameters can fail within the bounded episode budget. |
| Optional “Step limit reached” | A rollout exhausted `maxSteps` without reaching the terminal goal. | Failure is reported explicitly; no path is repaired or shortened to imply success. |

Implementation basis: zero Q initialization, alpha=.4, gamma=.95, epsilon=.25.
At each transition the update is
`Q(s,a) += alpha * (r + gamma*max_a' Q(s',a') - Q(s,a))`, with the bootstrap term
zero on terminal entry. Exploration is epsilon-greedy. Evaluations are greedy
with seeded tie-breaking and no epsilon exploration. All evaluation rollouts are
saved before/after each episode; drawing only selects from them. The learner is
trained once when creating a model, not advanced by drawing frames.

## Verification boundary

`assets/ai/check-04.json` records passing numerical, API, draw-order, and protected
file checks. Approximate font metrics found no text-bound overflow or text/text
overlap in the sixteen review frames. Neither these checks nor this fact record
constitutes rendered visual acceptance. Actual browser fonts, leader-line
crossings, small-detail readability, animation pacing, and the artistic result
remain **UNVERIFIED** until Claude renders and reviews the showcase.


## Job 87: preference training (`aiPreference`, frames 16-19)

The drawing shows a user asking "My plan is great, right?", an agreeing reply A
and a candid reply B that identifies a risk. Faceless rater marks choose one
reply each. In this toy example more choose A; its reward grows, and the
illustrative next-reply chances shift toward agreement after a training update.
Preference-based training can favor responses that earn favorable judgments.
If those judgments favor affirmation over candor, the training signal can
encourage agreement even when a more useful response would identify a problem.

The six choices, reward-bar length and before/after probabilities are invented
illustrations. They are not observed rater behavior, a survey, or an estimate
of how often any model agrees. The example collapses collecting comparisons,
learning a preference/reward signal and updating a model into one short loop.
The reward bar is qualitative; the probability change is authored, not the
output of an implemented optimizer. Real systems use many examples and may use
different preference-training methods, with additional objectives and checks.
This is one possible mechanism, not a claim that all AI always agrees, that
raters universally prefer agreement, or that a user's current reply retrains a
deployed model immediately. The generic plan and risk are fictional dialogue.

## Job 87: detector errors (`aiDetector`, frames 20-22)

The horizontal axis is "how predictable the text looks to the detector".
Two illustrative score distributions represent human-written and AI-written
texts. They overlap: either source can produce text with similar scores. In
this example a score to the right of the threshold is flagged as AI. The coral
area is human text flagged as AI (false positive); the amber area is AI text
missed (false negative). Raising the threshold reduces the former while
increasing the latter for these fixed distributions; lowering it reverses that
tradeoff. The moving counters are calculated from the shaded distribution areas.

The curves, their separation, the threshold's movement and all percentages are
illustrative. The two curves have equal normalized area; each displayed error
percentage uses its own source class as denominator. No source prevalence,
overall accuracy, or probability of AI authorship given a flag is shown.
The shapes are sampled Gaussian-like curves truncated to a normalized score
range, joined by straight segments; no real text is scored. A single
predictability score is a teaching simplification: detectors can use multiple
learned features and need not define larger scores as greater predictability.
Their results depend on the detector, text and evaluation conditions. A score
or flag alone is not proof of who wrote a document.
