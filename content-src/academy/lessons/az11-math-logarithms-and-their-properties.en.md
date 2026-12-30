@title Logarithms and their properties
@level Grade 11 · Mathematics · Exponential and logarithmic functions
## intro
2 to what power gives 1,024? To what power must 10 be raised to get 1,000,000? Such questions are answered by **logarithms**. In 1614 the Scottish mathematician John Napier published tables of logarithms, and for more than three centuries astronomers, sailors and engineers used them — and the slide rule built on them — to turn difficult multiplications into simple additions. Today logarithms measure the loudness of sound in decibels, the acidity of solutions as pH and the strength of earthquakes on the Richter scale. In this lesson you will learn the definition of the logarithm, the main identities, the product, quotient and power rules, the change-of-base formula and the logarithmic function.
## objectives
- Define the logarithm and calculate simple logarithms.
- Use the basic logarithmic identity and special values.
- Apply the product, quotient and power rules.
- Use the change-of-base formula.
- Describe the logarithmic function and its graph.
## explanation
**1. Definition.** The **logarithm** of a positive number b to the base a (a > 0, a ≠ 1) is the **exponent c** to which a must be raised to get b: **logₐb = c ⇔ aᶜ = b**. Examples: log₂8 = 3, because 2³ = 8; log₃(1/9) = −2, because 3⁻² = 1/9; log₅√5 = 1/2. The logarithm of a **negative number or zero** does not exist, because aᶜ is always positive. Finding a logarithm is the inverse of raising to a power.

**2. Special logarithms and identities.** The logarithm to base 10 is the **common logarithm**, written **lg b**: lg 1000 = 3, lg 0.01 = −2. The logarithm to base e is the **natural logarithm**, written **ln b**: ln e = 1. For any admissible base: **logₐ1 = 0** (since a⁰ = 1) and **logₐa = 1**. The **basic logarithmic identity** is **a^(logₐb) = b**: for example, 2^(log₂7) = 7 and e^(ln 5) = 5.

**3. Product and quotient rules.** For b, c > 0: **logₐ(bc) = logₐb + logₐc** — the logarithm of a **product** is the **sum** of logarithms; **logₐ(b/c) = logₐb − logₐc** — the logarithm of a **quotient** is the **difference**. These rules follow from aˣ·aʸ = aˣ⁺ʸ. Examples: log₆4 + log₆9 = log₆36 = 2; log₂40 − log₂5 = log₂8 = 3. The rules work only for logarithms with the **same base**.

**4. The power rule.** **logₐ(bᵏ) = k·logₐb** for b > 0 and any real k. Roots are powers too: logₐ√b = (1/2)·logₐb, logₐ(1/b) = −logₐb. Example: log₃81 = log₃(3⁴) = 4; lg √1000 = (1/2)·3 = 1.5. A related rule for the base: log of b to base aᵐ equals (1/m)·logₐb; for example, log₄8 = log₂8 / 2 = 3/2. With these rules, expressions are simplified and equations are solved.

**5. Change of base.** Calculators usually have only lg and ln buttons. To find a logarithm to any base, use the **change-of-base formula**: **logₐb = ln b / ln a = lg b / lg a**. Example: log₂10 = lg 10 / lg 2 ≈ 1 / 0.301 ≈ 3.32. A useful consequence: logₐb is the reciprocal of the logarithm of a to base b, so log₂8 = 3 and log₈2 = 1/3. The formula also shows that logarithms to different bases differ only by a constant factor.

**6. The logarithmic function.** The function **y = logₐx** is the **inverse** of y = aˣ, so its graph is the reflection of the graph of aˣ in the line **y = x**. Its **domain** is (0; +∞), its **range** is ℝ, it passes through **(1; 0)** and the y-axis, x = 0, is a **vertical asymptote**. For a > 1 it **increases** (slowly), for 0 < a < 1 it **decreases**. Applications: sound level **L = 10·lg(I/I₀)** decibels; acidity **pH = −lg[H⁺]**, so pure water with [H⁺] = 10⁻⁷ has pH 7; each step of the Richter scale means about 10 times larger wave amplitude.
## concepts
- logₐb = c ⇔ aᶜ = b; a > 0, a ≠ 1, b > 0.
- lg = log₁₀, ln = logₑ; logₐ1 = 0, logₐa = 1.
- a^(logₐb) = b.
- log(bc) = log b + log c; log(b/c) = log b − log c.
- log bᵏ = k·log b; change of base: ln b / ln a.
- y = logₐx: inverse of aˣ, D = (0; +∞), point (1; 0).
## terms
Logarithm (loqarifm) :: the exponent to which the base must be raised to obtain a given number.
Base of a logarithm (loqarifmin əsası) :: the number a in logₐb, with a > 0, a ≠ 1.
Common logarithm (onluq loqarifm) :: the logarithm to base 10, written lg.
Natural logarithm (natural loqarifm) :: the logarithm to base e, written ln.
Change-of-base formula (yeni əsasa keçid düsturu) :: logₐb = ln b / ln a.
Logarithmic function (loqarifmik funksiya) :: the function y = logₐx, the inverse of y = aˣ.
## definitions
Logarithm :: the logarithm of a positive number b to a base a (a > 0, a ≠ 1) is the exponent c such that aᶜ = b, written logₐb = c; logarithms satisfy logₐ(bc) = logₐb + logₐc, logₐ(b/c) = logₐb − logₐc and logₐ(bᵏ) = k·logₐb.
## steps
1. Check the conditions: base a > 0, a ≠ 1, argument b > 0.
2. Try to write b as a power of a.
3. Use the definition: logₐ(aᶜ) = c.
4. Combine sums and differences of logs with the same base.
5. Bring exponents in front with the power rule.
6. For calculator values, use the change of base.
## examples
- log₂32 = **5**.
- lg 0.001 = **−3**.
- log₆4 + log₆9 = log₆36 = **2**.
- log₃81 = **4**.
- log₂10 ≈ **3.32**.
## applications
Logarithms are used in decibel scales for sound, the pH scale in chemistry, the Richter and moment magnitude scales for earthquakes, star brightness in astronomy, computer science (binary search takes about log₂n steps), finance (doubling time of investments) and to solve exponential equations.
## formulas
$$ logₐb = c ⇔ aᶜ = b || definition
$$ a^(logₐb) = b ;  logₐ1 = 0 ;  logₐa = 1 || basic identities
$$ logₐ(bc) = logₐb + logₐc ;  logₐ(b/c) = logₐb − logₐc || product and quotient
$$ logₐ(bᵏ) = k·logₐb || power rule
$$ logₐb = ln b / ln a || change of base
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Definition: log base a of b equals c means a to the c equals b; a greater than 0, not 1; b greater than 0. Special: log base 10 is lg; log base e is ln; log base a of 1 is 0, of a is 1. Product and quotient: the log of a product is a sum; the log of a quotient is a difference; same base. Power: the log of b to the k is k times the log of b; roots as powers; a to the log of b equals b. Change of base: log base a of b equals ln b over ln a; or lg b over lg a; calculators. The function: y equals log base a of x; the inverse of a to the x; passes through 1 and 0." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Logarithms and their properties</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Definition</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">logₐb = c ⇔ aᶜ = b</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">a > 0, a ≠ 1</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">b > 0</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Special</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">log₁₀ = lg</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">logₑ = ln</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">logₐ1 = 0, logₐa = 1</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Product, quotient</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">log(bc) = log b + log c</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">log(b/c) = log b − log c</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">same base</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Power</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">log bᵏ = k·log b</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">roots as powers</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">a^(logₐb) = b</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Change of base</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">logₐb = ln b / ln a</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">= lg b / lg a</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">calculators</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">The function</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">y = logₐx</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">inverse of aˣ</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">point (1; 0)</text></svg><figcaption>The logarithm logₐb is the exponent to which a must be raised to get b; logarithms turn products into sums and powers into products.</figcaption></figure>
## mistakes
- Writing logₐ(b + c) = logₐb + logₐc.
- Taking the logarithm of a negative number or zero.
- Writing (logₐb)ᵏ instead of k·logₐb for the power rule.
- Adding logarithms with different bases.
- Confusing lg (base 10) with ln (base e).
## memorize
- logₐb = c ⇔ aᶜ = b.
- logₐ1 = 0; logₐa = 1.
- log(bc) = log b + log c.
- log bᵏ = k log b.
- logₐb = ln b / ln a.
## connections
This lesson builds on **Exponential function**, **Inverse functions**, **Rational exponents** and **n-th roots**.
## advanced
**Logarithmic scales.** On a logarithmic scale equal distances mean equal ratios: from 1 to 10 is the same step as from 10 to 100. This is why logarithmic scales are used when quantities range over many orders of magnitude, like sound intensity or earthquake energy.

**Why the slide rule worked.** Because log(bc) = log b + log c, sliding two rulers marked with logarithms adds lengths, which multiplies numbers; engineers used slide rules until pocket calculators appeared in the 1970s.
## summary
The logarithm logₐb, for a > 0, a ≠ 1 and b > 0, is the exponent c with aᶜ = b; for example, log₂8 = 3 and lg 1000 = 3. Special cases are the common logarithm lg (base 10) and the natural logarithm ln (base e), and for any base logₐ1 = 0, logₐa = 1 and a^(logₐb) = b. Logarithms turn products into sums, quotients into differences and powers into products: logₐ(bc) = logₐb + logₐc, logₐ(b/c) = logₐb − logₐc, logₐ(bᵏ) = k·logₐb. The change-of-base formula logₐb = ln b / ln a lets us compute any logarithm with a calculator. The logarithmic function y = logₐx is the inverse of aˣ, defined for x > 0, passing through (1; 0), and it underlies the decibel, pH and Richter scales.
## revision
- Definition.
- Special logarithms and identities.
- Product and quotient rules.
- The power rule.
- Change of base.
- The logarithmic function.
## practice
Calculate log₃27. :: **3, because 3³ = 27.**
Calculate log₂(1/16). :: **−4.**
Simplify lg 25 + lg 4. :: **lg 100 = 2.**
Calculate 5^(log₅9). :: **9.**
## mcq
log₂16 equals… | 8 | *4 | 2 | 32 || Definition.
lg 1 equals… | 1 | *0 | 10 | not defined || Identities.
logₐ(bc) equals… | logₐb · logₐc | *logₐb + logₐc | logₐb − logₐc | logₐ(b + c) || Product rule.
log₃9² equals… | 9 | *4 | 2 | 81 || Power rule.
## written
Calculate log₂24 − log₂3 + log₂4. :: **log₂(24/3) + log₂4 = log₂8 + log₂4 = 3 + 2 = 5 (or log₂(24·4/3) = log₂32 = 5).**
Explain why the logarithm of a negative number does not exist. :: **logₐb = c means aᶜ = b. Since a > 0, every power aᶜ is positive, so there is no real c with aᶜ equal to a negative number (or zero). Therefore logₐb is defined only for b > 0.**
## assessment
logₐb is defined when… | b is any number | *a > 0, a ≠ 1, b > 0 | a > 1 only | b < 0 || Definition.
ln e equals… | 0 | *1 | e | 10 || Natural logarithm.
log₇49 − log₇7 equals… | 42 | *1 | 7 | 2 || Quotient rule.
The graph of y = logₐx passes through… | (0; 1) | *(1; 0) | (1; 1) | (0; 0) || The function.
logₐb = ln b / ln a is called… | the power rule | *the change-of-base formula | the product rule | the definition || Change of base.
pH of a solution with [H⁺] = 10⁻³ is… | −3 | *3 | 7 | 10 || Applications.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 11.
- OpenStax — Precalculus, Sections 4.3–4.5: Logarithmic functions and properties (openstax.org).
- Encyclopaedia Britannica — Logarithm; John Napier (britannica.com).
