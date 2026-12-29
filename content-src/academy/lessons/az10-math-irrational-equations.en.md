@title Irrational equations
@level Grade 10 · Mathematics · Powers and roots
## intro
A pendulum’s period is T = 2π√(L/g). If you want a clock whose pendulum swings with a given period, you must solve an equation in which the unknown L stands **under a root sign**. Such equations are called **irrational equations**. They look simple, but they hide a trap: the usual method — raising both sides to a power — can produce “solutions” that do not actually satisfy the original equation. In this lesson you will learn how to solve irrational equations correctly and how to avoid or detect these **extraneous roots**.
## objectives
- Recognise irrational equations.
- Solve equations by isolating the root and raising both sides to a power.
- Explain why extraneous roots appear and check solutions.
- Use the condition g ≥ 0 for the equation √f = g.
- Solve equations with cube roots, two roots and substitutions.
## explanation
**1. What is an irrational equation?** An equation in which the unknown appears **under a root** (or in a power with a fractional exponent) is called **irrational**: √(x + 3) = x − 3, ∛(2x − 1) = 3, √x + √(x + 5) = 5. The main idea is to get rid of the root by raising both sides to the appropriate power.

**2. Basic method.** First **isolate the root** on one side. Then **raise both sides** to the power equal to the index of the root, and solve the resulting equation. Example: √(2x − 1) = 3 → 2x − 1 = 9 → x = 5. Check: √9 = 3 ✓. Quick observation: an equation like √(x − 5) = −2 has **no solutions** at all, because an arithmetic square root is never negative.

**3. Extraneous roots.** Squaring is not an equivalent transformation: from a = b follows a² = b², but a² = b² also holds when a = −b. Example: √(x + 3) = x − 3. Squaring: x + 3 = x² − 6x + 9, so x² − 7x + 6 = 0, x = 1 or x = 6. Check x = 1: √4 = 2, but 1 − 3 = −2 — **false**, so x = 1 is an **extraneous root**. Check x = 6: √9 = 3 = 6 − 3 ✓. **Answer: x = 6.** Therefore, after squaring, **always check** every candidate in the original equation.

**4. Equivalent condition.** Instead of checking, you can use the equivalence: **√f = g ⇔ g ≥ 0 and f = g²** (the condition f ≥ 0 then holds automatically). In the example above, x − 3 ≥ 0 means x ≥ 3, so x = 1 is rejected immediately. This method is especially useful when the candidates are awkward numbers that are hard to check.

**5. Odd roots and two roots.** Raising to an **odd** power is an equivalent transformation, so **cube roots** do not create extraneous roots: ∛(x − 2) = 3 → x − 2 = 27 → **x = 29**. With **two square roots**, isolate one, square, then isolate the other and square again: √(x + 5) = 5 − √x → x + 5 = 25 − 10√x + x → 10√x = 20 → √x = 2 → x = 4; check: √9 + √4 = 5 ✓.

**6. Substitution.** If the same root appears several times, introduce a new variable. Example: x − √x − 6 = 0; let **t = √x, t ≥ 0**: t² − t − 6 = 0, t = 3 or t = −2. Since t ≥ 0, only t = 3, so √x = 3, **x = 9**. Another example: x^(2/3) − 5x^(1/3) + 4 = 0 with t = ∛x gives t = 1 or 4, so x = 1 or 64.
## concepts
- Irrational equation: the unknown is under a root.
- Isolate the root, raise to a power, solve.
- Squaring can create extraneous roots.
- Check every candidate, or use √f = g ⇔ g ≥ 0, f = g².
- Cubing gives no extraneous roots.
- Two roots: isolate and square twice; substitution t = √x, t ≥ 0.
## terms
Irrational equation (irrasional tənlik) :: an equation with the unknown under a root sign.
Extraneous root (kənar kök) :: a value obtained during solving that does not satisfy the original equation.
Isolating (təkləmə) :: moving a root to one side of the equation alone.
Equivalent equations (eynigüclü tənliklər) :: equations with exactly the same solutions.
Check (yoxlama) :: substituting a value into the original equation.
Substitution (əvəzləmə) :: replacing a repeated expression with a new variable.
## definitions
Irrational equation :: an equation in which the unknown appears under the sign of a root; it is solved by isolating the root and raising both sides to the power equal to its index, and because raising to an even power is not an equivalent transformation, the candidates must be checked in the original equation or the condition √f = g ⇔ g ≥ 0 and f = g² must be used to exclude extraneous roots.
## steps
1. Isolate the root on one side.
2. If the root equals a negative number, there is no solution.
3. Raise both sides to the power of the index.
4. Solve the resulting equation.
5. If there is another root, repeat steps 1–4.
6. Check every candidate in the original equation.
## examples
- √(x − 1) = 4: x = 17.
- √(3 − x) = x − 1: x = 2 (x = −1 extraneous).
- ∛(x + 1) = −2: x = −9.
- √(x² + 9) = 5: x = ±4.
- √(x + 2) = −1: no solution.
## applications
Irrational equations arise when a formula contains a root: the period of a pendulum, the speed of a falling body v = √(2gh), the side of a square from its area, the distance in the plane through the Pythagorean theorem, and in physics problems with energy and speed.
## formulas
$$ √f = g ⇔ g ≥ 0, f = g² || equivalent condition
$$ ∛f = g ⇔ f = g³ || odd roots: no extra roots
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Definition: unknown under a root; root of x plus 3 equals x minus 3; irrational equation. Method: isolate the root; raise both sides to the power; solve. Danger: squaring adds roots; extraneous roots; always check. Condition: root f equals g; g at least 0; f equals g squared. Cube roots: cube both sides; no extraneous roots; cube root of x minus 2 equals 3 gives 29. Tricks: substitution t equals root x; t at least 0; root equals negative has no solution." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Irrational equations</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Definition</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">x under a root</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">√(x + 3) = x − 3</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">irrational equation</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Method</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">isolate the root</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">raise to a power</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">solve</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Danger</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">squaring adds roots</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">extraneous</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">always check</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Condition</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">√f = g</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">g ≥ 0</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">f = g²</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Cube roots</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cube both sides</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">no extra roots</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">∛(x − 2) = 3 → 29</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Tricks</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">t = √x</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">t ≥ 0</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">√… = −2: none</text></svg><figcaption>To solve an irrational equation, isolate the root and raise both sides to a power — but squaring can add extraneous roots, so always check.</figcaption></figure>
## mistakes
- Not checking the candidates after squaring.
- Squaring before isolating the root: (√a + b)² ≠ a + b².
- Accepting a negative t in the substitution t = √x.
- Thinking √(x − 5) = −2 has a solution.
- Rejecting roots of cube-root equations without reason.
## memorize
- Isolate, then raise to a power.
- Squaring may add extraneous roots.
- Check or use g ≥ 0.
- Cubing is safe.
- √… cannot be negative.
## connections
This lesson builds on **n-th roots**, **Rational exponents**, **Square root**, **The quadratic formula and the discriminant** and **Domain and range**.
## advanced
**Graphical view.** The solutions of √(x + 3) = x − 3 are the x-coordinates of the intersection points of y = √(x + 3) and y = x − 3; the graphs meet only once, at x = 6. The extraneous root x = 1 corresponds to the intersection of y = x − 3 with the lower branch y = −√(x + 3).

**Domain first.** Finding the domain before solving can reveal that there are no solutions: √(x − 4) + √(2 − x) = 1 requires x ≥ 4 and x ≤ 2 at the same time, which is impossible.
## summary
An irrational equation contains the unknown under a root. To solve it, isolate the root and raise both sides to the power of its index; with two roots, repeat this twice; with repeated roots, substitute t = √x with t ≥ 0. Raising to an even power is not an equivalent transformation and can produce extraneous roots, so every candidate must be checked in the original equation, or the condition √f = g ⇔ g ≥ 0 and f = g² must be used. Raising to an odd power, as with cube roots, gives no extraneous roots. An arithmetic root can never equal a negative number.
## revision
- What is an irrational equation?
- Basic method.
- Extraneous roots.
- Equivalent condition.
- Odd roots and two roots.
- Substitution.
## practice
Solve √(x + 7) = 3. :: **x = 2.**
Solve √(x + 1) = x − 1. :: **x = 3 (x = 0 is extraneous).**
Solve ∛(5x + 2) = 3. :: **x = 5.**
Solve √(2x − 3) = −5. :: **No solution.**
## mcq
After squaring an equation you must… | add 1 | *check the roots | divide by x | change the sign || Extraneous roots.
√(x − 2) = 3 has the solution… | 5 | *11 | 7 | 9 || Basic.
∛x = −2 has the solution… | 8 | *−8 | no solution | ±8 || Cube root.
In the substitution t = √x, t must be… | negative | *non-negative | an integer | greater than 1 || Substitution.
## written
Solve √(2x + 3) = x and explain each step. :: **Condition x ≥ 0; square: 2x + 3 = x², x² − 2x − 3 = 0, x = 3 or x = −1; x = −1 violates x ≥ 0 (extraneous); answer x = 3, check √9 = 3.**
Solve √x + √(x − 3) = 3. :: **√(x − 3) = 3 − √x → x − 3 = 9 − 6√x + x → 6√x = 12 → √x = 2 → x = 4; check: 2 + 1 = 3, so x = 4.**
## assessment
Which equation is irrational? | x² = 4 | *√x = 4 | 2x = 4 | x/2 = 4 || Definition.
√(x + 3) = x − 3 has the solution… | 1 | *6 | 1 and 6 | none || Extraneous roots.
√f = g is equivalent to g ≥ 0 and… | f = g | *f = g² | f² = g | f ≥ g || Condition.
x − 5√x + 6 = 0 has solutions… | 2 and 3 | *4 and 9 | −2 and −3 | 4 only || Substitution.
Cubing both sides of an equation… | can add extraneous roots | *gives no extraneous roots | loses roots | is forbidden || Odd roots.
√(x² − 16) = 3 has solutions… | ±4 | *±5 | 5 only | none || Basic.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 10.
- OpenStax — College Algebra 2e, Other Types of Equations: radical equations (openstax.org).
- Khan Academy — Solving square-root equations (khanacademy.org).
