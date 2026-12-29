@title Unit circle and trigonometric functions
@level Grade 10 · Mathematics · Trigonometry
## intro
In Grade 9 you defined sine and cosine as ratios of sides in a right triangle — but a triangle cannot have an angle of 150°, 270° or −45°. Yet the height of a point on a turning Ferris wheel, the position of a pendulum or an alternating current depends on exactly such angles. The **unit circle** solves the problem: it lets us define sine, cosine, tangent and cotangent for **any** angle. In this lesson you will learn this definition, the signs of the functions in each quarter and the key values you will use constantly.
## objectives
- Describe the unit circle and the point P(α).
- Define sin α, cos α, tan α and cot α for any angle.
- Determine the signs of the trigonometric functions in each quarter.
- Find exact values for the main angles.
- Know the bounds and periodicity of sine and cosine.
## explanation
**1. The unit circle.** The **unit circle** is the circle of radius **1** with centre at the origin O of the coordinate plane; its equation is **x² + y² = 1**. The starting point is A(1; 0). Rotating the radius OA through the angle α (anticlockwise for positive α, clockwise for negative α) gives a point **P(α)** on the circle.

**2. Sine and cosine.** The **cosine** of α is the **x-coordinate** of P(α), and the **sine** of α is its **y-coordinate**: **P(α) = (cos α; sin α)**. For acute angles this agrees with the triangle definition, because the right triangle with hypotenuse OP = 1 has legs cos α and sin α. But now the definition works for every angle: P(90°) = (0; 1), so cos 90° = 0, sin 90° = 1; P(180°) = (−1; 0), so cos 180° = −1, sin 180° = 0.

**3. Tangent and cotangent.** **tan α = sin α / cos α** (defined when cos α ≠ 0, that is α ≠ π/2 + πk) and **cot α = cos α / sin α** (defined when sin α ≠ 0, that is α ≠ πk). Geometrically, tan α is the y-coordinate of the point where the line OP meets the tangent line x = 1.

**4. Signs by quarter.** The axes divide the circle into four **quarters**. In quarter **I** (0 to π/2) both coordinates are positive, so **all functions are positive**. In **II** (π/2 to π), x < 0 and y > 0: **sin > 0**, the others negative. In **III** (π to 3π/2) both are negative: **tan and cot > 0**. In **IV** (3π/2 to 2π), x > 0, y < 0: **cos > 0**. Example: sin 200° < 0 and cos 200° < 0, but tan 200° > 0.

**5. Key values.** For 0, π/6, π/4, π/3, π/2: sin = 0, ½, √2/2, √3/2, 1 and cos = 1, √3/2, √2/2, ½, 0; tan π/6 = √3/3, tan π/4 = 1, tan π/3 = √3. Using symmetry of the circle you get other angles: P(5π/6) is the mirror image of P(π/6) in the y-axis, so **sin 5π/6 = ½**, **cos 5π/6 = −√3/2**. Similarly cos 2π/3 = −½ and tan 3π/4 = −1.

**6. Bounds and period.** Because P(α) lies on a circle of radius 1, **−1 ≤ sin α ≤ 1** and **−1 ≤ cos α ≤ 1**; tan α and cot α can take **any real value**. Angles that differ by a full turn give the same point, so **sin(α + 2πk) = sin α** and **cos(α + 2πk) = cos α**: sine and cosine repeat every 2π. Tangent and cotangent repeat every **π**.
## concepts
- Unit circle: radius 1, centre O, x² + y² = 1.
- P(α) = (cos α; sin α) for any angle α.
- tan α = sin α/cos α; cot α = cos α/sin α.
- Signs: I all +; II sin +; III tan, cot +; IV cos +.
- Key values for π/6, π/4, π/3, π/2 and symmetric angles.
- −1 ≤ sin α, cos α ≤ 1; period 2π for sin, cos; π for tan, cot.
## terms
Unit circle (vahid çevrə) :: a circle of radius 1 centred at the origin.
Sine (sinus) :: the y-coordinate of the point P(α) on the unit circle.
Cosine (kosinus) :: the x-coordinate of the point P(α) on the unit circle.
Tangent (tangens) :: the ratio sin α / cos α.
Quarter (rüb) :: one of the four parts into which the axes divide the plane.
Period (dövr) :: the smallest positive number after which a function repeats.
## definitions
Trigonometric functions on the unit circle :: if the radius OA of the unit circle, with A(1; 0), is rotated through an angle α to the position OP, then the cosine of α is the abscissa and the sine of α is the ordinate of the point P, the tangent is sin α / cos α and the cotangent is cos α / sin α, which defines these functions for every angle α.
## steps
1. Reduce the angle to [0; 2π) by removing full turns.
2. Find the quarter in which P(α) lies.
3. Find the related acute angle with the axes.
4. Take the value for that acute angle.
5. Put the sign according to the quarter.
6. Check that sin and cos lie between −1 and 1.
## examples
- sin 3π/2 = −1, cos 3π/2 = 0.
- cos 2π/3 = −½ (quarter II).
- sin 7π/6 = −½ (quarter III).
- tan 3π/4 = −1 (quarter II).
- cos 13π/6 = cos π/6 = √3/2.
## applications
The unit circle describes all periodic motion: rotating wheels, pendulums, sound and light waves, alternating current, seasonal changes and computer graphics rotations.
## formulas
$$ P(α) = (cos α; sin α) || definition on the unit circle
$$ tan α = sin α / cos α ; cot α = cos α / sin α || tangent and cotangent
$$ sin(α + 2πk) = sin α ; cos(α + 2πk) = cos α || periodicity
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Unit circle: radius 1; centre at origin; x squared plus y squared equals 1. Point P alpha: x equals cos alpha; y equals sin alpha; any angle. Tangent and cotangent: tan equals sin over cos; cot equals cos over sin; cos not zero. Signs: quarter I all positive; II sin positive; III tan positive, IV cos positive. Key values: sin 30 degrees one half; cos 60 degrees one half; tan 45 degrees 1. Bounds: sin and cos between minus 1 and 1; period 2 pi; tan any real." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Unit circle and trigonometric functions</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Unit circle</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">radius 1</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">centre O</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">x² + y² = 1</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Point P(α)</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">x = cos α</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">y = sin α</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">any angle</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">tan, cot</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">tan = sin/cos</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cot = cos/sin</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">cos ≠ 0</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Signs</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">I: all +</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">II: sin +</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">III: tan +, IV: cos +</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Key values</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sin 30° = ½</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cos 60° = ½</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">tan 45° = 1</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Bounds</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">−1 ≤ sin, cos ≤ 1</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">period 2π</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">tan: any real</text></svg><figcaption>On the unit circle the point for angle α has coordinates (cos α, sin α); this defines sine and cosine for every angle.</figcaption></figure>
## mistakes
- Swapping sine and cosine: cosine is x, sine is y.
- Forgetting the sign in quarters II, III and IV.
- Thinking tan 90° = 0 — it is not defined.
- Expecting sin α = 2 for some angle — sine never exceeds 1.
- Using the triangle definition for angles larger than 90°.
## memorize
- P(α) = (cos α; sin α).
- sin 30° = ½, cos 60° = ½, sin 45° = cos 45° = √2/2.
- Signs: all, sin, tan, cos (I, II, III, IV).
- −1 ≤ sin, cos ≤ 1.
- Period 2π (sin, cos), π (tan, cot).
## connections
This lesson builds on **Radian measure**, **Sine, cosine and tangent of an acute angle**, **Pythagorean theorem**, **Law of sines** and **Concept of a function**.
## advanced
**Graphs.** If you unroll the unit circle along the x-axis and plot the height sin α, you get the **sine wave**; cosine gives the same wave shifted by π/2.

**Lines of tangents.** On the line x = 1 the point of intersection with ray OP has ordinate tan α; on the line y = 1 the point has abscissa cot α — a useful picture for remembering where tan and cot are undefined.
## summary
The unit circle has radius 1 and centre at the origin. Rotating the radius OA, A(1; 0), through any angle α gives the point P(α) = (cos α; sin α): the cosine is its x-coordinate and the sine its y-coordinate. Tangent and cotangent are tan α = sin α/cos α and cot α = cos α/sin α where defined. In quarter I all functions are positive, in II only sine, in III tangent and cotangent, in IV cosine. Exact values for π/6, π/4 and π/3 extend to other angles by symmetry. Sine and cosine lie between −1 and 1 and repeat every 2π, while tangent and cotangent repeat every π.
## revision
- The unit circle.
- Sine and cosine.
- Tangent and cotangent.
- Signs by quarter.
- Key values.
- Bounds and period.
## practice
Find sin 150° and cos 150°. :: **sin 150° = ½, cos 150° = −√3/2.**
What is the sign of cos 4 (4 rad)? :: **4 rad ≈ 229° is in quarter III, so cos 4 < 0.**
Find tan 5π/4. :: **tan 5π/4 = tan π/4 = 1.**
Find sin(−π/2). :: **−1.**
## mcq
On the unit circle, cos α is the… | y-coordinate | *x-coordinate | radius | slope || Definition.
In quarter II, the positive function is… | cos | *sin | tan | cot || Signs.
sin π equals… | 1 | *0 | −1 | ½ || Key values.
tan α is not defined when… | sin α = 0 | *cos α = 0 | α = 0 | α = π || Tangent.
## written
Find all angles in [0; 2π) with sin α = ½ and explain using the unit circle. :: **The horizontal line y = ½ cuts the circle at two points: α = π/6 (quarter I) and α = 5π/6 (quarter II).**
Without a calculator, compare sin 100° and sin 200°. :: **100° is in quarter II, so sin 100° > 0; 200° is in quarter III, so sin 200° < 0; therefore sin 100° > sin 200°.**
## assessment
cos 0 equals… | 0 | *1 | −1 | ½ || Key values.
sin 3π/2 equals… | 1 | *−1 | 0 | ½ || Key values.
cos 120° equals… | ½ | *−½ | √3/2 | −√3/2 || Symmetry.
In quarter III, tan α is… | negative | *positive | zero | undefined || Signs.
The equation of the unit circle is… | x + y = 1 | *x² + y² = 1 | y = x² | x² − y² = 1 || Circle.
The period of tan α is… | 2π | *π | π/2 | 4π || Period.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 10.
- OpenStax — Precalculus 2e, Unit Circle: Sine and Cosine Functions (openstax.org).
- Khan Academy — Unit circle definition of trigonometric functions (khanacademy.org).
