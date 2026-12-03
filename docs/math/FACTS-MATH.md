# FACTS: Mathematics asset pack

For Claude's review of `scenes/_assets-math.js` and `explain/pieces/math/`. This records the on-screen claims,
their mathematical basis and the limits of their illustrations. No external source was fetched: the brief
explicitly prohibits network access. Textbooks below identify standard subject matter, not verified page
citations or quotations. Algebraic and numerical checks accompany the sources.

## Basis and conventions

- **Algebra:** OpenStax, *Algebra and Trigonometry* / *Algebra and Trigonometry 2e*: real numbers, functions,
  linear/quadratic/exponential/logarithmic functions, trigonometry. Exact edition pagination unverified.
- **Calculus:** OpenStax, *Calculus Volume 1*: limits, derivatives, definite integrals and Riemann sums;
  *Calculus Volume 2*: geometric series where needed. Exact edition pagination unverified.
- **Probability/statistics:** OpenStax, *Introductory Statistics* / *Introductory Statistics 2e*: probability
  rules, discrete random variables, continuous distributions, normal distribution. For the formal law of
  large numbers and exponential-family moments, a standard introductory probability text such as Ross,
  *A First Course in Probability*. No page or edition claim is made.
- **Geometry:** Euclid, *Elements*, Book I, propositions 32 (triangle angle sum) and 47 (Pythagorean theorem),
  plus the elementary rearrangement proof set out below. Circumference/diameter is the standard definition
  of π in Euclidean geometry.
- **Fractions:** OpenStax, *Prealgebra* / *Prealgebra 2e*: fractions, ratios, proportions, percentages.

Colours are teaching conventions from FLAT, not extra data dimensions. Teal/blue distinguish structures;
amber/coral identify an active point, quantity or selected case. Highlights do not change the underlying
numbers. Rounded cards, leaders, glow sizes, entrance easing and presentation speeds are **simplified**.
Their sizes and times do not encode mathematical quantities unless explicitly stated below.

All formulas have their ordinary real-number interpretation. A displayed decimal is rounded to the shown
places; formulas and exact integer strings are authoritative. `≈` marks deliberately rounded mathematical
equalities. Currency totals use conventional rounded display amounts, computed without per-period rounding.
Finite screen coordinates, sampled curves, and pixel strokes necessarily approximate ideal real geometry.

## Number sets and number line — frames 0–1

| On screen | Claim / basis | Simplification or limit |
|---|---|---|
| “Natural ⊂ integer ⊂ rational ⊂ real”; nested regions | With N={0,1,2,…} by default, N is a proper subset of Z, Z of Q, Q of R. Algebra's real-number classification. | Region area is **not cardinality, density, probability or scale**. Only four sets form the nesting chain. |
| “Rational: a/b, b ≠ 0”; “a and b are integers”; 1/2, −3/4 | Q consists of integer ratios with nonzero denominator. Both examples are rational nonintegers. | Not every rational is displayed. |
| Integers …, −2, −1; natural 0,1,2,… | Negative whole numbers are in Z; the displayed natural sequence is included in Z. | Some conventions start N at 1; `includeZero:false` changes the sequence and visible convention note. |
| “Irrational”, √2, π, “Real, but not a/b” | R\Q is the irrational set, disjoint from Q. √2 and π are irrational. Together Q and R\Q exhaust R. | The irrational region is **outside Q but inside R**, not another nested layer. |
| Number line: −1, 1/2, √2, π; equal differences/equal distances | Real numbers correspond to points of a line; affine mapping preserves differences. √2≈1.41421356; π≈3.14159265. | Exact symbols, approximate screen positions. A finite window is shown; arrows imply continuation. The positions are not equally spaced. |

No claim about complex numbers, set cardinalities, or a total ordering of complex numbers is made.

## Functions, slope and area — frames 2–3

| Label / visual | Exact basis | Simplification or limit |
|---|---|---|
| Linear: y=x+1 | Constant derivative 1; y-intercept 1. | A finite segment of the graph. |
| Quadratic: y=x² | Parabola with vertex (0,0), derivative 2x. | View is bounded. |
| Exponential: y=2ˣ | Base 2 exponential; multiplying by 2 when x increases by 1; derivative ln(2)2ˣ. | No claim that all exponential functions have base 2. |
| Logarithmic: y=ln x; x>0 only | Natural logarithm, derivative 1/x for x>0, vertical asymptote at x=0. | Undefined samples at x≤0 are omitted; the finite viewport clips the lower tail. No point is plotted at x=0. |
| Sine: y=sin x; radians | Period 2π, range [−1,1], derivative cos x with x in radians. | Only roughly one period is visible. Gallery tick numbers −3 and 3 are not labelled as ±π. |
| “Separate axes”, “Axis scales differ” | Each gallery chart has its own explicitly numbered ranges. | Apparent slope cannot be compared between charts without accounting for scale. |
| “Slope”, “rise / run”, m≈1 at x=1 | For y=x+1, Δy/Δx=1; the rise/run triangle uses data coordinates, not pixels. For another preset the line uses its analytic local derivative. | A tangent's visual angle depends on the axis scaling; steepness is a visual analogy. |
| “Shaded area = 4 on [0,2]” | ∫₀²(x+1)dx=[x²/2+x]₀²=4 square coordinate units. | Filled region is bounded by x=0, x=2, y=0 and the curve. General functionGraph shading is a drawing, not an integral calculation. |

Curves are sampled **polylines**, not freehand splines. Generic custom functions must supply their own
accurate formula/domain/derivative descriptions. Those caller-supplied claims are outside this facts record.
The moving amber graph marker always lies at (x,f(x)); its eight-second cycle is a presentation choice,
not a physical speed, extra function variable or probability. It is disabled in the slope/area review frame.

## Growth — frames 4–7

| On screen | Claim / derivation | Simplification or limit |
|---|---|---|
| Same start; adding versus multiplying | Default linear L(n)=1+n, exponential E(n)=2ⁿ. At n=8: L=9, E=256. Algebraic arithmetic/geometric growth. | Chart uses a linear vertical axis. Smooth curves are real-valued extensions between integer steps. |
| “+1 each step”, “×2 each step” | Recurrences L(n+1)=L(n)+1, E(n+1)=2E(n). | Comparisons are for these rules; it does not say exponential always exceeds every line for all n. |
| Chessboard square n: 2ⁿ⁻¹ grains | First square has one grain; each next square doubles. At n=8: 128 grains on the square. | Filled-cell rice icons mark order, **not grain count, volume or physical pile height**. |
| Total through n: 2ⁿ−1 | Geometric series 1+2+…+2ⁿ⁻¹=(2ⁿ−1)/(2−1). At n=8: 255. | The chessboard story is a mathematical construction; no historical origin claim. |
| Square 64 and total | On square 64: **9,223,372,036,854,775,808**. Total: **18,446,744,073,709,551,615**. | Stored/calculated as BigInt and displayed as strings. They exceed the exact integer range of ordinary JS Number. No rounded Number is used for these labels. |
| “Interest earns interest”; $100 at 10% per period | Compound A(n)=100(1.1)ⁿ. At n=5, exact model amount 161.051; displayed **$161.05**. | Constant hypothetical per-period rate; no fees, taxes, payments or rounding after each period. No investment forecast or advice. |
| “Simple interest”, $150 after 5 periods | S(n)=100(1+.1n); S(5)=150. | Both begin at $100 at n=0. Noninteger curve points interpolate these formulas; they are not additional posting events. |

For other supported parameters, the formulas become L(n)=A+kn, E(n)=Arⁿ, compound P(1+i)ⁿ and simple
P(1+in). The labels use the supplied values; graph geometry uses unrounded values.

## Geometry — frames 8–12

| On screen | Claim / basis | Simplification or limit |
|---|---|---|
| Right triangles, legs a=3,b=4; c=√(a²+b²) | Default right triangles have c=5. The first packing places right-angle corners at the corners of a square of side a+b. | Dimensionless coordinate units; not drawn as a measured real object. |
| Four triangles surround c² | Central vertices are (a,0),(a+b,a),(b,a+b),(0,b). Adjacent side vectors (b,a) and (−a,b) have dot product 0 and squared length a²+b². Thus the hole is a square of side c. | Border strokes have finite thickness; the mathematical partition uses the exact paths. |
| Same outer area (a+b)²; c²=a²+b² | Move the identical four right triangles into two rectangular pairs. Remaining squares have sides a and b. Subtract equal triangle area 4(ab/2) from the equal outer areas. Default outer area 49, triangles total 24, leftover 25=9+16. | Triangles rotate and translate rigidly. **Intermediate positions may overlap and are not tilings or area decompositions.** Only u=0 and u=1 establish the two layouts. |
| A triangle's angles make a straight angle; α+β+γ=180° | Euclidean interior-angle theorem (Elements I.32). Wedges are calculated from actual edge directions; rotating/translating a wedge preserves its angle. | Copies move while the original wedges remain for comparison. Degree labels rounded to 0.1°; the unrounded angles sum to π. Not a theorem for spherical triangles. |
| π=C/d; C=πd; π≈3.14159 | Standard Euclidean circumference/diameter ratio. Default d=1 gives C≈3.1416. Radius on screen r=135, so d=270 px and C=270π px. | Changing displayed d changes coordinate units, not screen circle size. |
| Circle trace and a straight length, marks 0d,1d,2d,3d | At progress u, traced arc length is 2πru and straight trace length is 2πru. One turn therefore ends slightly beyond 3d. | **Matching lengths**, not a claim that the displayed motion is physical rolling/unwrapping. Rounded stroke caps are visual styling. |

The Pythagorean check independently tests side lengths, triangle areas, the central square area, and dense
sample points in both endpoint tilings, including non-3-4 choices. These checks do not replace visual review.

## Probability — frames 13–16

| On screen | Claim / basis | Simplification or limit |
|---|---|---|
| Two fair independent dice; 36 ordered pairs | Six equally likely outcomes per die, joint probability (1/6)(1/6)=1/36. Ordered pairs distinguish (2,5) from (5,2). | Ideal independent fair dice with labels 1..6, no physical rolling simulation. |
| Sums 2–12, bar counts | Counts in order: **1,2,3,4,5,6,5,4,3,2,1**, totaling 36. Each grid cell displays row+column. | Bars represent **counts of equally likely pairs**, not observed frequencies. |
| P(sum=7)=6/36=1/6, most likely sum | Six pairs: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1). All other counts are smaller. | For sides=s in the supported variant, denominator is s² and the maximum is at s+1. |
| Coin tree H/T; multiply along a path | For independent flips with P(H)=p, HH=p², HT=p(1−p), TH=(1−p)p, TT=(1−p)². The four sum to 1. | Two flips, same fixed p on each. Branch geometry is schematic. |
| Fair coins, each path 1/4 | At p=.5, all four paths have probability 1/4. | Fairness is an explicit default assumption, not established from a simulation. |
| Running heads/flips; target 50% | Prefix proportion is total heads/n. For independent identically distributed Bernoulli(p) trials, the proportion converges to p almost surely; probability of a fixed error tolerance decreases toward zero. | **One deterministic seeded pseudorandom illustration is not a proof of the law or a prediction of every path. Error need not decrease at every step.** |
| First 32 flips: 17 heads, 53.1%; 1000 flips: 487 heads, 48.7% | Direct counts of the FLAT.rng seed-19 sequence; the first 32 flips of the longer run are identical. Exact first proportion: 17/32=.53125; longer: 487/1000=.487. | These are simulated counts. Row shows only the first 12 outcomes; graph uses every prefix. **The two review frames have different horizontal scales**, printed on their axes. |

No gambler's-fallacy claim: a preceding run of tails does not raise the next head probability in this model.

## Distributions — frames 17–20

| On screen | Claim / basis | Simplification or limit |
|---|---|---|
| Normal curve; μ=mean, σ=standard deviation; density, probability is area | f(x)=exp(−(x−μ)²/(2σ²))/(σ√(2π)), σ>0. Continuous probability on an interval is its density integral. | This is a theoretical curve, not fitted observations. A density height is not a point probability. |
| Symmetric; mean=median | Normal distribution is symmetric about μ, which is also its mode and median. | The label refers to the normal distribution, not every distribution. |
| Within ±1σ, ±2σ, ±3σ; ≈68%, ≈95%, ≈99.7% | Full-normal probabilities: .6826894921, .9544997361, .9973002039; detailed labels 68.27%,95.45%,99.73%. Standardization z=(x−μ)/σ yields the same percentages for any μ,σ. | **68–95–99.7 is approximate and specifically for normal distributions.** The plot ends at ±4σ; percentages are not renormalized to that view. |
| Right-skewed example, mean 1, median≈.693 | Exponential density f(x)=e^(−x/s)/s on x≥0. Mean s; median s ln2; mode 0. Default s=1. So mean > median, toward the right tail. | An explicitly chosen family. “Nearer the tail” means farther in the tail direction, not distance to an infinite endpoint. Not a theorem covering every notion of positive skewness. |
| Left-skewed reflected example, mean −1, median≈−.693 | Reflection X→−X reverses mean/median signs and tail direction; reflected density e^(x/s)/s for x≤0. | Mean < median for this family. Reflection is a mathematical example, not empirical data. |
| “Tail continues beyond this view”; statistics use full distribution | View is [0,6s] or [−6s,0]. Exponential omitted tail probability is e⁻⁶≈.00247875. | Full means/medians are used, **not truncated-distribution statistics**. |

The normal interval percentages are independently numerically integrated in the check script; the displayed
values are conventional rounded forms of those integrals.

## Calculus intuition — frames 21–24

| On screen | Claim / derivation | Simplification or limit |
|---|---|---|
| Secant slope [f(x+h)−f(x)]/h | Difference quotient for nonzero h. For f(x)=x² at x=1, it simplifies to 2+h. At h=1.6, slope=3.6; second point (2.6,6.76). | The amber line is a secant; blue reference is the tangent. Coordinates are clipped to the fixed view. |
| Secant becomes tangent; f′(1)≈2 | lim(h→0)(2+h)=2. At h=0, code uses the analytic derivative, never the undefined quotient 0/0. | A finite animation illustrates a limit; it does not perform infinitely many steps. Numeric labels use approximate marks to cover rounded nondefault values. |
| Other derivative presets | x+1→1, x²→2x, 2ˣ→ln(2)2ˣ, ln x→1/x (x>0), sin x→cos x (radians). | Domain violations show “Point outside domain”; unsupported kinds fall back to quadratic. |
| Rectangle sum Σ f(sample) Δx | Equal partitions Δx=(b−a)/n; samples at left/right/midpoint according to option. Signed rectangle contribution f(sample)Δx. | No widths/heights are rounded in the calculation. For positive integrands, signed integral is ordinary area. |
| x² on [0,2], four left rectangles; sum≈1.75 | Width .5, heights 0,.25,1,2.25; sum=.5(0+.25+1+2.25)=1.75. | A zero-height rectangle is still a partition cell although it has no visible fill. |
| 64 left rectangles; sum≈2.6045; integral≈2.6667 | Exact sum is **2.6044921875**. ∫₀²x²dx=[x³/3]₀²=8/3. | Left sums underestimate this increasing positive function; this inequality is **not asserted for all functions**. |
| More rectangles approach the integral | Continuous functions on closed bounded intervals are Riemann integrable; equal-mesh left/right/midpoint sums converge as n→∞. | Implemented n≤128 (default animation 4..64), not infinity. There is still approximation error at the end. |
| Below-axis contributions are negative | Signed integral subtracts negative-side area. Other exact primitives: x+1→x²/2+x, sin x→−cos x. | No claim that positive and negative geometric areas should be added for this signed integral. |

## Fractions and percentages — frames 25–26

| On screen | Claim / derivation | Simplification or limit |
|---|---|---|
| Equal parts; pie sectors and bar cells | Each sector has angle 2π/d and equal radius, so area share 1/d. Bar cells have equal widths and heights. n selected parts show n/d. | Pie/bar are two models of the same whole. Small borders/gaps separate cells; they are **not extra parts of the whole**. |
| 3/4=.75=75% | Definition percent = 100×fraction. | Supported fractions are proper nonnegative fractions, including 0 and 1; no mixed/negative numbers. |
| 75% of 80=60 | (3/4)×80=60. The percentage always refers to the stated base 80. | No implied percent-change or percentage-point comparison. |
| Teal:2, blue:3; teal:blue=2:3 | Part-to-part ratio compares teal count to blue count. | Equal-sized unit blocks; colour names are conventions. |
| Teal/total=2/5≈40%; whole has 5 parts | Part-to-whole denominator is 2+3=5; 2/5=.4=40% exactly. `≈` is conservative formatting shared with nonterminating ratio variants. | **2:3 does not mean teal is 2/3 of the whole.** |
| Other supported fractions and ratios | Fraction n/d; percentage 100n/d; part of whole W is Wn/d. Two-part ratio a:b gives first share a/(a+b). | Rounded decimal values are marked approximate. Presentation colours can change under highlighting, without changing the selected share. |

## Verification limits

The latest nonvisual result is in `assets/math/checks.json`; retained font-metric reports distinguish the first
two caption-overflow findings from the corrected pass. No footage was produced or watched. Canvas rendering,
fallback mathematical glyphs, visual grouping, leaders, legibility at reduced output sizes, and motion quality
are **UNVERIFIED** until Claude's rendering and review. Technical checks are not artistic acceptance.
