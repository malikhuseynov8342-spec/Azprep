@title Antiderivative
@level Grade 11 · Mathematics · Integral
## intro
A speedometer records how fast a car moves at every moment. Can we find out from it **where** the car is? A doctor knows how fast a medicine enters the blood; can she find the total amount? These are **inverse problems** to differentiation: we know the rate of change and want the function itself. The answer is the **antiderivative** — a function whose derivative is the given one. Finding antiderivatives is called **integration**, and it is the second great operation of calculus. In this lesson you will learn the definition of an antiderivative, why there are infinitely many of them, the basic table, the rules of integration and how to find the antiderivative that passes through a given point.
## objectives
- Define an antiderivative and check it by differentiation.
- Explain why antiderivatives form a family F(x) + C.
- Use the table of antiderivatives of basic functions.
- Apply the sum, constant-multiple and linear-substitution rules.
- Find the antiderivative passing through a given point and solve motion problems.
## explanation
**1. The definition.** A function F is called an **antiderivative** of f on an interval if **F′(x) = f(x)** for all x in that interval. For example, F(x) = x² is an antiderivative of f(x) = 2x, because (x²)′ = 2x; F(x) = sin x is an antiderivative of cos x. To check an antiderivative, simply **differentiate** it: if you get f, the answer is correct. Differentiation and finding antiderivatives are **inverse** operations, like multiplication and division.

**2. The family F(x) + C.** If F is an antiderivative of f, then **F(x) + C** is also an antiderivative for any constant C, because the derivative of a constant is 0. Conversely, any two antiderivatives of f on an interval differ by a constant. So the function 2x has infinitely many antiderivatives: x², x² + 5, x² − 3 and so on. This is the **main property of antiderivatives**. Geometrically, the graphs of all antiderivatives are obtained from one of them by **shifting it up or down**; at every x they have parallel tangents.

**3. The table: powers.** Reading the table of derivatives backwards gives the table of antiderivatives. For powers: **xⁿ → xⁿ⁺¹/(n + 1)** for n ≠ −1 — raise the exponent by one and divide by the new exponent. Examples: x³ → x⁴/4; 1 → x; √x = x^(1/2) → (2/3)x^(3/2); 1/x² = x⁻² → −1/x. The exceptional case n = −1: an antiderivative of **1/x** is **ln |x|** (for x > 0 simply ln x), because (ln x)′ = 1/x.

**4. The table: trigonometric and exponential functions.** Since (cos x)′ = −sin x, an antiderivative of **sin x** is **−cos x**; since (sin x)′ = cos x, an antiderivative of **cos x** is **sin x**. Also **1/cos²x → tan x**, **1/sin²x → −cot x**, **eˣ → eˣ** and **aˣ → aˣ/ln a**. Pay attention to signs: the most common error is to write cos x as an antiderivative of sin x. Always check by differentiating.

**5. Rules of finding antiderivatives.** **1)** An antiderivative of a **sum** is the sum of antiderivatives. **2)** A **constant factor** can be taken out: an antiderivative of k·f is k·F. **3)** If F is an antiderivative of f, then an antiderivative of **f(kx + b)** is **(1/k)·F(kx + b)**, k ≠ 0. Examples: 3x² − 4x + 5 → x³ − 2x² + 5x; cos 3x → (1/3) sin 3x; e^(2x) → (1/2)e^(2x); (2x + 1)⁴ → (2x + 1)⁵/10. There is no simple rule for products and quotients — this is why integration is harder than differentiation.

**6. Using a given point; physics.** Among all antiderivatives F(x) + C, the condition **F(x₀) = y₀** selects exactly one. Example: find the antiderivative of f(x) = 2x whose graph passes through (1; 5). F(x) = x² + C, and 1 + C = 5 gives C = 4, so **F(x) = x² + 4**. In physics, position is an antiderivative of velocity, and velocity is an antiderivative of acceleration. If a body falls with acceleration a = 10 m/s² and starts at rest, then v(t) = 10t, and the distance fallen, measured from the starting point, is s(t) = **5t²**.
## concepts
- F is an antiderivative of f if F′ = f.
- All antiderivatives: F(x) + C (main property).
- Powers: xⁿ → xⁿ⁺¹/(n + 1), n ≠ −1; 1/x → ln x.
- sin x → −cos x; cos x → sin x; eˣ → eˣ.
- Rules: sum, constant factor, f(kx + b) → F(kx + b)/k.
- A point (x₀; y₀) fixes C; s is an antiderivative of v.
## terms
Antiderivative (ibtidai funksiya) :: a function F whose derivative equals the given function f.
Integration (inteqrallama) :: the process of finding antiderivatives.
Constant of integration (inteqrallama sabiti) :: the arbitrary constant C in F(x) + C.
Main property (əsas xassə) :: any two antiderivatives of a function differ by a constant.
Inverse operation (tərs əməl) :: an operation that undoes another one.
Initial condition (başlanğıc şərt) :: a given value F(x₀) = y₀ that determines C.
## definitions
Antiderivative :: a function F such that F′(x) = f(x) for all x of a given interval; all antiderivatives of f on the interval have the form F(x) + C, where C is an arbitrary constant, and a condition F(x₀) = y₀ selects exactly one of them.
## steps
1. Rewrite roots and fractions as powers where possible.
2. Split a sum into separate terms.
3. Take constant factors out.
4. Use the table for each term.
5. Add the constant C.
6. Check by differentiating, and use a given point to find C.
## examples
- 2x → **x² + C**.
- 3x² − 4x + 5 → **x³ − 2x² + 5x + C**.
- sin x → **−cos x + C**.
- e^(2x) → **e^(2x)/2 + C**.
- Antiderivative of 2x through (1; 5): **x² + 4**.
## applications
Antiderivatives are used to find position from velocity and velocity from acceleration, the total amount of a substance from its rate of flow, the total cost from marginal cost, population size from its growth rate and the charge on a capacitor from the current.
## formulas
$$ F′(x) = f(x) || definition
$$ xⁿ → xⁿ⁺¹/(n + 1) + C (n ≠ −1) || powers
$$ 1/x → ln x + C (x > 0) || reciprocal
$$ sin x → −cos x + C ;  cos x → sin x + C ;  eˣ → eˣ + C || basic functions
$$ f(kx + b) → (1/k)·F(kx + b) + C || linear substitution
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Definition: F prime equals f; the reverse of differentiation; F is an antiderivative of f. Family: F plus C; C is any constant; graphs shifted up and down. Powers: x to the n gives x to the n plus 1 over n plus 1; n is not minus 1; 1 over x gives ln of x. Trigonometric and exponential: sin x gives minus cos x; cos x gives sin x; e to the x gives e to the x. Rules: sum gives sum; constant factor comes out; f of kx plus b gives 1 over k times F. A given point: F of x0 equals y0; find C; one curve. Physics: from acceleration to velocity; from velocity to position." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Antiderivative</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Definition</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">F′(x) = f(x)</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">reverse of f′</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">F for f</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Family</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">F(x) + C</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">C any number</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">shifted graphs</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Powers</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">xⁿ → xⁿ⁺¹/(n + 1)</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">n ≠ −1</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">1/x → ln x</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">sin, cos, eˣ</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sin x → −cos x</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cos x → sin x</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">eˣ → eˣ</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Rules</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sum → sum</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">k·f → k·F</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">f(kx + b) → F/k</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">A point</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">F(x₀) = y₀</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">find C</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">one curve</text></svg><figcaption>An antiderivative F of a function f satisfies F′ = f; all antiderivatives form the family F + C, and a given point picks out one of them.</figcaption></figure>
## mistakes
- Forgetting the constant C.
- Writing cos x as an antiderivative of sin x (the sign is wrong).
- Using xⁿ⁺¹/(n + 1) for n = −1.
- Forgetting to divide by k in f(kx + b).
- Thinking the antiderivative of a product is the product of antiderivatives.
## memorize
- F′ = f.
- F(x) + C.
- xⁿ → xⁿ⁺¹/(n + 1).
- sin → −cos; cos → sin.
- Check by differentiating.
## connections
This lesson builds on **Derivatives of elementary functions**, **Rules of differentiation**, **The definition of the derivative** and **Rational exponents**.
## advanced
**Why antiderivatives differ by a constant.** If F′ = G′ on an interval, then (F − G)′ = 0, and by Lagrange’s theorem a function with zero derivative on an interval is constant. On a set that is not an interval (for example, x ≠ 0), the “constant” may be different on each part.

**Functions without elementary antiderivatives.** Some simple functions, such as e^(−x²) or sin x / x, have antiderivatives that cannot be written with elementary functions; they are studied with series or numerical methods and are important in probability and physics.
## summary
A function F is an antiderivative of f if F′ = f; finding antiderivatives is the inverse of differentiation and is called integration. If F is one antiderivative, all others have the form F(x) + C, and their graphs are vertical shifts of each other. The basic table follows from the table of derivatives: xⁿ → xⁿ⁺¹/(n + 1) for n ≠ −1, 1/x → ln x, sin x → −cos x, cos x → sin x, eˣ → eˣ. Antiderivatives of sums are found term by term, constant factors come out, and f(kx + b) has the antiderivative F(kx + b)/k. A given point (x₀; y₀) determines the constant C, and in physics position, velocity and acceleration are linked by antiderivatives.
## revision
- The definition.
- The family F(x) + C.
- The table: powers.
- The table: trigonometric and exponential functions.
- Rules of finding antiderivatives.
- Using a given point; physics.
## practice
Find an antiderivative of f(x) = 4x³ − 6x. :: **x⁴ − 3x² + C.**
Find an antiderivative of f(x) = 1/√x. :: **x^(−1/2) → 2√x + C.**
Find an antiderivative of f(x) = cos 2x. :: **(1/2) sin 2x + C.**
Find the antiderivative of f(x) = 3x² whose graph passes through (2; 10). :: **F = x³ + C, 8 + C = 10, C = 2: F(x) = x³ + 2.**
## mcq
F is an antiderivative of f if… | f′ = F | *F′ = f | F = f′′ | F·f = 1 || Definition.
An antiderivative of x⁴ is… | 4x³ | *x⁵/5 | x⁵ | 5x⁴ || Powers.
An antiderivative of sin x is… | cos x | *−cos x | −sin x | sin x || Trigonometric.
An antiderivative of e^(3x) is… | 3e^(3x) | *e^(3x)/3 | e^(3x) | e^x/3 || Linear rule.
## written
Check by differentiation that F(x) = x·ln x − x is an antiderivative of f(x) = ln x. :: **F′(x) = (x·ln x)′ − 1 = ln x + x·(1/x) − 1 = ln x + 1 − 1 = ln x = f(x), so F is an antiderivative of ln x.**
A body moves with velocity v(t) = 6t − 2 (m/s) and at t = 0 its coordinate is s = 3 m. Find s(t). :: **s(t) is an antiderivative of v: s(t) = 3t² − 2t + C. From s(0) = 3 we get C = 3, so s(t) = 3t² − 2t + 3.**
## assessment
The process of finding antiderivatives is called… | differentiation | *integration | approximation | factorisation || Terms.
Two antiderivatives of the same function differ by… | a factor | *a constant | x | the function itself || Main property.
An antiderivative of 1/x for x > 0 is… | −1/x² | *ln x | x⁰ | 1/x² || Table.
An antiderivative of 5 is… | 0 | *5x | 5x² | 1 || Powers.
An antiderivative of (2x + 1)³ is… | (2x + 1)⁴ | *(2x + 1)⁴/8 | (2x + 1)⁴/4 | 3(2x + 1)² || Linear rule.
Position is an antiderivative of… | acceleration | *velocity | mass | force || Physics.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 11.
- OpenStax — Calculus Volume 1, Section 4.10: Antiderivatives (openstax.org).
- Khan Academy — Antiderivatives and indefinite integrals (khanacademy.org).
