@title Vertex form and transformations
@level Grade 9 · Mathematics · Quadratic function
## intro
You already know the parabola y = ax² with its vertex at the origin. But the path of a ball or the arch of a bridge rarely starts at (0; 0). Every quadratic function **y = ax² + bx + c** has the same parabola shape — just **moved** to another place. In this lesson you will learn to see that move: write the function in **vertex form** y = a(x − m)² + n, find the vertex of any parabola and sketch its graph quickly by shifting y = ax².
## objectives
- Describe how y = a(x − m)² + n is obtained from y = ax².
- Find the vertex and axis of a parabola in vertex form.
- Find the vertex of y = ax² + bx + c with m = −b/(2a).
- Convert the general form to vertex form by completing the square.
- Sketch the graph using vertex, axis, zeros and y-intercept.
## explanation
**1. Vertical shift.** The graph of **y = ax² + n** is the parabola y = ax² moved **n units up** (n > 0) or **|n| units down** (n < 0). Every y-value simply grows by n. Vertex: **(0; n)**. Example: y = x² − 3 has its vertex at (0; −3).

**2. Horizontal shift.** The graph of **y = a(x − m)²** is y = ax² moved **m units right** (m > 0) or **|m| units left** (m < 0). Watch the sign: y = (x − 2)² moves **right** by 2, and y = (x + 3)² = (x − (−3))² moves **left** by 3. Reason: the value that y = x² had at 0 now appears at x = m. Vertex: **(m; 0)**.

**3. Vertex form.** Combining both shifts gives **y = a(x − m)² + n**: a parabola of the same shape as y = ax², with its **vertex at (m; n)** and **axis x = m**. The number a still decides direction and width. Example: y = −2(x + 1)² + 5 — branches down, vertex (−1; 5), greatest value 5.

**4. Vertex of the general form.** For **y = ax² + bx + c** the vertex has **m = −b/(2a)** and **n = y(m)**, found by substituting. Example: y = x² − 6x + 5: m = 6/2 = 3, n = 9 − 18 + 5 = −4, vertex **(3; −4)**.

**5. Completing the square.** To get the vertex form, use the special product (x − k)² = x² − 2kx + k²: x² − 6x + 5 = (x² − 6x + 9) − 9 + 5 = **(x − 3)² − 4**. If a ≠ 1, first take a out of the x-terms: 2x² + 8x + 1 = 2(x² + 4x) + 1 = 2(x + 2)² − 8 + 1 = 2(x + 2)² − 7.

**6. Sketching.** Find: direction (sign of a), **vertex** and **axis**, **y-intercept** (0; c), **zeros** (solve ax² + bx + c = 0, if D ≥ 0), and one pair of symmetric points. For y = x² − 6x + 5: up, vertex (3; −4), axis x = 3, crosses Oy at (0; 5), zeros x = 1 and x = 5 — symmetric about x = 3, as they must be.
## concepts
- y = ax² + n: shift up/down by n.
- y = a(x − m)²: shift right by m (opposite sign in the bracket).
- Vertex form y = a(x − m)² + n, vertex (m; n).
- General form: m = −b/(2a), n = y(m).
- Completing the square turns general into vertex form.
- Zeros are symmetric about the axis x = m.
## terms
Vertex form (təpə şəkli) :: the form y = a(x − m)² + n of a quadratic function.
General form (ümumi şəkil) :: the form y = ax² + bx + c.
Shift, translation (paralel köçürmə) :: moving a graph without changing its shape.
Completing the square (tam kvadrat ayırma) :: rewriting x² + px as (x + p/2)² − p²/4.
Zero of a function (funksiyanın sıfırı) :: the x where y = 0.
y-intercept (Oy ilə kəsişmə) :: the point (0; c) where the graph meets the y-axis.
## definitions
Vertex form of a quadratic function :: the notation y = a(x − m)² + n, which shows that the graph is the parabola y = ax² shifted m units horizontally (right for m > 0) and n units vertically (up for n > 0), with vertex (m; n) and axis of symmetry x = m; for y = ax² + bx + c, m = −b/(2a) and n = y(m).
## steps
1. Find m = −b/(2a).
2. Find n by substituting m.
3. Note the direction from the sign of a.
4. Draw the axis x = m and mark the vertex.
5. Mark (0; c) and its mirror point.
6. Add the zeros and draw the parabola.
## examples
- y = (x − 4)² + 1: vertex (4; 1), least value 1.
- y = −(x + 2)²: vertex (−2; 0), branches down.
- y = x² + 4x: m = −2, n = 4 − 8 = −4 → (−2; −4).
- y = 3x² − 6x + 2 = 3(x − 1)² − 1.
- y = x² + 2 is y = x² moved up 2.
## applications
The vertex gives the maximum or minimum: the highest point of a thrown ball, the greatest area of a fence of fixed length, the minimum cost in economic problems.
## formulas
$$ y = a(x − m)² + n  →  vertex (m; n) || vertex form
$$ m = −b / (2a) ,  n = y(m) || vertex of y = ax² + bx + c
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Vertex form: y equals a times x minus m squared plus n; vertex at m, n. Shift right or left: x minus m moves the graph m units right; x plus 3 moves it 3 left. Shift up or down: plus n moves it n units up, minus n down. Vertex of the general form: m equals minus b over 2a; n is y at m. Example: y equals x squared minus 4x plus 3 equals x minus 2 squared minus 1; vertex 2, minus 1. Axis and zeros: axis x equals m; zeros from the equation y equals 0." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Vertex form and transformations</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Vertex form</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">y = a(x − m)² + n</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">vertex (m; n)</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">same a, same shape</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Left / right</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(x − m)²: m right</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(x + 3)²: 3 left</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">sign is opposite</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Up / down</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">+ n: n up</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">− n: n down</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">y = x² + 2: up 2</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">General form</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">y = ax² + bx + c</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">m = −b / (2a)</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">n = y(m)</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Example</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">x² − 4x + 3</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">= (x − 2)² − 1</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">vertex (2; −1)</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Axis, zeros</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">axis x = m</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">zeros: y = 0</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">y-intercept: c</text></svg><figcaption>In vertex form y = a(x − m)² + n the parabola y = ax² is shifted m units horizontally and n units vertically; the vertex of y = ax² + bx + c has x = −b/(2a).</figcaption></figure>
## mistakes
- Reading y = (x − 3)² as a shift to the left.
- Forgetting the minus in m = −b/(2a).
- When completing the square, not subtracting the added number.
- Not taking a out of the bracket when a ≠ 1.
- Thinking the shift changes the width of the parabola.
## memorize
- y = a(x − m)² + n: vertex (m; n).
- Bracket sign is opposite to the shift.
- m = −b/(2a).
- Axis x = m.
- a is unchanged by shifts.
## connections
This lesson builds on **Graph of y = ax²**, **Special products** and **The quadratic formula and the discriminant**, and is reviewed in **Functions and graphs review**.
## advanced
**Maximum problems.** A 20 m fence encloses a rectangle with sides x and 10 − x: S = x(10 − x) = −(x − 5)² + 25, so the largest area 25 m² is at x = 5 — a square.

**Vertex through zeros.** If the zeros are x₁ and x₂, the axis is m = (x₁ + x₂)/2.
## summary
Any quadratic function y = ax² + bx + c has a parabola of the same shape as y = ax², shifted to a new place. In vertex form y = a(x − m)² + n the graph is moved m units horizontally (right if m > 0, the bracket sign is opposite) and n units vertically, so the vertex is (m; n) and the axis is x = m. For the general form the vertex has m = −b/(2a) and n = y(m); completing the square converts one form into the other. To sketch a parabola, use the direction, vertex, axis, y-intercept and zeros, which are symmetric about the axis.
## revision
- Vertical shift.
- Horizontal shift.
- Vertex form.
- Vertex of the general form.
- Completing the square.
- Sketching.
## practice
Vertex of y = 2(x − 5)² − 3? :: **(5; −3).**
How is y = (x + 1)² + 4 obtained from y = x²? :: **1 unit left and 4 units up.**
Vertex of y = x² − 8x + 10? :: **m = 4, n = 16 − 32 + 10 = −6 → (4; −6).**
Write x² + 10x + 7 in vertex form. :: **(x + 5)² − 18.**
## mcq
Vertex of y = (x + 2)² − 7 is… | (2; −7) | *(−2; −7) | (−2; 7) | (7; −2) || Opposite sign in bracket.
y = x² − 5 is y = x² shifted… | 5 right | *5 down | 5 left | 5 up || Vertical shift.
For y = 2x² − 12x + 1, m equals… | −3 | *3 | 6 | −6 || m = 12/4.
The axis of y = −(x − 4)² + 9 is… | x = −4 | *x = 4 | x = 9 | y = 9 || Axis.
## written
Find the vertex, axis, zeros and range of y = x² − 2x − 8. :: **Vertex (1; −9), axis x = 1, zeros x = −2 and x = 4, range y ≥ −9.**
Convert y = −x² + 6x − 5 to vertex form and state the greatest value. :: **y = −(x − 3)² + 4; greatest value 4 at x = 3.**
## assessment
In y = a(x − m)² + n the vertex is… | (−m; n) | *(m; n) | (n; m) | (m; −n) || Vertex form.
y = (x − 6)² is y = x² moved… | 6 left | *6 right | 6 up | 6 down || Horizontal shift.
The vertex x of y = ax² + bx + c is… | b/(2a) | *−b/(2a) | −2a/b | c/a || Formula.
Shifting a parabola changes its… | width | *position | direction | shape || Translation.
x² + 4x + 1 in vertex form is… | (x + 4)² + 1 | *(x + 2)² − 3 | (x − 2)² − 3 | (x + 2)² + 1 || Completing the square.
The zeros of a parabola are symmetric about… | the y-axis | *the axis x = m | the x-axis | the origin || Symmetry.
## sources
- Azerbaijan Ministry of Science and Education — Algebra textbook, Grade 9.
- DİM — Programme of the 9-year final exam in mathematics (dim.gov.az).
- Khan Academy — Vertex form of a parabola (khanacademy.org).
