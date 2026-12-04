@title The quadratic formula and the discriminant
@level Grade 8 · Mathematics · Quadratic equations
## intro
Equations like x² − 5x + 6 = 0 appear everywhere: in the path of a thrown ball, in area problems, in profit calculations. Some can be solved by spotting factors, but many cannot. The **quadratic formula** solves *every* quadratic equation, and a small part of it — the **discriminant** — tells you in advance how many solutions there are.
## objectives
- Recognise a quadratic equation in standard form ax² + bx + c = 0 and identify a, b and c.
- Calculate the discriminant D = b² − 4ac and use it to decide the number of real roots.
- Solve quadratic equations with the quadratic formula.
- Check solutions by substitution.
## explanation
A **quadratic equation** has the standard form ax² + bx + c = 0, where a ≠ 0. The numbers a, b and c are the *coefficients*; c is the *constant term*.

**The discriminant.** The expression D = b² − 4ac is called the discriminant (from Latin *discriminare*, “to distinguish”), because it distinguishes three cases:
- D > 0 — two different real roots;
- D = 0 — one real root (two equal roots);
- D < 0 — no real roots.

**The quadratic formula.** If D ≥ 0, the roots are
$$ x = ( −b ± √D ) / (2a) || D = b² − 4ac
The sign ± gives two roots: x₁ = (−b + √D)/(2a) and x₂ = (−b − √D)/(2a).

**Where it comes from.** The formula is obtained by *completing the square*: divide by a, move c/a to the right, add (b/2a)² to both sides, and take the square root. This is why the formula works for every quadratic equation.
## concepts
- **Root (solution)**: a value of x that makes the equation true.
- **Standard form**: all terms on the left, zero on the right, powers in decreasing order.
- The **graph** of y = ax² + bx + c is a parabola; its roots are where it crosses the x-axis. D tells you whether it crosses twice, touches once, or never meets the axis.
## terms
Coefficient :: a number multiplying a variable, such as a, b in ax² + bx.
Discriminant :: D = b² − 4ac; decides the number of real roots.
Root :: a solution of the equation.
Completing the square :: rewriting an expression as (x + p)² + q.
## definitions
Quadratic equation :: an equation of the form ax² + bx + c = 0 with a ≠ 0.
Quadratic formula :: x = (−b ± √(b² − 4ac)) / (2a).
## steps
1. Move all terms to one side to get ax² + bx + c = 0.
2. Write down a, b and c **with their signs**.
3. Calculate D = b² − 4ac.
4. If D < 0, write “no real roots” and stop.
5. If D ≥ 0, use x = (−b ± √D)/(2a).
6. Check each root by substituting it back.
7. **Example:** 2x² − 3x − 2 = 0. a = 2, b = −3, c = −2. D = 9 + 16 = 25. x = (3 ± 5)/4, so x₁ = 2, x₂ = −0.5.
## examples
- **Area**: a rectangle is 3 m longer than it is wide and has area 40 m². Then x(x + 3) = 40, x² + 3x − 40 = 0, D = 9 + 160 = 169, x = (−3 ± 13)/2 → x = 5 (a width cannot be negative). The rectangle is 5 m × 8 m.
- **Throwing a ball**: height h = 20t − 5t². When is h = 15 m? 5t² − 20t + 15 = 0 → t² − 4t + 3 = 0 → t = 1 s and t = 3 s (going up and coming down).
- **Business**: profit P = −x² + 12x − 20 is zero when x = 2 or x = 10 — the “break-even” points.
## applications
Quadratic equations are used in physics (motion under gravity), engineering (designing arches and satellite dishes, which are parabolas), economics (maximising revenue) and computer graphics (finding where a ray meets a curved surface).
## formulas
$$ ax² + bx + c = 0 ,  a ≠ 0 || standard form
$$ D = b² − 4ac || discriminant
$$ x₁,₂ = ( −b ± √D ) / (2a) || quadratic formula
$$ if b = 2k:  x = ( −k ± √(k² − ac) ) / a || shortcut for an even b
## diagram
<figure><svg viewBox="0 0 540 220" role="img" aria-label="Three parabolas for D greater than, equal to and less than zero"><g fill="none" stroke-width="2.5"><line x1="10" y1="150" x2="170" y2="150" stroke="currentColor" stroke-width="1.5"/><path d="M30 40 Q 90 300 150 40" stroke="#c8b07e"/><line x1="190" y1="150" x2="350" y2="150" stroke="currentColor" stroke-width="1.5"/><path d="M210 40 Q 270 260 330 40" stroke="#00b5e2"/><line x1="370" y1="150" x2="530" y2="150" stroke="currentColor" stroke-width="1.5"/><path d="M390 20 Q 450 200 510 20" stroke="#ef3340"/></g><g fill="currentColor" font-size="14"><circle cx="66" cy="150" r="4" fill="#c8b07e"/><circle cx="114" cy="150" r="4" fill="#c8b07e"/><circle cx="270" cy="150" r="4" fill="#00b5e2"/><text x="40" y="190">D &gt; 0: two roots</text><text x="215" y="190">D = 0: one root</text><text x="395" y="190">D &lt; 0: no real roots</text></g></svg><figcaption>The parabola y = ax² + bx + c crosses the x-axis twice, touches it once, or misses it — exactly as the discriminant predicts.</figcaption></figure>
## mistakes
- **Losing the sign of b.** If b = −3, then −b = 3 and b² = 9 (not −9).
- **Dividing only √D by 2a.** The whole numerator (−b ± √D) is divided by 2a.
- **Not putting the equation in standard form first**, e.g. using x² = 5x − 6 directly.
- **Writing √D when D < 0.** Then there are no real roots.
- **Forgetting to check** whether a root makes sense in a word problem (lengths cannot be negative).
## memorize
- D = b² − 4ac.
- D > 0 → 2 roots, D = 0 → 1 root, D < 0 → none.
- x = (−b ± √D) / (2a).
- Always check by substitution.
## connections
This topic builds on **square roots** and **special products** (completing the square). It leads to **Vieta’s theorem** (x₁ + x₂ = −b/a, x₁·x₂ = c/a), **quadratic inequalities** and the **quadratic function** (Grade 9), and it is used constantly in physics and in entrance-exam problems.
## advanced
When D < 0 the equation has no *real* roots, but it does have two *complex* roots, written with the imaginary unit i, where i² = −1: x = (−b ± i√(−D))/(2a). Complex numbers are studied at university and are essential in electrical engineering and quantum physics. Historically, methods equivalent to completing the square appear in Babylonian clay tablets (about 1800 BCE), and al-Khwarizmi described systematic geometric solutions in the 9th century — the word “algebra” comes from the title of his book.
## summary
Any quadratic equation ax² + bx + c = 0 can be solved with x = (−b ± √D)/(2a), where D = b² − 4ac. The discriminant decides the number of real roots: two, one or none. Put the equation in standard form, keep the signs of a, b, c, and check your answers.
## revision
- Standard form first.
- a, b, c with signs.
- D decides: >0, =0, <0.
- Formula: (−b ± √D)/(2a).
- Check roots; reject impossible ones in word problems.
## practice
Solve x² − 5x + 6 = 0. :: D = 25 − 24 = 1; x = (5 ± 1)/2 → **x₁ = 3, x₂ = 2**.
How many real roots has x² + 4x + 4 = 0? :: D = 16 − 16 = 0 → **one root**, x = −2.
Solve x² + x + 1 = 0. :: D = 1 − 4 = −3 < 0 → **no real roots**.
Solve 3x² − 2x − 1 = 0. :: D = 4 + 12 = 16; x = (2 ± 4)/6 → **x₁ = 1, x₂ = −1/3**.
## mcq
For 2x² − 7x + 3 = 0, the coefficient b is: | 7 | *−7 | 2 | 3 || b is the coefficient of x, including its sign: −7.
If D < 0, the equation has: | two roots | one root | *no real roots | infinitely many roots || A negative discriminant means the parabola does not reach the x-axis.
The discriminant of x² − 6x + 9 = 0 is: | 72 | 18 | *0 | −36 || D = 36 − 36 = 0.
The roots of x² − 9 = 0 are: | 9 and −9 | *3 and −3 | 3 only | no real roots || x² = 9, so x = ±3 (here b = 0, D = 36).
## written
The product of two consecutive positive integers is 132. Find them. :: Let the numbers be n and n + 1: n² + n − 132 = 0. D = 1 + 528 = 529 = 23². n = (−1 ± 23)/2 → n = 11 (the negative root is rejected). The numbers are **11 and 12**.
For which values of k does x² + kx + 9 = 0 have exactly one root? :: One root means D = 0: k² − 36 = 0, so **k = 6 or k = −6**.
## assessment
The quadratic formula is: | x = (b ± √D)/(2a) | *x = (−b ± √D)/(2a) | x = (−b ± D)/(2a) | x = −b ± √D/(2a) || The whole expression −b ± √D is divided by 2a.
The discriminant of 3x² + 2x − 1 = 0 is: | −8 | 4 | *16 | 8 || D = 2² − 4·3·(−1) = 4 + 12 = 16.
How many real roots does x² + 2x + 5 = 0 have? | two | one | *none | three || D = 4 − 20 = −16 < 0.
The roots of x² − 7x + 10 = 0 are: | −2 and −5 | *2 and 5 | 1 and 10 | 7 and 10 || D = 49 − 40 = 9; x = (7 ± 3)/2 → 5 and 2.
A rectangle’s length is 2 m more than its width; its area is 24 m². Its width is: | 6 m | *4 m | 3 m | 2 m || x(x + 2) = 24 → x² + 2x − 24 = 0 → x = 4 (reject −6).
Which equation has exactly one real root? | x² − 4 = 0 | x² + 1 = 0 | *x² − 10x + 25 = 0 | x² − 3x = 0 || D = 100 − 100 = 0, so x = 5 is the only root.
## sources
- OpenStax, *Intermediate Algebra 2e*, Rice University, 2020 — Chapter 9: Quadratic Equations and Functions (free online).
- OpenStax, *College Algebra 2e*, Rice University, 2021 — Section 2.5: Quadratic Equations.
