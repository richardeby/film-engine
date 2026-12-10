# FACTS: AI part 3 asset pack

Six reusable diagrams: on-screen claims, exact toy calculations, sources and simplifications.

## Bibliographic basis

- [M13] Tomas Mikolov, Kai Chen, Greg Corrado and Jeffrey Dean. Efficient Estimation of Word Representations in Vector Space. 2013, arXiv:1301.3781.
- [GBC] Ian Goodfellow, Yoshua Bengio and Aaron Courville. Deep Learning. MIT Press, 2016. Chapters 4 (numerical computation), 6 (feedforward networks), 8 (optimization), 12 and 15 (representations).
- [RHW] David E. Rumelhart, Geoffrey E. Hinton and Ronald J. Williams. Learning representations by back-propagating errors. Nature 323, 533-536, 1986. DOI: 10.1038/323533a0.
- [HVD] Geoffrey Hinton, Oriol Vinyals and Jeff Dean. Distilling the Knowledge in a Neural Network. 2015, arXiv:1503.02531. Temperature-scaled softmax; used here only for the distribution formula.
- [REACT] Shunyu Yao et al. ReAct: Synergizing Reasoning and Acting in Language Models. ICLR, 2023, arXiv:2210.03629.
- [RN] Stuart Russell and Peter Norvig. Artificial Intelligence: A Modern Approach. Fourth edition, Pearson, 2021. Intelligent agents and their interaction with environments.
- [OWASP] OWASP. Top 10 for Large Language Model Applications, 2025 edition. LLM01:2025 Prompt Injection and LLM06:2025 Excessive Agency. Layered mitigations and human approval for high-impact actions.
- [G23] Kai Greshake et al. Not what you've signed up for: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection. ACM Workshop on Artificial Intelligence and Security (AISec), 2023, arXiv:2302.12173.

## General visual conventions

| On screen / behavior | Meaning and limit |
|---|---|
| Navy, teal and blue; amber flow; coral emphasis | Night lab palette inherited from FLAT.C. Colours identify structures or attention; they are not measured confidence, physical light or dimensions. |
| Animation, arrows and small examples | Deterministic presentation motion from p and t; not real computation speed or measured model output. Each specific simplification below is an authored application of the cited conceptual basis. |
| Labels and framing | Design frame 1280 x 720; text is at least 36 design pixels. labels:false hides headings and detached explanatory notes; depicted words, numbers and node names remain. |

## What are embeddings in AI?

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| F001 | The drawing places words on a map and highlights the nearest neighbours of a query. | [M13], [GBC]; authored drawing scope. |
| F002 | An embedding represents something, such as a word, as a list of numbers called a vector. | [M13], [GBC]. Toy examples are authored, not source measurements. |
| F003 | A learned word embedding can place words used in similar contexts near one another, so nearby points often have related meanings. | [M13], [GBC]. Toy examples are authored, not source measurements. |
| F004 | The clusters here group animals, fruit and vehicles to make that relationship visible. | [M13], [GBC]. Toy examples are authored, not source measurements. |
| F005 | The query marked pet sits near cat and dog in this invented map. | [M13], [GBC]. Toy examples are authored, not source measurements. |
| F006 | The highlighted links select the two closest points using straight-line distance in the drawing. | [M13], [GBC]. Toy examples are authored, not source measurements. |
| F007 | Searching for nearby vectors is a way to retrieve related items, although the distance measure and the learned representation affect what counts as similar. | [M13], [GBC]. Toy examples are authored, not source measurements. |
| F008 | This drawing simplifies embeddings into two dimensions, with invented positions rather than results from a trained model. | [M13], [GBC]. Explicit drawing simplification. |
| F009 | Real embeddings can have hundreds or thousands of dimensions, and projecting them onto a flat map can change apparent distances and neighbours. | [M13], [GBC]. Explicit drawing simplification. |
| F010 | The colours identify groups; they are not extra dimensions or confidence scores. | [M13], [GBC]. Explicit drawing simplification. |
| F011 | Two-dimensional clusters, query and links: Cat and dog are the two Euclidean nearest neighbours of pet at (370,205); all coordinates are authored teaching data. | Simplification; [M13], [GBC] motivate the representation, not these coordinates. |

## What is gradient descent?

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| F012 | The drawing compares downhill steps at three learning rates on the same loss curve. | [GBC]; authored drawing scope. |
| F013 | Gradient descent adjusts a model parameter to try to reduce a loss, a number that measures how poorly the model is doing. | [GBC]. Toy examples are authored, not source measurements. |
| F014 | The slope tells us which direction increases the loss locally. | [GBC]. Toy examples are authored, not source measurements. |
| F015 | Subtracting the slope multiplied by a learning rate takes a step in the opposite direction. | [GBC]. Toy examples are authored, not source measurements. |
| F016 | All three panels start at the same point on the same invented loss curve. | [GBC]. Toy examples are authored, not source measurements. |
| F017 | The small learning rate moves slowly, while the steady rate approaches the bottom of the nearby basin. | [GBC]. Toy examples are authored, not source measurements. |
| F018 | The larger rate crosses that bottom and initially increases the loss, showing that a finite step can overshoot even when its direction follows the slope. | [GBC]. Toy examples are authored, not source measurements. |
| F019 | This drawing simplifies training to one adjustable number and a fixed curve, rather than a network with many changing parameters. | [GBC]. Explicit drawing simplification. |
| F020 | The right basin has a local minimum, but the left basin is lower, so settling does not establish the best possible answer. | [GBC]. Explicit drawing simplification. |
| F021 | The speed of the animation is illustrative, not training time. | [GBC]. Explicit drawing simplification. |
| F022 | Curve and update rule: Loss = x^4 - 2*x^2 + 0.4*x + 1.4; slope = 4*x^3 - 4*x + 0.4; x starts at 1.3. Rates are 0.10, 0.015 and 0.28; each update subtracts rate times slope. | Authored exact example of [GBC] gradient descent; 12 updates, no clipping or fitted trajectory. |
| F023 | Slope ticks and arrows: A short tangent marks the current slope; connecting arrows join discrete parameter updates and are not a continuous optimization path. | Simplification of [GBC] discrete gradient descent. |

## What is backpropagation?

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| F024 | The drawing follows a forward calculation, backward gradients and one update of two weights. | [RHW], [GBC]; authored drawing scope. |
| F025 | Backpropagation calculates how a network's loss changes when its weights change. | [RHW], [GBC]. Toy examples are authored, not source measurements. |
| F026 | First, a forward pass multiplies the input by the weights along the path to produce an output. | [RHW], [GBC]. Toy examples are authored, not source measurements. |
| F027 | Here the input is one, the weights are 0.5 and 0.8, and the output is 0.4 against a target of zero. | [RHW], [GBC]. Toy examples are authored, not source measurements. |
| F028 | The loss is half the squared error, so its derivative with respect to the output is 0.4. | [RHW], [GBC]. Toy examples are authored, not source measurements. |
| F029 | Working backwards multiplies this derivative by each local derivative, applying the chain rule. | [RHW], [GBC]. Toy examples are authored, not source measurements. |
| F030 | The weight gradients are 0.32 and 0.20; subtracting one tenth of each gradient changes the weights to 0.468 and 0.780. | [RHW], [GBC]. Toy examples are authored, not source measurements. |
| F031 | This drawing simplifies a network to one linear path without biases, and its forward values stay fixed while one update is explained. | [RHW], [GBC]. Explicit drawing simplification. |
| F032 | Larger networks also include derivatives of their activation functions and add gradient contributions where paths branch. | [RHW], [GBC]. Explicit drawing simplification. |
| F033 | Backpropagation computes the gradients; the separate optimization step uses them to adjust the weights. | [RHW], [GBC]. Explicit drawing simplification. |
| F034 | Exact scalar example: h = w1*x; y = w2*h; target = 0; L = (y-target)^2/2. At x=1, w1=.5, w2=.8: h=.5, y=.4, L=.08; dL/dw1=.4*.8*1=.32 and dL/dw2=.4*.5=.20. | Exact authored calculation using [RHW], [GBC]; both gradients use the pre-update weights. |
| F035 | Backward labels: The backward chain shows dL/dy=.4, dL/dh=.4*.8=.32, and dL/dx=.32*.5=.16; the w1 gradient instead multiplies dL/dh by x=1. | [GBC] chain rule; these are different partial derivatives, not interchangeable. |

## What is temperature in AI?

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| F036 | The drawing compares next-word probabilities and sampled choices at three temperatures. | [HVD], [GBC]; authored drawing scope. |
| F037 | Temperature changes how a model's scores become probabilities for the next token, which may be a word or part of a word. | [HVD], [GBC]. Toy examples are authored, not source measurements. |
| F038 | For a positive temperature, the scores are divided by that temperature before the softmax calculation turns them into probabilities. | [HVD], [GBC]. Toy examples are authored, not source measurements. |
| F039 | The three panels use identical scores for the invented candidates mat, bed and moon. | [HVD], [GBC]. Toy examples are authored, not source measurements. |
| F040 | A low temperature concentrates more probability on the highest-scoring candidate, while a higher temperature makes the distribution flatter. | [HVD], [GBC]. Toy examples are authored, not source measurements. |
| F041 | Sampling then chooses a candidate using those probabilities; the tallest bar is not a guaranteed choice at a positive temperature. | [HVD], [GBC]. Toy examples are authored, not source measurements. |
| F042 | Changing temperature does not itself check whether a continuation is true or useful. | [HVD], [GBC]. Toy examples are authored, not source measurements. |
| F043 | This drawing simplifies generation to one prompt and three candidate words, with made-up scores rather than measurements from a language model. | [HVD], [GBC]. Explicit drawing simplification. |
| F044 | The percentages are rounded for display, and the dots show repeatable illustrative samples. | [HVD], [GBC]. Explicit drawing simplification. |
| F045 | Real systems use much larger token vocabularies and may apply additional sampling filters. | [HVD], [GBC]. Explicit drawing simplification. |
| F046 | Probability bars: The complete toy vocabulary is mat, bed, moon with scores 2,1,0; probabilities are exp((score-2)/T) divided by their sum at T=.4,1,2. | Exact softmax from [HVD], [GBC]; the subtracted maximum preserves probabilities. |
| F047 | Sampling dots: Every two illustration seconds, a seeded uniform quantile is mapped through each probability distribution; all three share that quantile for comparison. | Authored deterministic illustration of categorical sampling [GBC]; no top-k or top-p filters are applied. |

## How do AI agents work?

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| F048 | The drawing follows a goal through model choices, approved tool calls, observations and a stopping point. | [REACT], [RN], [OWASP]; authored drawing scope. |
| F049 | An AI agent can use a model to choose actions while working towards a goal. | [REACT], [RN], [OWASP]. Toy examples are authored, not source measurements. |
| F050 | In this loop, the model chooses a next step and can request a tool such as search, a calculator or code execution. | [REACT], [RN], [OWASP]. Toy examples are authored, not source measurements. |
| F051 | The tool returns an observation that becomes input for the next decision. | [REACT], [RN], [OWASP]. Toy examples are authored, not source measurements. |
| F052 | A tool request is not permission to do anything the model proposes. | [REACT], [RN], [OWASP]. Toy examples are authored, not source measurements. |
| F053 | The approval gate shown here requires a person to approve risky actions before the tool executes them. | [REACT], [RN], [OWASP]. Toy examples are authored, not source measurements. |
| F054 | Limiting the tools and permissions available reduces what an incorrect or manipulated decision can do, although it does not guarantee a safe outcome. | [REACT], [RN], [OWASP]. Toy examples are authored, not source measurements. |
| F055 | This drawing simplifies an agent into a two-step example, with a visible counter rather than a live model or real tool calls. | [REACT], [RN], [OWASP]. Explicit drawing simplification. |
| F056 | A loop can stop when the task is complete, when it reaches a configured limit, or when required permission is denied. | [REACT], [RN], [OWASP]. Explicit drawing simplification. |
| F057 | The final box represents an answer or a report that the task stopped. | [REACT], [RN], [OWASP]. Explicit drawing simplification. |
| F058 | Two-step loop: The example depicts two permitted tool calls; the model, approval gate, tool and observation are emphasized in order, then stop/answer. | Authored bounded illustration based on [REACT], [RN]; not a claim that all agents use two steps. |
| F059 | Approval and stopping: Risky actions require approval; if approval is denied, execution must not proceed. The illustrated successful path assumes approval; denied and failed branches are described but not animated. | [OWASP] mitigation principles; explicit simplification. |

## What is prompt injection?

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| F060 | The drawing shows direct and indirect instructions trying to redirect an assistant, with several layers of defence. | [OWASP], [G23]; authored drawing scope. |
| F061 | Prompt injection is an attempt to redirect a language-model application through instructions supplied by an attacker. | [OWASP], [G23]. Toy examples are authored, not source measurements. |
| F062 | A direct injection places those instructions in a message sent to the model. | [OWASP], [G23]. Toy examples are authored, not source measurements. |
| F063 | An indirect injection puts them in material the assistant reads, such as an email or a web page that appears to be ordinary task data. | [OWASP], [G23]. Toy examples are authored, not source measurements. |
| F064 | The drawing brings instructions and outside data into the same model context, where their different authority can be confused. | [OWASP], [G23]. Toy examples are authored, not source measurements. |
| F065 | An instruction hidden in retrieved text does not become trustworthy just because the assistant has read it. | [OWASP], [G23]. Toy examples are authored, not source measurements. |
| F066 | Separate trust levels, limited tool permissions and human approval for risky actions provide different layers of defence. | [OWASP], [G23]. Toy examples are authored, not source measurements. |
| F067 | This drawing simplifies an attack to two short quoted examples and three defence layers, rather than a working exploit. | [OWASP], [G23]. Explicit drawing simplification. |
| F068 | The arrows show how untrusted text reaches the assistant, not proof that an attack succeeds. | [OWASP], [G23]. Explicit drawing simplification. |
| F069 | No layer is perfect, and the diagram does not claim that combining them eliminates prompt injection. | [OWASP], [G23]. Explicit drawing simplification. |
| F070 | Quoted malicious orders: The displayed orders to ignore instructions and reveal private data are invented examples of attacker intent; neither is executed. | Simplification based on [OWASP], [G23]. |
| F071 | Three defence boxes: Trust separation, least privilege and human approval act at different boundaries and are not shown as an impenetrable filter. | [OWASP], [G23]; defence in depth reduces exposure without a perfect guarantee. |

