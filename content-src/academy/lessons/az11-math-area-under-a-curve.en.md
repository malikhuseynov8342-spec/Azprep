@title Area under a curve
@level Grade 11 · Mathematics · Integral
## intro
Architects design curved roofs and bridges, engineers calculate the cross-section of a river bed, and doctors measure the area under a drug-concentration curve to know how much medicine the body has received. All these areas are bounded by **curves**, and ordinary formulas for rectangles and triangles do not work. The definite integral solves the problem: the area of such a figure is an integral. In this lesson you will learn how to find the area of a curvilinear trapezoid, what to do when the graph lies below the x-axis or changes sign, how to find the area between two curves and how integrals give volumes of solids of revolution.
## objectives
- Find the area of a curvilinear trapezoid with a definite integral.
- Find areas when the graph lies below the x-axis or changes sign.
- Find the points of intersection of graphs and the area between two curves.
- Sketch the figure before integrating.
- Calculate simple volumes of solids of revolution.
## explanation
**1. A curve above the x-axis.** If f(x) ≥ 0 and continuous on [a; b], the area of the **curvilinear trapezoid** bounded by y = f(x), the x-axis and the lines x = a, x = b is **S = ∫ₐᵇ f(x) dx**. Example: the area under y = x² on [0; 3] is ∫₀³ x² dx = [x³/3]₀³ = **9**. The area under one arch of y = sin x, from 0 to π, is **2**. Always begin with a **sketch**: it shows the limits and which function is on top.

**2. A curve below the x-axis.** If f(x) ≤ 0 on [a; b], the integral is **negative**, but an area is always positive, so **S = −∫ₐᵇ f(x) dx**. Example: y = x² − 4 lies below the x-axis on [−2; 2]; ∫₋₂² (x² − 4) dx = [x³/3 − 4x]₋₂² = (8/3 − 8) − (−8/3 + 8) = −32/3, so the area is **32/3**. In other words, the area equals the integral of the **modulus** of f.

**3. A curve that changes sign.** If f changes sign on [a; b], find its **roots**, split the interval at them and add the areas of the parts, each taken positive. Example: on [0; 2π], ∫ sin x dx = 0, because the positive arch and the negative arch cancel. But the **area** is 2 + 2 = **4**. This shows the difference between an integral (which can cancel) and an area (which always adds up).

**4. The area between two curves.** If f(x) ≥ g(x) on [a; b], the area between the graphs is **S = ∫ₐᵇ (f(x) − g(x)) dx** — the integral of “**upper minus lower**”. This formula works even if both graphs are partly below the x-axis. Usually the limits a and b are the **x-coordinates of the intersection points**, found by solving f(x) = g(x). Example: y = x and y = x² intersect where x = x², at x = 0 and x = 1; on [0; 1] the line is above the parabola, so S = ∫₀¹ (x − x²) dx = 1/2 − 1/3 = **1/6**.

**5. A worked example.** Find the area bounded by y = 4 − x² and y = x + 2. **Intersections:** 4 − x² = x + 2 gives x² + x − 2 = 0, x = −2 and x = 1. **Upper function:** at x = 0, 4 > 2, so the parabola is on top. **Integral:** S = ∫₋₂¹ (4 − x² − x − 2) dx = ∫₋₂¹ (2 − x − x²) dx = [2x − x²/2 − x³/3]₋₂¹ = 7/6 − (−10/3) = **9/2 = 4.5**. A classic result of Archimedes says that a parabolic segment has 4/3 of the area of the inscribed triangle — integrals confirm such results easily.

**6. Volumes of solids of revolution.** If the curvilinear trapezoid under y = f(x) on [a; b] rotates about the x-axis, it forms a **solid of revolution**; each thin slice is a disc of radius f(x), so **V = π∫ₐᵇ f²(x) dx**. Check with a cone: the line y = (r/h)x on [0; h] rotates into a cone, and V = π(r²/h²)·h³/3 = **πr²h/3** — the familiar formula. The same method gives the volume of a sphere, 4πr³/3, and of many vessels, lenses and machine parts.
## concepts
- f ≥ 0: S = ∫ₐᵇ f(x) dx.
- f ≤ 0: S = −∫ₐᵇ f(x) dx.
- f changes sign: split at roots, add positive areas.
- Between curves: S = ∫ₐᵇ (upper − lower) dx.
- Limits from intersection points: f(x) = g(x).
- Solids of revolution: V = π∫ f² dx.
## terms
Curvilinear trapezoid (əyrixətli trapesiya) :: the figure bounded by y = f(x) ≥ 0, the x-axis and the lines x = a, x = b.
Area between curves (əyrilər arasındakı sahə) :: the area of the region between two graphs on an interval.
Intersection point (kəsişmə nöqtəsi) :: a common point of two graphs, found from f(x) = g(x).
Upper function (yuxarı funksiya) :: the function whose graph is higher on the interval.
Solid of revolution (fırlanma cismi) :: a solid formed by rotating a plane figure about an axis.
Parabolic segment (parabolik seqment) :: the region between a parabola and a chord.
## definitions
Area under a curve :: the area of the curvilinear trapezoid bounded by the graph of a continuous non-negative function y = f(x), the x-axis and the lines x = a and x = b, equal to ∫ₐᵇ f(x) dx; more generally, the area between two graphs with f(x) ≥ g(x) on [a; b] equals ∫ₐᵇ (f(x) − g(x)) dx.
## steps
1. Sketch the graphs and shade the figure.
2. Find the limits: given lines or intersection points.
3. Decide which function is upper and which is lower.
4. Write S = ∫ₐᵇ (upper − lower) dx.
5. Calculate with the Newton–Leibniz formula.
6. Check that the area is positive and reasonable.
## examples
- y = x² on [0; 3]: **S = 9**.
- One arch of y = sin x: **S = 2**.
- y = x² − 4 and the x-axis: **S = 32/3**.
- y = x and y = x²: **S = 1/6**.
- y = 4 − x² and y = x + 2: **S = 4.5**.
## applications
Areas under curves are used to compute the work done by a gas, the total dose of a drug (area under the concentration curve), distance from a speed graph, the amount of material for curved panels, cross-sections of canals and dams, and the total energy consumed from a power graph.
## formulas
$$ S = ∫ₐᵇ f(x) dx (f ≥ 0) || curve above the x-axis
$$ S = −∫ₐᵇ f(x) dx (f ≤ 0) || curve below the x-axis
$$ S = ∫ₐᵇ (f(x) − g(x)) dx (f ≥ g) || area between two curves
$$ f(x) = g(x) || intersection points
$$ V = π∫ₐᵇ f²(x) dx || volume of a solid of revolution
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Above the axis: area equals the integral from a to b of f; f is at least 0; for example x squared on 0 to 3 gives 9. Below the axis: the integral is negative; area equals minus the integral; take the absolute value. Changing sign: find the roots; split the interval; add the areas. Between two curves: integral of f minus g; f is the upper curve; find the intersection points. Example: y equals x and y equals x squared; from 0 to 1; area one sixth. Volume: rotation about the x-axis; pi times the integral of f squared; the cone formula." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Area under a curve</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Above the axis</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">S = ∫ₐᵇ f dx</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f ≥ 0</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">x² on [0; 3]: 9</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Below the axis</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">integral < 0</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">S = −∫ₐᵇ f dx</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">take the modulus</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Changing sign</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">find the roots</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">split [a; b]</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">add the areas</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Two curves</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">S = ∫ (f − g) dx</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f on top</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">intersections</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Example</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">y = x, y = x²</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">from 0 to 1</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">S = 1/6</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Volume</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">rotate about Ox</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">V = π∫ f² dx</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">cone: πr²h/3</text></svg><figcaption>The area of a figure bounded by graphs is a definite integral: of f for a curve above the x-axis, of minus f below it and of the upper function minus the lower one between two curves.</figcaption></figure>
## mistakes
- Giving a negative number as an area.
- Integrating across a root of f without splitting.
- Subtracting “lower minus upper”.
- Guessing the limits instead of solving f(x) = g(x).
- Forgetting π or the square in the volume formula.
## memorize
- S = ∫ₐᵇ f dx for f ≥ 0.
- Below the axis: change the sign.
- Between curves: upper − lower.
- Limits: intersection points.
- V = π∫ f² dx.
## connections
This lesson builds on **Definite integral and Newton–Leibniz formula**, **Indefinite integral**, **Graph of y = ax²** and **Quadratic inequalities**.
## advanced
**Integrating along y.** Sometimes it is easier to describe a figure by x = g(y); then the area is ∫ (right − left) dy between the y-coordinates of the boundary points.

**Archimedes’ quadrature.** Archimedes found the area of a parabolic segment by filling it with infinitely many triangles whose areas form a geometric series 1 + 1/4 + 1/16 + … = 4/3 — an early version of the limit idea behind the integral.
## summary
The area of a curvilinear trapezoid under a non-negative continuous function y = f(x) on [a; b] equals ∫ₐᵇ f(x) dx; for example, the area under y = x² on [0; 3] is 9 and under one arch of y = sin x is 2. If the graph lies below the x-axis, the area is minus the integral, and if f changes sign, the interval is split at the roots and the positive areas are added. The area between two curves with f ≥ g is ∫ₐᵇ (f − g) dx, where the limits are usually the x-coordinates of the intersection points: y = x and y = x² bound an area of 1/6, and y = 4 − x² and y = x + 2 an area of 4.5. Rotating a curvilinear trapezoid about the x-axis gives a solid of volume π∫ f² dx, which confirms the formula for a cone.
## revision
- A curve above the x-axis.
- A curve below the x-axis.
- A curve that changes sign.
- The area between two curves.
- A worked example.
- Volumes of solids of revolution.
## practice
Find the area under y = 3x² on [1; 2]. :: **[x³]₁² = 8 − 1 = 7.**
Find the area bounded by y = −x² + 2x and the x-axis. :: **Roots 0 and 2; S = ∫₀² (2x − x²) dx = 4 − 8/3 = 4/3.**
Find the area between y = x² and y = 4. :: **Intersections x = ±2; S = ∫₋₂² (4 − x²) dx = 16 − 16/3 = 32/3.**
Find the area under y = eˣ on [0; 1]. :: **e − 1 ≈ 1.72.**
## mcq
The area under y = x on [0; 2] is… | 4 | *2 | 1 | 8 || Above the axis.
If f ≤ 0 on [a; b], the area equals… | ∫ₐᵇ f dx | *−∫ₐᵇ f dx | 0 | f(b) − f(a) || Below the axis.
The area between two curves is the integral of… | lower − upper | *upper − lower | upper + lower | upper · lower || Two curves.
The integral of sin x on [0; 2π] equals 0, but the area is… | 0 | *4 | 2 | 2π || Changing sign.
## written
Find the area of the figure bounded by y = x² − 2x and y = x. :: **Intersections: x² − 2x = x, x(x − 3) = 0, x = 0 and x = 3. On [0; 3] the line is above: S = ∫₀³ (x − x² + 2x) dx = ∫₀³ (3x − x²) dx = [3x²/2 − x³/3]₀³ = 27/2 − 9 = 9/2 = 4.5.**
Explain why ∫₀^(2π) sin x dx = 0 while the area between y = sin x and the x-axis on [0; 2π] is 4. :: **On [0; π] sin x ≥ 0 and the integral is 2; on [π; 2π] sin x ≤ 0 and the integral is −2. The integral adds these with signs and gets 0, but the area takes both parts as positive: 2 + 2 = 4.**
## assessment
The area of a curvilinear trapezoid for f ≥ 0 equals… | f(b) − f(a) | *∫ₐᵇ f(x) dx | f′(b) | (b − a)·f(a) || Definition.
The limits of integration for the area between two curves are usually… | 0 and 1 | *the x-coordinates of the intersection points | the y-intercepts | the vertices || Limits.
The area between y = x and y = x² is… | 1/2 | *1/6 | 1/3 | 1 || Example.
The first step in finding an area is to… | integrate | *sketch the figure | differentiate | find the asymptotes || Method.
The volume of a solid of revolution about Ox is… | ∫ f dx | *π∫ f² dx | 2π∫ f dx | π∫ f dx || Volume.
The area under one arch of y = sin x is… | 1 | *2 | π | 4 || Example.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 11.
- OpenStax — Calculus Volume 1, Sections 6.1–6.2: Areas between curves; volumes by slicing (openstax.org).
- Khan Academy — Area between curves and volumes of revolution (khanacademy.org).
