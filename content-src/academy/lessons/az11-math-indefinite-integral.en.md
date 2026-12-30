@title Indefinite integral
@level Grade 11 · Mathematics · Integral
## intro
The tall, curved symbol ∫ — an elongated letter S for “summa” — was introduced by Gottfried Leibniz in the 17th century, and today it is one of the most recognisable signs in mathematics. With it, the whole family of antiderivatives of a function is written in one short expression, the **indefinite integral**. Working with integrals is like a puzzle: you look at a function, recognise a pattern from the table, simplify, sometimes substitute a new variable — and then check your answer by differentiating. In this lesson you will learn the notation and properties of the indefinite integral, the table of integrals, how to simplify integrands, the method of substitution and how to check results.
## objectives
- Read and write the notation ∫ f(x) dx = F(x) + C.
- Use the properties of the indefinite integral.
- Apply the table of basic integrals.
- Simplify integrands before integrating.
- Use linear and simple substitutions and check answers by differentiation.
## explanation
**1. Notation.** The set of all antiderivatives of f is called the **indefinite integral** of f and is written **∫ f(x) dx = F(x) + C**, where F′ = f. The function f(x) is the **integrand**, dx shows the **variable of integration**, and C is the **constant of integration**. For example, ∫ 2x dx = x² + C and ∫ cos x dx = sin x + C. The word “indefinite” reminds us that the answer is not one function but a whole family, because C can be any number.

**2. Properties.** **1)** (∫ f(x) dx)′ = f(x): differentiation “cancels” integration. **2)** ∫ F′(x) dx = F(x) + C. **3)** A constant factor can be taken out: **∫ k·f(x) dx = k·∫ f(x) dx**. **4)** The integral of a sum is the sum of integrals: **∫ (f + g) dx = ∫ f dx + ∫ g dx**. Properties 3 and 4 together are called **linearity**. Example: ∫ (6x² − 4x + 3) dx = 2x³ − 2x² + 3x + C.

**3. The table of integrals.** **∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C** (n ≠ −1); **∫ dx/x = ln |x| + C**; **∫ eˣ dx = eˣ + C**; ∫ aˣ dx = aˣ/ln a + C; **∫ sin x dx = −cos x + C**; **∫ cos x dx = sin x + C**; ∫ dx/cos²x = tan x + C; ∫ dx/sin²x = −cot x + C. Note the special cases: ∫ dx = x + C and ∫ 0 dx = C. Every line of this table can be checked by differentiating the right-hand side.

**4. Simplify first.** Often the integrand is not in the table but can be **transformed** into a sum of table functions. **Expand brackets:** ∫ (x + 1)² dx = ∫ (x² + 2x + 1) dx = x³/3 + x² + x + C. **Divide term by term:** ∫ (x² − 1)/x dx = ∫ (x − 1/x) dx = x²/2 − ln |x| + C. **Use identities:** since sin²x = (1 − cos 2x)/2, ∫ sin²x dx = x/2 − sin 2x/4 + C. **Roots as powers:** ∫ √x dx = ∫ x^(1/2) dx = (2/3)x√x + C.

**5. Substitution.** If the integrand contains a function and its derivative, introduce a new variable. **Linear case:** ∫ f(kx + b) dx = F(kx + b)/k + C, for example ∫ cos(3x − 1) dx = sin(3x − 1)/3 + C. **General idea:** for ∫ 2x(x² + 1)⁵ dx, put u = x² + 1; then du = 2x dx and the integral becomes ∫ u⁵ du = u⁶/6 + C = **(x² + 1)⁶/6 + C**. A useful pattern: **∫ u′/u dx = ln |u| + C**, for instance ∫ 2x/(x² + 1) dx = ln(x² + 1) + C.

**6. Checking and using integrals.** Always **check** an answer by differentiation: [(x² + 1)⁶/6]′ = 6(x² + 1)⁵ · 2x / 6 = 2x(x² + 1)⁵ — correct. Integrals solve the simplest **differential equations** y′ = f(x): the solution is y = ∫ f(x) dx. Example: the rate of growth of a plant is h′(t) = 0.3t + 2 cm per day; then h(t) = 0.15t² + 2t + C, and if h(0) = 5 cm, h(t) = 0.15t² + 2t + 5. Unlike derivatives, not every integral can be found by formulas, but the methods above cover all school problems.
## concepts
- ∫ f(x) dx = F(x) + C: the family of all antiderivatives.
- (∫ f dx)′ = f; linearity: constants out, sums term by term.
- Table: xⁿ, 1/x, eˣ, aˣ, sin x, cos x, 1/cos²x.
- Simplify: expand, divide, identities, roots as powers.
- Substitution: f(kx + b); u = g(x); ∫ u′/u = ln u.
- Check by differentiating; y′ = f(x) ⇒ y = ∫ f dx.
## terms
Indefinite integral (qeyri-müəyyən inteqral) :: the set of all antiderivatives of a function, written ∫ f(x) dx.
Integrand (inteqralaltı funksiya) :: the function f(x) under the integral sign.
Variable of integration (inteqrallama dəyişəni) :: the variable shown by dx.
Linearity (xəttilik) :: the properties ∫ k·f = k·∫ f and ∫ (f + g) = ∫ f + ∫ g.
Substitution (əvəzetmə) :: replacing part of the integrand by a new variable to simplify it.
Differential equation (diferensial tənlik) :: an equation containing an unknown function and its derivative.
## definitions
Indefinite integral :: the set of all antiderivatives of a function f on an interval, written ∫ f(x) dx = F(x) + C, where F′(x) = f(x) and C is an arbitrary constant; it is linear and is computed with the table of integrals, algebraic simplification and substitution.
## steps
1. Look for the integrand in the table.
2. If it is not there, simplify: expand, divide, use identities.
3. Split into a sum and take out constants.
4. If a function and its derivative appear, substitute u.
5. Integrate each part and add C.
6. Check the answer by differentiating.
## examples
- ∫ (6x² − 4x + 3) dx = **2x³ − 2x² + 3x + C**.
- ∫ (x + 1)² dx = **x³/3 + x² + x + C**.
- ∫ cos(3x − 1) dx = **sin(3x − 1)/3 + C**.
- ∫ 2x(x² + 1)⁵ dx = **(x² + 1)⁶/6 + C**.
- ∫ 2x/(x² + 1) dx = **ln(x² + 1) + C**.
## applications
Indefinite integrals are used to solve growth and decay models, to find the position of a moving body from its velocity, to compute total cost and revenue from marginal values in economics, to describe how drug concentration changes, and as the first step in computing areas, volumes and work.
## formulas
$$ ∫ f(x) dx = F(x) + C, F′ = f || definition
$$ ∫ k·f dx = k·∫ f dx ;  ∫ (f + g) dx = ∫ f dx + ∫ g dx || linearity
$$ ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C (n ≠ −1) || powers
$$ ∫ eˣ dx = eˣ + C ;  ∫ sin x dx = −cos x + C ;  ∫ cos x dx = sin x + C || table
$$ ∫ f(kx + b) dx = F(kx + b)/k + C || linear substitution
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Notation: integral of f of x dx equals F of x plus C; the integrand; the variable dx. Properties: the derivative of the integral is f; constant factor out; integral of a sum. Table: x to the n; 1 over x gives ln x; e to the x, sin x, cos x. Simplify first: expand brackets; divide term by term; use identities. Substitution: f of kx plus b; u equals x squared plus 1; u prime over u gives ln u. Check: differentiate the answer; do not forget C; a family of functions." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Indefinite integral</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Notation</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">∫ f(x) dx = F(x) + C</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">integrand</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">variable dx</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Properties</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(∫ f dx)′ = f</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">∫ k·f = k·∫ f</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">∫ (f + g) = ∫ f + ∫ g</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Table</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">∫ xⁿ dx</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">∫ dx/x = ln x</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">eˣ, sin x, cos x</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Simplify first</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">expand brackets</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">divide term by term</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">identities</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Substitution</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f(kx + b)</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">u = x² + 1</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">∫ u′/u = ln u</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Check</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">differentiate</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">add C</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">a family</text></svg><figcaption>The indefinite integral ∫f(x)dx is the set of all antiderivatives F(x) + C; it is found with the table, simplification and substitution, and always checked by differentiation.</figcaption></figure>
## mistakes
- Forgetting “+ C”.
- Writing ∫ (f·g) dx = ∫ f dx · ∫ g dx.
- Forgetting to divide by k for f(kx + b).
- Forgetting du when substituting, or not converting back to x.
- Using the power rule for ∫ dx/x.
## memorize
- ∫ f dx = F + C.
- ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C.
- ∫ dx/x = ln x + C (x > 0).
- ∫ sin = −cos; ∫ cos = sin.
- Check: differentiate.
## connections
This lesson builds on **Antiderivative**, **Derivatives of elementary functions**, **Rules of differentiation** and **Addition and double-angle formulas**.
## advanced
**Integration by parts.** From the product rule, ∫ u dv = uv − ∫ v du. For example, ∫ x·eˣ dx: put u = x, dv = eˣ dx; then ∫ x·eˣ dx = x·eˣ − ∫ eˣ dx = eˣ(x − 1) + C. This method is studied in university courses.

**The symbol ∫.** Leibniz chose the elongated S because the definite integral is the limit of a sum of very small terms f(x)·dx; this connection is explained by the Newton–Leibniz formula in the next lesson.
## summary
The indefinite integral ∫ f(x) dx = F(x) + C is the set of all antiderivatives of f; f is the integrand, dx shows the variable and C is an arbitrary constant. The integral is linear: constants come out, and sums are integrated term by term. The table of integrals follows from the table of derivatives: ∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C, ∫ dx/x = ln x + C, ∫ eˣ dx = eˣ + C, ∫ sin x dx = −cos x + C, ∫ cos x dx = sin x + C. Integrands not in the table are simplified by expanding, dividing or using identities, and substitution — including the linear rule ∫ f(kx + b) dx = F(kx + b)/k + C — reduces harder integrals to the table. Every answer can and should be checked by differentiation.
## revision
- Notation.
- Properties.
- The table of integrals.
- Simplify first.
- Substitution.
- Checking and using integrals.
## practice
Find ∫ (4x³ + 2x − 7) dx. :: **x⁴ + x² − 7x + C.**
Find ∫ (2 + 1/x) dx for x > 0. :: **2x + ln x + C.**
Find ∫ e^(5x) dx. :: **e^(5x)/5 + C.**
Find ∫ (x − 2)(x + 2) dx. :: **∫ (x² − 4) dx = x³/3 − 4x + C.**
## mcq
∫ x⁵ dx equals… | 5x⁴ + C | *x⁶/6 + C | x⁶ + C | 6x⁶ + C || Table.
∫ sin x dx equals… | cos x + C | *−cos x + C | sin x + C | −sin x + C || Table.
∫ 3 dx equals… | 0 | *3x + C | 3 + C | x³ + C || Constant.
∫ (2x + 3)⁴ dx equals… | (2x + 3)⁵/5 + C | *(2x + 3)⁵/10 + C | 4(2x + 3)³ + C | (2x + 3)⁵ + C || Substitution.
## written
Find ∫ (x³ − 2x)/x dx and check the answer. :: **Divide term by term: ∫ (x² − 2) dx = x³/3 − 2x + C. Check: (x³/3 − 2x + C)′ = x² − 2 = (x³ − 2x)/x for x ≠ 0.**
Find ∫ 3x²(x³ + 4)⁴ dx using a substitution. :: **Let u = x³ + 4, du = 3x² dx. Then ∫ u⁴ du = u⁵/5 + C = (x³ + 4)⁵/5 + C.**
## assessment
In ∫ f(x) dx, the function f(x) is called… | the antiderivative | *the integrand | the constant | the differential || Terms.
(∫ f(x) dx)′ equals… | F(x) | *f(x) | f′(x) | C || Properties.
∫ dx/x for x > 0 equals… | −1/x² + C | *ln x + C | x⁰/0 + C | 1/x + C || Table.
∫ (f + g) dx equals… | ∫ f dx · ∫ g dx | *∫ f dx + ∫ g dx | f + g + C | ∫ f dx − ∫ g dx || Linearity.
∫ cos 4x dx equals… | 4 sin 4x + C | *sin 4x / 4 + C | −sin 4x / 4 + C | cos 4x / 4 + C || Substitution.
To check an indefinite integral, you… | integrate again | *differentiate the answer | substitute x = 0 | find the limit || Check.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 11.
- OpenStax — Calculus Volume 1, Sections 4.10 and 5.5: Antiderivatives; substitution (openstax.org).
- Khan Academy — Indefinite integrals and u-substitution (khanacademy.org).
