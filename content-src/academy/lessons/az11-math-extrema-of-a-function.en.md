@title Extrema of a function
@level Grade 11 · Mathematics · Applications of the derivative
## intro
A ball thrown upwards reaches its highest point and then falls; the water level in a reservoir is lowest at the end of summer; the price of a share has peaks and dips. Such “turning points” — where a function stops increasing and starts decreasing, or the reverse — are called **extrema**. They answer the most practical questions: when is the profit largest, when is the cost smallest, how high will the ball fly? In this lesson you will learn what local maximum and minimum points are, Fermat’s theorem, the first and second derivative tests for extrema, and how to find the largest and smallest values of a function on a closed interval.
## objectives
- Define points of local maximum and minimum and the values at them.
- State Fermat’s theorem as a necessary condition for an extremum.
- Use the first derivative test to classify critical points.
- Use the second derivative test.
- Find the largest and smallest values of a function on a closed interval.
## explanation
**1. Maximum and minimum points.** A point x₀ is a **point of local maximum** of f if for all x close enough to x₀ **f(x) ≤ f(x₀)**, and a **point of local minimum** if **f(x) ≥ f(x₀)**. These points are called **extremum points**, and the values f(x₀) are the **maximum** or **minimum** of the function. The word “local” is important: the value is the largest or smallest only **near** x₀, not necessarily on the whole domain. A function can have several local maxima, and a local minimum can even be greater than a local maximum.

**2. Fermat’s theorem.** **If x₀ is an extremum point of f and f is differentiable at x₀, then f′(x₀) = 0**: at the top or bottom of a smooth graph the tangent is horizontal. Therefore extrema can occur only at **critical points**, where f′ = 0 or f′ does not exist (for example, y = |x| has a minimum at the corner x = 0). But the condition is only **necessary, not sufficient**: for y = x³, f′(0) = 0, yet x = 0 is not an extremum — the function keeps increasing.

**3. The first derivative test.** Let x₀ be a critical point and f be continuous at it. **If f′ changes sign from + to − when passing through x₀, then x₀ is a maximum point; if it changes from − to +, it is a minimum point; if the sign does not change, there is no extremum.** The idea is simple: the function rises before the maximum and falls after it, and the opposite happens at a minimum. The test is applied with the same sign chart as for monotonicity.

**4. Worked examples.** For **f(x) = x³ − 3x**: f′(x) = 3(x − 1)(x + 1), signs +, −, +. At x = −1 the sign changes from + to −, so **x = −1 is a maximum point**, f(−1) = −1 + 3 = **2**; at x = 1 it changes from − to +, so **x = 1 is a minimum point**, f(1) = **−2**. For **f(x) = x⁴ − 2x²**: f′ = 4x(x − 1)(x + 1), signs −, +, −, +; minima at x = ±1 with f = −1, maximum at x = 0 with f = 0.

**5. The second derivative test.** If **f′(x₀) = 0** and the second derivative exists, then: **f″(x₀) < 0 ⇒ maximum** (the graph is “cap-shaped”, curving downwards), **f″(x₀) > 0 ⇒ minimum** (the graph is “cup-shaped”). If f″(x₀) = 0, the test gives no answer, and the first test must be used. Example: for f(x) = x³ − 3x, f″(x) = 6x; f″(−1) = −6 < 0 confirms a maximum and f″(1) = 6 > 0 a minimum. This test is often faster when f″ is easy to compute.

**6. Largest and smallest values on [a; b].** By Weierstrass’s theorem, a function **continuous on a closed interval [a; b]** reaches its **largest and smallest values** there. They can be at critical points inside the interval **or at the endpoints**. Algorithm: **1)** find the critical points in (a; b); **2)** calculate f at these points and at a and b; **3)** choose the largest and the smallest numbers. Example: f(x) = x³ − 3x on [0; 2]: critical point x = 1 (x = −1 is outside); f(0) = 0, f(1) = −2, f(2) = 2. So the **largest value is 2** (at x = 2) and the **smallest is −2** (at x = 1).
## concepts
- Local maximum: f(x) ≤ f(x₀) near x₀; local minimum: f(x) ≥ f(x₀).
- Fermat: at an extremum of a differentiable f, f′(x₀) = 0.
- f′ = 0 is necessary but not sufficient (y = x³).
- First test: + → − max; − → + min; no change — no extremum.
- Second test: f″ < 0 max; f″ > 0 min.
- On [a; b]: compare f at critical points and endpoints.
## terms
Point of local maximum (lokal maksimum nöqtəsi) :: a point where the function value is not less than at all nearby points.
Point of local minimum (lokal minimum nöqtəsi) :: a point where the function value is not greater than at all nearby points.
Extremum (ekstremum) :: a common name for a maximum or a minimum.
Necessary condition (zəruri şərt) :: a condition that must hold but does not guarantee the result.
Second derivative test (ikinci törəmə əlaməti) :: classifying a critical point by the sign of f″.
Largest value (ən böyük qiymət) :: the greatest value of a function on a given set.
## definitions
Extrema of a function :: the points of local maximum and minimum of a function, where its value is respectively the largest or smallest compared with nearby points; for a differentiable function they occur only where f′(x₀) = 0 (Fermat’s theorem) and are identified by a change of sign of f′ or by the sign of f″.
## steps
1. Find the domain and the derivative f′(x).
2. Find the critical points.
3. Build a sign chart of f′.
4. Classify each critical point: max, min or neither.
5. Calculate the function values at the extremum points.
6. On [a; b], also calculate f(a) and f(b) and compare.
## examples
- f(x) = x² − 4x + 7: minimum at x = 2, f(2) = **3**.
- f(x) = x³ − 3x: max f(−1) = **2**, min f(1) = **−2**.
- f(x) = x³: no extremum at 0.
- f(x) = x⁴ − 2x²: min at ±1 (f = −1), max at 0 (f = 0).
- x³ − 3x on [0; 2]: largest **2**, smallest **−2**.
## applications
Extrema are used to find the maximum height of a projectile, the minimum fuel consumption of a vehicle, the maximum profit of a business, the minimum material needed for a container, the strongest beam that can be cut from a log and the best moment to take a measurement in experiments.
## formulas
$$ f(x) ≤ f(x₀) near x₀ ⇒ maximum || definition
$$ extremum and f differentiable ⇒ f′(x₀) = 0 || Fermat’s theorem
$$ f′: + → − ⇒ max ;  f′: − → + ⇒ min || first test
$$ f′(x₀) = 0, f″(x₀) < 0 ⇒ max ;  f″(x₀) > 0 ⇒ min || second test
$$ max on [a; b] = largest of f(a), f(b), f(critical points) || closed interval
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Extremum: local maximum; local minimum; near the point only. Fermat: at an extremum f prime equals 0; a necessary condition; not sufficient, as for x cubed. First test: plus to minus gives a maximum; minus to plus gives a minimum; no change, no extremum. Second test: f prime equals 0; f double prime less than 0 means maximum; greater than 0 means minimum. Example: x cubed minus 3x; maximum at minus 1 equal to 2; minimum at 1 equal to minus 2. On a closed interval: critical points inside; the endpoints; choose the largest and the smallest." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Extrema of a function</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Extremum</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">local max</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">local min</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">near the point</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Fermat</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f′(x₀) = 0</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">necessary</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">not sufficient: x³</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">First test</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">+ → − : max</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">− → + : min</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">no change: none</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Second test</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f′(x₀) = 0</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f″ < 0 : max</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">f″ > 0 : min</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Example</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f = x³ − 3x</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">max f(−1) = 2</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">min f(1) = −2</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">On [a; b]</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">critical inside</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">endpoints</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">compare values</text></svg><figcaption>Extrema are found among critical points: if f′ changes sign from plus to minus the point is a maximum, from minus to plus a minimum; on a closed interval also check the endpoints.</figcaption></figure>
## mistakes
- Thinking every point with f′ = 0 is an extremum.
- Forgetting critical points where f′ does not exist.
- Confusing the extremum point x₀ with the extremum value f(x₀).
- Forgetting the endpoints when finding the largest value on [a; b].
- Using the second test when f″(x₀) = 0.
## memorize
- Fermat: extremum ⇒ f′ = 0.
- + → − : max; − → + : min.
- f″ < 0 : max; f″ > 0 : min.
- y = x³: f′(0) = 0, no extremum.
- On [a; b]: check the endpoints too.
## connections
This lesson builds on **Increasing and decreasing functions**, **Derivatives of elementary functions**, **Tangent line equation** and **Vertex form and transformations**.
## advanced
**Concavity and inflection points.** Where f″ > 0 the graph is concave up (cup-shaped), where f″ < 0 it is concave down (cap-shaped); a point where the concavity changes is an inflection point, as x = 0 for y = x³.

**Global extrema.** On an open interval or the whole line, a function may have no largest or smallest value at all (y = x³), or it may approach a value without reaching it; then limits at the ends must be studied as well.
## summary
A point x₀ is a local maximum of f if f(x) ≤ f(x₀) for all nearby x and a local minimum if f(x) ≥ f(x₀); such points are called extrema. By Fermat’s theorem, at an extremum of a differentiable function f′(x₀) = 0, so extrema are found among critical points, but this condition is not sufficient, as y = x³ shows. By the first derivative test, a change of sign of f′ from + to − gives a maximum and from − to + a minimum; by the second test, f′(x₀) = 0 with f″(x₀) < 0 gives a maximum and with f″(x₀) > 0 a minimum. On a closed interval a continuous function reaches its largest and smallest values, which are found by comparing f at the critical points inside the interval and at its endpoints.
## revision
- Maximum and minimum points.
- Fermat’s theorem.
- The first derivative test.
- Worked examples.
- The second derivative test.
- Largest and smallest values on [a; b].
## practice
Find the extremum of f(x) = x² − 8x + 3. :: **f′ = 2x − 8 = 0, x = 4; sign − → +, minimum f(4) = −13.**
Find the extrema of f(x) = 2x³ − 6x. :: **f′ = 6(x − 1)(x + 1); max at x = −1, f = 4; min at x = 1, f = −4.**
Use the second test for f(x) = x³ − 12x at x = 2. :: **f′(2) = 0, f″ = 6x, f″(2) = 12 > 0 ⇒ minimum, f(2) = −16.**
Find the largest and smallest values of f(x) = x² on [−1; 3]. :: **Critical point 0: f(0) = 0; f(−1) = 1, f(3) = 9. Largest 9, smallest 0.**
## mcq
If f′ changes sign from + to − at x₀, then x₀ is… | a minimum | *a maximum | not an extremum | an asymptote || First test.
For y = x³, the point x = 0 is… | a maximum | *not an extremum | a minimum | outside the domain || Fermat.
If f′(x₀) = 0 and f″(x₀) > 0, then x₀ is… | a maximum | *a minimum | an inflection point | a root || Second test.
On [a; b], the largest value can be at… | only critical points | *critical points or endpoints | only endpoints | only x = 0 || Closed interval.
## written
Find the extrema of f(x) = x³ − 6x² + 9x + 1. :: **f′(x) = 3x² − 12x + 9 = 3(x − 1)(x − 3). Signs: + on (−∞; 1), − on (1; 3), + on (3; +∞). Maximum at x = 1: f(1) = 1 − 6 + 9 + 1 = 5. Minimum at x = 3: f(3) = 27 − 54 + 27 + 1 = 1.**
Find the largest and smallest values of f(x) = x³ − 3x² on [−1; 4]. :: **f′ = 3x(x − 2) = 0: x = 0 and x = 2, both in the interval. f(−1) = −4, f(0) = 0, f(2) = −4, f(4) = 16. Largest value 16 (at x = 4), smallest −4 (at x = −1 and x = 2).**
## assessment
Fermat’s theorem gives a condition that is… | sufficient | *necessary | both necessary and sufficient | neither || Fermat.
A point where f′ does not exist can be… | never an extremum | *an extremum | only a maximum | only an asymptote || Critical points.
f(x) = −x² + 4x has a maximum at… | x = −2 | *x = 2 | x = 4 | x = 0 || Example.
The maximum value of f(x) = −x² + 4x is… | 2 | *4 | 0 | 8 || Example.
If f″(x₀) = 0, the second test… | gives a maximum | *gives no answer | gives a minimum | gives a root || Second test.
Weierstrass’s theorem is about functions continuous on… | an open interval | *a closed interval | the whole line only | a point || Closed interval.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 11.
- OpenStax — Calculus Volume 1, Sections 4.3, 4.5: Maxima and minima; the shape of a graph (openstax.org).
- Khan Academy — Relative extrema and absolute extrema (khanacademy.org).
