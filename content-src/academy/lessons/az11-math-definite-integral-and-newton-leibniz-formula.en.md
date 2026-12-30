@title Definite integral and Newton–Leibniz formula
@level Grade 11 · Mathematics · Integral
## intro
How do you measure the area of a field whose border is a curved river bank? Archimedes, more than 2,000 years ago, cut such figures into thin strips and added up their areas. Many centuries later, Isaac Newton and Gottfried Leibniz discovered something astonishing: this “sum of infinitely many thin strips” can be found **without adding anything** — just by taking an antiderivative and subtracting two of its values. This discovery, the **Newton–Leibniz formula**, connects the two halves of calculus, derivatives and integrals, and is called the **fundamental theorem of calculus**. In this lesson you will learn the idea of the definite integral, its notation, the Newton–Leibniz formula, its properties and its use in physics.
## objectives
- Explain the definite integral as the limit of sums of areas of rectangles.
- Read the notation ∫ₐᵇ f(x) dx and name its parts.
- Calculate definite integrals using the Newton–Leibniz formula.
- Use the properties of the definite integral.
- Apply definite integrals to displacement, work and average values.
## explanation
**1. The idea: sums of thin rectangles.** Let f(x) ≥ 0 on [a; b]. The figure bounded by the graph, the x-axis and the lines x = a and x = b is called a **curvilinear trapezoid**. Divide [a; b] into n equal parts of width Δx = (b − a)/n and above each part build a rectangle whose height is the value of f at a point of the part. The sum **f(x₁)Δx + f(x₂)Δx + … + f(xₙ)Δx** approximates the area. The thinner the rectangles, the better the approximation; the **limit** of these sums as Δx → 0 is the exact area.

**2. Definition and notation.** The limit of the sums of f(xᵢ)Δx as Δx → 0 is called the **definite integral** of f from a to b and is written **∫ₐᵇ f(x) dx**. The numbers a and b are the **lower** and **upper limits of integration**, f(x) is the integrand. Unlike the indefinite integral, which is a family of functions, the definite integral is a **number**. The symbol ∫ is an elongated S for “sum”, and f(x) dx recalls the area of one thin rectangle with height f(x) and width dx.

**3. The Newton–Leibniz formula.** If f is continuous on [a; b] and F is **any** antiderivative of f, then **∫ₐᵇ f(x) dx = F(b) − F(a)**. This difference is often written **[F(x)]ₐᵇ**. The constant C does not matter, because (F(b) + C) − (F(a) + C) = F(b) − F(a). The idea behind the formula: if S(x) is the area from a to x, then a small increase Δx adds a strip of area about f(x)·Δx, so S′(x) = f(x) — the area function is an antiderivative of f.

**4. Examples.** **∫₀² x² dx** = [x³/3]₀² = 8/3 − 0 = **8/3**. The integral of **sin x from 0 to π** = [−cos x] = −cos π + cos 0 = 1 + 1 = **2**: the area under one arch of the sine curve is exactly 2. **∫₁³ (2x + 1) dx** = [x² + x]₁³ = 12 − 2 = **10**. **∫₁ᵉ dx/x** = [ln x]₁ᵉ = 1 − 0 = **1**. In each case: find an antiderivative, substitute the upper limit, substitute the lower limit, subtract.

**5. Properties.** **1)** ∫ₐᵃ f(x) dx = 0. **2)** Swapping the limits changes the sign: the integral **from b to a** equals **−∫ₐᵇ f dx**. **3)** Linearity: ∫ₐᵇ (k·f + g) dx = k·∫ₐᵇ f dx + ∫ₐᵇ g dx. **4)** Additivity: for a point m between a and b, **∫ₐᵇ f dx = ∫ₐᵐ f dx + ∫ₘᵇ f dx**. **5)** If f(x) ≥ 0 on [a; b], then ∫ₐᵇ f dx ≥ 0; if f(x) ≤ 0, the integral is negative — it equals minus the area. For an odd function on a symmetric interval [−a; a] the integral is 0.

**6. Applications in physics.** If v(t) is the velocity of a body, its **displacement** from t₁ to t₂ is **∫ v(t) dt** over [t₁; t₂]: for v = 3t² m/s from 0 to 2 s, the displacement is [t³]₀² = **8 m**. The **work** of a variable force F(x) moving a body from a to b is **A = ∫ₐᵇ F(x) dx**; for a spring, F = kx, so stretching it by l requires work kl²/2. The **average value** of f on [a; b] is **(1/(b − a))·∫ₐᵇ f(x) dx**: the average of x² on [0; 2] is (1/2)·(8/3) = 4/3.
## concepts
- Area under y = f(x) ≥ 0: the limit of sums f(xᵢ)Δx.
- ∫ₐᵇ f(x) dx is a number; a, b are the limits.
- Newton–Leibniz: ∫ₐᵇ f dx = F(b) − F(a).
- The area function is an antiderivative of f.
- Properties: ∫ₐᵃ = 0, swap ⇒ sign, linearity, additivity.
- Physics: displacement ∫ v dt, work ∫ F dx, average value.
## terms
Definite integral (müəyyən inteqral) :: the limit of sums of f(xᵢ)Δx over [a; b], written ∫ₐᵇ f(x) dx.
Limits of integration (inteqrallama sərhədləri) :: the numbers a (lower) and b (upper) in ∫ₐᵇ.
Curvilinear trapezoid (əyrixətli trapesiya) :: the figure under the graph of f ≥ 0 between x = a and x = b.
Integral sum (inteqral cəm) :: a sum of the form f(x₁)Δx + … + f(xₙ)Δx.
Newton–Leibniz formula (Nyuton–Leybnis düsturu) :: ∫ₐᵇ f(x) dx = F(b) − F(a), where F′ = f.
Average value (orta qiymət) :: the number (1/(b − a))·∫ₐᵇ f(x) dx.
## definitions
Definite integral :: the number ∫ₐᵇ f(x) dx equal to the limit of the integral sums f(x₁)Δx + … + f(xₙ)Δx as Δx → 0; for a continuous function it is computed by the Newton–Leibniz formula F(b) − F(a), where F is any antiderivative of f, and for f ≥ 0 it equals the area of the curvilinear trapezoid.
## steps
1. Find an antiderivative F of the integrand.
2. Write [F(x)]ₐᵇ.
3. Calculate F(b).
4. Calculate F(a).
5. Subtract: F(b) − F(a).
6. Check the sign and, if needed, interpret the result.
## examples
- ∫₀² x² dx = **8/3**.
- Integral of sin x from 0 to π = **2**.
- ∫₁³ (2x + 1) dx = **10**.
- ∫₁ᵉ dx/x = **1**.
- Displacement for v = 3t² on [0; 2] = **8 m**.
## applications
Definite integrals are used to compute areas and volumes, distances travelled from speed data, the work of forces, the mass of objects with variable density, total electric charge, the amount of water flowing through a pipe, total revenue over time and probabilities in statistics.
## formulas
$$ ∫ₐᵇ f(x) dx = F(b) − F(a) || Newton–Leibniz formula
$$ ∫ₐᵃ f dx = 0 ;  (integral from b to a) = −∫ₐᵇ f dx || limits
$$ ∫ₐᵇ f dx = ∫ₐᵐ f dx + ∫ₘᵇ f dx || additivity
$$ A = ∫ₐᵇ F(x) dx || work of a variable force
$$ f(average) = (1/(b − a))·∫ₐᵇ f(x) dx || average value
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Idea: the area under a curve; sum of thin rectangles; the limit of the sums. Notation: integral from a to b of f of x dx; a is the lower limit; b is the upper limit. Newton–Leibniz: F of b minus F of a; F is any antiderivative; C cancels. Example: integral from 0 to 2 of x squared equals 8 over 3; integral of sin x from 0 to pi equals 2. Properties: equal limits give 0; swapping limits changes the sign; split at a point m. Physics: displacement is the integral of velocity; work; the average value." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Definite integral and Newton–Leibniz formula</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Idea</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">area under a curve</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">thin rectangles</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">limit of sums</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Notation</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">∫ₐᵇ f(x) dx</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">a: lower limit</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">b: upper limit</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Newton–Leibniz</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">F(b) − F(a)</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">any antiderivative</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">C cancels</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Example</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">∫₀² x² dx = 8/3</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sin x on [0; π]</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">gives 2</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Properties</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">∫ₐᵃ = 0</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">swap ⇒ − sign</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">∫ₐᵇ = ∫ₐᵐ + ∫ₘᵇ</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Physics</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">s = ∫ v dt</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">work A = ∫ F dx</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">average value</text></svg><figcaption>The definite integral is the limit of sums f(x)·Δx over [a; b]; by the Newton–Leibniz formula it equals F(b) − F(a) for any antiderivative F.</figcaption></figure>
## mistakes
- Calculating F(a) − F(b) instead of F(b) − F(a).
- Adding “+ C” to a definite integral.
- Forgetting the minus sign in −cos x.
- Treating a negative integral as a negative area.
- Substituting the limits into f instead of F.
## memorize
- ∫ₐᵇ f dx = F(b) − F(a).
- The result is a number.
- Swap limits ⇒ change sign.
- f ≥ 0 ⇒ integral = area.
- s = ∫ v dt.
## connections
This lesson builds on **Indefinite integral**, **Antiderivative**, **Limit of a function** and **Derivatives of elementary functions**.
## advanced
**The fundamental theorem of calculus.** If f is continuous, the function S(x) = ∫ₐˣ f(t) dt is differentiable and S′(x) = f(x). This statement shows that integration and differentiation are inverse operations and implies the Newton–Leibniz formula.

**Numerical integration.** When an antiderivative cannot be found, integrals are computed approximately — with rectangles, trapezoids or Simpson’s rule; computers and calculators use such methods.
## summary
The definite integral ∫ₐᵇ f(x) dx is the limit of integral sums f(x₁)Δx + … + f(xₙ)Δx as the width of the strips tends to zero; for f ≥ 0 it equals the area of the curvilinear trapezoid under the graph. It is a number, and a and b are its lower and upper limits. By the Newton–Leibniz formula, ∫ₐᵇ f(x) dx = F(b) − F(a) for any antiderivative F; for example, ∫₀² x² dx = 8/3 and the integral of sin x from 0 to π equals 2. The integral is zero for equal limits, changes sign when the limits are swapped, is linear and additive. In physics it gives displacement from velocity, the work of a variable force and the average value of a function.
## revision
- The idea: sums of thin rectangles.
- Definition and notation.
- The Newton–Leibniz formula.
- Examples.
- Properties.
- Applications in physics.
## practice
Calculate ∫₀³ 2x dx. :: **[x²]₀³ = 9.**
Calculate ∫₁² (3x² − 1) dx. :: **[x³ − x]₁² = (8 − 2) − (1 − 1) = 6.**
Calculate ∫₀¹ eˣ dx. :: **[eˣ]₀¹ = e − 1 ≈ 1.718.**
A body moves with v(t) = 2t + 1 m/s. Find its displacement from t = 0 to t = 3 s. :: **∫₀³ (2t + 1) dt = [t² + t]₀³ = 12 m.**
## mcq
The Newton–Leibniz formula states that ∫ₐᵇ f dx equals… | F(a) − F(b) | *F(b) − F(a) | F(b) + F(a) | f(b) − f(a) || Formula.
∫₀¹ x dx equals… | 1 | *1/2 | 0 | 2 || Example.
∫ₐᵃ f(x) dx equals… | f(a) | *0 | F(a) | 1 || Properties.
If v(t) is velocity, ∫ v dt gives… | acceleration | *displacement | force | mass || Physics.
## written
Calculate ∫₋₁² (x² − 2x) dx. :: **F(x) = x³/3 − x². F(2) = 8/3 − 4 = −4/3; F(−1) = −1/3 − 1 = −4/3. The integral is F(2) − F(−1) = −4/3 + 4/3 = 0.**
Explain why the constant C is not needed in the Newton–Leibniz formula. :: **Any antiderivative has the form F(x) + C. Then [F(b) + C] − [F(a) + C] = F(b) − F(a): the constants cancel, so the result does not depend on which antiderivative is chosen.**
## assessment
The definite integral of a function is… | a family of functions | *a number | a derivative | always positive || Definition.
In ∫ₐᵇ f(x) dx, b is called… | the integrand | *the upper limit | the lower limit | the constant || Notation.
Replacing ∫ₐᵇ by the integral from b to a… | doubles the integral | *changes the sign | gives 0 | does not matter || Properties.
The integral of cos x from 0 to π/2 equals… | 0 | *1 | −1 | π/2 || Example.
The average value of f on [a; b] equals… | f(b) − f(a) | *(1/(b − a))·∫ₐᵇ f dx | ∫ₐᵇ f dx | (f(a) + f(b))/2 || Average value.
The work of a variable force F(x) from a to b is… | F(b) − F(a) | *∫ₐᵇ F(x) dx | F′(x) | F(b)·(b − a) || Work.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 11.
- OpenStax — Calculus Volume 1, Sections 5.1–5.3: Approximating areas; the definite integral; the fundamental theorem (openstax.org).
- Khan Academy — Definite integrals and the fundamental theorem of calculus (khanacademy.org).
