@title Optimisation problems
@level Grade 11 · Mathematics · Applications of the derivative
## intro
A farmer has 40 metres of fence: how should she place it to enclose the largest field? A factory makes cans: what shape uses the least metal for a given volume? A company sells a product: how many items should it produce to earn the most? All these are **optimisation problems** — finding the **best** value of some quantity under given conditions. The derivative turns them into a clear method: build a function, find its critical points and choose the best value. In this lesson you will learn a step-by-step plan for solving optimisation problems and apply it to geometry, packaging and economics.
## objectives
- Translate a real situation into a function of one variable.
- Determine the domain of the function from the conditions.
- Find the largest or smallest value using the derivative.
- Check endpoints and interpret the answer in context.
- Solve typical problems about areas, volumes, materials and profit.
## explanation
**1. What is optimisation?** To **optimise** means to find the largest (maximum) or smallest (minimum) possible value of a quantity — area, volume, cost, time, profit — when it depends on something we can choose. The main difficulty is usually not the calculus but the **modelling**: expressing the quantity as a function of **one variable**. If there are two unknowns, a **condition** (a given perimeter, volume or budget) links them and lets us eliminate one.

**2. A step-by-step plan.** **1)** Read carefully and draw a picture. **2)** Choose the **variable** x and write what it means. **3)** Express the quantity to optimise as a **function f(x)**, using the condition to remove other unknowns. **4)** Find the **domain** from the meaning of the problem (lengths are positive, sizes are limited). **5)** Find f′(x), the **critical points**, and compare the values of f at them and at the endpoints of the domain. **6)** **Answer the question** in words and units, and check that the answer is reasonable.

**3. The fence problem.** A rectangle with perimeter **40 m** has sides x and 20 − x (since 2x + 2y = 40). Its area is **S(x) = x(20 − x) = 20x − x²**, with 0 < x < 20. S′(x) = 20 − 2x = 0 gives **x = 10**, and S′ changes sign from + to −, so this is a maximum. The sides are 10 m and 10 m: the best rectangle is a **square**, with area **100 m²**. In general, among rectangles with a given perimeter, the square has the largest area.

**4. The open box.** From a square sheet **30 cm × 30 cm**, equal squares with side x are cut from the corners and the sides are folded up. The volume is **V(x) = x(30 − 2x)²**, 0 < x < 15. Then V′(x) = (30 − 2x)² − 4x(30 − 2x) = (30 − 2x)(30 − 6x). Inside the domain V′ = 0 only at **x = 5**, where the sign changes from + to −. So the largest volume is V(5) = 5 · 20² = **2000 cm³**. Without calculus one could only guess by trying values.

**5. The can with least material.** A cylindrical can must hold a fixed volume V. Its surface area is S = 2πr² + 2πrh, and from V = πr²h we get h = V/(πr²), so **S(r) = 2πr² + 2V/r**, r > 0. Then S′(r) = 4πr − 2V/r² = 0 gives r³ = V/(2π), and the corresponding height is **h = 2r**: the can whose **height equals its diameter** uses the least metal. Real cans are often taller for other reasons — comfortable grip, labels, stacking — which shows that a model must be compared with reality.

**6. Profit in economics.** A company sells q items at 100 manat each, so revenue is R(q) = 100q; its cost is C(q) = q² + 20q + 500. Profit is **P(q) = R − C = −q² + 80q − 500**. P′(q) = −2q + 80 = 0 gives **q = 40**, and P(40) = **1100 manat**. At the optimum, **marginal revenue equals marginal cost**: R′(q) = C′(q), here 100 = 2q + 20. This rule is one of the basic ideas of economics. In every problem remember to check that the critical point is really a maximum or minimum and lies in the domain.
## concepts
- Optimisation: the largest or smallest value of a quantity under conditions.
- Modelling: one variable, a function and its domain.
- Use the condition to eliminate the second unknown.
- Critical points and endpoints are the candidates.
- Fence: square; box: x = 5; can: h = 2r.
- Economics: maximum profit where R′ = C′.
## terms
Optimisation (optimallaşdırma) :: finding the best (largest or smallest) value of a quantity.
Objective function (məqsəd funksiyası) :: the function whose largest or smallest value is sought.
Constraint (məhdudiyyət) :: a condition that links the unknowns or limits their values.
Mathematical model (riyazi model) :: a description of a real situation by formulas.
Marginal cost (son xərc) :: the derivative of cost, the cost of producing one more item.
Revenue (gəlir) :: the money received from sales, price times quantity.
## definitions
Optimisation problem :: a problem in which one must find the largest or smallest value of a quantity depending on a chosen variable under given constraints; it is solved by expressing the quantity as a function of one variable on a domain, finding its critical points with the derivative and comparing the values at these points and at the endpoints.
## steps
1. Read the problem and draw a picture.
2. Choose a variable and state its meaning.
3. Write the objective function using the constraint.
4. Find the domain of the variable.
5. Find the critical points and compare values, including endpoints.
6. Answer the question in words and units.
## examples
- Rectangle with perimeter 40 → square 10 × 10, **S = 100**.
- Two numbers with sum 10 and largest product → **5 and 5**.
- Box from a 30 × 30 sheet → **x = 5 cm, V = 2000 cm³**.
- Can of least material → **h = 2r**.
- Profit P = −q² + 80q − 500 → **q = 40, P = 1100**.
## applications
Optimisation is used to design packaging with minimal material, to plan the shortest routes for delivery, to set prices for maximum profit, to choose the best angle for a solar panel, to minimise fuel consumption of aircraft, to find the strongest beam cut from a log and in machine learning, where the error of a model is minimised.
## formulas
$$ S(x) = x(20 − x) || fence with perimeter 40
$$ V(x) = x(30 − 2x)² || open box
$$ S(r) = 2πr² + 2V/r || surface of a can
$$ P(q) = R(q) − C(q) || profit
$$ R′(q) = C′(q) || condition of maximum profit
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Model: choose a variable; write the function; find its domain. Solve: find f prime; solve f prime equals 0; check the endpoints. Fence: perimeter 40; area x times 20 minus x; a square, 100. Box: a 30 by 30 sheet; volume x times 30 minus 2x squared; x equals 5, volume 2000. Can: fixed volume; least material; height equals 2r. Profit: profit equals revenue minus cost; marginal revenue equals marginal cost; maximum profit." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Optimisation problems</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Model</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">choose a variable</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">write f(x)</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">find the domain</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Solve</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">find f′</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f′ = 0</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">check endpoints</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Fence</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">P = 40</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">S = x(20 − x)</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">square, S = 100</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Box</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sheet 30 × 30</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">V = x(30 − 2x)²</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">x = 5, V = 2000</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Can</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">fixed volume</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">least material</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">h = 2r</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Profit</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">P = R − C</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">R′ = C′</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">maximum profit</text></svg><figcaption>To optimise, turn the situation into a function of one variable on a domain, find its critical points with the derivative, compare with the endpoints and interpret the answer.</figcaption></figure>
## mistakes
- Keeping two variables instead of using the constraint.
- Forgetting the domain and accepting a meaningless root (x = 15 for the box).
- Not checking whether the critical point is a maximum or a minimum.
- Forgetting to compare with the endpoints of a closed interval.
- Giving x instead of the quantity asked for, or forgetting units.
## memorize
- One variable → f(x) → domain.
- f′ = 0 and endpoints.
- Fixed perimeter: square gives the largest area.
- Least material can: h = 2r.
- Maximum profit: R′ = C′.
## connections
This lesson builds on **Extrema of a function**, **Increasing and decreasing functions**, **Rules of differentiation** and **Quadratic inequalities**.
## advanced
**Optimisation with a closed interval.** If the variable is limited, for example 2 ≤ x ≤ 8, the best value may be at an endpoint even when there is a critical point inside; always compare all candidates.

**Fermat’s principle in optics.** Light travels between two points along the path that takes the least time; applying optimisation to this principle gives the law of refraction (Snell’s law), sin α₁/v₁ = sin α₂/v₂.
## summary
An optimisation problem asks for the largest or smallest value of a quantity under given conditions. The key step is modelling: choose one variable, use the constraint to eliminate other unknowns, write the objective function and determine its domain. Then find the critical points with the derivative, compare the values at them and at the endpoints, and answer the question in context. Typical results are that a rectangle of fixed perimeter has the largest area when it is a square, that the open box from a 30 × 30 sheet has the largest volume when 5 cm squares are cut, that a can uses the least material when its height equals its diameter, and that profit is maximal when marginal revenue equals marginal cost.
## revision
- What is optimisation?
- A step-by-step plan.
- The fence problem.
- The open box.
- The can with least material.
- Profit in economics.
## practice
Find two positive numbers with sum 12 and the largest product. :: **P(x) = x(12 − x), P′ = 12 − 2x = 0, x = 6: the numbers are 6 and 6, product 36.**
A rectangle has area 64. Find the sides with the smallest perimeter. :: **P(x) = 2(x + 64/x), P′ = 2(1 − 64/x²) = 0, x = 8: a square 8 × 8, perimeter 32.**
For profit P(q) = −2q² + 120q − 800, find the best quantity. :: **P′ = −4q + 120 = 0, q = 30; P(30) = 1000.**
A ball’s height is h(t) = 20t − 5t². Find the maximum height. :: **h′ = 20 − 10t = 0, t = 2 s; h(2) = 20 m.**
## mcq
Among rectangles with fixed perimeter, the largest area belongs to… | a long thin rectangle | *a square | a rectangle with ratio 1 : 2 | any rectangle || Fence.
The first step of an optimisation problem is… | taking the derivative | *choosing a variable and writing the function | finding the integral | guessing the answer || Plan.
For the box V = x(30 − 2x)², the domain is… | x > 0 | *0 < x < 15 | 0 < x < 30 | all x || Box.
Maximum profit is reached where… | R = C | *R′ = C′ | C′ = 0 | R′ = 0 || Profit.
## written
A garden next to a wall is fenced on three sides with 60 m of fence. Find the largest possible area. :: **Let x be the side perpendicular to the wall; the side parallel to it is 60 − 2x. S(x) = x(60 − 2x), 0 < x < 30. S′ = 60 − 4x = 0, x = 15, so the sides are 15 m and 30 m and the largest area is 450 m².**
Explain why the critical point x = 15 is rejected in the box problem. :: **At x = 15 the factor 30 − 2x equals 0, so the box has no base and V = 0. It is an endpoint of the domain, not a maximum; the meaningful critical point inside (0; 15) is x = 5.**
## assessment
The function whose largest or smallest value is sought is the… | constraint | *objective function | domain | derivative || Terms.
A condition that links the unknowns is a… | maximum | *constraint | variable | revenue || Terms.
The largest product of two numbers with sum 10 is… | 10 | *25 | 20 | 50 || Numbers.
The volume of the best box from a 30 × 30 sheet is… | 1000 cm³ | *2000 cm³ | 2500 cm³ | 4500 cm³ || Box.
A can with least material has… | h = r | *h = 2r | h = 3r | h = r/2 || Can.
After finding critical points, you must also check… | the integral | *the endpoints of the domain | the asymptotes | the limit at 0 only || Plan.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 11.
- OpenStax — Calculus Volume 1, Section 4.7: Applied optimisation problems (openstax.org).
- Khan Academy — Optimisation (khanacademy.org).
