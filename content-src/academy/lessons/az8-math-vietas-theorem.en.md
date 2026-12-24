@title Vieta’s theorem
@level Grade 8 · Mathematics · Quadratic equations
## intro
Look at x² − 5x + 6 = 0. Its roots are 2 and 3. Notice: 2 + 3 = 5 and 2·3 = 6 — the coefficients of the equation are hidden in the roots! This is not a coincidence. The French mathematician **François Viète** (16th century) discovered a simple link between the roots of a quadratic equation and its coefficients. **Vieta’s theorem** lets us check roots, find them mentally, compose equations from given roots and predict the signs of roots without solving. In this lesson you will learn the theorem, its converse and its uses.
## objectives
- State Vieta’s theorem for a reduced and a general quadratic equation.
- Find the sum and product of roots without solving.
- Use the converse theorem to find roots mentally.
- Compose a quadratic equation from given roots.
- Determine the signs of roots from the coefficients.
## explanation
**1. Reduced quadratic equation.** An equation with a = 1, **x² + px + q = 0**, is called **reduced**. Any quadratic equation can be reduced by dividing by a.

**2. Vieta’s theorem.** If x₁ and x₂ are the roots of x² + px + q = 0, then **x₁ + x₂ = −p** and **x₁·x₂ = q**. For a general equation ax² + bx + c = 0: **x₁ + x₂ = −b/a**, **x₁·x₂ = c/a**. (The theorem applies when the roots exist, D ≥ 0.)

**3. Why it is true.** By the quadratic formula, x₁,₂ = (−b ± √D)/(2a). Adding: x₁ + x₂ = −2b/(2a) = −b/a. Multiplying: x₁·x₂ = (b² − D)/(4a²) = 4ac/(4a²) = c/a.

**4. Converse theorem.** If numbers m and n satisfy **m + n = −p** and **m·n = q**, then m and n are the roots of x² + px + q = 0. This helps to guess roots: x² − 7x + 12 = 0 → two numbers with sum 7 and product 12 → **3 and 4**.

**5. Composing equations.** Roots 4 and −1: sum 3, product −4, so the equation is **x² − 3x − 4 = 0**. In general: **x² − (x₁ + x₂)x + x₁x₂ = 0**.

**6. Signs of roots.** In x² + px + q = 0 with real roots: if **q < 0**, the roots have **different signs**; if **q > 0**, the roots have the **same sign** — both positive if −p > 0, both negative if −p < 0.
## concepts
- Reduced: x² + px + q = 0.
- x₁ + x₂ = −p, x₁·x₂ = q.
- General: −b/a and c/a.
- Converse — guessing roots.
- Composing: x² − (sum)x + product = 0.
- Signs from q and p.
## terms
Reduced quadratic equation (gətirilmiş kvadrat tənlik) :: a quadratic equation with leading coefficient 1.
Vieta’s theorem (Viyet teoremi) :: the sum of roots is −p and the product is q.
Converse theorem (tərs teorem) :: numbers with sum −p and product q are the roots.
Sum of roots (köklərin cəmi) :: x₁ + x₂.
Product of roots (köklərin hasili) :: x₁·x₂.
Coefficient (əmsal) :: a number multiplying a power of x in the equation.
## definitions
Vieta’s theorem :: if x₁ and x₂ are the roots of the reduced quadratic equation x² + px + q = 0, then x₁ + x₂ = −p and x₁·x₂ = q (for ax² + bx + c = 0: x₁ + x₂ = −b/a, x₁·x₂ = c/a); conversely, numbers whose sum is −p and product is q are the roots of x² + px + q = 0, which allows guessing roots, composing equations and finding the signs of roots.
## steps
1. Write the equation in standard form and, if needed, reduce it.
2. Read p and q (or a, b, c).
3. Write the sum −p and the product q.
4. Look for two numbers with this sum and product.
5. Check the roots by substitution.
6. To compose an equation, use x² − (x₁ + x₂)x + x₁x₂ = 0.
## examples
- x² + 6x + 8 = 0: sum −6, product 8 → roots −2 and −4.
- x² − x − 12 = 0: sum 1, product −12 → roots 4 and −3.
- 2x² − 7x + 3 = 0: sum 7/2, product 3/2 → roots 3 and 1/2.
- Roots 5 and 2 → x² − 7x + 10 = 0.
- x² + 4x − 21 = 0: q < 0, roots of different signs (3 and −7).
## applications
Vieta’s theorem speeds up solving and checking quadratic equations in exams and is used to compose equations in problems and in further algebra.
## formulas
$$ x² + px + q = 0 :  x₁ + x₂ = −p ,  x₁ · x₂ = q || reduced form
$$ ax² + bx + c = 0 :  x₁ + x₂ = −b/a ,  x₁ · x₂ = c/a || general form
$$ x² − (x₁ + x₂)x + x₁x₂ = 0 || composing
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards about Vieta’s theorem. Reduced equation x squared plus p x plus q equals 0: sum of roots equals minus p, product equals q. General equation a x squared plus b x plus c equals 0: sum equals minus b over a, product equals c over a. Example x squared minus 5x plus 6 equals 0: sum 5, product 6, roots 2 and 3. Converse: if two numbers have sum minus p and product q, they are roots. Composing: roots 4 and minus 1 give x squared minus 3x minus 4 equals 0. Signs: product negative means roots of different signs." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Vieta’s theorem</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Reduced form</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">x² + px + q = 0</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">x₁ + x₂ = −p</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">x₁·x₂ = q</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">General form</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ax² + bx + c = 0</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">x₁ + x₂ = −b/a</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">x₁·x₂ = c/a</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Example</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">x² − 5x + 6 = 0</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sum 5, product 6</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">roots 2 and 3</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Converse</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sum = −p</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">product = q</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">⇒ they are roots</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Compose</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">roots 4 and −1</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sum 3, product −4</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">x² − 3x − 4 = 0</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Signs</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">q < 0:</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">different signs</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">q > 0: same sign</text></svg><figcaption>Vieta’s theorem links the roots with the coefficients: in x² + px + q = 0, x₁ + x₂ = −p and x₁·x₂ = q.</figcaption></figure>
## mistakes
- Writing x₁ + x₂ = p instead of −p.
- Forgetting to divide by a in a general equation.
- Using Vieta when the equation has no real roots.
- Finding numbers with the right product but wrong sum.
- Mixing up the signs when composing an equation.
## memorize
- Sum = −p.
- Product = q.
- −b/a and c/a.
- q < 0 → different signs.
- x² − Sx + P = 0.
## connections
This lesson continues **Incomplete quadratic equations** and **The quadratic formula and the discriminant**. Next: **Problems leading to quadratic equations**.
## advanced
**Symmetric expressions.** x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂. For x² − 5x + 6 = 0: 25 − 12 = 13.

**Factoring.** If x₁ and x₂ are roots, then ax² + bx + c = a(x − x₁)(x − x₂).
## summary
A reduced quadratic equation has the form x² + px + q = 0. By Vieta’s theorem its roots satisfy x₁ + x₂ = −p and x₁·x₂ = q; for ax² + bx + c = 0 the sum is −b/a and the product c/a. The converse theorem says that numbers with sum −p and product q are the roots, so roots can often be found mentally. An equation with given roots is x² − (x₁ + x₂)x + x₁x₂ = 0. If q < 0, the roots have different signs; if q > 0, the same sign, determined by −p.
## revision
- Reduced quadratic equation.
- Vieta’s theorem.
- Why it is true.
- Converse theorem.
- Composing equations.
- Signs of roots.
## practice
Find the sum and product of the roots of x² − 9x + 14 = 0. :: **Sum 9, product 14 (roots 2 and 7).**
Find the roots of x² + 5x + 6 = 0 mentally. :: **−2 and −3.**
Compose an equation with roots −3 and 5. :: **x² − 2x − 15 = 0.**
What are the signs of the roots of x² − 2x − 35 = 0? :: **Different signs, since q = −35 < 0 (roots 7 and −5).**
## mcq
In x² + px + q = 0 the sum of roots is… | p | *−p | q | −q || Sum.
In 3x² − 6x + 2 = 0 the product of roots is… | 2 | *2/3 | −2 | 6 || c/a.
The roots of x² − 8x + 15 = 0 are… | −3 and −5 | *3 and 5 | 1 and 15 | −1 and −15 || Converse.
If q < 0, the roots are… | both positive | *of different signs | both negative | equal || Signs.
## written
Explain how to find the roots of x² − 10x + 21 = 0 by Vieta’s theorem. :: **We need two numbers with sum 10 and product 21; these are 3 and 7; check: 9 − 30 + 21 = 0 and 49 − 70 + 21 = 0.**
One root of x² + px − 12 = 0 is 4. Find the other root and p. :: **x₁·x₂ = −12, so x₂ = −3; x₁ + x₂ = 1 = −p, so p = −1.**
## assessment
In 2x² + 8x − 10 = 0 the sum of roots is… | 8 | *−4 | 4 | −5 || −b/a.
The equation with roots 1 and 6 is… | x² + 7x + 6 = 0 | *x² − 7x + 6 = 0 | x² − 6x + 7 = 0 | x² + 6x − 7 = 0 || Compose.
x₁ + x₂ = −p holds for… | x³ + px = 0 | *x² + px + q = 0 | px + q = 0 | any equation || Reduced.
For x² − 5x + 6 = 0, x₁² + x₂² equals… | 11 | *13 | 25 | 36 || Symmetric.
If both roots are negative, then… | q < 0 | *q > 0 and p > 0 | q > 0 and p < 0 | p = 0 || Signs.
Vieta’s theorem was discovered by… | Pythagoras | *François Viète | Euclid | al-Khwarizmi || History.
## sources
- Azerbaijan Ministry of Science and Education — Mathematics textbook, Grade 8.
- OpenStax — Algebra and Trigonometry: quadratic equations.
- Encyclopaedia Britannica — François Viète.
