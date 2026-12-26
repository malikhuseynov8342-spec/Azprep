@title Law of sines
@level Grade 9 · Mathematics · Similarity and trigonometry in triangles
## intro
Two observers stand 1 km apart on a shore and see a ship. Each measures the angle between the shore and the direction to the ship. How far is the ship? The triangle here is not right-angled, so sin and cos of an acute angle in a right triangle are not enough. The **law of sines** connects the sides and angles of **any** triangle: the longer the side, the larger the sine of the angle opposite it, in exact proportion. In this lesson you will learn the law, its link with the circumscribed circle and how to use it to solve triangles and find areas.
## objectives
- State the law of sines and explain its meaning.
- Use sin(180° − α) = sin α for obtuse angles.
- Find sides from two angles and a side.
- Find angles from two sides and an opposite angle.
- Use the circumradius formula and S = ½ab sin C.
## explanation
**1. Sine of an obtuse angle.** To work with any triangle we need sines of angles up to 180°. They are defined so that **sin(180° − α) = sin α** and **cos(180° − α) = −cos α**: sin 120° = sin 60° = √3/2, sin 150° = 1/2, sin 90° = 1. For all angles of a triangle **sin > 0**.

**2. Area through a sine.** Drop the height h to side a: h = b · sin C, so **S = ½ab sin C** — half the product of two sides and the sine of the angle between them. Sides 6 and 8 with 30° between them: S = ½ · 6 · 8 · ½ = 12.

**3. The law.** Writing the area in three ways, ½ab sin C = ½bc sin A = ½ac sin B, and dividing by ½abc gives **a/sin A = b/sin B = c/sin C**. In words: the **sides of a triangle are proportional to the sines of the opposite angles**. The largest side lies opposite the largest angle.

**4. The circumradius.** Each of these ratios equals the diameter of the circumscribed circle: **a/sin A = 2R**. For an equilateral triangle with side a: R = a/(2 sin 60°) = a/√3.

**5. Two angles and a side.** A = 45°, B = 60°, c = 10. Then C = 75°, and a = c · sin A / sin C, b = c · sin B / sin C. Simpler example: A = 30°, B = 45°, a = 6: b = 6 · sin 45° / sin 30° = 6 · (√2/2)/(1/2) = **6√2**. The ship problem is of this type.

**6. Two sides and an angle opposite one.** a = 8, b = 8√2, A = 30°: sin B = b · sin A / a = 8√2 · 0.5 / 8 = √2/2, so **B = 45° or B = 135°** — both possible, because 30° + 135° < 180°. Such a case (SSA) can have **two, one or no** solutions; always check that the angles sum to less than 180°.
## concepts
- sin(180° − α) = sin α.
- S = ½ab sin C.
- a/sin A = b/sin B = c/sin C.
- Each ratio = 2R.
- Largest side opposite the largest angle.
- SSA: 0, 1 or 2 triangles.
## terms
Law of sines (sinuslar teoremi) :: a/sin A = b/sin B = c/sin C in any triangle.
Circumscribed circle (xaricə çəkilmiş çevrə) :: the circle through all three vertices.
Circumradius (xaricə çəkilmiş çevrənin radiusu) :: its radius R.
Obtuse angle (kor bucaq) :: an angle between 90° and 180°.
Solving a triangle (üçbucağın həlli) :: finding all its sides and angles.
Opposite angle (qarşı bucaq) :: the angle lying opposite a given side.
## definitions
Law of sines :: in any triangle the sides are proportional to the sines of the opposite angles, a/sin A = b/sin B = c/sin C, and each of these ratios equals 2R, the diameter of the circumscribed circle; it is used to solve triangles given two angles and a side, or two sides and an angle opposite one of them.
## steps
1. Draw the triangle and label sides opposite angles.
2. Find the third angle if two are known.
3. Write the needed pair of ratios.
4. Solve the proportion.
5. Use sin(180° − α) = sin α if needed.
6. Check for a second solution in the SSA case.
## examples
- sin 135° = √2/2.
- a = 10, A = 30° → 2R = 20, R = 10.
- A = 60°, B = 45°, b = 4 → a = 4 · (√3/2)/(√2/2) = 2√6.
- Sides 5 and 4, angle 150° between → S = ½ · 5 · 4 · ½ = 5.
- In △ABC with A > B, the side a is greater than b.
## applications
The law of sines is used in surveying and triangulation, navigation (finding a ship's distance from two points), astronomy (distances to the Moon and planets), and in GPS-type position finding.
## formulas
$$ a/sin A = b/sin B = c/sin C = 2R || law of sines
$$ S = ½ab sin C ;  sin(180° − α) = sin α || area and obtuse angles
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. The law: a over sine A equals b over sine B equals c over sine C. Circumradius: each ratio equals 2R. Obtuse angles: sine of 180 minus alpha equals sine of alpha. Two angles and a side: find the third angle, then the other sides. Two sides and an angle opposite one: find another angle; there may be two answers. Area: S equals one half a b sine C." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Law of sines</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">The law</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">a/sin A = b/sin B</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">= c/sin C</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">any triangle</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Circumradius</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">each ratio = 2R</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">R: circumscribed</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">circle radius</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Obtuse angles</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sin(180° − α)</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">= sin α</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">sin 150° = 1/2</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">ASA / AAS</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">two angles + side</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">C = 180° − A − B</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">then a, b, c</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">SSA</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">two sides + angle</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">opposite one</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">0, 1 or 2 answers</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Area</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">S = ½ab sin C</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">two sides</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">and angle between</text></svg><figcaption>In any triangle the sides are proportional to the sines of the opposite angles: a/sin A = b/sin B = c/sin C = 2R.</figcaption></figure>
## mistakes
- Pairing a side with an angle that is not opposite it.
- Forgetting the second solution B = 180° − B₁.
- Using the angle not between the sides in S = ½ab sin C.
- Thinking the sides are proportional to the angles themselves.
- Taking sin of an obtuse angle as negative.
## memorize
- a/sin A = b/sin B = c/sin C.
- = 2R.
- sin(180° − α) = sin α.
- S = ½ab sin C.
- SSA: check two answers.
## connections
This lesson builds on **Sine, cosine and tangent of an acute angle** and **Similar triangles**, and is reviewed in **Triangles and quadrilaterals review**.
## advanced
**Ship problem.** Observers at A and B, AB = 1 km, angles 60° and 75° to the ship C. Then C = 45°, and AC = AB · sin 75° / sin 45° ≈ 1 · 0.966 / 0.707 ≈ 1.37 km.

**Inscribed angle link.** 2R = a/sin A follows from the inscribed angle theorem: an angle at the circle equals half the central angle.
## summary
In any triangle the sides are proportional to the sines of the opposite angles: a/sin A = b/sin B = c/sin C, and this ratio equals 2R, the diameter of the circumscribed circle. For obtuse angles sin(180° − α) = sin α, so all angles of a triangle have positive sines. The law follows from the area formula S = ½ab sin C written in three ways. It solves triangles given two angles and a side, and also two sides and an angle opposite one of them — a case that can give two, one or no triangles. The largest side lies opposite the largest angle.
## revision
- Sine of an obtuse angle.
- Area through a sine.
- The law.
- The circumradius.
- Two angles and a side.
- Two sides and an angle opposite one.
## practice
Find sin 120° and sin 150°. :: **√3/2 and 1/2.**
A = 30°, a = 5. Find R. :: **2R = 5/0.5 = 10 → R = 5.**
A = 45°, B = 30°, b = 4. Find a. :: **a = 4 · (√2/2)/(1/2) = 4√2.**
Sides 7 and 10, angle 30° between. Find the area. :: **½ · 7 · 10 · ½ = 17.5.**
## mcq
The law of sines states… | a/b = A/B | *a/sin A = b/sin B | a sin A = b sin B | a² = b² + c² || Statement.
sin 150° = … | −1/2 | *1/2 | √3/2 | −√3/2 || Obtuse angle.
a/sin A equals… | R | *2R | R² | πR || Circumradius.
S = ½ab sin C uses… | any angle | *the angle between a and b | the angle opposite a | a right angle || Area.
## written
In △ABC, A = 60°, B = 75°, a = 6√3. Find C, b and R. :: **C = 45°; 2R = 6√3/(√3/2) = 12, R = 6; b = 12 · sin 75° ≈ 11.6.**
a = 6, b = 6√3, A = 30°. Find all possible values of B. :: **sin B = 6√3 · 0.5/6 = √3/2 → B = 60° or 120°.**
## assessment
The law of sines applies to… | right triangles only | *any triangle | equilateral only | acute only || Scope.
Against the largest angle lies… | the shortest side | *the largest side | the median | the height || Order.
If A = 90°, a/sin A equals… | the leg | *the hypotenuse = 2R | R | 0 || Right triangle.
sin(180° − α) equals… | −sin α | *sin α | cos α | −cos α || Obtuse.
In the SSA case there can be… | always one triangle | *zero, one or two triangles | infinitely many | exactly two || Ambiguity.
Sides 4 and 6, angle 90° between; S = … | 24 | *12 | 10 | 6 || ½ · 4 · 6 · 1.
## sources
- Azerbaijan Ministry of Science and Education — Geometry textbook, Grade 9.
- DİM — Programme of the 9-year final exam in mathematics (dim.gov.az).
- Khan Academy — Law of sines (khanacademy.org).
