@title Rules of differentiation
@level Grade 11 · Mathematics · Derivative
## intro
Finding the derivative of x² from the definition takes several lines. Now imagine doing that for (3x + 1)⁵ · √x or for (x² + 1)/(x − 3) — it would take a page and be full of traps. Fortunately, mathematicians proved a small set of **rules of differentiation** once and for all, and with them almost any derivative takes one or two lines. In this lesson you will learn the derivatives of a constant and of powers, the sum and constant-multiple rules, the **product** and **quotient** rules and the **chain rule** for composite functions.
## objectives
- Use the derivatives of a constant and of xⁿ, including roots and reciprocals.
- Apply the sum, difference and constant-multiple rules.
- Differentiate products and quotients of functions.
- Recognise composite functions and apply the chain rule.
- Combine several rules in one calculation and simplify the result.
## explanation
**1. Basic derivatives.** All rules come from the definition f′(x) = lim (Δx→0) Δy/Δx. A **constant** does not change, so **(c)′ = 0**. For y = x, Δy = Δx, so **(x)′ = 1**. A linear function y = kx + b has derivative **k** — its slope. Notation: f′(x), y′ or dy/dx. Finding a derivative is called **differentiation**, and a function that has a derivative is **differentiable**.

**2. The power rule.** For any real exponent n, **(xⁿ)′ = n·xⁿ⁻¹**: bring the exponent down as a factor and reduce it by one. Examples: (x⁵)′ = 5x⁴; (x²)′ = 2x. The rule also works for negative and fractional exponents: **(1/x)′ = (x⁻¹)′ = −x⁻² = −1/x²**, and **(√x)′ = (x^(1/2))′ = (1/2)·x^(−1/2) = 1/(2√x)**. Before differentiating, rewrite roots and fractions as powers: ∛x = x^(1/3), 1/x³ = x⁻³.

**3. Sum and constant multiple.** The derivative of a **sum** (or difference) is the sum (or difference) of derivatives: **(f ± g)′ = f′ ± g′**. A **constant factor** can be taken out: **(c·f)′ = c·f′**. Together these rules let you differentiate any polynomial **term by term**: (4x³ − 5x² + 7x − 2)′ = 12x² − 10x + 7. The constant −2 disappears because its derivative is 0.

**4. The product rule.** For a product of two functions, **(u·v)′ = u′·v + u·v′**. The derivative of a product is **not** the product of derivatives. Example: y = x²(x³ + 1). Here u = x², u′ = 2x, v = x³ + 1, v′ = 3x², so y′ = 2x(x³ + 1) + x²·3x² = 2x⁴ + 2x + 3x⁴ = **5x⁴ + 2x**. Check: expanding first gives y = x⁵ + x², y′ = 5x⁴ + 2x — the same.

**5. The quotient rule.** For a quotient, **(u/v)′ = (u′·v − u·v′)/v²**, where v ≠ 0. The order in the numerator matters because of the minus sign: first the derivative of the **top**. Example: y = (x + 1)/(x − 1). u′ = 1, v′ = 1, so y′ = [1·(x − 1) − (x + 1)·1]/(x − 1)² = **−2/(x − 1)²**. A useful special case: (1/v)′ = −v′/v².

**6. The chain rule.** A **composite function** is a function of a function: y = f(g(x)), where g is the **inner** function and f the **outer** one. Its derivative is **[f(g(x))]′ = f′(g(x))·g′(x)**: differentiate the outer function, keeping the inner one unchanged, and multiply by the derivative of the inner function. Example: y = (3x + 1)⁵: outer u⁵, inner 3x + 1, so y′ = 5(3x + 1)⁴ · 3 = **15(3x + 1)⁴**. Another: y = √(x² + 1): y′ = 1/(2√(x² + 1)) · 2x = **x/√(x² + 1)**.
## concepts
- (c)′ = 0, (x)′ = 1, (kx + b)′ = k.
- Power rule: (xⁿ)′ = n·xⁿ⁻¹ for any real n.
- (f ± g)′ = f′ ± g′; (c·f)′ = c·f′.
- Product: (uv)′ = u′v + uv′.
- Quotient: (u/v)′ = (u′v − uv′)/v².
- Chain: (f(g(x)))′ = f′(g(x))·g′(x).
## terms
Differentiation (diferensiallama) :: the process of finding the derivative of a function.
Power rule (qüvvət qaydası) :: the rule (xⁿ)′ = n·xⁿ⁻¹.
Product rule (hasil qaydası) :: the rule (uv)′ = u′v + uv′.
Quotient rule (qismət qaydası) :: the rule (u/v)′ = (u′v − uv′)/v².
Composite function (mürəkkəb funksiya) :: a function of the form f(g(x)).
Chain rule (mürəkkəb funksiyanın törəməsi qaydası) :: the rule [f(g(x))]′ = f′(g(x))·g′(x).
## definitions
Rules of differentiation :: the set of formulas, derived from the definition of the derivative, that give the derivatives of constants and powers and express the derivative of a sum, constant multiple, product, quotient and composition of functions through the derivatives of the parts.
## steps
1. Rewrite roots and fractions as powers if possible.
2. Identify the structure: sum, product, quotient or composition.
3. Choose the matching rule.
4. Differentiate each part separately.
5. Put the parts together according to the rule.
6. Simplify and, if possible, check by another method.
## examples
- (4x³ − 5x² + 7x − 2)′ = **12x² − 10x + 7**.
- (6√x)′ = **3/√x**.
- [x²(x³ + 1)]′ = **5x⁴ + 2x**.
- [(x + 1)/(x − 1)]′ = **−2/(x − 1)²**.
- [(3x + 1)⁵]′ = **15(3x + 1)⁴**.
## applications
Differentiation rules are used to find velocity and acceleration from position formulas, marginal cost and revenue in economics, rates of chemical reactions, the sensitivity of engineering designs to changes in parameters and the gradients that train neural networks.
## formulas
$$ (xⁿ)′ = n·xⁿ⁻¹ || power rule
$$ (f ± g)′ = f′ ± g′ ;  (c·f)′ = c·f′ || sum and constant multiple
$$ (u·v)′ = u′·v + u·v′ || product rule
$$ (u/v)′ = (u′·v − u·v′)/v² || quotient rule
$$ [f(g(x))]′ = f′(g(x))·g′(x) || chain rule
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Basics: the derivative of a constant is 0; the derivative of x is 1; rules come from the definition. Power rule: x to the n becomes n times x to the n minus 1; root of x gives 1 over 2 root x; 1 over x gives minus 1 over x squared. Sum and factor: derivative of f plus g is f prime plus g prime; constants come out; term by term. Product: u prime v plus u v prime; not u prime times v prime. Quotient: u prime v minus u v prime; over v squared; v not zero. Chain rule: outer derivative times inner derivative; for example 3x plus 1 to the fifth." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Rules of differentiation</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Basics</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(c)′ = 0</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(x)′ = 1</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">from the definition</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Power rule</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(xⁿ)′ = n·xⁿ⁻¹</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(√x)′ = 1/(2√x)</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">(1/x)′ = −1/x²</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Sum, factor</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(f + g)′ = f′ + g′</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(c·f)′ = c·f′</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">term by term</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Product</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(uv)′ = u′v + uv′</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">not u′·v′</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">two terms</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Quotient</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(u′v − uv′)/v²</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">v ≠ 0</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">minus in order</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Chain rule</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">outer′ · inner′</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">((3x+1)⁵)′</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">= 15(3x+1)⁴</text></svg><figcaption>With the constant, power, sum, product, quotient and chain rules, the derivative of almost any formula can be found without using the definition.</figcaption></figure>
## mistakes
- Writing (uv)′ = u′·v′.
- Swapping the order in the quotient rule numerator.
- Forgetting to multiply by the inner derivative in the chain rule.
- Writing (1/x)′ = 1/x² instead of −1/x².
- Forgetting that the derivative of a constant term is 0.
## memorize
- (xⁿ)′ = n·xⁿ⁻¹.
- (√x)′ = 1/(2√x); (1/x)′ = −1/x².
- (uv)′ = u′v + uv′.
- (u/v)′ = (u′v − uv′)/v².
- Chain: outer′ × inner′.
## connections
This lesson builds on **The definition of the derivative**, **Limit of a function**, **Rational exponents** and **n-th roots**.
## advanced
**Proof of the product rule.** Δ(uv) = (u + Δu)(v + Δv) − uv = Δu·v + u·Δv + Δu·Δv. Dividing by Δx and letting Δx → 0, the last term tends to 0 (because Δu → 0), which gives u′v + uv′.

**Leibniz notation for the chain rule.** If y = f(u) and u = g(x), then dy/dx = (dy/du)·(du/dx); the notation makes the rule look like multiplying fractions, which is a helpful memory aid.
## summary
All differentiation rules follow from the definition of the derivative. The derivative of a constant is 0, of x is 1, and the power rule (xⁿ)′ = n·xⁿ⁻¹ works for any real exponent, including roots and reciprocals. Sums and differences are differentiated term by term, and constant factors come out. For a product, (uv)′ = u′v + uv′; for a quotient, (u/v)′ = (u′v − uv′)/v² with v ≠ 0. For a composite function f(g(x)), the chain rule says to multiply the derivative of the outer function, evaluated at the inner function, by the derivative of the inner function. Combining these rules lets you differentiate almost any formula quickly.
## revision
- Basic derivatives.
- The power rule.
- Sum and constant multiple.
- The product rule.
- The quotient rule.
- The chain rule.
## practice
Find (2x⁴ − 3x + 8)′. :: **8x³ − 3.**
Find (1/x²)′. :: **(x⁻²)′ = −2x⁻³ = −2/x³.**
Find [(x² + 3)(2x − 1)]′. :: **2x(2x − 1) + (x² + 3)·2 = 6x² − 2x + 6.**
Find [(2x − 5)⁴]′. :: **4(2x − 5)³ · 2 = 8(2x − 5)³.**
## mcq
(x⁷)′ equals… | 7x⁷ | *7x⁶ | x⁶ | 6x⁷ || Power rule.
(√x)′ equals… | 2√x | *1/(2√x) | √x/2 | 1/√x || Power rule.
(uv)′ equals… | u′v′ | *u′v + uv′ | u′v − uv′ | (u′v − uv′)/v² || Product rule.
[(5x + 2)³]′ equals… | 3(5x + 2)² | *15(5x + 2)² | 5(5x + 2)³ | 15(5x + 2)³ || Chain rule.
## written
Find the derivative of y = x/(x² + 1) and simplify. :: **u = x, u′ = 1, v = x² + 1, v′ = 2x. y′ = [1·(x² + 1) − x·2x]/(x² + 1)² = (1 − x²)/(x² + 1)².**
Find the derivative of y = √(4 − x²) and explain which rule you used. :: **This is a composite function: outer √u, inner 4 − x². By the chain rule y′ = 1/(2√(4 − x²)) · (−2x) = −x/√(4 − x²).**
## assessment
The derivative of a constant is… | 1 | *0 | the constant itself | undefined || Basics.
(1/x)′ equals… | 1/x² | *−1/x² | ln x | −1/x || Power rule.
(3x⁵)′ equals… | 5x⁴ | *15x⁴ | 3x⁴ | 15x⁵ || Constant multiple.
The numerator of the quotient rule is… | uv′ − u′v | *u′v − uv′ | u′v + uv′ | u′v′ || Quotient rule.
In the chain rule the outer derivative is multiplied by… | the outer function | *the inner derivative | the inner function | 2 || Chain rule.
[(x² + 1)²]′ equals… | 2(x² + 1) | *4x(x² + 1) | 2x(x² + 1) | 4x || Chain rule.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 11.
- OpenStax — Calculus Volume 1, Chapter 3: Derivatives (openstax.org).
- Khan Academy — Differentiation: definition and basic rules (khanacademy.org).
