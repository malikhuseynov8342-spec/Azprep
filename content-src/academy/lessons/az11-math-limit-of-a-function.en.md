@title Limit of a function
@level Grade 11 · Mathematics · Derivative
## intro
What happens to the expression (x² − 1)/(x − 1) when x = 1? You get 0/0 — the expression has no value. But try x = 0.9, 0.99, 0.999: the results are 1.9, 1.99, 1.999 — they get closer and closer to **2**. Mathematics has a precise word for this “getting closer”: the **limit**. Limits are the foundation of calculus: the derivative, the integral and the idea of continuity are all built on them. In this lesson you will learn what the limit of a function is, one-sided limits, the rules for calculating limits, how to deal with the form 0/0, limits at infinity and asymptotes, and the connection between limits and continuity.
## objectives
- Explain the meaning of the limit of a function at a point.
- Find one-sided limits and decide whether a limit exists.
- Apply the rules of limits and direct substitution.
- Resolve the indeterminate form 0/0 by factoring or using the conjugate.
- Find limits at infinity and relate limits to continuity and asymptotes.
## explanation
**1. The idea of a limit.** We write **lim (x→a) f(x) = A** and say “the limit of f(x) as x tends to a equals A” if the values of f(x) get **as close as we like to A** when x gets close enough to a (but x ≠ a). The value of the function **at a itself does not matter**: it may be different from A or not exist at all. For f(x) = (x² − 1)/(x − 1), f(1) is undefined, but for x ≠ 1 the expression equals x + 1, so **lim (x→1) f(x) = 2**. On the graph, this is a line with a “hole” at the point (1; 2).

**2. One-sided limits.** Sometimes the function behaves differently on the two sides of a. The **left-hand limit** lim (x→a⁻) f(x) uses only x < a, and the **right-hand limit** lim (x→a⁺) f(x) uses only x > a. **The limit exists if and only if both one-sided limits exist and are equal.** For example, if f(x) = x + 1 for x < 2 and f(x) = 5 for x ≥ 2, then the left limit at 2 is 3, the right limit is 5, so lim (x→2) f(x) does **not** exist — the graph has a **jump**.

**3. Rules of limits.** If lim f(x) = A and lim g(x) = B (as x → a), then: the limit of a **sum** is A + B, of a **difference** A − B, of a **product** A·B, of **c·f(x)** it is c·A, and of a **quotient** f/g it is **A/B, provided B ≠ 0**. From these rules it follows that for any **polynomial** P(x), lim (x→a) P(x) = **P(a)**: you can simply **substitute**. The same is true for rational functions and roots at points of their domain. Example: lim (x→3) (x² + 2x − 1) = 9 + 6 − 1 = **14**.

**4. The form 0/0.** If substitution gives **0/0**, the answer is not yet known — this is an **indeterminate form**. Simplify first. **Factor and cancel:** lim (x→2) (x² − 4)/(x − 2) = lim (x→2) (x − 2)(x + 2)/(x − 2) = lim (x→2) (x + 2) = **4**. **Multiply by the conjugate** when there are roots: lim (x→4) (√x − 2)/(x − 4) = lim (x→4) 1/(√x + 2) = **1/4**, because (√x − 2)(√x + 2) = x − 4. After simplifying, substitute again.

**5. Limits at infinity and infinite limits.** As x → ∞, **1/x → 0**, and in general c/xⁿ → 0 for n > 0. For a rational function, **divide numerator and denominator by the highest power of x**: lim (x→∞) (3x² + 1)/(x² − 5) = lim (3 + 1/x²)/(1 − 5/x²) = **3**. If the degree of the numerator is smaller, the limit is 0; if it is greater, the limit is infinite. A finite limit at infinity gives a **horizontal asymptote** (here y = 3). If f(x) grows without bound as x → a, for example 1/x² as x → 0, we write lim = ∞, and the line x = a is a **vertical asymptote**.

**6. Continuity and a remarkable limit.** A function is **continuous at a** if three conditions hold: f(a) exists, lim (x→a) f(x) exists, and **lim (x→a) f(x) = f(a)**. Its graph can be drawn without lifting the pencil. All **elementary functions** (polynomials, roots, sin, cos, exponential and logarithmic functions) are continuous on their domains, which is why substitution works. A break can be a **hole**, a **jump** or an **infinite** break (asymptote). An important result is the **first remarkable limit**: **lim (x→0) sin x / x = 1**, with x in radians; it is the key to the derivative of sin x.
## concepts
- lim (x→a) f(x) = A: f(x) gets close to A as x gets close to a; f(a) is not needed.
- The limit exists only if the left and right limits are equal.
- Rules: sum, product, quotient (B ≠ 0); polynomials — substitute.
- 0/0: factor and cancel, or multiply by the conjugate.
- At infinity: divide by the highest power; asymptotes.
- Continuity: lim f(x) = f(a); sin x / x → 1.
## terms
Limit (limit) :: the value that f(x) approaches as x approaches a given number or infinity.
One-sided limit (birtərəfli limit) :: a limit taken only from the left or only from the right of a.
Indeterminate form (qeyri-müəyyənlik) :: an expression like 0/0 or ∞/∞ whose limit cannot be found by substitution alone.
Conjugate (qoşma ifadə) :: the expression √a + b paired with √a − b, whose product removes the root.
Asymptote (asimptot) :: a line that the graph approaches without bound.
Continuous function (kəsilməz funksiya) :: a function whose limit at each point equals its value there.
## definitions
Limit of a function at a point :: the number A such that the values of f(x) become arbitrarily close to A for all x sufficiently close to a, with x ≠ a; it is written lim (x→a) f(x) = A and exists only when the left-hand and right-hand limits are equal.
## steps
1. Try direct substitution x = a.
2. If you get a number, that is the limit.
3. If you get 0/0, factor or use the conjugate and cancel.
4. Substitute again into the simplified expression.
5. For x → ∞, divide by the highest power of x.
6. If needed, compare the left and right limits.
## examples
- lim (x→3) (x² + 2x − 1) = **14** (substitution).
- lim (x→2) (x² − 4)/(x − 2) = **4** (factoring).
- lim (x→4) (√x − 2)/(x − 4) = **1/4** (conjugate).
- lim (x→∞) (3x² + 1)/(x² − 5) = **3** (highest powers).
- lim (x→0) sin 3x / x = **3** (remarkable limit).
## applications
Limits are used to define speed at an instant, the slope of a curve, the area under a graph and the sum of infinite series; engineers use them to study the behaviour of systems over long times, and economists to describe marginal costs and long-run equilibrium.
## formulas
$$ lim (x→a) [f(x) ± g(x)] = A ± B || sum and difference
$$ lim (x→a) f(x)·g(x) = A·B ;  lim f/g = A/B (B ≠ 0) || product and quotient
$$ lim (x→a) P(x) = P(a) || polynomials
$$ lim (x→∞) 1/x = 0 || at infinity
$$ lim (x→0) sin x / x = 1 || first remarkable limit
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Idea: f of x approaches A; as x approaches a; the value at a does not matter. One-sided: from the left; from the right; both must be equal. Rules: sum and product; quotient if the denominator is not 0; polynomial: substitute. Zero over zero: factor and cancel; use the conjugate; then substitute. At infinity: 1 over x tends to 0; divide by the highest power; asymptotes. Continuity: limit equals f of a; no breaks; sin x over x tends to 1." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Limit of a function</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Idea</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f(x) → A</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">as x → a</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">f(a) not needed</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">One-sided</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">from the left</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">from the right</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">must be equal</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Rules</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sum, product</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">quotient: lim ≠ 0</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">polynomial: substitute</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">0/0</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">factor, cancel</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">conjugate</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">then substitute</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">At infinity</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1/x → 0</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">highest power</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">asymptotes</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Continuity</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">lim = f(a)</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">no breaks</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">sin x / x → 1</text></svg><figcaption>The limit describes the value a function approaches near a point; it is found by substitution, by simplifying 0/0 forms or by comparing highest powers at infinity.</figcaption></figure>
## mistakes
- Writing 0/0 = 0 or 0/0 = 1 — it is an indeterminate form.
- Thinking the limit must equal f(a).
- Forgetting to check both one-sided limits at a jump.
- Dividing only the numerator by the highest power.
- Using degrees instead of radians in sin x / x.
## memorize
- lim (x→a) P(x) = P(a).
- 0/0 → simplify, then substitute.
- Limit exists ⇔ left = right.
- 1/x → 0 as x → ∞.
- sin x / x → 1 as x → 0.
## connections
This lesson builds on **Domain and range**, **Graph transformations**, **n-th roots** and **Radian measure**, and prepares **The definition of the derivative**.
## advanced
**The ε–δ definition.** Precisely, lim (x→a) f(x) = A means: for every ε > 0 there is δ > 0 such that 0 < distance(x, a) < δ implies distance(f(x), A) < ε. This definition, developed by Cauchy and Weierstrass in the 19th century, made calculus rigorous.

**The second remarkable limit.** As n → ∞, (1 + 1/n)ⁿ tends to the number e ≈ 2.718, the base of natural logarithms; it appears in compound interest and exponential growth.
## summary
The limit lim (x→a) f(x) = A means that f(x) gets arbitrarily close to A as x gets close to a, regardless of f(a); it exists only when the left-hand and right-hand limits are equal. Limits obey the rules for sums, products and quotients (with a non-zero denominator limit), so for polynomials and other elementary functions you can substitute. The indeterminate form 0/0 is resolved by factoring and cancelling or by multiplying by the conjugate. At infinity, 1/x → 0, and rational functions are handled by dividing by the highest power; finite limits at infinity give horizontal asymptotes and infinite limits give vertical ones. A function is continuous at a if its limit there equals f(a), and the first remarkable limit sin x / x → 1 is the basis for derivatives of trigonometric functions.
## revision
- The idea of a limit.
- One-sided limits.
- Rules of limits.
- The form 0/0.
- Limits at infinity and infinite limits.
- Continuity and a remarkable limit.
## practice
Find lim (x→−1) (x³ + 4x). :: **−1 − 4 = −5.**
Find lim (x→3) (x² − 9)/(x − 3). :: **(x − 3)(x + 3)/(x − 3) = x + 3 → 6.**
Find lim (x→∞) (5x − 2)/(2x + 7). :: **Divide by x: (5 − 2/x)/(2 + 7/x) → 5/2 = 2.5.**
Find lim (x→0) sin 5x / x. :: **5 · sin 5x/(5x) → 5 · 1 = 5.**
## mcq
lim (x→2) (x² + 1) equals… | 4 | *5 | 3 | does not exist || Substitution.
lim (x→1) (x² − 1)/(x − 1) equals… | 0 | *2 | 1 | does not exist || 0/0.
lim (x→∞) (2x² + 3)/(x² + 1) equals… | 0 | *2 | 3 | ∞ || At infinity.
The limit at a exists if… | f(a) exists | *the left and right limits are equal | f(a) = 0 | the function is a polynomial only || One-sided.
## written
Find lim (x→9) (√x − 3)/(x − 9) and explain each step. :: **Substitution gives 0/0. Multiply numerator and denominator by √x + 3: (x − 9)/[(x − 9)(√x + 3)] = 1/(√x + 3). Now substitute x = 9: 1/(3 + 3) = 1/6.**
Is f(x) = (x² − 4)/(x − 2) continuous at x = 2? Explain. :: **No. The limit as x → 2 exists and equals 4, but f(2) is not defined (division by zero), so the condition lim f(x) = f(a) fails; the graph has a hole at (2; 4). Defining f(2) = 4 would make it continuous.**
## assessment
The form 0/0 is called… | a zero limit | *an indeterminate form | an asymptote | a constant || Terms.
lim (x→∞) 1/x equals… | 1 | *0 | ∞ | −1 || At infinity.
lim (x→0) sin x / x equals… | 0 | *1 | ∞ | π || Remarkable limit.
If the left limit is 3 and the right limit is 5, then the limit… | equals 4 | *does not exist | equals 8 | equals 3 || One-sided.
The horizontal asymptote of y = (3x² + 1)/(x² − 5) is… | y = 1 | *y = 3 | y = −5 | x = 3 || Asymptotes.
A function is continuous at a if… | f(a) = 0 | *lim (x→a) f(x) = f(a) | f is increasing | f(a) is undefined || Continuity.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 11.
- OpenStax — Calculus Volume 1, Chapter 2: Limits (openstax.org).
- Khan Academy — Limits and continuity (khanacademy.org).
