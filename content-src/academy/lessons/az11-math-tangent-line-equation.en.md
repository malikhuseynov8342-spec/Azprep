@title Tangent line equation
@level Grade 11 · Mathematics · Derivative
## intro
Spin a stone on a string and let it go: it flies off not along the circle but along a straight line that just touches the circle at the point of release — the **tangent**. A car on a curved road, a cyclist on a hill, a ray of light on a lens: at each moment their direction is given by a tangent line. Calculus lets us write the equation of the tangent to any smooth graph using the **derivative**. In this lesson you will learn the geometric meaning of the derivative, the equation of the tangent line, how to find tangents with a given slope or parallel to a given line, horizontal tangents, the angle of a tangent and how tangents give quick approximate values.
## objectives
- Explain the geometric meaning of the derivative.
- Write the equation of the tangent to y = f(x) at a point x₀.
- Find the point where the tangent has a given slope or is parallel to a line.
- Find horizontal tangents and the angle between a tangent and the x-axis.
- Use the tangent line for approximate calculations.
## explanation
**1. The geometric meaning of the derivative.** The derivative f′(x₀) equals the **slope** (angular coefficient) **k** of the tangent to the graph of y = f(x) at the point (x₀; f(x₀)): **k = f′(x₀) = tan α**, where α is the angle between the tangent and the positive direction of the **x-axis**. If f′(x₀) > 0, the tangent goes up (α is acute); if f′(x₀) < 0, it goes down (α is obtuse); if f′(x₀) = 0, the tangent is horizontal.

**2. The equation of the tangent.** A straight line through the point (x₀; y₀) with slope k has the equation y − y₀ = k(x − x₀). For the tangent, y₀ = f(x₀) and k = f′(x₀), so **y = f(x₀) + f′(x₀)(x − x₀)**. This formula needs only two numbers: the **value** of the function and the **value of its derivative** at x₀. If f is not differentiable at x₀ (for example, at a corner of the graph), there is no tangent with a finite slope there.

**3. The algorithm.** To write the tangent at x₀: **1)** find f(x₀); **2)** find f′(x) and then f′(x₀); **3)** substitute into the formula and simplify. Example: f(x) = x³ − 2x, x₀ = 1. Then f(1) = 1 − 2 = −1; f′(x) = 3x² − 2, f′(1) = 1. The tangent: y = −1 + 1·(x − 1), that is **y = x − 2**. Check: at x = 1 the line gives y = −1 — the point lies on the graph.

**4. A tangent with a given slope.** Sometimes the point is unknown, but the slope is given — for example, the tangent must be **parallel** to a line y = kx + b. Parallel lines have **equal slopes**, so solve **f′(x₀) = k**. Example: find the tangent to y = x² parallel to y = 4x + 1. f′(x) = 2x = 4 gives x₀ = 2, f(2) = 4, so the tangent is y = 4 + 4(x − 2), that is **y = 4x − 4**. If the equation f′(x₀) = k has several roots, there are several such tangents; if it has none, there are none.

**5. Horizontal tangents and angles.** A tangent is **horizontal** when **f′(x₀) = 0**. Such points are often the tops and bottoms of the graph: for y = x² − 6x + 5, f′(x) = 2x − 6 = 0 gives x₀ = 3, and the tangent at the vertex is y = f(3) = **−4**. The **angle** of the tangent is found from tan α = f′(x₀): for y = sin x at x₀ = 0, tan α = cos 0 = 1, so **α = 45°**. The line perpendicular to the tangent at the point of contact is called the **normal**; its slope is −1/f′(x₀).

**6. Linear approximation.** Near x₀ the tangent is very close to the graph, so **f(x) ≈ f(x₀) + f′(x₀)(x − x₀)** for small changes Δx = x − x₀. Example: √4.1. Take f(x) = √x, x₀ = 4: f(4) = 2, f′(x) = 1/(2√x), f′(4) = 1/4. Then √4.1 ≈ 2 + (1/4)·0.1 = **2.025** (the exact value is 2.0248…). Engineers and physicists use such approximations constantly, for example sin x ≈ x for small angles.
## concepts
- k = f′(x₀) = tan α: the slope of the tangent.
- Tangent: y = f(x₀) + f′(x₀)(x − x₀).
- Algorithm: f(x₀), f′(x₀), substitute.
- Given slope: solve f′(x₀) = k; parallel lines have equal k.
- Horizontal tangent: f′(x₀) = 0; normal slope −1/f′(x₀).
- Approximation: f(x) ≈ f(x₀) + f′(x₀)Δx.
## terms
Tangent line (toxunan) :: the straight line that touches the graph at a point and has the same slope as the graph there.
Slope (bucaq əmsalı) :: the number k in y = kx + b, equal to tan α.
Point of contact (toxunma nöqtəsi) :: the point (x₀; f(x₀)) where the tangent touches the graph.
Normal (normal) :: the line perpendicular to the tangent at the point of contact.
Horizontal tangent (üfüqi toxunan) :: a tangent with slope 0.
Linear approximation (xətti yaxınlaşma) :: replacing a function near x₀ by its tangent line.
## definitions
Tangent line equation :: the equation y = f(x₀) + f′(x₀)(x − x₀) of the straight line that touches the graph of a differentiable function y = f(x) at the point (x₀; f(x₀)), whose slope k = f′(x₀) = tan α expresses the geometric meaning of the derivative.
## steps
1. Write down x₀ (or find it from a condition on the slope).
2. Calculate f(x₀).
3. Find the derivative f′(x).
4. Calculate f′(x₀).
5. Substitute into y = f(x₀) + f′(x₀)(x − x₀).
6. Simplify to the form y = kx + b and check the point.
## examples
- y = x³ − 2x at x₀ = 1 → **y = x − 2**.
- y = x² parallel to y = 4x + 1 → **y = 4x − 4**.
- y = x² − 6x + 5: horizontal tangent **y = −4** at x₀ = 3.
- y = sin x at x₀ = 0: angle **45°**, tangent y = x.
- √4.1 ≈ **2.025**.
## applications
Tangents describe the direction of motion at an instant, the path of an object released from circular motion, the reflection of light from curved mirrors and lenses, the design of smooth transitions between roads and railway curves, and quick approximations in engineering and physics calculations.
## formulas
$$ k = f′(x₀) = tan α || geometric meaning of the derivative
$$ y = f(x₀) + f′(x₀)(x − x₀) || tangent equation
$$ f′(x₀) = k || tangent with a given slope
$$ k(normal) = −1/f′(x₀) || normal
$$ f(x₀ + Δx) ≈ f(x₀) + f′(x₀)·Δx || linear approximation
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Meaning: slope k equals f prime at x0; k equals tan alpha; alpha is the angle with the x-axis. Equation: y equals f of x0 plus f prime of x0 times x minus x0; a point and a slope; a straight line. Algorithm: find f of x0; find f prime of x0; substitute. Given slope: solve f prime of x0 equals k; parallel lines have equal slopes; find the point. Horizontal: f prime equals 0; the top or bottom of a curve; tan alpha equals 0. Approximation: f of x is about the tangent value; square root of 4.1 is about 2.025; for small changes." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Tangent line equation</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Meaning</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">k = f′(x₀)</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">k = tan α</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">angle with Ox</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Equation</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">y = f(x₀) + f′(x₀)(x − x₀)</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">point + slope</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">a straight line</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Algorithm</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1) f(x₀)</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">2) f′(x₀)</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">3) substitute</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Given slope</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f′(x₀) = k</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">parallel: equal k</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">find the point</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Horizontal</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f′(x₀) = 0</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">top or bottom</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">tan α = 0</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Approximation</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f(x) ≈ tangent</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">√4.1 ≈ 2.025</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">small Δx</text></svg><figcaption>The tangent at a point x0 has slope f prime of x0, so its equation is y = f(x0) + f′(x0)(x − x0); near x0 it approximates the curve.</figcaption></figure>
## mistakes
- Using f′(x) instead of the number f′(x₀) in the equation.
- Substituting x₀ into f′ before differentiating.
- Forgetting the y-coordinate f(x₀) of the point.
- Confusing “parallel” (equal slopes) with “perpendicular” (product −1).
- Using degrees in trigonometric derivatives instead of radians.
## memorize
- k = f′(x₀) = tan α.
- y = f(x₀) + f′(x₀)(x − x₀).
- Parallel ⇒ equal slopes.
- Horizontal tangent: f′(x₀) = 0.
- f(x) ≈ f(x₀) + f′(x₀)Δx.
## connections
This lesson builds on **The definition of the derivative**, **Rules of differentiation**, **Derivatives of elementary functions** and **Tangent to a circle**.
## advanced
**Tangents through an external point.** To find tangents to y = f(x) passing through a point (p; q) not on the graph, write the general tangent at an unknown x₀ and require that it passes through (p; q): q = f(x₀) + f′(x₀)(p − x₀); then solve for x₀.

**Newton’s method.** To solve f(x) = 0, start from x₀ and replace the graph by its tangent: the next approximation is x₁ = x₀ − f(x₀)/f′(x₀). Repeating this converges very quickly; calculators use similar methods to compute roots.
## summary
The derivative f′(x₀) is the slope of the tangent to the graph at (x₀; f(x₀)): k = f′(x₀) = tan α, where α is the angle with the x-axis. The tangent has the equation y = f(x₀) + f′(x₀)(x − x₀), found by computing f(x₀), f′(x₀) and substituting. When a slope is given — for example, a tangent parallel to y = kx + b — solve f′(x₀) = k to find the point. Horizontal tangents occur where f′(x₀) = 0, and the normal has slope −1/f′(x₀). Near x₀ the tangent approximates the function: f(x₀ + Δx) ≈ f(x₀) + f′(x₀)Δx, which gives quick estimates such as √4.1 ≈ 2.025.
## revision
- The geometric meaning of the derivative.
- The equation of the tangent.
- The algorithm.
- A tangent with a given slope.
- Horizontal tangents and angles.
- Linear approximation.
## practice
Write the tangent to y = x² + 1 at x₀ = 2. :: **f(2) = 5, f′(2) = 4: y = 5 + 4(x − 2) = 4x − 3.**
Find the slope of the tangent to y = 1/x at x₀ = −1. :: **f′(x) = −1/x², f′(−1) = −1.**
At which point is the tangent to y = x² − 4x horizontal? :: **f′(x) = 2x − 4 = 0, x₀ = 2, point (2; −4).**
Find the angle between the tangent to y = x³ at x₀ = 0 and the x-axis. :: **f′(0) = 0, so α = 0°: the tangent is the x-axis itself.**
## mcq
The slope of the tangent at x₀ equals… | f(x₀) | *f′(x₀) | x₀ | f″(x₀) || Meaning.
The tangent to y = x² at x₀ = 1 is… | y = x + 1 | *y = 2x − 1 | y = 2x + 1 | y = x² || Equation.
A tangent parallel to y = 3x − 5 has slope… | −5 | *3 | −1/3 | 5 || Given slope.
A tangent is horizontal when… | f(x₀) = 0 | *f′(x₀) = 0 | x₀ = 0 | f′(x₀) = 1 || Horizontal.
## written
Write the equation of the tangent to y = eˣ at x₀ = 0 and use it to estimate e^0.1. :: **f(0) = 1, f′(x) = eˣ, f′(0) = 1, so the tangent is y = 1 + x. Then e^0.1 ≈ 1 + 0.1 = 1.1 (exact value about 1.105).**
Find the tangent to y = x³ − 3x that is parallel to the line y = 9x + 2. :: **f′(x) = 3x² − 3 = 9 gives x² = 4, x₀ = 2 or x₀ = −2. For x₀ = 2: f(2) = 2, y = 2 + 9(x − 2) = 9x − 16. For x₀ = −2: f(−2) = −2, y = −2 + 9(x + 2) = 9x + 16. There are two tangents.**
## assessment
The geometric meaning of f′(x₀) is… | the area under the graph | *the slope of the tangent | the value of the function | the x-intercept || Meaning.
In y = f(x₀) + f′(x₀)(x − x₀), the number f(x₀) is… | the slope | *the y-coordinate of the point of contact | the angle | the derivative || Equation.
The tangent to y = sin x at x₀ = 0 makes with the x-axis an angle of… | 30° | *45° | 60° | 90° || Angles.
The slope of the normal when f′(x₀) = 2 is… | 2 | *−1/2 | 1/2 | −2 || Normal.
The tangent approximation of √9.2 from x₀ = 9 gives… | 3.1 | *3.033 | 3.2 | 3.01 || Approximation.
Parallel lines have… | perpendicular slopes | *equal slopes | opposite slopes | zero slopes || Given slope.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 11.
- OpenStax — Calculus Volume 1, Sections 3.1, 4.2: Tangent lines and linear approximation (openstax.org).
- Khan Academy — Tangent lines and linear approximation (khanacademy.org).
