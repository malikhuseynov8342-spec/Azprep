@title Domain and range
@level Grade 10 · Mathematics · Functions and their properties
## intro
A calculator shows “Error” when you try to divide by zero or take the square root of −4. These are moments when a formula stops making sense. Every function has a set of inputs that are allowed — its **domain** — and a set of outputs it actually produces — its **range**. Knowing them is the first step in studying any function: drawing its graph, solving equations and inequalities, or using it as a model. In this lesson you will learn how to find the domain and range of functions given by formulas.
## objectives
- Define the domain D(f) and range E(f) of a function.
- Find the domain of functions with fractions, even roots and tangents.
- Combine several conditions for the domain.
- Find the range using bounds of basic functions and completing the square.
- Read the domain and range from a graph and write them as intervals.
## explanation
**1. Domain and range.** A function f assigns to each x from a set exactly one value y = f(x). The **domain** **D(f)** is the set of all x for which f(x) is defined; the **range** **E(f)** is the set of all values y = f(x) that the function takes. On a graph, the domain is the “shadow” of the graph on the **x-axis**, and the range is its shadow on the **y-axis**. They are written as intervals, for example [2; +∞) or (−∞; 1) ∪ (1; +∞).

**2. Domain: fractions.** Division by zero is impossible, so a **denominator must not be zero**. For f(x) = 1/(x − 2): x ≠ 2, D(f) = (−∞; 2) ∪ (2; +∞). For f(x) = 3/(x² − 9): x² ≠ 9, so x ≠ ±3. A polynomial such as x² − 5x + 1 has no restrictions: D = R (all real numbers).

**3. Domain: even roots and tangent.** A **square root** (and any even root) is defined only for a **non-negative** radicand: for f(x) = √(x − 3), x − 3 ≥ 0, so D(f) = [3; +∞). For √(4 − x²): 4 − x² ≥ 0, so **−2 ≤ x ≤ 2**. The function tan x is defined when cos x ≠ 0, that is **x ≠ π/2 + πk**; sin x and cos x are defined for all x.

**4. Several conditions.** If a formula contains several “dangerous” parts, all conditions must hold at the same time, so the domain is their **intersection**. For f(x) = √(x + 1)/(x − 4): x + 1 ≥ 0 and x ≠ 4, so **D(f) = [−1; 4) ∪ (4; +∞)**. For quadratic expressions under roots, use the interval method: √(x² − 5x + 6) requires (x − 2)(x − 3) ≥ 0, so x ≤ 2 or x ≥ 3.

**5. Range: using bounds.** Use known facts: **x² ≥ 0**, **√a ≥ 0**, **−1 ≤ sin x ≤ 1**, **−1 ≤ cos x ≤ 1**. For y = x² + 3: since x² ≥ 0, y ≥ 3, so E = [3; +∞). For y = 3 − 2 sin x: −1 ≤ sin x ≤ 1, so −2 ≤ −2 sin x ≤ 2 and **1 ≤ y ≤ 5**, E = [1; 5]. For y = √(x − 3): E = [0; +∞).

**6. Range: completing the square and graphs.** For a quadratic function complete the square: y = x² − 4x + 5 = (x − 2)² + 1 ≥ 1, so **E = [1; +∞)**; for a negative leading coefficient the range is bounded above. For y = 1/x the value 0 is never taken: E = (−∞; 0) ∪ (0; +∞). For y = √(4 − x²) the graph is a semicircle: E = [0; 2]. When in doubt, sketch the graph and project it onto the y-axis.
## concepts
- D(f): all allowed x; E(f): all values of f.
- Denominator ≠ 0.
- Even root: radicand ≥ 0.
- tan x: x ≠ π/2 + πk.
- Several conditions: intersection.
- Range from bounds, completing the square and graphs.
## terms
Domain (təyin oblastı) :: the set of all values of the argument for which a function is defined.
Range (qiymətlər çoxluğu) :: the set of all values a function takes.
Argument (arqument) :: the independent variable x.
Interval (aralıq) :: a set of real numbers between two endpoints.
Union (birləşmə) :: the set of elements that belong to at least one of two sets.
Intersection (kəsişmə) :: the set of elements that belong to both sets.
## definitions
Domain and range :: for a function y = f(x), the domain D(f) is the set of all values of x for which the formula f(x) makes sense, found by excluding zeros of denominators, negative values under even roots and other forbidden values, and the range E(f) is the set of all values y that the function actually takes as x runs through the domain.
## steps
1. List all “dangerous” parts: denominators, even roots, tangents.
2. Write a condition for each one.
3. Solve each condition.
4. Intersect the solutions to get D(f).
5. For the range, use bounds or complete the square.
6. Check with a sketch of the graph.
## examples
- y = 5/(x + 1): D = (−∞; −1) ∪ (−1; +∞).
- y = √(2x − 6): D = [3; +∞), E = [0; +∞).
- y = −x² + 2x: = −(x − 1)² + 1, E = (−∞; 1].
- y = 2 + cos x: E = [1; 3].
- y = √x + √(5 − x): D = [0; 5].
## applications
Domain and range matter in real models: a length or time cannot be negative, a formula for price may work only for certain quantities, and computer programs must check the domain to avoid errors.
## formulas
$$ a/b: b ≠ 0 || denominator condition
$$ √a: a ≥ 0 || even root condition
$$ −1 ≤ sin x ≤ 1 ; −1 ≤ cos x ≤ 1 || bounded functions
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Domain: all allowed x; D of f; x axis. Range: all values y; E of f; y axis. Fractions: denominator not zero; 1 over x minus 2; x not 2. Even roots: radicand at least 0; root of x minus 3; x at least 3. Bounds: x squared at least 0; root at least 0; sin between minus 1 and 1. Completing the square: x squared minus 4x plus 5; equals x minus 2 squared plus 1; range from 1." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Domain and range</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Domain</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">allowed x</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">D(f)</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">on the x-axis</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Range</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">all values y</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">E(f)</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">on the y-axis</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Fractions</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">denominator ≠ 0</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1/(x − 2)</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">x ≠ 2</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Even roots</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">radicand ≥ 0</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">√(x − 3)</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">x ≥ 3</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Bounds</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">x² ≥ 0</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">√… ≥ 0</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">−1 ≤ sin x ≤ 1</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Square</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">x² − 4x + 5</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(x − 2)² + 1</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">E = [1; +∞)</text></svg><figcaption>The domain is the set of x for which a formula makes sense; the range is the set of all values the function takes.</figcaption></figure>
## mistakes
- Forgetting the denominator condition when there is also a root.
- Writing √(x − 3) > 0 instead of x − 3 ≥ 0.
- Taking the union instead of the intersection of conditions.
- Confusing domain (x-values) with range (y-values).
- Thinking every function has range R.
## memorize
- D(f): allowed x; E(f): values of y.
- Denominator ≠ 0; radicand ≥ 0.
- tan x: x ≠ π/2 + πk.
- Conditions together: intersection.
- Complete the square for quadratics.
## connections
This lesson builds on **Concept of a function**, **Square root**, **Interval method**, **Quadratic inequalities** and **Vertex form and transformations**.
## advanced
**Range through the inverse.** To find the range of y = (2x + 1)/(x − 1), solve for x: x = (y + 1)/(y − 2); this is defined for y ≠ 2, so E = (−∞; 2) ∪ (2; +∞).

**Natural domain vs context.** A formula like S = x² for the area of a square has natural domain R, but in context only x > 0 makes sense.
## summary
The domain D(f) of a function is the set of x for which its formula makes sense, and the range E(f) is the set of all values it takes. To find the domain, require denominators to be non-zero, expressions under even roots to be non-negative and arguments of tan x to differ from π/2 + πk; when there are several conditions, take their intersection. To find the range, use bounds such as x² ≥ 0, √a ≥ 0 and −1 ≤ sin x ≤ 1, complete the square for quadratic functions, or project the graph onto the y-axis. Both are written as intervals and unions of intervals.
## revision
- Domain and range.
- Domain: fractions.
- Domain: even roots and tangent.
- Several conditions.
- Range: using bounds.
- Range: completing the square and graphs.
## practice
Find the domain of y = 1/(x² − 1). :: **x ≠ ±1.**
Find the domain of y = √(6 − 2x). :: **x ≤ 3, D = (−∞; 3].**
Find the range of y = x² − 6x + 10. :: **(x − 3)² + 1 ≥ 1, E = [1; +∞).**
Find the range of y = 4 sin x. :: **E = [−4; 4].**
## mcq
The domain of y = √x is… | R | *[0; +∞) | (0; +∞) | (−∞; 0] || Root.
The domain of y = 1/x is… | R | *x ≠ 0 | x > 0 | x ≥ 0 || Fraction.
The range of y = cos x is… | R | *[−1; 1] | [0; 1] | (−1; 1) || Bounded function.
The range of y = x² − 2 is… | R | *[−2; +∞) | [2; +∞) | (−∞; −2] || Bounds.
## written
Find the domain of f(x) = √(x + 2) + 1/(x² − 9). :: **x + 2 ≥ 0 and x ≠ ±3, so x ≥ −2, x ≠ 3: D = [−2; 3) ∪ (3; +∞).**
Find the range of y = 5 − (x + 1)². Explain. :: **(x + 1)² ≥ 0, so y ≤ 5, and every value up to 5 is taken: E = (−∞; 5].**
## assessment
The domain of y = tan x excludes… | x = πk | *x = π/2 + πk | x = 2πk | x = π/4 + πk || Tangent.
The domain of √(9 − x²) is… | x ≤ 3 | *[−3; 3] | x ≥ 3 | R || Root.
The range of y = √(x − 1) is… | [1; +∞) | *[0; +∞) | R | (0; +∞) || Range.
Several domain conditions are combined by… | union | *intersection | addition | division || Method.
The range of y = 1 + 2 cos x is… | [−1; 1] | *[−1; 3] | [1; 3] | [0; 2] || Range.
On a graph, the range is read on the… | x-axis | *y-axis | origin | asymptote || Graph.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 10.
- OpenStax — Precalculus 2e, Domain and Range (openstax.org).
- Khan Academy — Domain and range of a function (khanacademy.org).
