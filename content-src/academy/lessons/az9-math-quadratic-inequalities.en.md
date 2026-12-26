@title Quadratic inequalities
@level Grade 9 · Mathematics · Quadratic function
## intro
A ball is thrown up, and its height is h = 20t − 5t². When is it higher than 15 m? This question leads to the inequality 20t − 5t² > 15 — a **quadratic inequality**. You already solve linear inequalities by moving terms; that does not work here. Instead, you will use what you know about the **parabola**: its roots split the x-axis into parts where the function is positive or negative. In this lesson you will learn a clear three-step method that works for every quadratic inequality.
## objectives
- Recognise a quadratic inequality and bring it to standard form.
- Solve it with the graph of the parabola.
- Write the answer as an interval or a union of intervals.
- Decide whether the roots are included (strict and non-strict signs).
- Handle the cases D = 0 and D < 0.
## explanation
**1. Standard form.** A quadratic inequality has the form **ax² + bx + c > 0** (or <, ≥, ≤), a ≠ 0. First move all terms to one side: x² > 3x + 4 → **x² − 3x − 4 > 0**. It is convenient (but not necessary) to make a > 0 by multiplying by −1 and **reversing the sign**: −x² + 4 ≥ 0 → x² − 4 ≤ 0.

**2. Step 1 — the roots.** Solve **ax² + bx + c = 0**. For x² − 3x − 4 = 0: D = 9 + 16 = 25, x = (3 ± 5)/2, so **x₁ = −1, x₂ = 4**. These points are where the parabola meets the x-axis.

**3. Step 2 — the sketch.** Draw the x-axis, mark the roots and sketch a parabola through them: branches **up** if a > 0, **down** if a < 0. No exact scale is needed — only the position relative to the axis matters.

**4. Step 3 — choose the parts.** **> 0** means the parabola is **above** the x-axis; **< 0** means **below**. For a > 0 the parabola is below between the roots and above outside them. So x² − 3x − 4 > 0 gives **x < −1 or x > 4**, that is **(−∞; −1) ∪ (4; +∞)**, while x² − 3x − 4 < 0 gives **(−1; 4)**. With **≥** or **≤** the roots are **included**: square brackets, [−1; 4].

**5. D = 0.** The parabola touches the axis at one point. x² − 6x + 9 > 0 is (x − 3)² > 0: true for **all x except 3**. (x − 3)² ≥ 0: **all x**. (x − 3)² < 0: **no solutions**. (x − 3)² ≤ 0: only **x = 3**.

**6. D < 0.** The parabola does not cross the axis: with a > 0 it is entirely above. x² + x + 5 > 0 — **all real numbers**; x² + x + 5 < 0 — **no solutions**. The ball: 20t − 5t² > 15 → t² − 4t + 3 < 0 → roots 1 and 3 → the ball is above 15 m for **1 < t < 3** s.
## concepts
- Standard form ax² + bx + c ∨ 0.
- Roots split the axis into intervals.
- a > 0: negative between the roots, positive outside.
- Strict sign — round brackets; non-strict — square brackets.
- D = 0: the parabola touches the axis.
- D < 0: the sign is the same for all x.
## terms
Quadratic inequality (kvadrat bərabərsizlik) :: an inequality of the form ax² + bx + c > 0 (or <, ≥, ≤), a ≠ 0.
Strict inequality (ciddi bərabərsizlik) :: an inequality with > or <.
Non-strict inequality (qeyri-ciddi bərabərsizlik) :: an inequality with ≥ or ≤.
Interval (aralıq) :: a set of numbers between two endpoints.
Union (birləşmə) :: the set of numbers belonging to at least one of the intervals, sign ∪.
Empty set (boş çoxluq) :: no solutions, written ∅.
## definitions
Graphical method for a quadratic inequality :: bring the inequality to ax² + bx + c ∨ 0, find the roots of ax² + bx + c = 0, sketch the parabola through them with branches up for a > 0 and down for a < 0, and take the values of x where it lies above the x-axis (for > 0) or below it (for < 0), including the roots for non-strict signs.
## steps
1. Move everything to one side.
2. Solve ax² + bx + c = 0.
3. Mark the roots on the axis.
4. Sketch the parabola by the sign of a.
5. Choose the parts above or below the axis.
6. Write the answer with correct brackets.
## examples
- x² − 9 < 0: roots ±3 → (−3; 3).
- x² − 2x ≥ 0: roots 0, 2 → (−∞; 0] ∪ [2; +∞).
- −x² + x + 6 > 0 → x² − x − 6 < 0 → (−2; 3).
- x² + 4 > 0: D < 0 → all x.
- (x + 1)² ≤ 0 → x = −1.
## applications
Quadratic inequalities find time intervals in physics (when a body is above a certain height), ranges of prices that give profit and the domain of expressions like √(x² − 4).
## formulas
$$ a > 0 ,  x₁ < x₂:  ax² + bx + c < 0  ⇔  x₁ < x < x₂ || between the roots
$$ a > 0:  ax² + bx + c > 0  ⇔  x < x₁ or x > x₂ || outside the roots
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. The idea: solve ax squared plus bx plus c greater than 0 or less than 0 using the parabola. Step 1: find the roots of ax squared plus bx plus c equals 0. Step 2: sketch the parabola, branches by the sign of a. Step 3: greater than 0 means above the x-axis, less than 0 below. Example: x squared minus 5x plus 6 less than 0: roots 2 and 3, answer between 2 and 3. No roots: the parabola is fully above or below; answer all numbers or none." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Quadratic inequalities</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">The idea</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ax² + bx + c > 0</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">or < 0</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">use the parabola</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Step 1</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">roots of</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ax² + bx + c = 0</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">D = b² − 4ac</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Step 2</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sketch parabola</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">a > 0: up</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">through the roots</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Step 3</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">> 0: above Ox</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">< 0: below Ox</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">≥: roots included</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Example</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">x² − 5x + 6 < 0</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">roots 2 and 3</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">answer (2; 3)</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">D < 0</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">no roots</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">a > 0: always > 0</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">all x or none</text></svg><figcaption>To solve a quadratic inequality, find the roots, sketch the parabola and choose where it is above (> 0) or below (< 0) the x-axis.</figcaption></figure>
## mistakes
- Forgetting to reverse the sign when multiplying by −1.
- Writing "between the roots" for > 0 with a > 0.
- Including the roots in a strict inequality.
- Answering "no solutions" whenever D < 0, without checking the sign.
- Writing −1 < x > 4 instead of a union.
## memorize
- Roots → sketch → choose.
- > 0 above, < 0 below.
- a > 0: < 0 between the roots.
- ≥, ≤: include roots.
- D < 0: all x or ∅.
## connections
This lesson builds on **Graph of y = ax²**, **Vertex form and transformations**, **Linear inequalities** and **The quadratic formula and the discriminant**, and is reviewed in **Inequalities review**.
## advanced
**Domain.** √(x² − 5x + 4) exists when x² − 5x + 4 ≥ 0: (−∞; 1] ∪ [4; +∞).

**Parameter.** x² + px + 9 > 0 holds for all x when D < 0: p² − 36 < 0, so −6 < p < 6.
## summary
A quadratic inequality ax² + bx + c > 0 (or <, ≥, ≤) is solved with the parabola. Move all terms to one side, find the roots of ax² + bx + c = 0, sketch the parabola through them (up for a > 0, down for a < 0) and take the x-values where it is above the axis for > 0 or below it for < 0. For a > 0 the expression is negative between the roots and positive outside them. Non-strict signs include the roots. If D = 0 the parabola touches the axis at one point; if D < 0 the expression has the same sign for all x, so the answer is all numbers or no solutions.
## revision
- Standard form.
- Step 1 — the roots.
- Step 2 — the sketch.
- Step 3 — choose the parts.
- D = 0.
- D < 0.
## practice
Solve x² − 4x < 0. :: **Roots 0 and 4 → (0; 4).**
Solve x² − x − 12 ≥ 0. :: **Roots −3 and 4 → (−∞; −3] ∪ [4; +∞).**
Solve −x² + 1 > 0. :: **x² − 1 < 0 → (−1; 1).**
Solve x² + 2x + 3 < 0. :: **D = −8 < 0, a > 0 → no solutions.**
## mcq
x² − 16 > 0 means… | (−4; 4) | *(−∞; −4) ∪ (4; +∞) | x > 16 | [−4; 4] || Outside the roots.
x² − 5x + 4 ≤ 0 means… | (1; 4) | *[1; 4] | (−∞; 1] | x ≥ 4 || Non-strict.
x² + 1 > 0 holds for… | no x | *all x | x > 1 | x > 0 || D < 0.
(x − 2)² > 0 holds for… | all x | *all x except 2 | x = 2 only | no x || D = 0.
## written
Solve 2x² − 7x + 3 > 0. :: **D = 49 − 24 = 25, x = 1/2 and 3; a > 0 → (−∞; 1/2) ∪ (3; +∞).**
For which t is h = 20t − 5t² at least 15? :: **t² − 4t + 3 ≤ 0 → 1 ≤ t ≤ 3 seconds.**
## assessment
To solve a quadratic inequality, first find… | the vertex only | *the roots of the equation | the y-intercept | the derivative || Method.
For a > 0, ax² + bx + c < 0 between the roots is… | false | *true | never possible | only for D < 0 || Sign.
A strict inequality uses… | square brackets | *round brackets at the roots | no brackets | ∅ || Brackets.
−x² + 9 ≥ 0 is equivalent to… | x² + 9 ≥ 0 | *x² − 9 ≤ 0 | x² − 9 ≥ 0 | x ≥ 3 || Reverse the sign.
x² + 6x + 9 < 0 has… | one solution | *no solutions | all x | two solutions || Perfect square.
The solution of x² ≥ 4 is… | [−2; 2] | *(−∞; −2] ∪ [2; +∞) | x ≥ 2 | (−2; 2) || Outside.
## sources
- Azerbaijan Ministry of Science and Education — Algebra textbook, Grade 9.
- DİM — Programme of the 9-year final exam in mathematics (dim.gov.az).
- Khan Academy — Quadratic inequalities (khanacademy.org).
