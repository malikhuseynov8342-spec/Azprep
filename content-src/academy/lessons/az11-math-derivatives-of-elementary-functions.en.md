@title Derivatives of elementary functions
@level Grade 11 · Mathematics · Derivative
## intro
A swing goes back and forth, the temperature of a cooling cup of tea falls, money in a bank account grows, and the loudness of sound is measured on a logarithmic scale. These processes are described by **trigonometric**, **exponential** and **logarithmic** functions. To find how fast they change, we need their derivatives. Together with powers, these are the **elementary functions**, and their derivatives form a short **table** that every student of calculus learns by heart. In this lesson you will learn the derivatives of sin x, cos x, tan x and cot x, of eˣ and aˣ, of ln x and logarithms, how to combine them with the chain rule, and what second derivatives are.
## objectives
- Recall the derivatives of power functions and roots.
- Use the derivatives of sin x, cos x, tan x and cot x.
- Use the derivatives of eˣ, aˣ, ln x and logₐx.
- Differentiate composite elementary functions with the chain rule.
- Find second derivatives and interpret them.
## explanation
**1. Powers and roots.** The power rule (xⁿ)′ = n·xⁿ⁻¹ covers all powers, roots and reciprocals: (x¹⁰)′ = 10x⁹, (√x)′ = 1/(2√x), (∛x)′ = (x^(1/3))′ = 1/(3∛(x²)), (1/x)′ = −1/x². These are the first lines of the **table of derivatives**. Together with the sum, product, quotient and chain rules from the previous lesson, the table is all you need to differentiate any elementary function.

**2. Sine and cosine.** Using the definition and the remarkable limit sin h / h → 1, one proves that **(sin x)′ = cos x** and **(cos x)′ = −sin x**, where x is in **radians**. On the graph, the slope of y = sin x is largest (1) at x = 0, where cos 0 = 1, and is 0 at the peaks, x = π/2, where cos(π/2) = 0. The minus sign for cosine shows that cos x decreases on (0; π), where sin x > 0.

**3. Tangent and cotangent.** Using the quotient rule for tan x = sin x / cos x: (tan x)′ = [cos x·cos x − sin x·(−sin x)]/cos²x = (cos²x + sin²x)/cos²x = **1/cos²x**. Similarly **(cot x)′ = −1/sin²x**. These formulas hold wherever the functions are defined: cos x ≠ 0 for tangent and sin x ≠ 0 for cotangent. Since 1/cos²x > 0, the tangent increases on each interval of its domain.

**4. Exponential functions.** The number **e ≈ 2.718** is special: the function **eˣ is its own derivative**, **(eˣ)′ = eˣ**. This means that the rate of growth of eˣ is always equal to its value — the mathematical model of “growth proportional to size”, as in populations or compound interest. For any base a > 0, a ≠ 1, **(aˣ)′ = aˣ·ln a**, where ln a is the natural logarithm of a; for example, (2ˣ)′ = 2ˣ·ln 2 ≈ 0.693·2ˣ.

**5. Logarithmic functions.** The natural logarithm ln x (logarithm to base e) has the simple derivative **(ln x)′ = 1/x** for x > 0. For any base, **(logₐx)′ = 1/(x·ln a)**; for example, (lg x)′ = 1/(x·ln 10). Logarithms grow, but more and more slowly: the slope 1/x becomes small for large x. The exponential and logarithmic functions will be studied in detail in a later chapter; here we only need their derivatives.

**6. With the chain rule; second derivatives.** For composite functions multiply by the inner derivative: **(sin kx)′ = k·cos kx**, **(e^(kx))′ = k·e^(kx)**, **(ln u)′ = u′/u**. Examples: (sin 3x)′ = 3cos 3x; (e^(−2x))′ = −2e^(−2x); [ln(x² + 1)]′ = 2x/(x² + 1); (cos²x)′ = 2cos x·(−sin x) = −sin 2x. The derivative of the derivative is the **second derivative**: **f″(x) = (f′(x))′**. If s(t) is position, s′(t) is velocity and **s″(t) is acceleration**. For s = sin t: s′ = cos t, s″ = −sin t.
## concepts
- Table: (xⁿ)′ = n·xⁿ⁻¹; (√x)′ = 1/(2√x); (1/x)′ = −1/x².
- (sin x)′ = cos x; (cos x)′ = −sin x (x in radians).
- (tan x)′ = 1/cos²x; (cot x)′ = −1/sin²x.
- (eˣ)′ = eˣ; (aˣ)′ = aˣ·ln a.
- (ln x)′ = 1/x; (logₐx)′ = 1/(x·ln a).
- Chain rule with the table; f″ = (f′)′, acceleration.
## terms
Elementary function (elementar funksiya) :: a function built from powers, roots, trigonometric, exponential and logarithmic functions by arithmetic operations and composition.
Table of derivatives (törəmələr cədvəli) :: the list of derivatives of basic elementary functions.
The number e (e ədədi) :: the constant e ≈ 2.718 for which (eˣ)′ = eˣ.
Natural logarithm (natural loqarifm) :: the logarithm to base e, written ln x.
Second derivative (ikinci tərtib törəmə) :: the derivative of the first derivative, f″(x).
Acceleration (təcil) :: the second derivative of position with respect to time.
## definitions
Derivatives of elementary functions :: the basic formulas (xⁿ)′ = n·xⁿ⁻¹, (sin x)′ = cos x, (cos x)′ = −sin x, (tan x)′ = 1/cos²x, (cot x)′ = −1/sin²x, (eˣ)′ = eˣ, (aˣ)′ = aˣ·ln a, (ln x)′ = 1/x and (logₐx)′ = 1/(x·ln a), which, combined with the rules of differentiation, give the derivative of any elementary function.
## steps
1. Identify the basic functions in the formula.
2. Find the outer and inner functions of any composition.
3. Take the outer derivative from the table.
4. Multiply by the derivative of the inner function.
5. Apply sum, product or quotient rules where needed.
6. Simplify, using trigonometric or algebraic identities.
## examples
- (3sin x − 2cos x)′ = **3cos x + 2sin x**.
- (x·eˣ)′ = **eˣ + x·eˣ = eˣ(x + 1)**.
- (sin 3x)′ = **3cos 3x**.
- [ln(x² + 1)]′ = **2x/(x² + 1)**.
- For s = sin t: s″ = **−sin t**.
## applications
These derivatives describe the velocity of oscillating springs and pendulums, alternating current in electrical circuits, the rate of radioactive decay and cooling, the growth of populations and investments, and the sensitivity of logarithmic scales such as decibels and the Richter scale.
## formulas
$$ (sin x)′ = cos x ;  (cos x)′ = −sin x || trigonometric
$$ (tan x)′ = 1/cos²x ;  (cot x)′ = −1/sin²x || tangent and cotangent
$$ (eˣ)′ = eˣ ;  (aˣ)′ = aˣ·ln a || exponential
$$ (ln x)′ = 1/x ;  (logₐx)′ = 1/(x·ln a) || logarithmic
$$ f″(x) = (f′(x))′ || second derivative
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Powers: x to the n gives n x to the n minus 1; root x gives 1 over 2 root x; 1 over x gives minus 1 over x squared. Sine and cosine: sin x gives cos x; cos x gives minus sin x; from sin x over x tends to 1. Tangent: tan x gives 1 over cos squared x; cot x gives minus 1 over sin squared x; where defined. Exponential: e to the x gives e to the x; a to the x gives a to the x times ln a; e is about 2.718. Logarithm: ln x gives 1 over x; log base a of x gives 1 over x ln a; x greater than 0. With the chain rule: sin 3x gives 3 cos 3x; e to the 2x gives 2 e to the 2x; second derivative." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Derivatives of elementary functions</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Powers</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(xⁿ)′ = n·xⁿ⁻¹</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(√x)′ = 1/(2√x)</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">(1/x)′ = −1/x²</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">sin, cos</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(sin x)′ = cos x</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(cos x)′ = −sin x</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">from sin x / x → 1</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">tan, cot</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(tan x)′ = 1/cos²x</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(cot x)′ = −1/sin²x</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">where defined</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Exponential</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(eˣ)′ = eˣ</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(aˣ)′ = aˣ·ln a</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">e ≈ 2.718</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Logarithm</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(ln x)′ = 1/x</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(logₐx)′ = 1/(x·ln a)</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">x > 0</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">With chain</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(sin 3x)′ = 3cos 3x</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(e²ˣ)′ = 2e²ˣ</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">f″ = (f′)′</text></svg><figcaption>The table of derivatives of powers, trigonometric, exponential and logarithmic functions, together with the chain rule, lets you differentiate any elementary function.</figcaption></figure>
## mistakes
- Writing (cos x)′ = sin x — the sign is minus.
- Forgetting the inner derivative: (sin 3x)′ ≠ cos 3x.
- Writing (eˣ)′ = x·eˣ⁻¹ by the power rule.
- Using the power rule for 2ˣ: (2ˣ)′ ≠ x·2ˣ⁻¹.
- Forgetting that ln x is defined only for x > 0.
## memorize
- (sin x)′ = cos x; (cos x)′ = −sin x.
- (tan x)′ = 1/cos²x.
- (eˣ)′ = eˣ.
- (ln x)′ = 1/x.
- s″(t) = acceleration.
## connections
This lesson builds on **Rules of differentiation**, **The definition of the derivative**, **Unit circle and trigonometric functions**, **Radian measure** and **Trigonometric identities**.
## advanced
**Why (eˣ)′ = eˣ.** From the definition, (eˣ)′ = eˣ · lim (h→0) (eʰ − 1)/h, and e is exactly the base for which this limit equals 1. For another base a the limit equals ln a, which explains the formula (aˣ)′ = aˣ·ln a.

**Logarithmic differentiation.** To differentiate y = xˣ, take logarithms: ln y = x ln x. Differentiating both sides: y′/y = ln x + 1, so y′ = xˣ(ln x + 1).
## summary
The table of derivatives of elementary functions begins with the power rule (xⁿ)′ = n·xⁿ⁻¹, which covers roots and reciprocals. For trigonometric functions (with x in radians), (sin x)′ = cos x, (cos x)′ = −sin x, (tan x)′ = 1/cos²x and (cot x)′ = −1/sin²x. The exponential function eˣ is its own derivative, and (aˣ)′ = aˣ·ln a; for logarithms, (ln x)′ = 1/x and (logₐx)′ = 1/(x·ln a). With the chain rule, (sin kx)′ = k cos kx, (e^(kx))′ = k e^(kx) and (ln u)′ = u′/u. The second derivative f″ is the derivative of f′; for motion it gives acceleration.
## revision
- Powers and roots.
- Sine and cosine.
- Tangent and cotangent.
- Exponential functions.
- Logarithmic functions.
- With the chain rule; second derivatives.
## practice
Find (5sin x + x³)′. :: **5cos x + 3x².**
Find (e^(4x))′. :: **4e^(4x).**
Find (x·ln x)′. :: **ln x + x·(1/x) = ln x + 1.**
Find f″(x) for f(x) = x⁴ − cos x. :: **f′ = 4x³ + sin x, f″ = 12x² + cos x.**
## mcq
(cos x)′ equals… | sin x | *−sin x | cos x | −cos x || Trigonometric.
(eˣ)′ equals… | x·eˣ⁻¹ | *eˣ | eˣ·ln x | 1/x || Exponential.
(ln x)′ equals… | ln x / x | *1/x | x | eˣ || Logarithmic.
(sin 2x)′ equals… | cos 2x | *2cos 2x | −2cos 2x | 2sin 2x || Chain rule.
## written
Find the derivative of y = eˣ·sin x and simplify. :: **By the product rule: y′ = eˣ·sin x + eˣ·cos x = eˣ(sin x + cos x).**
A body moves by s(t) = 3sin 2t (metres, seconds). Find its velocity and acceleration at t = 0. :: **v = s′ = 6cos 2t, so v(0) = 6 m/s. a = s″ = −12sin 2t, so a(0) = 0 m/s².**
## assessment
(tan x)′ equals… | −1/cos²x | *1/cos²x | 1/sin²x | cot x || Tangent.
(aˣ)′ equals… | x·aˣ⁻¹ | *aˣ·ln a | aˣ | aˣ/ln a || Exponential.
(log₂x)′ equals… | 1/x | *1/(x·ln 2) | ln 2 / x | 2/x || Logarithmic.
[ln(3x)]′ equals… | 3/x | *1/x | ln 3 / x | 3 ln x || Chain rule.
The second derivative of position is… | velocity | *acceleration | distance | time || Second derivative.
(cos²x)′ equals… | 2cos x | *−sin 2x | sin 2x | −2cos x || Chain rule.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 11.
- OpenStax — Calculus Volume 1, Sections 3.5, 3.9: Derivatives of trigonometric, exponential and logarithmic functions (openstax.org).
- Khan Academy — Derivatives of common functions (khanacademy.org).
