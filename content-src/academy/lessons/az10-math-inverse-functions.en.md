@title Inverse functions
@level Grade 10 · Mathematics · Functions and their properties
## intro
To convert Celsius to Fahrenheit you use F = 1.8C + 32. To go back from Fahrenheit to Celsius you need the opposite rule: C = (F − 32)/1.8. The second function **undoes** the first — it is its **inverse**. Inverse functions appear everywhere: the square root undoes squaring, arcsin undoes sine, and decoding undoes encoding. In this lesson you will learn when a function has an inverse, how to find it and how the graphs of a function and its inverse are related.
## objectives
- Explain the idea of an inverse function.
- Identify one-to-one functions with the horizontal line test.
- Find the formula of an inverse function.
- Describe how the domain, range and graph change for the inverse.
- Restrict a domain so that an inverse exists.
## explanation
**1. The idea.** A function f takes each x in its domain to a value y = f(x). The **inverse function** f⁻¹ goes the other way: it takes each such y back to the x it came from. So **f⁻¹(f(x)) = x** for all x in D(f), and **f(f⁻¹(y)) = y** for all y in E(f). For example, if f(x) = 2x + 3, then f(1) = 5 and f⁻¹(5) = 1. Note: f⁻¹ does **not** mean 1/f.

**2. When does an inverse exist?** Going back is possible only if every value y comes from **exactly one** x — the function must be **one-to-one** (injective). Graphically: every **horizontal line** cuts the graph at most once (the **horizontal line test**). A **strictly increasing** or **strictly decreasing** function is always one-to-one, so it has an inverse. The function y = x² on R is not one-to-one: f(2) = f(−2) = 4, so it has no inverse on all of R.

**3. Finding the formula.** Step 1: write **y = f(x)**. Step 2: **solve for x** in terms of y. Step 3: **swap the letters** x and y, so that the inverse is written in the usual form y = f⁻¹(x). Example: y = 2x + 3 → x = (y − 3)/2 → **f⁻¹(x) = (x − 3)/2**. Example: y = (x + 1)/(x − 2) → xy − 2y = x + 1 → x(y − 1) = 2y + 1 → x = (2y + 1)/(y − 1), so **f⁻¹(x) = (2x + 1)/(x − 1)**.

**4. Domain and range.** The domain and range **swap places**: **D(f⁻¹) = E(f)** and **E(f⁻¹) = D(f)**. For f(x) = √(x − 1) with D = [1; +∞) and E = [0; +∞), the inverse is f⁻¹(x) = x² + 1, but only on **[0; +∞)**, with range [1; +∞). Always state the domain of the inverse, especially when the formula alone would allow more values.

**5. Graphs.** If the point (a; b) lies on the graph of f, then (b; a) lies on the graph of f⁻¹. Swapping coordinates is a **reflection in the line y = x**. Therefore the graphs of a function and its inverse are **symmetric about the line y = x**. The graphs of y = 2x + 3 and y = (x − 3)/2 are mirror images in y = x; so are y = x³ and y = ∛x.

**6. Restricting the domain.** If a function is not one-to-one, we can **restrict its domain** to a part where it is monotonic. y = x² for **x ≥ 0** is increasing, and its inverse is **y = √x**. y = sin x restricted to **[−π/2; π/2]** is increasing, and its inverse is **y = arcsin x**; similarly, cos x on [0; π] gives arccos x, and tan x on (−π/2; π/2) gives arctan x. Some functions are their own inverses: y = 1/x and y = −x + c.
## concepts
- f⁻¹ undoes f: f⁻¹(f(x)) = x.
- An inverse exists only for a one-to-one function.
- Horizontal line test; monotonic functions are invertible.
- Finding: y = f(x), solve for x, swap x and y.
- D(f⁻¹) = E(f), E(f⁻¹) = D(f).
- Graphs symmetric about y = x; restricting the domain.
## terms
Inverse function (tərs funksiya) :: a function that maps each value of f back to the argument it came from.
One-to-one function (qarşılıqlı birqiymətli funksiya) :: a function in which different arguments give different values.
Horizontal line test (üfüqi düz xətt testi) :: a graph test: every horizontal line meets the graph at most once.
Monotonic function (monoton funksiya) :: a function that is always increasing or always decreasing.
Restriction (daraltma) :: using a function only on part of its domain.
Composition (kompozisiya) :: applying one function to the result of another.
## definitions
Inverse function :: for a one-to-one function f with domain D(f) and range E(f), the function f⁻¹ with domain E(f) and range D(f) that assigns to each value y = f(x) the unique argument x, so that f⁻¹(f(x)) = x and f(f⁻¹(y)) = y; its graph is symmetric to the graph of f about the line y = x.
## steps
1. Check that the function is one-to-one (monotonic).
2. Write y = f(x).
3. Solve the equation for x.
4. Swap x and y.
5. State the domain of the inverse: D(f⁻¹) = E(f).
6. Check: f(f⁻¹(x)) = x.
## examples
- y = 3x − 6: f⁻¹(x) = x/3 + 2.
- y = x³ + 1: f⁻¹(x) = ∛(x − 1).
- y = 1/x: f⁻¹(x) = 1/x.
- y = √x (x ≥ 0): f⁻¹(x) = x², x ≥ 0.
- y = (x − 1)² for x ≥ 1: f⁻¹(x) = 1 + √x.
## applications
Inverse functions convert units back (°F to °C), decode messages, find the time from a distance formula, compute angles from sines in navigation and engineering, and form the basis of logarithms as inverses of exponential functions.
## formulas
$$ f⁻¹(f(x)) = x ; f(f⁻¹(x)) = x || definition
$$ D(f⁻¹) = E(f) ; E(f⁻¹) = D(f) || domain and range swap
$$ (a; b) on f ↔ (b; a) on f⁻¹ || symmetry about y = x
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Idea: f maps x to y; inverse maps y back to x; f inverse of f of x equals x. Condition: one to one; horizontal line test; monotonic is enough. Finding: write y equals f of x; solve for x; swap x and y. Example: y equals 2x plus 3; inverse x minus 3 over 2; check. Graphs: mirror in y equals x; points a b and b a swap; domain and range swap. Restricting: x squared on x at least 0; inverse root x; sin gives arcsin." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Inverse functions</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Idea</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f: x → y</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f⁻¹: y → x</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">f⁻¹(f(x)) = x</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Condition</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">one-to-one</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">horizontal line test</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">monotonic is enough</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Finding</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">y = f(x)</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">solve for x</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">swap x and y</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Example</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">y = 2x + 3</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f⁻¹ = (x − 3)/2</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">check</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Graphs</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">mirror in y = x</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(a; b) ↔ (b; a)</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">D and E swap</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Restrict</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">x² on x ≥ 0</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f⁻¹ = √x</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">sin → arcsin</text></svg><figcaption>An inverse function undoes f; it exists when f is one-to-one, and its graph is the mirror image of the graph of f in the line y = x.</figcaption></figure>
## mistakes
- Thinking f⁻¹(x) = 1/f(x).
- Looking for an inverse of a function that is not one-to-one.
- Forgetting to swap x and y at the end.
- Forgetting to restrict the domain of the inverse.
- Reflecting in the x-axis instead of the line y = x.
## memorize
- Inverse exists ⇔ one-to-one.
- y = f(x) → solve for x → swap.
- D and E swap.
- Graphs symmetric about y = x.
- x² (x ≥ 0) ↔ √x; sin ↔ arcsin.
## connections
This lesson builds on **Domain and range**, **Concept of a function**, **Graph of y = kx + b**, **Square root** and **Trigonometric equations**.
## advanced
**Increasing stays increasing.** If f is increasing, then f⁻¹ is also increasing; if f is decreasing, so is f⁻¹.

**Intersection with y = x.** For an increasing function, the graphs of f and f⁻¹ can meet only on the line y = x, so the equation f(x) = f⁻¹(x) reduces to f(x) = x.
## summary
An inverse function f⁻¹ undoes f: f⁻¹(f(x)) = x. It exists only when f is one-to-one, which can be checked with the horizontal line test; every strictly monotonic function is invertible. To find f⁻¹, write y = f(x), solve for x and swap x and y. The domain and range swap: D(f⁻¹) = E(f) and E(f⁻¹) = D(f). The graphs of f and f⁻¹ are symmetric about the line y = x. When a function is not one-to-one, its domain can be restricted: x² on x ≥ 0 has inverse √x, and sin x on [−π/2; π/2] has inverse arcsin x.
## revision
- The idea.
- When does an inverse exist?
- Finding the formula.
- Domain and range.
- Graphs.
- Restricting the domain.
## practice
Find the inverse of y = 5x − 2. :: **f⁻¹(x) = (x + 2)/5.**
Find the inverse of y = x³. :: **f⁻¹(x) = ∛x.**
f(3) = 7. What is f⁻¹(7)? :: **3.**
Does y = x² + 1 on R have an inverse? :: **No: it is not one-to-one, since f(1) = f(−1).**
## mcq
The graphs of f and f⁻¹ are symmetric about… | the x-axis | *the line y = x | the y-axis | the origin || Graphs.
D(f⁻¹) equals… | D(f) | *E(f) | R | E(f⁻¹) || Domain.
The inverse of y = x − 4 is… | y = x − 4 | *y = x + 4 | y = 4 − x | y = 1/(x − 4) || Formula.
An inverse exists if f is… | even | *one-to-one | periodic | bounded || Condition.
## written
Find the inverse of f(x) = (3x − 1)/(x + 2) and state its domain. :: **y(x + 2) = 3x − 1 → x(y − 3) = −2y − 1 → x = (2y + 1)/(3 − y); f⁻¹(x) = (2x + 1)/(3 − x), x ≠ 3.**
Explain why y = sin x needs a restricted domain to have an inverse, and which restriction gives arcsin. :: **On R sine is not one-to-one (sin 0 = sin π), so horizontal lines cut it many times; on [−π/2; π/2] it is increasing and takes every value in [−1; 1] once, giving arcsin x.**
## assessment
f⁻¹(x) means… | 1/f(x) | *the inverse function | f(x)⁻¹ | −f(x) || Notation.
The inverse of y = 2x is… | y = 2x | *y = x/2 | y = 2/x | y = x − 2 || Formula.
If (2; 9) is on f, then on f⁻¹ lies… | (2; 9) | *(9; 2) | (−2; −9) | (9; −2) || Graphs.
The inverse of y = x² for x ≥ 0 is… | y = −√x | *y = √x | y = x²/2 | y = 1/x² || Restriction.
A function that is its own inverse is… | y = x² | *y = 1/x | y = x + 1 | y = 2x || Self-inverse.
A strictly increasing function… | has no inverse | *has an inverse | is even | is periodic || Monotonic.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 10.
- OpenStax — Precalculus 2e, Inverse Functions (openstax.org).
- Khan Academy — Introduction to inverse functions (khanacademy.org).
