@title Law of cosines
@level Grade 9 · Mathematics · Similarity and trigonometry in triangles
## intro
Two roads leave a village at an angle of 60°. One car drives 5 km along the first road, another 8 km along the second. How far apart are they? If the angle were 90°, Pythagoras would answer at once. For any other angle, we need the **law of cosines** — the Pythagorean theorem with a **correction term** that depends on the angle. It is the second main tool for solving triangles: it finds the third side from two sides and the angle between them, and any angle from three sides. In this lesson you will learn the law, see why it generalises Pythagoras and use it to classify triangles.
## objectives
- State the law of cosines.
- Explain how it reduces to the Pythagorean theorem.
- Find the third side from two sides and the included angle.
- Find an angle from three sides.
- Decide whether a triangle is acute, right or obtuse.
## explanation
**1. The law.** In any triangle with sides a, b, c and angle C opposite c: **c² = a² + b² − 2ab cos C**. The square of a side equals the sum of the squares of the other two sides **minus twice their product times the cosine of the angle between them**. Similarly a² = b² + c² − 2bc cos A and b² = a² + c² − 2ac cos B.

**2. A generalisation of Pythagoras.** If **C = 90°**, then cos C = 0 and the law becomes **c² = a² + b²**. If C is **acute**, cos C > 0, so c² is **less** than a² + b²; if C is **obtuse**, cos C < 0 (for example cos 120° = −1/2), so c² is **greater**. The correction term shows how far the triangle is from being right-angled.

**3. Two sides and the angle between (SAS).** The roads: a = 5, b = 8, C = 60°: c² = 25 + 64 − 2 · 5 · 8 · ½ = 89 − 40 = 49, so **c = 7 km**. With C = 120°: c² = 89 − 80 · (−½) = 129, c ≈ 11.4 km.

**4. Three sides (SSS).** Express the cosine: **cos C = (a² + b² − c²)/(2ab)**. Sides 3, 5, 7: the largest angle is opposite 7: cos C = (9 + 25 − 49)/30 = −15/30 = −½, so **C = 120°**.

**5. Type of triangle.** Look at the **largest side** c: if **c² < a² + b²**, the triangle is **acute**; if **c² = a² + b²**, **right**; if **c² > a² + b²**, **obtuse**. Sides 6, 7, 9: 81 < 36 + 49 = 85 — acute. Sides 4, 5, 7: 49 > 41 — obtuse.

**6. Choosing a tool.** Use the **law of cosines** when you know **SAS** or **SSS**; use the **law of sines** for **two angles and a side** or for finding a second angle once one angle and its opposite side are known. Often both are combined: first the law of cosines for the third side, then the law of sines (or cosines again) for the angles.
## concepts
- c² = a² + b² − 2ab cos C.
- C = 90° gives Pythagoras.
- cos(180° − α) = −cos α.
- SAS → third side.
- SSS → cos C = (a² + b² − c²)/(2ab).
- Largest side decides the type of triangle.
## terms
Law of cosines (kosinuslar teoremi) :: c² = a² + b² − 2ab cos C.
Included angle (aradakı bucaq) :: the angle between two given sides.
Acute triangle (itibucaqlı üçbucaq) :: all angles less than 90°.
Obtuse triangle (korbucaqlı üçbucaq) :: one angle greater than 90°.
Right triangle (düzbucaqlı üçbucaq) :: one angle equal to 90°.
Correction term (düzəliş həddi) :: −2ab cos C, which vanishes for a right angle.
## definitions
Law of cosines :: in any triangle the square of a side equals the sum of the squares of the other two sides minus twice their product times the cosine of the angle between them, c² = a² + b² − 2ab cos C; it generalises the Pythagorean theorem, finds the third side from two sides and the included angle, and any angle from three sides by cos C = (a² + b² − c²)/(2ab).
## steps
1. Identify what is known: SAS or SSS.
2. Label the angle opposite the unknown side.
3. Write c² = a² + b² − 2ab cos C.
4. Substitute; remember cos of an obtuse angle is negative.
5. Compute and take the square root.
6. For angles, compute cos and find the angle.
## examples
- a = 3, b = 4, C = 90° → c = 5.
- a = b = 1, C = 60° → c = 1 (equilateral).
- a = 2, b = 3, C = 120° → c² = 4 + 9 + 6 = 19.
- Sides 7, 8, 13: cos C = (49 + 64 − 169)/112 = −½ → 120°.
- Sides 5, 6, 8: 64 > 61 → obtuse.
## applications
The law of cosines is used in navigation and surveying, in physics to add forces and velocities at an angle, in robotics to compute arm positions, and in computer graphics and GPS distance calculations.
## formulas
$$ c² = a² + b² − 2ab cos C || law of cosines
$$ cos C = (a² + b² − c²)/(2ab) || angle from three sides
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. The law: c squared equals a squared plus b squared minus 2ab cosine C. Pythagoras: if C is 90 degrees, cosine is 0 and the law becomes Pythagoras. Two sides and the angle between: find the third side. Three sides: find an angle; cosine C equals a squared plus b squared minus c squared over 2ab. Type of angle: cosine positive means acute, zero right, negative obtuse. Example: sides 5 and 8 with 60 degrees between them give a third side of 7." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Law of cosines</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">The law</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">c² = a² + b²</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">− 2ab cos C</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">any triangle</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Pythagoras</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">C = 90°</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cos C = 0</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">c² = a² + b²</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">SAS</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">two sides</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">+ angle between</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">→ third side</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">SSS</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">three sides</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cos C = (a²+b²−c²)/(2ab)</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">→ any angle</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Angle type</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cos > 0: acute</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cos = 0: right</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">cos < 0: obtuse</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Example</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">a = 5, b = 8</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">C = 60°</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">c² = 89 − 40 = 49 → 7</text></svg><figcaption>The law of cosines c² = a² + b² − 2ab cos C generalises the Pythagorean theorem to any triangle and finds a side or an angle.</figcaption></figure>
## mistakes
- Using an angle that is not opposite the side being found.
- Forgetting the minus sign before 2ab cos C.
- Treating cos of an obtuse angle as positive.
- Forgetting to take the square root at the end.
- Checking the type of triangle with a side that is not the largest.
## memorize
- c² = a² + b² − 2ab cos C.
- C = 90°: Pythagoras.
- cos C = (a² + b² − c²)/(2ab).
- cos 120° = −½.
- Largest side: acute, right or obtuse.
## connections
This lesson builds on **Pythagorean theorem**, **Sine, cosine and tangent of an acute angle** and **Law of sines**, and is reviewed in **Triangles and quadrilaterals review**.
## advanced
**Parallelogram.** The diagonals of a parallelogram satisfy d₁² + d₂² = 2(a² + b²): the law of cosines for two adjacent triangles with angles α and 180° − α, whose cosine terms cancel.

**Median length.** The median to side c: m² = (2a² + 2b² − c²)/4.
## summary
The law of cosines states that in any triangle c² = a² + b² − 2ab cos C, where C is the angle opposite c. For a right angle the correction term vanishes and the law becomes the Pythagorean theorem; for an acute angle c² < a² + b², for an obtuse one c² > a² + b², since the cosine of an obtuse angle is negative. The law finds the third side from two sides and the included angle, and any angle from three sides by cos C = (a² + b² − c²)/(2ab). Comparing the square of the largest side with the sum of the other two squares tells whether a triangle is acute, right or obtuse.
## revision
- The law.
- A generalisation of Pythagoras.
- Two sides and the angle between.
- Three sides.
- Type of triangle.
- Choosing a tool.
## practice
a = 3, b = 5, C = 60°. Find c. :: **c² = 9 + 25 − 15 = 19 → c = √19.**
a = 1, b = 2, C = 120°. Find c. :: **c² = 1 + 4 + 2 = 7 → c = √7.**
Sides 5, 7, 8. Find the angle opposite 7. :: **cos = (25 + 64 − 49)/80 = ½ → 60°.**
Sides 2, 3, 4 — what type of triangle? :: **16 > 13 → obtuse.**
## mcq
The law of cosines is… | c = a + b − cos C | *c² = a² + b² − 2ab cos C | c² = a² + b² | a/sin A = 2R || Statement.
If C = 90°, the law gives… | the law of sines | *the Pythagorean theorem | c = 0 | S = ½ab || Special case.
cos 120° = … | ½ | *−½ | √3/2 | 0 || Obtuse angle.
Sides 6, 8, 10 form… | an acute triangle | *a right triangle | an obtuse triangle | no triangle || 100 = 36 + 64.
## written
Two roads leave a point at 120°. One cyclist rides 3 km, the other 5 km. Find the distance between them. :: **d² = 9 + 25 + 15 = 49 → d = 7 km.**
In a triangle with sides 4, 5, 6 find the cosine of the largest angle and say whether it is acute. :: **cos C = (16 + 25 − 36)/40 = 1/8 > 0 → acute.**
## assessment
The law of cosines applies to… | right triangles only | *any triangle | isosceles only | obtuse only || Scope.
In SAS the angle must be… | opposite a known side | *between the two known sides | right | the largest || SAS.
If c² > a² + b² (c largest), the triangle is… | acute | *obtuse | right | equilateral || Type.
cos C = (a² + b² − c²)/(2ab) gives… | a side | *the angle opposite c | the area | R || SSS.
a = b = c, so cos C = … | 0 | *½ | 1 | −½ || Equilateral.
For an obtuse C, the term −2ab cos C is… | negative | *positive | zero | undefined || Sign.
## sources
- Azerbaijan Ministry of Science and Education — Geometry textbook, Grade 9.
- DİM — Programme of the 9-year final exam in mathematics (dim.gov.az).
- Khan Academy — Law of cosines (khanacademy.org).
