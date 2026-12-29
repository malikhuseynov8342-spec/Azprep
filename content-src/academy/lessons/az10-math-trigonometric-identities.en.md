@title Trigonometric identities
@level Grade 10 · Mathematics · Trigonometry
## intro
If you know only that sin α = 3/5 and that α is an obtuse angle, can you find cos α, tan α and cot α? Yes — because the trigonometric functions of one angle are tied together by **identities**, equalities that are true for every allowed value of the angle. The most important of them comes straight from the Pythagorean theorem on the unit circle. In this lesson you will learn the basic identities, the rules for negative angles and the main reduction formulas, and use them to find values, simplify expressions and prove other identities.
## objectives
- State and explain the basic identity sin²α + cos²α = 1.
- Use the identities connecting tan, cot, sin and cos.
- Apply the even–odd properties for negative angles.
- Use the main reduction formulas.
- Find all functions from one, simplify expressions and prove identities.
## explanation
**1. The basic identity.** The point P(α) = (cos α; sin α) lies on the unit circle x² + y² = 1, so for **every** angle α: **sin²α + cos²α = 1**. (Here sin²α means (sin α)².) It follows that sin²α = 1 − cos²α and cos²α = 1 − sin²α. This is the Pythagorean theorem written for the unit circle.

**2. Tangent and cotangent.** By definition tan α = sin α/cos α and cot α = cos α/sin α, so **tan α · cot α = 1** whenever both are defined. Dividing the basic identity by cos²α gives **1 + tan²α = 1/cos²α**; dividing by sin²α gives **1 + cot²α = 1/sin²α**. These are useful when tan α is known and cos α is needed.

**3. Finding all functions from one.** Example: sin α = 3/5 and π/2 < α < π. Then cos²α = 1 − 9/25 = 16/25, so cos α = ±4/5; in quarter II cosine is negative, so **cos α = −4/5**. Then **tan α = (3/5)/(−4/5) = −3/4** and **cot α = −4/3**. The **sign** always comes from the quarter — never forget this step.

**4. Negative angles.** The point P(−α) is the mirror image of P(α) in the x-axis: the x-coordinate stays the same and the y-coordinate changes sign. Hence **cos(−α) = cos α** (cosine is **even**) and **sin(−α) = −sin α** (sine is **odd**); therefore **tan(−α) = −tan α** and **cot(−α) = −cot α**. Example: sin(−π/6) = −½, cos(−π/3) = ½.

**5. Reduction formulas.** Angles such as π ± α, π/2 ± α, 2π − α can be reduced to α. Main formulas: **sin(π − α) = sin α**, **cos(π − α) = −cos α**, **sin(π + α) = −sin α**, **cos(π + α) = −cos α**, **sin(π/2 − α) = cos α**, **cos(π/2 − α) = sin α**. Rule of thumb: with π ± α or 2π ± α the **function name stays**; with π/2 ± α or 3π/2 ± α it **changes** (sin ↔ cos, tan ↔ cot); the **sign** is that of the original function in the quarter where the angle lies, treating α as acute. Example: cos 150° = cos(180° − 30°) = −cos 30° = −√3/2.

**6. Simplifying and proving.** To **simplify**, replace expressions using the identities: (1 − cos²α)/sin α = sin²α/sin α = **sin α**. To **prove** an identity, transform one side into the other: (sin α + cos α)² = sin²α + 2 sin α cos α + cos²α = **1 + 2 sin α cos α**. Do not “move terms across” as in equations; work on one side, and remember the restrictions (for example cos α ≠ 0 when tan α appears).
## concepts
- sin²α + cos²α = 1 for every α.
- tan α · cot α = 1; 1 + tan²α = 1/cos²α; 1 + cot²α = 1/sin²α.
- Sign of a function determined by the quarter.
- cos is even; sin, tan, cot are odd.
- Reduction formulas for π ± α, π/2 ± α.
- Simplifying expressions and proving identities.
## terms
Identity (eynilik) :: an equality true for all allowed values of the variables.
Even function (cüt funksiya) :: a function with f(−x) = f(x).
Odd function (tək funksiya) :: a function with f(−x) = −f(x).
Reduction formula (çevirmə düsturu) :: a formula that expresses a function of π ± α or π/2 ± α through a function of α.
Allowed values (mümkün qiymətlər) :: values of the angle for which all expressions are defined.
Proof (isbat) :: a chain of correct transformations showing that an equality holds.
## definitions
Trigonometric identities :: equalities between trigonometric functions that hold for all allowed values of the angle, the most important being sin²α + cos²α = 1, tan α · cot α = 1, 1 + tan²α = 1/cos²α and 1 + cot²α = 1/sin²α, together with the even–odd properties and the reduction formulas, which make it possible to find all functions of an angle from one of them, simplify expressions and prove other identities.
## steps
1. Write down the identity that links the known and the unknown function.
2. Substitute the known value.
3. Take the square root if needed, keeping ±.
4. Choose the sign from the quarter of α.
5. Find the remaining functions with tan = sin/cos.
6. Check: sin²α + cos²α must equal 1.
## examples
- cos α = 5/13, α in IV: sin α = −12/13, tan α = −12/5.
- tan α = 2: cos²α = 1/(1 + 4) = 1/5.
- sin(−π/4) = −√2/2.
- sin 120° = sin(180° − 60°) = √3/2.
- sin⁴α − cos⁴α = (sin²α − cos²α)(sin²α + cos²α) = sin²α − cos²α.
## applications
Identities are used to simplify formulas in physics (waves, oscillations, forces on slopes), in engineering and signal processing, in navigation and surveying, and to solve trigonometric equations.
## formulas
$$ sin²α + cos²α = 1 || basic identity
$$ 1 + tan²α = 1/cos²α ; 1 + cot²α = 1/sin²α || consequences
$$ sin(−α) = −sin α ; cos(−α) = cos α || odd and even
$$ sin(π − α) = sin α ; cos(π − α) = −cos α || reduction
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Pythagorean: sin squared plus cos squared equals 1; from the unit circle; for every alpha. Tan and cot: tan times cot equals 1; tan equals sin over cos; cot equals cos over sin. With tan: 1 plus tan squared equals 1 over cos squared; 1 plus cot squared equals 1 over sin squared; where defined. Even and odd: cos of minus alpha equals cos alpha; sin of minus alpha equals minus sin alpha; tan is odd. Reduction: sin of pi minus alpha equals sin alpha; cos of pi minus alpha equals minus cos alpha; sin of pi over 2 minus alpha equals cos alpha. Using them: find other functions; simplify; prove." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Trigonometric identities</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Pythagorean</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sin²α + cos²α = 1</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">unit circle</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">every α</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">tan and cot</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">tan α · cot α = 1</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">tan = sin/cos</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">cot = cos/sin</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">With tan</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1 + tan²α = 1/cos²α</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1 + cot²α = 1/sin²α</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">where defined</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Even, odd</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cos(−α) = cos α</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sin(−α) = −sin α</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">tan is odd</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Reduction</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sin(π − α) = sin α</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cos(π − α) = −cos α</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">sin(π/2 − α) = cos α</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Using them</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">find others</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">simplify</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">prove</text></svg><figcaption>The basic identity sin²α + cos²α = 1 and its consequences connect all trigonometric functions of one angle.</figcaption></figure>
## mistakes
- Writing sin α + cos α = 1 instead of sin²α + cos²α = 1.
- Forgetting ± and the quarter when taking a square root.
- Thinking cos(−α) = −cos α — cosine is even.
- Changing the function name in π ± α reductions.
- Dividing by sin α or cos α without noting that it must not be zero.
## memorize
- sin²α + cos²α = 1.
- tan α · cot α = 1.
- 1 + tan²α = 1/cos²α.
- cos even, sin odd.
- π ± α: name stays; π/2 ± α: name changes.
## connections
This lesson builds on **Unit circle and trigonometric functions**, **Radian measure**, **Pythagorean theorem**, **Special products** and **Sine, cosine and tangent of an acute angle**.
## advanced
**Why “cofunctions”.** The names cosine and cotangent mean “sine of the complement” and “tangent of the complement”: cos α = sin(π/2 − α), cot α = tan(π/2 − α).

**Expressing everything through tan.** Since cos²α = 1/(1 + tan²α), many expressions can be written through tan α alone — a useful technique for homogeneous expressions such as (2 sin α + cos α)/(sin α − 3 cos α): divide numerator and denominator by cos α.
## summary
Because P(α) lies on the unit circle, sin²α + cos²α = 1 for every angle. From this follow tan α · cot α = 1, 1 + tan²α = 1/cos²α and 1 + cot²α = 1/sin²α. Knowing one function and the quarter of α, we can find all the others; the sign always comes from the quarter. Cosine is even and sine, tangent and cotangent are odd. Reduction formulas express functions of π ± α and π/2 ± α through functions of α: with π ± α the name stays, with π/2 ± α it changes, and the sign follows the quarter. Identities are used to simplify expressions and to prove other identities by transforming one side into the other.
## revision
- The basic identity.
- Tangent and cotangent.
- Finding all functions from one.
- Negative angles.
- Reduction formulas.
- Simplifying and proving.
## practice
cos α = −3/5, α in II. Find sin α. :: **sin α = 4/5.**
Simplify 1 − sin²α. :: **cos²α.**
Find cos(−60°). :: **½.**
tan α = 3. Find cot α. :: **⅓.**
## mcq
sin²α + cos²α equals… | 0 | *1 | 2 | tan α || Basic identity.
cos(−α) equals… | −cos α | *cos α | sin α | −sin α || Even function.
sin(π − α) equals… | −sin α | *sin α | cos α | −cos α || Reduction.
1 + tan²α equals… | 1/sin²α | *1/cos²α | cot²α | 1 || Consequence.
## written
sin α = −5/13 and π < α < 3π/2. Find cos α, tan α and cot α. :: **cos²α = 1 − 25/169 = 144/169; in quarter III cos α = −12/13; tan α = 5/12; cot α = 12/5.**
Prove that tan α + cot α = 1/(sin α cos α). :: **tan α + cot α = sin α/cos α + cos α/sin α = (sin²α + cos²α)/(sin α cos α) = 1/(sin α cos α).**
## assessment
tan α · cot α equals… | 0 | *1 | sin α | tan²α || Identity.
sin(−30°) equals… | ½ | *−½ | √3/2 | −√3/2 || Odd function.
cos(180° − α) reduces to… | cos α | *−cos α | sin α | −sin α || Reduction.
If cos α = 0.6 and α in I, sin α = … | 0.4 | *0.8 | 0.6 | 0.36 || Finding values.
cos(π/2 − α) equals… | cos α | *sin α | −sin α | tan α || Cofunction.
(1 − cos²α)/sin²α simplifies to… | 0 | *1 | cos²α | tan²α || Simplifying.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 10.
- OpenStax — Precalculus 2e, Verifying Trigonometric Identities (openstax.org).
- Khan Academy — Trigonometric identities (khanacademy.org).
