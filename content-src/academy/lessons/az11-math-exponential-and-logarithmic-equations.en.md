@title Exponential and logarithmic equations
@level Grade 11 · Mathematics · Exponential and logarithmic functions
## intro
How many years will it take for a deposit to double? When will a radioactive sample lose 90 % of its activity? How long until a bacterial culture reaches a million cells? In all these questions the unknown is in the **exponent**, and to find it we must solve an **exponential equation** — often with the help of **logarithms**. Logarithmic equations, in turn, appear when the unknown is inside a logarithm, as in problems about sound levels or acidity. In this lesson you will learn the main methods: reducing to one base, factoring, substitution, using the definition and properties of logarithms, checking the domain and solving simple inequalities.
## objectives
- Solve simple exponential equations by reducing to one base.
- Use factoring and substitution in exponential equations.
- Solve logarithmic equations using the definition and properties of logarithms.
- Check the domain and reject extraneous roots.
- Solve applied problems and simple exponential and logarithmic inequalities.
## explanation
**1. The simplest exponential equation.** The equation **aˣ = b** (a > 0, a ≠ 1) has a solution only if **b > 0**, and then it is unique: **x = logₐb**. Example: 3ˣ = 7 gives x = log₃7 = ln 7 / ln 3 ≈ 1.77. The equation 2ˣ = −4 has **no solutions**, because powers of 2 are always positive. Uniqueness follows from monotonicity: an increasing or decreasing function takes each value only once.

**2. Reducing to one base.** If both sides can be written as powers of the same number, **equate the exponents**: from a^(f(x)) = a^(g(x)) it follows that f(x) = g(x). Examples: 2^(x+1) = 32 = 2⁵ gives x + 1 = 5, **x = 4**; 9ˣ = 27 means 3^(2x) = 3³, so **x = 3/2**; (1/5)^(x−2) = 25 means 5^(2−x) = 5², so **x = 0**. **Factoring** helps when terms differ by a constant in the exponent: 3^(x+1) + 3ˣ = 36 gives 3ˣ(3 + 1) = 36, 3ˣ = 9, **x = 2**.

**3. Substitution.** If the equation contains aˣ and a^(2x) = (aˣ)², put **t = aˣ, t > 0**. Example: 4ˣ − 3·2ˣ − 4 = 0. With t = 2ˣ: t² − 3t − 4 = 0, so t = 4 or t = −1. Since t = 2ˣ > 0, the root t = −1 is **rejected**; from 2ˣ = 4 we get **x = 2**. If the bases cannot be made equal, **take logarithms** of both sides: 5ˣ = 2^(x+1) gives x·ln 5 = (x + 1)·ln 2, so x = ln 2 / (ln 5 − ln 2) ≈ 0.76.

**4. Simplest logarithmic equations and the domain.** The equation **logₐx = c** has the solution **x = aᶜ**. With a more complicated argument, logₐ f(x) = c gives f(x) = aᶜ. Example: log₂(x − 1) = 3 gives x − 1 = 8, **x = 9**. Logarithmic equations have a **domain** condition: every argument must be **positive** (and every base positive and not 1). It is safest to write the domain first or to **check every root** in the original equation, because transformations can produce **extraneous roots**.

**5. Using properties of logarithms.** Combine logarithms with the same base. Example: log₂x + log₂(x − 2) = 3. Domain: x > 2. Then log₂(x(x − 2)) = 3, x² − 2x = 8, so x = 4 or x = −2; since −2 is outside the domain, **x = 4**. **Equal logarithms:** logₐ f(x) = logₐ g(x) gives f(x) = g(x) with f, g > 0, for example log₃(2x + 1) = log₃(x + 4) gives **x = 3**. **Substitution** works too: lg²x − 3·lg x + 2 = 0 with t = lg x gives t = 1 or t = 2, so **x = 10 or x = 100**.

**6. Applications and inequalities.** **Doubling time:** a deposit at 5 % per year doubles when 1.05ⁿ = 2, so n = ln 2 / ln 1.05 ≈ **14.2 years**. **Decay:** if a substance loses half its mass every 8 days, the mass after t days is m₀·(1/2)^(t/8); it falls to 1/16 of the original after 4 half-lives, **32 days**. **Inequalities** are solved like equations, remembering the domain and the direction of monotonicity: log₂x > 3 gives **x > 8**; the logarithm to base 1/2 of x being greater than 1 gives **0 < x < 1/2**, because this function is decreasing.
## concepts
- aˣ = b ⇒ x = logₐb, only for b > 0.
- Same base: equate exponents; factor common powers.
- Substitution t = aˣ > 0; reject non-positive t.
- logₐx = c ⇒ x = aᶜ.
- Domain: arguments of logarithms must be positive; check roots.
- Applications: doubling time, half-life; inequalities follow monotonicity.
## terms
Exponential equation (üstlü tənlik) :: an equation with the unknown in the exponent.
Logarithmic equation (loqarifmik tənlik) :: an equation with the unknown under a logarithm.
Domain of an equation (tənliyin təyin oblastı) :: the set of values for which all parts of the equation are defined.
Extraneous root (kənar kök) :: a number obtained during solving that does not satisfy the original equation.
Taking logarithms (loqarifmləmə) :: applying a logarithm to both sides of an equation.
Doubling time (ikiqat artma müddəti) :: the time needed for an exponentially growing quantity to double.
## definitions
Exponential and logarithmic equations :: equations in which the unknown appears in an exponent or under the sign of a logarithm; they are solved by reducing powers to one base, factoring, substitution, taking logarithms and using the properties of logarithms, with a check that every root satisfies the domain of the original equation.
## steps
1. Write the domain (for logarithms: arguments > 0).
2. Try to reduce both sides to one base.
3. Look for a common factor or a substitution t = aˣ.
4. Use properties of logarithms to combine terms.
5. Solve the resulting algebraic equation.
6. Check the roots and reject extraneous ones.
## examples
- 2^(x+1) = 32 ⇒ **x = 4**.
- 3^(x+1) + 3ˣ = 36 ⇒ **x = 2**.
- 4ˣ − 3·2ˣ − 4 = 0 ⇒ **x = 2**.
- log₂(x − 1) = 3 ⇒ **x = 9**.
- log₂x + log₂(x − 2) = 3 ⇒ **x = 4**.
## applications
These equations are used to find how long investments and loans take to grow, the age of fossils by radiocarbon dating, the time for a drug to leave the body, the cooling time of objects, the pH or sound level needed in technical tasks and the number of steps of algorithms in computer science.
## formulas
$$ aˣ = b ⇒ x = logₐb (b > 0) || simplest equation
$$ a^(f(x)) = a^(g(x)) ⇒ f(x) = g(x) || one base
$$ logₐ f(x) = c ⇒ f(x) = aᶜ || simplest logarithmic equation
$$ logₐ f(x) = logₐ g(x) ⇒ f(x) = g(x) > 0 || equal logarithms
$$ n = ln 2 / ln(1 + r) || doubling time
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Simplest: a to the x equals b; x equals log base a of b; b must be greater than 0. Same base: write both sides as powers of a; equate the exponents; 2 to the x plus 1 equals 32 gives x equals 4. Substitution: t equals a to the x; a quadratic in t; reject t not greater than 0. Logarithmic: log base a of x equals c; x equals a to the c; check the domain. Using properties: a sum of logs becomes the log of a product; solve; reject roots outside the domain. Applications: doubling time; take logarithms; about 14.2 years at 5 percent." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Exponential and logarithmic equations</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Simplest</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">aˣ = b</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">x = logₐb</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">b > 0</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Same base</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">both sides as powers</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">equate exponents</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">2ˣ⁺¹ = 32 ⇒ x = 4</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Substitution</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">t = aˣ</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">quadratic in t</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">t > 0 only</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Logarithmic</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">logₐx = c</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">x = aᶜ</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">check the domain</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Properties</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">log b + log c = log bc</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">solve</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">reject extra roots</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Applications</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">doubling time</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">take logs</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">5 %: ≈ 14.2 years</text></svg><figcaption>Exponential equations are solved by reducing to one base, factoring or substitution; logarithmic ones by the definition and the properties of logarithms, always checking the domain.</figcaption></figure>
## mistakes
- Forgetting the domain of logarithmic equations.
- Keeping the root t ≤ 0 after the substitution t = aˣ.
- Equating exponents when the bases are different.
- Writing log(b + c) = log b + log c.
- Not reversing the inequality for a base between 0 and 1.
## memorize
- aˣ = b ⇒ x = logₐb.
- Same base ⇒ equal exponents.
- t = aˣ > 0.
- logₐx = c ⇒ x = aᶜ.
- Always check the domain.
## connections
This lesson builds on **Logarithms and their properties**, **Exponential function**, **Irrational equations** and **Quadratic inequalities**.
## advanced
**Graphical solution.** An equation like 2ˣ = 3 − x can be solved graphically: the increasing graph of 2ˣ and the decreasing line 3 − x meet at exactly one point, x = 1. Monotonicity often proves that the guessed root is the only one.

**Equations with a variable base.** In equations like x^(lg x) = 100, take logarithms of both sides: lg x · lg x = 2, so lg x = ±√2 and x = 10^(±√2); the domain requires x > 0.
## summary
The simplest exponential equation aˣ = b has the unique solution x = logₐb if b > 0 and no solution otherwise. More complicated exponential equations are solved by reducing both sides to one base and equating exponents, by factoring out common powers, by the substitution t = aˣ with t > 0, or by taking logarithms. Logarithmic equations are solved with the definition logₐx = c ⇔ x = aᶜ and the properties of logarithms, after which every root must be checked against the domain, since the arguments of logarithms must be positive. These methods answer practical questions such as the doubling time of a deposit, about 14.2 years at 5 %, and inequalities are solved similarly, keeping in mind the direction of monotonicity.
## revision
- The simplest exponential equation.
- Reducing to one base.
- Substitution.
- Simplest logarithmic equations and the domain.
- Using properties of logarithms.
- Applications and inequalities.
## practice
Solve 5^(2x−1) = 125. :: **2x − 1 = 3, x = 2.**
Solve 2^(x+2) − 2ˣ = 12. :: **2ˣ(4 − 1) = 12, 2ˣ = 4, x = 2.**
Solve log₃(2x + 3) = 2. :: **2x + 3 = 9, x = 3 (and 2·3 + 3 > 0).**
Solve lg(x + 1) + lg(x − 1) = lg 3. :: **Domain x > 1; x² − 1 = 3, x = ±2; answer x = 2.**
## mcq
The equation 3ˣ = −9 has… | one solution | *no solutions | two solutions | infinitely many solutions || Simplest.
The solution of 2ˣ = 64 is… | 8 | *6 | 32 | 5 || One base.
In the substitution t = aˣ we require… | t < 0 | *t > 0 | t = 1 | t ≠ 0 only || Substitution.
log₅x = 2 gives… | x = 10 | *x = 25 | x = 7 | x = 32 || Logarithmic.
## written
Solve 9ˣ − 4·3ˣ + 3 = 0. :: **Let t = 3ˣ > 0: t² − 4t + 3 = 0, t = 1 or t = 3. 3ˣ = 1 gives x = 0; 3ˣ = 3 gives x = 1. Answer: x = 0 and x = 1.**
Solve log₂(x + 3) + log₂(x − 3) = 4. :: **Domain: x > 3. log₂((x + 3)(x − 3)) = 4, x² − 9 = 16, x² = 25, x = ±5. Only x = 5 satisfies x > 3, so x = 5.**
## assessment
For aˣ = b to have a solution, b must be… | negative | *positive | zero | any number || Simplest.
5ˣ = 1 gives… | x = 1 | *x = 0 | x = 5 | x = −1 || Simplest.
3^(x+1) + 3ˣ = 108 gives… | x = 2 | *x = 3 | x = 4 | x = 1 || Factoring.
The domain of log₂(x − 4) = 1 is… | x > 0 | *x > 4 | x ≥ 4 | all x || Domain.
A root that does not satisfy the original equation is… | a double root | *an extraneous root | a complex root | a critical point || Terms.
log₂x > 3 gives… | x < 8 | *x > 8 | x > 6 | 0 < x < 8 || Inequalities.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 11.
- OpenStax — Precalculus, Section 4.6: Exponential and logarithmic equations (openstax.org).
- Khan Academy — Solving exponential and logarithmic equations (khanacademy.org).
