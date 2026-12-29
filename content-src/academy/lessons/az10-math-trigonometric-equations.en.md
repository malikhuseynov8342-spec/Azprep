@title Trigonometric equations
@level Grade 10 · Mathematics · Trigonometry
## intro
A Ferris wheel cabin is exactly at the height of the platform at certain moments — not once, but again and again, every turn. Equations like sin x = ½ behave the same way: because trigonometric functions are periodic, such an equation has **infinitely many** solutions. In this lesson you will learn the inverse functions arcsin, arccos and arctan, the general formulas for the solutions of sin x = a, cos x = a and tan x = a, the special cases, and the main methods for reducing more complicated equations to simple ones.
## objectives
- Define arcsin a, arccos a and arctan a and know their ranges.
- Solve sin x = a, cos x = a and tan x = a with the general formulas.
- Remember the special cases (a = 0, 1, −1).
- Solve equations reducible to quadratic ones by substitution.
- Solve equations by factorising and homogeneous equations by dividing by cos x.
## explanation
**1. Inverse functions.** For −1 ≤ a ≤ 1, **arcsin a** is the angle in **[−π/2; π/2]** whose sine is a; **arccos a** is the angle in **[0; π]** whose cosine is a. For any real a, **arctan a** is the angle in **(−π/2; π/2)** whose tangent is a. Examples: arcsin ½ = π/6, arccos(−½) = 2π/3, arctan 1 = π/4. Useful properties: **arcsin(−a) = −arcsin a**, **arctan(−a) = −arctan a**, but **arccos(−a) = π − arccos a**.

**2. The equation sin x = a.** If a > 1 or a < −1, there are **no solutions**, since sine never leaves [−1; 1]. If −1 ≤ a ≤ 1, on the unit circle the line y = a meets the circle at two points, x₁ = arcsin a and x₂ = π − arcsin a, and each repeats every 2π. Both series are combined in one formula: **x = (−1)ᵏ arcsin a + πk, k ∈ Z**. Example: sin x = ½ gives x = (−1)ᵏ π/6 + πk, that is π/6, 5π/6, 13π/6, …

**3. The equation cos x = a.** Again, there are solutions only if −1 ≤ a ≤ 1. The vertical line x = a cuts the circle at two points symmetric about the x-axis: **x = ±arccos a + 2πk, k ∈ Z**. Example: cos x = −½ gives x = ±2π/3 + 2πk. cos x = 2 has no solutions.

**4. The equation tan x = a and special cases.** For any a: **x = arctan a + πk, k ∈ Z** (the period of tangent is π). Example: tan x = −√3 gives x = −π/3 + πk. Special cases are written more simply: **sin x = 0 → x = πk**; **sin x = 1 → x = π/2 + 2πk**; **sin x = −1 → x = −π/2 + 2πk**; **cos x = 0 → x = π/2 + πk**; **cos x = 1 → x = 2πk**; **cos x = −1 → x = π + 2πk**.

**5. Reducing to a quadratic.** If an equation contains only one function, substitute: 2sin²x − sin x − 1 = 0; let t = sin x, then 2t² − t − 1 = 0, t = 1 or t = −½. So sin x = 1 → x = π/2 + 2πk, or sin x = −½ → x = (−1)ᵏ⁺¹ π/6 + πk. If both sin and cos appear, use sin²x = 1 − cos²x to keep one function. Always discard values of t outside [−1; 1].

**6. Factorising and homogeneous equations.** Move everything to one side and factorise: sin 2x = sin x → 2 sin x cos x − sin x = 0 → sin x (2cos x − 1) = 0, so **sin x = 0** (x = πk) or **cos x = ½** (x = ±π/3 + 2πk). An equation like **sin x = √3 cos x** is **homogeneous**: cos x = 0 does not satisfy it, so divide by cos x: **tan x = √3**, x = π/3 + πk. Never divide by an expression that might be zero without checking it separately.
## concepts
- arcsin a ∈ [−π/2; π/2], arccos a ∈ [0; π], arctan a ∈ (−π/2; π/2).
- sin x = a: x = (−1)ᵏ arcsin a + πk (for −1 ≤ a ≤ 1).
- cos x = a: x = ±arccos a + 2πk (for −1 ≤ a ≤ 1).
- tan x = a: x = arctan a + πk (for any a).
- Special cases for 0, 1 and −1.
- Methods: substitution, factorising, dividing by cos x.
## terms
Arcsine (arksinus) :: the angle in [−π/2; π/2] whose sine equals a given number.
Arccosine (arkkosinus) :: the angle in [0; π] whose cosine equals a given number.
Arctangent (arktangens) :: the angle in (−π/2; π/2) whose tangent equals a given number.
General solution (ümumi həll) :: a formula with a parameter k that gives all solutions.
Homogeneous equation (bircins tənlik) :: an equation in which every term has the same total degree in sin x and cos x.
Substitution (əvəzləmə) :: replacing an expression with a new variable.
## definitions
Trigonometric equation :: an equation in which the unknown appears under the sign of a trigonometric function; the simplest ones, sin x = a, cos x = a (solvable for −1 ≤ a ≤ 1) and tan x = a (solvable for any a), have the general solutions x = (−1)ᵏ arcsin a + πk, x = ±arccos a + 2πk and x = arctan a + πk, k ∈ Z, and more complex equations are reduced to them by substitution, factorising or division.
## steps
1. Reduce the equation to one function or factorise it.
2. If needed, substitute t and solve the algebraic equation.
3. Discard values of sin or cos outside [−1; 1].
4. Write the general solution for each simple equation.
5. Use the special-case formulas where possible.
6. Check a few solutions in the original equation.
## examples
- sin x = √2/2: x = (−1)ᵏ π/4 + πk.
- cos x = √3/2: x = ±π/6 + 2πk.
- tan x = 1: x = π/4 + πk.
- cos 2x = 0: 2x = π/2 + πk, x = π/4 + πk/2.
- sin x = 3: no solutions.
## applications
Trigonometric equations are used to find when a wave or oscillation reaches a given value, to calculate times of sunrise and tides, in electrical engineering for alternating current and in mechanics for periodic motion.
## formulas
$$ sin x = a → x = (−1)ᵏ arcsin a + πk || −1 ≤ a ≤ 1, k ∈ Z
$$ cos x = a → x = ±arccos a + 2πk || −1 ≤ a ≤ 1, k ∈ Z
$$ tan x = a → x = arctan a + πk || any a, k ∈ Z
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. sin x equals a: minus 1 to 1 only; x equals minus 1 to the k arcsin a plus pi k; k integer. cos x equals a: minus 1 to 1 only; x equals plus or minus arccos a plus 2 pi k; k integer. tan x equals a: any a; x equals arctan a plus pi k; k integer. Special cases: sin x equals 0 gives pi k; cos x equals 0 gives pi over 2 plus pi k; sin x equals 1 gives pi over 2 plus 2 pi k. Arc ranges: arcsin from minus pi over 2 to pi over 2; arccos from 0 to pi; arctan open interval. Methods: substitution t equals sin x; factorising; divide by cos x." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Trigonometric equations</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">sin x = a</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">−1 ≤ a ≤ 1</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(−1)ᵏ arcsin a + πk</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">k ∈ Z</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">cos x = a</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">−1 ≤ a ≤ 1</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">±arccos a + 2πk</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">k ∈ Z</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">tan x = a</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">any a</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">arctan a + πk</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">k ∈ Z</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Special</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sin x = 0: πk</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cos x = 0: π/2 + πk</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">sin x = 1: π/2 + 2πk</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Ranges</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">arcsin: [−π/2; π/2]</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">arccos: [0; π]</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">arctan: (−π/2; π/2)</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Methods</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">t = sin x</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">factorise</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">divide by cos x</text></svg><figcaption>Every simple trigonometric equation has infinitely many solutions; we write them with arcsin, arccos or arctan plus multiples of the period.</figcaption></figure>
## mistakes
- Giving only one solution, such as x = π/6 for sin x = ½.
- Writing + 2πk for tangent instead of + πk.
- Solving sin x = 2 instead of noticing there are no solutions.
- Dividing by sin x or cos x and losing solutions.
- Thinking arccos(−a) = −arccos a.
## memorize
- arcsin: [−π/2; π/2]; arccos: [0; π].
- sin x = a: (−1)ᵏ arcsin a + πk.
- cos x = a: ±arccos a + 2πk.
- tan x = a: arctan a + πk.
- cos x = 0: π/2 + πk.
## connections
This lesson builds on **Unit circle and trigonometric functions**, **Trigonometric identities**, **Addition and double-angle formulas**, **The quadratic formula and the discriminant** and **Radian measure**.
## advanced
**Solutions on an interval.** To find solutions in a given interval, substitute k = 0, ±1, ±2, … into the general formula and keep those that fall inside; for example, sin x = ½ on [0; 2π] gives π/6 and 5π/6.

**Auxiliary angle.** An equation a sin x + b cos x = c can be written as √(a² + b²) sin(x + φ) = c; it has solutions only if c² ≤ a² + b².
## summary
arcsin a is the angle in [−π/2; π/2] with sine a, arccos a the angle in [0; π] with cosine a, and arctan a the angle in (−π/2; π/2) with tangent a. The equation sin x = a has solutions only for −1 ≤ a ≤ 1: x = (−1)ᵏ arcsin a + πk; cos x = a likewise: x = ±arccos a + 2πk; tan x = a always: x = arctan a + πk, k ∈ Z. Special cases such as sin x = 0 → x = πk and cos x = 0 → x = π/2 + πk are written more simply. More complex equations are reduced to simple ones by substitution (often giving a quadratic), by factorising, or, for homogeneous equations, by dividing by cos x after checking that cos x = 0 is not a solution.
## revision
- Inverse functions.
- The equation sin x = a.
- The equation cos x = a.
- The equation tan x = a and special cases.
- Reducing to a quadratic.
- Factorising and homogeneous equations.
## practice
Solve cos x = 1. :: **x = 2πk, k ∈ Z.**
Solve sin x = −1. :: **x = −π/2 + 2πk.**
Solve tan x = √3/3. :: **x = π/6 + πk.**
Find arccos(−√2/2). :: **3π/4.**
## mcq
arcsin ½ equals… | π/3 | *π/6 | 5π/6 | π/4 || Inverse sine.
cos x = 1.5 has… | one solution | *no solutions | two solutions | infinitely many solutions || Range.
The general solution of tan x = a is… | arctan a + 2πk | *arctan a + πk | ±arctan a + 2πk | (−1)ᵏ arctan a + πk || Tangent.
cos x = 0 gives… | πk | *π/2 + πk | 2πk | π/2 + 2πk || Special case.
## written
Solve 2cos²x + cos x − 1 = 0. :: **t = cos x: 2t² + t − 1 = 0, t = ½ or t = −1; cos x = ½ → x = ±π/3 + 2πk; cos x = −1 → x = π + 2πk.**
Solve sin x + cos x = 0. :: **cos x = 0 is not a solution (then sin x = ±1); dividing by cos x gives tan x = −1, so x = −π/4 + πk.**
## assessment
arccos(−½) equals… | −π/3 | *2π/3 | π/3 | −2π/3 || Inverse cosine.
arctan(−1) equals… | 3π/4 | *−π/4 | π/4 | −3π/4 || Inverse tangent.
sin x = 0 gives… | 2πk | *πk | π/2 + πk | π + 2πk || Special case.
The solutions of cos x = ½ are… | (−1)ᵏ π/3 + πk | *±π/3 + 2πk | π/3 + πk | ±π/6 + 2πk || Cosine.
In 2sin²x − sin x − 1 = 0, the substitution is… | t = cos x | *t = sin x | t = tan x | t = 2x || Method.
The number of solutions of sin x = ½ on [0; 2π] is… | 1 | *2 | 3 | 4 || Interval.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 10.
- OpenStax — Precalculus 2e, Solving Trigonometric Equations (openstax.org).
- Khan Academy — Solving sinusoidal equations (khanacademy.org).
