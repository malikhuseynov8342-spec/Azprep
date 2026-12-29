@title Addition and double-angle formulas
@level Grade 10 · Mathematics · Trigonometry
## intro
You know sin 30° and sin 45° exactly — but what about sin 75° or cos 15°? A calculator gives decimals, yet the exact values can be found with pencil and paper, because 75° = 45° + 30°. The **addition formulas** show how to find the sine, cosine and tangent of a sum or difference of angles, and from them come the **double-angle formulas**, which are among the most frequently used tools in trigonometry, physics and calculus. In this lesson you will learn these formulas, see where they come from and practise applying them.
## objectives
- State the addition formulas for sine, cosine and tangent.
- Find exact values such as sin 75° and cos 15°.
- Derive and use the double-angle formulas.
- Use the three forms of cos 2α and the power-reduction formulas.
- Simplify expressions and prove identities with these formulas.
## explanation
**1. Cosine of a difference.** On the unit circle take the points P(α) = (cos α; sin α) and P(β) = (cos β; sin β). The cosine of the angle between the vectors OP(α) and OP(β) can be found through their scalar product: **cos(α − β) = cos α cos β + sin α sin β**. Replacing β by −β (cos is even, sin is odd) gives **cos(α + β) = cos α cos β − sin α sin β**. Note the sign change: for the cosine of a **sum** there is a **minus**.

**2. Sine of a sum and a difference.** Using sin x = cos(π/2 − x): sin(α + β) = cos(π/2 − α − β) = cos((π/2 − α) − β), and the formula above gives **sin(α + β) = sin α cos β + cos α sin β**. Replacing β by −β: **sin(α − β) = sin α cos β − cos α sin β**. For sine the sign **stays the same** as in the argument.

**3. Tangent of a sum.** Dividing sin(α + β) by cos(α + β) and then numerator and denominator by cos α cos β: **tan(α + β) = (tan α + tan β)/(1 − tan α tan β)** and **tan(α − β) = (tan α − tan β)/(1 + tan α tan β)**, valid when all tangents are defined and the denominator is not zero.

**4. Exact values.** sin 75° = sin(45° + 30°) = (√2/2)(√3/2) + (√2/2)(½) = **(√6 + √2)/4**. cos 15° = cos(45° − 30°) = (√2/2)(√3/2) + (√2/2)(½) = **(√6 + √2)/4** — the same, as expected, since cos 15° = sin 75°. tan 15° = tan(45° − 30°) = (1 − √3/3)/(1 + √3/3) = **2 − √3**.

**5. Double-angle formulas.** Put β = α in the addition formulas: **sin 2α = 2 sin α cos α**, **cos 2α = cos²α − sin²α**, **tan 2α = 2 tan α/(1 − tan²α)**. Using sin²α + cos²α = 1, cos 2α has two more forms: **cos 2α = 2cos²α − 1 = 1 − 2sin²α**. Example: if sin α = 3/5 and cos α = 4/5, then sin 2α = 2 · 3/5 · 4/5 = **24/25** and cos 2α = 16/25 − 9/25 = **7/25**.

**6. Power reduction and applications.** Solving the forms of cos 2α for the squares gives the **power-reduction formulas**: **sin²α = (1 − cos 2α)/2** and **cos²α = (1 + cos 2α)/2**. They “lower the degree” of an expression: cos²15° = (1 + cos 30°)/2 = (2 + √3)/4. The formulas also work backwards: 2 sin 15° cos 15° = sin 30° = ½; cos²22.5° − sin²22.5° = cos 45° = √2/2.
## concepts
- cos(α ± β) = cos α cos β ∓ sin α sin β.
- sin(α ± β) = sin α cos β ± cos α sin β.
- tan(α ± β) = (tan α ± tan β)/(1 ∓ tan α tan β).
- sin 2α = 2 sin α cos α; tan 2α = 2 tan α/(1 − tan²α).
- cos 2α = cos²α − sin²α = 2cos²α − 1 = 1 − 2sin²α.
- sin²α = (1 − cos 2α)/2; cos²α = (1 + cos 2α)/2.
## terms
Addition formula (toplama düsturu) :: a formula for a trigonometric function of a sum or difference of angles.
Double-angle formula (ikiqat bucaq düsturu) :: a formula for a function of 2α through functions of α.
Power reduction (dərəcənin aşağı salınması) :: replacing sin²α or cos²α by an expression with cos 2α.
Exact value (dəqiq qiymət) :: a value written with radicals and fractions rather than decimals.
Argument (arqument) :: the angle to which a function is applied.
Scalar product (skalyar hasil) :: the product of the lengths of two vectors and the cosine of the angle between them.
## definitions
Addition and double-angle formulas :: identities that express the sine, cosine and tangent of a sum or difference of two angles through the functions of those angles — sin(α ± β) = sin α cos β ± cos α sin β, cos(α ± β) = cos α cos β ∓ sin α sin β, tan(α ± β) = (tan α ± tan β)/(1 ∓ tan α tan β) — and the formulas obtained from them for β = α: sin 2α = 2 sin α cos α, cos 2α = cos²α − sin²α = 2cos²α − 1 = 1 − 2sin²α, tan 2α = 2 tan α/(1 − tan²α).
## steps
1. Write the angle as a sum or difference of known angles.
2. Choose the correct formula and check the signs.
3. Substitute the known values.
4. Multiply and simplify the radicals.
5. For 2α, decide which form of cos 2α is most convenient.
6. Check the sign of the result against the quarter of the angle.
## examples
- sin 15° = sin(45° − 30°) = (√6 − √2)/4.
- cos 75° = (√6 − √2)/4.
- cos 105° = cos(60° + 45°) = (√2 − √6)/4.
- tan α = 2: tan 2α = 4/(1 − 4) = −4/3.
- sin 2α = 2 sin α cos α → sin 60° = 2 sin 30° cos 30°.
## applications
Addition formulas describe the superposition of waves and oscillations, rotations in computer graphics and robotics, and the composition of alternating currents; double-angle formulas appear in projectile motion (range = v² sin 2α/g) and in calculus.
## formulas
$$ sin(α ± β) = sin α cos β ± cos α sin β || sine of a sum or difference
$$ cos(α ± β) = cos α cos β ∓ sin α sin β || cosine of a sum or difference
$$ sin 2α = 2 sin α cos α || double sine
$$ cos 2α = cos²α − sin²α = 2cos²α − 1 = 1 − 2sin²α || double cosine
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Sine of sum: sin of alpha plus beta; equals sin alpha cos beta plus cos alpha sin beta; minus for difference. Cosine of sum: cos of alpha plus beta; equals cos alpha cos beta minus sin alpha sin beta; sign flips. Tangent of sum: tan alpha plus tan beta; over 1 minus tan alpha tan beta; denominator not zero. Double sine: sin 2 alpha; equals 2 sin alpha cos alpha; from beta equals alpha. Double cosine: cos squared minus sin squared; 2 cos squared minus 1; 1 minus 2 sin squared. Example: sin 75 degrees; equals sin of 45 plus 30; root 6 plus root 2 over 4." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Addition and double-angle formulas</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">sin(α ± β)</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sin α cos β</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">± cos α sin β</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">same sign</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">cos(α ± β)</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cos α cos β</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">∓ sin α sin β</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">sign flips</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">tan(α ± β)</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(tan α ± tan β)</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">/ (1 ∓ tan α tan β)</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">where defined</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">sin 2α</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">2 sin α cos α</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">from β = α</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">double angle</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">cos 2α</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cos²α − sin²α</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">2cos²α − 1</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">1 − 2sin²α</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Example</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sin 75°</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sin(45° + 30°)</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">(√6 + √2)/4</text></svg><figcaption>Addition formulas express functions of α ± β through functions of α and β; setting β = α gives the double-angle formulas.</figcaption></figure>
## mistakes
- Writing sin(α + β) = sin α + sin β — it is false in general.
- Using a plus sign in cos(α + β).
- Writing sin 2α = 2 sin α.
- Mixing up the three forms of cos 2α.
- Forgetting that tan(α + β) is undefined when tan α tan β = 1.
## memorize
- sin(α + β) = sin α cos β + cos α sin β.
- cos(α + β) = cos α cos β − sin α sin β.
- sin 2α = 2 sin α cos α.
- cos 2α = 2cos²α − 1 = 1 − 2sin²α.
- sin 75° = cos 15° = (√6 + √2)/4.
## connections
This lesson builds on **Trigonometric identities**, **Unit circle and trigonometric functions**, **Radian measure**, **Law of cosines** and **Special products**.
## advanced
**Projectile range.** A stone thrown with speed v at angle α to the horizontal lands at distance v² sin 2α/g; since sin 2α is largest when 2α = 90°, the best angle is 45°.

**Triple angle.** Applying the formulas twice gives sin 3α = 3 sin α − 4 sin³α and cos 3α = 4cos³α − 3 cos α.
## summary
The addition formulas are cos(α ± β) = cos α cos β ∓ sin α sin β, sin(α ± β) = sin α cos β ± cos α sin β and tan(α ± β) = (tan α ± tan β)/(1 ∓ tan α tan β). They give exact values such as sin 75° = cos 15° = (√6 + √2)/4. Setting β = α produces the double-angle formulas sin 2α = 2 sin α cos α, cos 2α = cos²α − sin²α = 2cos²α − 1 = 1 − 2sin²α and tan 2α = 2 tan α/(1 − tan²α). Solving for the squares gives the power-reduction formulas sin²α = (1 − cos 2α)/2 and cos²α = (1 + cos 2α)/2. These formulas work in both directions and are used to find values, simplify expressions and prove identities.
## revision
- Cosine of a difference.
- Sine of a sum and a difference.
- Tangent of a sum.
- Exact values.
- Double-angle formulas.
- Power reduction and applications.
## practice
Find cos 75°. :: **cos(45° + 30°) = (√6 − √2)/4.**
sin α = 0.6, cos α = 0.8. Find sin 2α. :: **2 · 0.6 · 0.8 = 0.96.**
Simplify 2 sin 22.5° cos 22.5°. :: **sin 45° = √2/2.**
cos α = ⅓. Find cos 2α. :: **2 · 1/9 − 1 = −7/9.**
## mcq
cos(α + β) equals… | cos α cos β + sin α sin β | *cos α cos β − sin α sin β | sin α cos β + cos α sin β | cos α + cos β || Addition.
sin 2α equals… | 2 sin α | *2 sin α cos α | sin²α − cos²α | 2 cos α || Double angle.
1 − 2sin²α equals… | sin 2α | *cos 2α | cos²α | tan 2α || Double cosine.
sin 75° equals… | (√6 − √2)/4 | *(√6 + √2)/4 | √3/2 | (√3 + 1)/2 || Exact value.
## written
Find sin(α + β) if sin α = 3/5, cos β = 5/13, and α, β are acute. :: **cos α = 4/5, sin β = 12/13; sin(α + β) = 3/5 · 5/13 + 4/5 · 12/13 = 15/65 + 48/65 = 63/65.**
Prove that (sin α + cos α)² = 1 + sin 2α. :: **(sin α + cos α)² = sin²α + cos²α + 2 sin α cos α = 1 + sin 2α.**
## assessment
sin(α − β) equals… | sin α cos β + cos α sin β | *sin α cos β − cos α sin β | cos α cos β − sin α sin β | sin α − sin β || Difference.
cos²α − sin²α equals… | 1 | *cos 2α | sin 2α | −1 || Double cosine.
tan(45° + 45°) is… | 1 | *undefined | 0 | 2 || Tangent.
cos²α expressed through cos 2α is… | (1 − cos 2α)/2 | *(1 + cos 2α)/2 | 2cos 2α | cos 2α − 1 || Power reduction.
cos 15° equals… | (√6 − √2)/4 | *(√6 + √2)/4 | ½ | √2/2 || Exact value.
If tan α = 1, tan 2α is… | 2 | *undefined | 0 | 1 || Double tangent.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 10.
- OpenStax — Precalculus 2e, Sum and Difference Identities; Double-Angle Formulas (openstax.org).
- Khan Academy — Angle addition formulas (khanacademy.org).
