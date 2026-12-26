@title Inscribed and circumscribed polygons
@level Grade 9 · Mathematics · Circles
## intro
Three villages want to build a shared water tower at the same distance from each of them. Where should it stand? A park designer wants the largest round fountain that fits in a triangular square. Where is its centre? The first question is answered by the **circumscribed circle** of the triangle, the second by the **inscribed circle**. In this lesson you will learn when a polygon has these circles, how to find their centres and radii, and the useful formulas for triangles and regular polygons.
## objectives
- Define inscribed and circumscribed circles of a polygon.
- Find the centre of each circle of a triangle.
- Use S = r · p and R = c/2, r = (a + b − c)/2 for right triangles.
- State the conditions for quadrilaterals.
- Find R and r for regular polygons.
## explanation
**1. Circumscribed circle.** A circle is **circumscribed** about a polygon (and the polygon is **inscribed** in the circle) if it passes through **all vertices**. Its centre is equally distant from all vertices, so it lies on the **perpendicular bisector** of every side. Every triangle has exactly one circumscribed circle: the perpendicular bisectors of its sides meet at one point. For an acute triangle the centre is inside, for a right one — at the **midpoint of the hypotenuse**, for an obtuse one — outside.

**2. Inscribed circle.** A circle is **inscribed** in a polygon (and the polygon is **circumscribed** about it) if it **touches all sides**. Its centre is equally distant from all sides, so it lies on the **bisector** of every angle. Every triangle has exactly one inscribed circle; its centre is always inside.

**3. Formulas for a triangle.** Joining the incentre to the vertices splits the triangle into three triangles with height r: **S = r · p**, where p is the semiperimeter. From the law of sines **R = a/(2 sin A)**, and also **R = abc/(4S)**. Triangle 3, 4, 5: S = 6, p = 6, so r = 1; R = 5/2.

**4. Right triangle.** **R = c/2** (the hypotenuse is a diameter) and **r = (a + b − c)/2**, which follows from equal tangent segments. For 6, 8, 10: R = 5, r = 2.

**5. Quadrilaterals.** Not every quadrilateral has these circles. A circle can be **circumscribed** about a quadrilateral if and only if its **opposite angles add up to 180°**: rectangles and isosceles trapezoids have one, a general parallelogram does not. A circle can be **inscribed** if and only if the **sums of opposite sides are equal**, a + c = b + d: every rhombus has one.

**6. Regular polygons.** A **regular** polygon (equal sides and equal angles) always has both circles with a **common centre**. Square with side a: **R = a√2/2**, **r = a/2**. Equilateral triangle: **R = a√3/3**, **r = a√3/6**, so R = 2r. Regular hexagon: **R = a** — it consists of six equilateral triangles.
## concepts
- Circumscribed circle: through all vertices; centre on perpendicular bisectors.
- Inscribed circle: touches all sides; centre on angle bisectors.
- Every triangle has both circles.
- S = r · p; R = abc/(4S).
- Quadrilateral: around if ∠A + ∠C = 180°; inside if a + c = b + d.
- Regular polygons: both circles, common centre.
## terms
Circumscribed circle (xaricə çəkilmiş çevrə) :: a circle through all vertices of a polygon.
Inscribed circle (daxilə çəkilmiş çevrə) :: a circle touching all sides of a polygon.
Perpendicular bisector (orta perpendikulyar) :: the line perpendicular to a segment through its midpoint.
Angle bisector (tənbölən) :: the ray dividing an angle into two equal parts.
Semiperimeter (yarımperimetr) :: p = (a + b + c)/2.
Regular polygon (düzgün çoxbucaqlı) :: a polygon with equal sides and equal angles.
## definitions
Inscribed and circumscribed circles :: a circle is circumscribed about a polygon if it passes through all its vertices (its centre lies at the intersection of the perpendicular bisectors of the sides) and inscribed in it if it touches all its sides (its centre lies at the intersection of the angle bisectors); every triangle and every regular polygon has both, while a quadrilateral has a circumscribed circle only if its opposite angles add up to 180° and an inscribed one only if the sums of its opposite sides are equal.
## steps
1. Decide: through vertices (R) or touching sides (r)?
2. Find the centre: perpendicular bisectors or bisectors.
3. For a triangle, compute S and p.
4. Use r = S/p or R = abc/(4S).
5. Use special formulas for right and regular figures.
6. Check the conditions for quadrilaterals.
## examples
- Right triangle with hypotenuse 13 → R = 6.5.
- Triangle 5, 12, 13: r = (5 + 12 − 13)/2 = 2.
- Square with side 6: R = 3√2, r = 3.
- Equilateral triangle with side 6: R = 2√3, r = √3.
- Quadrilateral with sides 5, 7, 8, 6: 5 + 8 = 7 + 6 → a circle can be inscribed.
## applications
These circles help to place a point equally distant from three locations (water tower, mobile tower), to cut the largest round piece from a triangular sheet, to construct regular polygons and in designing gears, nuts and tiles.
## formulas
$$ S = r · p ;  R = abc / (4S) || triangle
$$ right: R = c/2 , r = (a + b − c)/2 || right triangle
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Circumscribed circle: passes through all vertices; centre where the perpendicular bisectors meet. Inscribed circle: touches all sides; centre where the angle bisectors meet. Triangle: every triangle has both circles; area equals r times the semiperimeter. Right triangle: R is half the hypotenuse; r equals a plus b minus c over 2. Quadrilaterals: a circle around exists if opposite angles add to 180 degrees; a circle inside exists if a plus c equals b plus d. Regular polygons: always have both circles with a common centre." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Inscribed and circumscribed polygons</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Circle around</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">through all vertices</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">centre: ⊥ bisectors</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">radius R</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Circle inside</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">touches all sides</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">centre: angle bisectors</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">radius r</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Triangle</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">always both circles</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">S = r · p</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">p: semiperimeter</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Right triangle</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">R = c / 2</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">r = (a + b − c)/2</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">centre: midpoint of c</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Quadrilateral</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">around: ∠A + ∠C = 180°</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">inside: a + c = b + d</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">conditions</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Regular polygon</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">both circles</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">common centre</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">square: R = a√2/2</text></svg><figcaption>A circle is circumscribed about a polygon if it passes through all vertices, and inscribed in it if it touches all sides; every triangle and every regular polygon has both.</figcaption></figure>
## mistakes
- Confusing the incentre (bisectors) with the circumcentre (perpendicular bisectors).
- Using the perimeter instead of the semiperimeter in S = r · p.
- Thinking every quadrilateral has a circumscribed circle.
- Mixing up R and r of a square.
- Placing the circumcentre of a right triangle at the right-angle vertex.
## memorize
- Around: perpendicular bisectors, R.
- Inside: bisectors, r.
- S = r · p.
- Right triangle: R = c/2.
- Quadrilateral: ∠A + ∠C = 180° or a + c = b + d.
## connections
This lesson builds on **Inscribed and central angles**, **Tangent to a circle**, **Law of sines** and **Rectangle, rhombus, square**, and is reviewed in **Circles, areas and coordinates review**.
## advanced
**Regular n-gon.** With side a: R = a/(2 sin(180°/n)), r = a/(2 tan(180°/n)).

**Euler's line.** In any triangle the circumcentre, centroid and orthocentre lie on one line.
## summary
A circle is circumscribed about a polygon if it passes through all its vertices; its centre is where the perpendicular bisectors of the sides meet. A circle is inscribed in a polygon if it touches all its sides; its centre is where the angle bisectors meet. Every triangle has both: S = r · p and R = abc/(4S) = a/(2 sin A); in a right triangle R = c/2 and r = (a + b − c)/2. A quadrilateral has a circumscribed circle exactly when its opposite angles add up to 180°, and an inscribed circle exactly when its opposite sides have equal sums. Regular polygons always have both circles with a common centre, for example R = a√2/2 and r = a/2 for a square.
## revision
- Circumscribed circle.
- Inscribed circle.
- Formulas for a triangle.
- Right triangle.
- Quadrilaterals.
- Regular polygons.
## practice
Legs 9 and 12. Find R and r. :: **c = 15, R = 7.5, r = (9 + 12 − 15)/2 = 3.**
A triangle has S = 24 and perimeter 24. Find r. :: **p = 12, r = 2.**
A square has side 10. Find R and r. :: **R = 5√2, r = 5.**
Can a circle be circumscribed about a quadrilateral with angles 80°, 90°, 100°, 90°? :: **80° + 100° = 180° and 90° + 90° = 180° → yes.**
## mcq
The centre of the circumscribed circle lies on… | the angle bisectors | *the perpendicular bisectors of the sides | the medians | the heights || Centre.
The centre of the inscribed circle lies on… | the perpendicular bisectors | *the angle bisectors | the sides | the vertices || Centre.
For a right triangle R equals… | the leg | *half the hypotenuse | the hypotenuse | the height || Right triangle.
A circle can always be inscribed in… | a rectangle | *a rhombus | a trapezoid | any quadrilateral || a + c = b + d.
## written
Find R and r for a triangle with sides 13, 14, 15 (its area is 84). :: **p = 21, r = 84/21 = 4; R = 13 · 14 · 15/(4 · 84) = 2730/336 = 8.125.**
An equilateral triangle has side 12. Find R, r and check that R = 2r. :: **R = 12√3/3 = 4√3, r = 12√3/6 = 2√3; R = 2r.**
## assessment
Every triangle has… | only an inscribed circle | *both an inscribed and a circumscribed circle | neither | only a circumscribed circle || Triangles.
S = r · p, where p is… | the perimeter | *the semiperimeter | the product of sides | the radius || Formula.
A quadrilateral can be inscribed in a circle if… | its sides are equal | *its opposite angles sum to 180° | it is a parallelogram | a + c = b + d || Condition.
For a regular hexagon with side a, R = … | a/2 | *a | a√3 | 2a || Hexagon.
The circumcentre of an obtuse triangle lies… | inside | *outside | on a side | at a vertex || Position.
Square with side 4: r = … | 4 | *2 | 2√2 | 8 || r = a/2.
## sources
- Azerbaijan Ministry of Science and Education — Geometry textbook, Grade 9.
- DİM — Programme of the 9-year final exam in mathematics (dim.gov.az).
- Khan Academy — Inscribed shapes (khanacademy.org).
