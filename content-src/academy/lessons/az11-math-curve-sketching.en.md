@title Curve sketching
@level Grade 11 · Mathematics · Applications of the derivative
## intro
A computer can plot any graph in a second — but it plots only the window you choose and may hide an asymptote, a tiny dip or a point where the curve bends. A mathematician who **investigates** a function knows its shape before drawing a single point: where it is defined, where it crosses the axes, where it rises and falls, where it turns and how it curves. This full investigation brings together everything in the chapter — limits, derivatives, extrema. In this lesson you will learn the general plan for investigating a function, how to find vertical, horizontal and oblique asymptotes, how the second derivative shows concavity and inflection points, and you will sketch two graphs step by step.
## objectives
- Follow a general plan for investigating a function.
- Find the domain, symmetry and intercepts of a graph.
- Find vertical, horizontal and oblique asymptotes.
- Use f′ for monotonicity and extrema and f″ for concavity and inflection points.
- Summarise the results in a table and sketch the graph.
## explanation
**1. The plan.** A complete investigation of y = f(x) usually follows these steps: **1)** domain; **2)** even, odd or periodic; **3)** intercepts with the axes; **4)** asymptotes and behaviour at the ends of the domain; **5)** first derivative: intervals of increase and decrease, extrema; **6)** second derivative: concavity and inflection points; **7)** a **summary table** and the **sketch**. Not every step is needed for every function, but following the plan prevents missing important features.

**2. Domain, symmetry and intercepts.** The **domain** shows where the graph exists; excluded points often give asymptotes. If f(−x) = f(x), the function is **even** and its graph is symmetric about the y-axis; if f(−x) = −f(x), it is **odd** and symmetric about the origin — then it is enough to study x ≥ 0. A **periodic** function repeats itself. The **y-intercept** is f(0), if 0 is in the domain; the **x-intercepts** are the roots of f(x) = 0. These points and the signs of f between them already show where the graph lies above or below the x-axis.

**3. Asymptotes.** A **vertical asymptote** x = a appears where f(x) → ±∞ as x → a, usually at points where a denominator is 0. A **horizontal asymptote** y = b exists if lim (x→±∞) f(x) = b. An **oblique asymptote** y = kx + b exists if **k = lim (x→∞) f(x)/x** and **b = lim (x→∞) (f(x) − kx)** are finite and k ≠ 0. For example, f(x) = x + 1/x has the vertical asymptote x = 0 and the oblique asymptote **y = x**, because f(x) − x = 1/x → 0. Polynomials have no asymptotes.

**4. First and second derivatives.** The **first derivative** gives the intervals where f increases (f′ > 0) or decreases (f′ < 0) and the points of maximum and minimum. The **second derivative** describes the **bending** of the graph: if **f″ > 0**, the graph is **concave up** (cup-shaped, like y = x²); if **f″ < 0**, it is **concave down** (cap-shaped, like y = −x²). A point where the graph changes from one type of concavity to the other is called an **inflection point**; there f″ = 0 or does not exist, and f″ changes sign.

**5. Example: f(x) = x³ − 3x².** Domain ℝ; neither even nor odd. Intercepts: f(0) = 0; x²(x − 3) = 0 gives x = 0 and x = 3. No asymptotes; f → −∞ as x → −∞ and f → +∞ as x → +∞. f′(x) = 3x² − 6x = 3x(x − 2): **maximum at x = 0, f(0) = 0**, **minimum at x = 2, f(2) = −4**; f increases on (−∞; 0] and [2; +∞) and decreases on [0; 2]. f″(x) = 6x − 6: concave down for x < 1, concave up for x > 1, **inflection point (1; −2)**. Plot these points and join them smoothly.

**6. Example: f(x) = x + 1/x.** Domain x ≠ 0; the function is **odd** (symmetric about the origin); there are no intercepts, since x + 1/x ≠ 0. Asymptotes: **x = 0** (vertical) and **y = x** (oblique). f′(x) = 1 − 1/x² = (x² − 1)/x²: **maximum at x = −1, f = −2**, **minimum at x = 1, f = 2**; f increases on (−∞; −1] and [1; +∞) and decreases on [−1; 0) and (0; 1]. f″(x) = 2/x³: concave down for x < 0, concave up for x > 0, no inflection point (x = 0 is not in the domain). The graph has two branches that approach the asymptotes.
## concepts
- Plan: domain, symmetry, intercepts, asymptotes, f′, f″, table, sketch.
- Even: symmetric about Oy; odd: about the origin.
- Vertical asymptote: f → ±∞ as x → a.
- Horizontal: lim f at ∞; oblique: k = lim f/x, b = lim (f − kx).
- f″ > 0 concave up; f″ < 0 concave down; inflection where f″ changes sign.
- Examples: x³ − 3x² and x + 1/x.
## terms
Investigation of a function (funksiyanın tədqiqi) :: a systematic study of all main properties of a function before drawing its graph.
Vertical asymptote (şaquli asimptot) :: a line x = a near which the function grows without bound.
Oblique asymptote (maili asimptot) :: a line y = kx + b, k ≠ 0, that the graph approaches at infinity.
Concave up (aşağı qabarıq) :: bending like a cup; f″ > 0.
Concave down (yuxarı qabarıq) :: bending like a cap; f″ < 0.
Inflection point (əyilmə nöqtəsi) :: a point where the concavity of the graph changes.
## definitions
Curve sketching :: the investigation of a function by a standard plan — domain, symmetry, intercepts, asymptotes, intervals of monotonicity and extrema from the first derivative, concavity and inflection points from the second derivative — followed by drawing its graph from a summary table of the results.
## steps
1. Find the domain and check symmetry.
2. Find the intercepts with the axes.
3. Find the asymptotes and limits at the ends.
4. Use f′: intervals of monotonicity and extrema.
5. Use f″: concavity and inflection points.
6. Make a table of key points and sketch the graph.
## examples
- f(x) = x³ − 3x²: max (0; 0), min (2; −4), inflection (1; −2).
- f(x) = x + 1/x: asymptotes x = 0 and y = x; min (1; 2), max (−1; −2).
- f(x) = 1/(x − 2): vertical x = 2, horizontal y = 0.
- f(x) = x⁴ − 2x²: even; min at ±1, max at 0.
- f(x) = x³: inflection point (0; 0), no extremum.
## applications
Investigating functions is used to understand models in physics, economics and biology without a computer, to check computer plots for missing features, to analyse dose–response curves in medicine, to study supply and demand curves and to design smooth shapes in engineering and computer graphics.
## formulas
$$ f(−x) = f(x) even ;  f(−x) = −f(x) odd || symmetry
$$ lim (x→a) f(x) = ∞ ⇒ x = a vertical asymptote || vertical
$$ k = lim (x→∞) f(x)/x ;  b = lim (x→∞) (f(x) − kx) || oblique asymptote
$$ f″ > 0 cup ;  f″ < 0 cap || concavity
$$ f″ changes sign at x₀ ⇒ inflection point || inflection
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Basics: the domain; even, odd or periodic; intercepts with the axes. Asymptotes: vertical, x equals a; horizontal, limit at infinity; oblique, y equals kx plus b. First derivative: increasing and decreasing; maxima and minima; a sign chart. Second derivative: f double prime greater than 0, cup; less than 0, cap; inflection points. Example 1: x cubed minus 3x squared; maximum at 0, minimum at 2; inflection at 1. Example 2: x plus 1 over x; odd, asymptote x equals 0; oblique y equals x." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Curve sketching</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Basics</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">domain</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">even, odd, periodic</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">intercepts</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Asymptotes</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">vertical x = a</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">horizontal: lim at ∞</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">oblique y = kx + b</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">f′</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">↑ and ↓</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">max and min</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">sign chart</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">f″</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f″ > 0: cup ∪</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f″ < 0: cap ∩</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">inflection points</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Example 1</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f = x³ − 3x²</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">max 0, min 2</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">inflection x = 1</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Example 2</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f = x + 1/x</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">odd, x = 0</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">oblique y = x</text></svg><figcaption>To sketch a graph, study the domain, symmetry, intercepts and asymptotes, then use f′ for monotonicity and extrema and f″ for concavity, collect the results in a table and draw.</figcaption></figure>
## mistakes
- Skipping the domain and drawing the graph through excluded points.
- Calling an excluded point an inflection point or an extremum.
- Confusing concavity (f″) with monotonicity (f′).
- Forgetting to check oblique asymptotes for rational functions.
- Joining the two branches across a vertical asymptote.
## memorize
- Plan: D, symmetry, intercepts, asymptotes, f′, f″.
- Oblique: k = lim f/x, b = lim (f − kx).
- f″ > 0: ∪; f″ < 0: ∩.
- Inflection: f″ changes sign.
- Odd function: study x ≥ 0 and reflect.
## connections
This lesson builds on **Extrema of a function**, **Increasing and decreasing functions**, **Limit of a function**, **Even, odd and periodic functions** and **Graph transformations**.
## advanced
**Horizontal asymptotes of rational functions.** For P(x)/Q(x): if deg P < deg Q, the asymptote is y = 0; if the degrees are equal, y equals the ratio of leading coefficients; if deg P = deg Q + 1, there is an oblique asymptote, found by polynomial division.

**The graph of f′ and f.** Where the graph of f′ is above the x-axis, f increases; where f′ has a maximum or minimum, f has an inflection point. Reading one graph from the other is a common exam task.
## summary
To investigate a function and sketch its graph, follow a plan: find the domain, check whether the function is even, odd or periodic, find the intercepts with the axes, and determine the asymptotes — vertical where the function tends to infinity, horizontal from limits at infinity, oblique y = kx + b with k = lim f/x and b = lim (f − kx). Then use the first derivative to find the intervals of increase and decrease and the extrema, and the second derivative to find concavity (f″ > 0 cup, f″ < 0 cap) and inflection points where f″ changes sign. For f(x) = x³ − 3x² this gives a maximum at (0; 0), a minimum at (2; −4) and an inflection at (1; −2); for f(x) = x + 1/x it gives asymptotes x = 0 and y = x, a minimum at (1; 2) and a maximum at (−1; −2).
## revision
- The plan.
- Domain, symmetry and intercepts.
- Asymptotes.
- First and second derivatives.
- Example: f(x) = x³ − 3x².
- Example: f(x) = x + 1/x.
## practice
Find the asymptotes of f(x) = (2x + 1)/(x − 3). :: **Vertical x = 3; horizontal y = 2.**
Find the inflection point of f(x) = x³ + 3x². :: **f″ = 6x + 6 = 0, x = −1; f(−1) = 2; inflection point (−1; 2).**
Is f(x) = x⁴ − x² even or odd? :: **Even: f(−x) = x⁴ − x² = f(x); the graph is symmetric about the y-axis.**
Find the oblique asymptote of f(x) = (x² + 1)/x. :: **f(x) = x + 1/x, so y = x.**
## mcq
If f″(x) > 0 on an interval, the graph is… | concave down | *concave up | decreasing | horizontal || Concavity.
The graph of an odd function is symmetric about… | the y-axis | *the origin | the x-axis | the line y = x || Symmetry.
f(x) = 1/(x − 2) has a vertical asymptote… | x = 0 | *x = 2 | y = 2 | y = 0 || Asymptotes.
At an inflection point… | f′ always equals 0 | *the concavity changes | the function has a maximum | the function is undefined || Inflection.
## written
Investigate f(x) = x³ − 3x and describe its graph. :: **Domain ℝ; odd. Intercepts: x = 0 and x = ±√3. No asymptotes. f′ = 3(x − 1)(x + 1): max (−1; 2), min (1; −2). f″ = 6x: concave down for x < 0, up for x > 0, inflection point (0; 0). The graph rises to (−1; 2), falls through the origin to (1; −2) and rises again.**
Find all asymptotes of f(x) = (x² − 4)/(x − 1). :: **Vertical: x = 1 (denominator 0, numerator −3 ≠ 0). k = lim f/x = 1, b = lim (f − x) = lim (x − 4)/(x − 1) = 1, so the oblique asymptote is y = x + 1. There is no horizontal asymptote.**
## assessment
The first step of investigating a function is… | finding f″ | *finding the domain | drawing the graph | finding asymptotes || Plan.
The y-intercept of a graph is… | the root of f | *f(0) | f′(0) | lim at ∞ || Intercepts.
If lim (x→∞) f(x) = 3, the line y = 3 is… | a vertical asymptote | *a horizontal asymptote | an oblique asymptote | a tangent || Asymptotes.
For an oblique asymptote, k equals… | lim f(x) | *lim f(x)/x | lim (f(x) − x) | f′(0) || Asymptotes.
f(x) = x³ has at x = 0… | a maximum | *an inflection point | a minimum | a vertical asymptote || Inflection.
f(x) = x + 1/x has a minimum at… | x = −1 | *x = 1 | x = 0 | x = 2 || Example.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 11.
- OpenStax — Calculus Volume 1, Sections 4.5, 4.6: The shape of a graph; limits at infinity and asymptotes (openstax.org).
- Khan Academy — Analysing functions and sketching curves (khanacademy.org).
