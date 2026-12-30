@title Increasing and decreasing functions
@level Grade 11 · Mathematics · Applications of the derivative
## intro
A hiker’s altitude rises on the way up and falls on the way down; a company’s profit grows for some years and then declines; the temperature of a patient rises before the medicine works and then drops. To describe such behaviour, mathematicians speak of **increasing** and **decreasing** functions. Drawing a graph point by point is slow and can miss important details, but the **derivative** tells us exactly where a function goes up and where it goes down. In this lesson you will learn the definitions of monotonic functions, the sign test, critical points, the method of sign charts and how monotonicity helps to count roots and prove inequalities.
## objectives
- Define increasing, decreasing and monotonic functions.
- State and use the sign test for monotonicity.
- Find the critical points of a function.
- Find the intervals of increase and decrease using a sign chart.
- Use monotonicity to count roots and prove inequalities.
## explanation
**1. Definitions.** A function f is **increasing** on an interval if for any x₁ < x₂ from this interval **f(x₁) < f(x₂)**: a larger argument gives a larger value, and the graph goes up from left to right. It is **decreasing** if x₁ < x₂ implies **f(x₁) > f(x₂)**. A function that is only increasing or only decreasing on an interval is called **monotonic** there. For example, y = x² decreases on (−∞; 0] and increases on [0; +∞), while y = x³ increases on the whole number line.

**2. The sign test.** The derivative is the slope of the tangent, so its sign shows the direction of the graph. **If f′(x) > 0 on an interval, f is increasing there; if f′(x) < 0, f is decreasing; if f′(x) = 0 at every point of the interval, f is constant.** The test follows from Lagrange’s mean value theorem: f(x₂) − f(x₁) = f′(c)·(x₂ − x₁) for some c between x₁ and x₂. Note that the test works on **intervals**: a function can increase even if f′ = 0 at single points, like y = x³ at x = 0.

**3. Critical points.** Points of the domain where **f′(x) = 0** or **f′(x) does not exist** are called **critical points**. Only at these points can the derivative change its sign, so they divide the domain into intervals on which f is monotonic. Points outside the domain (for example, x = 0 for y = 1/x) also separate intervals, but they are not critical points. For y = |x|, the point x = 0 is critical because the derivative does not exist there.

**4. The sign chart method.** **1)** Find the domain. **2)** Find f′(x) and **factor** it. **3)** Find the critical points and mark them, together with points outside the domain, on a number line. **4)** Determine the **sign of f′** on each interval (by a test point or by the signs of the factors). **5)** Write the answer: where f′ > 0 the function increases, where f′ < 0 it decreases. At the ends of the intervals, critical points where f is continuous can be included.

**5. Worked examples.** For **f(x) = x³ − 3x**: f′(x) = 3x² − 3 = 3(x − 1)(x + 1); signs are +, −, + on (−∞; −1), (−1; 1), (1; +∞). So f **increases on (−∞; −1] and [1; +∞)** and **decreases on [−1; 1]**. For **g(x) = x + 4/x** (x ≠ 0): g′(x) = 1 − 4/x² = (x − 2)(x + 2)/x². Critical points ±2, and 0 is excluded from the domain. g increases on (−∞; −2] and [2; +∞) and decreases on [−2; 0) and (0; 2]. Note that we write two separate intervals, not one union, around the excluded point.

**6. Monotonicity in problems.** A function that is monotonic on an interval takes each value **at most once** there, so an equation f(x) = c has **at most one root** on it. Example: f(x) = x³ + x − 5 has f′(x) = 3x² + 1 > 0, so f is increasing on ℝ; since f(1) = −3 < 0 and f(2) = 5 > 0, the equation x³ + x − 5 = 0 has **exactly one root**, between 1 and 2. Monotonicity also proves inequalities: g(x) = eˣ − 1 − x has g′(x) = eˣ − 1, which is negative for x < 0 and positive for x > 0, so g has its smallest value g(0) = 0 and **eˣ ≥ 1 + x** for all x.
## concepts
- Increasing: x₁ < x₂ ⇒ f(x₁) < f(x₂); decreasing: f(x₁) > f(x₂).
- Sign test: f′ > 0 ⇒ increasing; f′ < 0 ⇒ decreasing.
- Critical points: f′ = 0 or f′ does not exist.
- Sign chart: factor f′, mark points, test intervals.
- Excluded points split intervals but are not critical.
- Monotonic function: at most one root; proving inequalities.
## terms
Increasing function (artan funksiya) :: a function for which a larger argument gives a larger value.
Decreasing function (azalan funksiya) :: a function for which a larger argument gives a smaller value.
Monotonic function (monoton funksiya) :: a function that is only increasing or only decreasing on an interval.
Critical point (böhran nöqtəsi) :: a point of the domain where f′ = 0 or f′ does not exist.
Sign chart (işarələr cədvəli) :: a number line showing the sign of f′ on each interval.
Interval of monotonicity (monotonluq aralığı) :: an interval on which the function is increasing or decreasing.
## definitions
Increasing and decreasing functions :: a function is increasing on an interval if a larger argument always gives a larger value and decreasing if it gives a smaller value; by the sign test, a differentiable function increases where f′(x) > 0 and decreases where f′(x) < 0, and its intervals of monotonicity are separated by critical points.
## steps
1. Find the domain of the function.
2. Find the derivative and factor it.
3. Find the critical points: f′ = 0 or undefined.
4. Mark them and excluded points on a number line.
5. Find the sign of f′ on each interval.
6. Write the intervals of increase and decrease.
## examples
- f(x) = x² − 4x: decreases on (−∞; 2], increases on [2; +∞).
- f(x) = x³ − 3x: ↑ on (−∞; −1], ↓ on [−1; 1], ↑ on [1; +∞).
- f(x) = x³ + x: increasing on ℝ (f′ = 3x² + 1 > 0).
- g(x) = x + 4/x: ↓ on [−2; 0) and (0; 2].
- x³ + x − 5 = 0 has exactly **one** root.
## applications
Monotonicity is used to find when a company’s profit grows or falls, to determine when a drug concentration in the blood rises or declines, to analyse the speed of chemical reactions, to compare growth models in biology and economics, and to prove that equations have unique solutions in engineering problems.
## formulas
$$ x₁ < x₂ ⇒ f(x₁) < f(x₂) || increasing
$$ f′(x) > 0 on an interval ⇒ f increases || sign test
$$ f′(x) < 0 on an interval ⇒ f decreases || sign test
$$ f′(x₀) = 0 or f′(x₀) does not exist || critical point
$$ f(x₂) − f(x₁) = f′(c)(x₂ − x₁) || Lagrange’s theorem
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Definition: if x1 is less than x2 then f of x1 is less than f of x2; increasing; the opposite is decreasing. Sign test: f prime greater than 0 means increasing; f prime less than 0 means decreasing; f prime equal to 0 means constant. Critical points: f prime equals 0; or f prime does not exist; they split the domain. Sign chart: factor f prime; mark the points; test each interval. Example: x cubed minus 3x; up, down, up; points minus 1 and 1. One root: a monotonic function; at most one root; x cubed plus x minus 5." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Increasing and decreasing functions</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Definition</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">x₁ < x₂ ⇒ f(x₁) < f(x₂)</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">increasing</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">otherwise decreasing</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Sign test</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f′ > 0 ⇒ ↑</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f′ < 0 ⇒ ↓</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">f′ = 0 ⇒ constant</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Critical points</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f′(x) = 0</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f′ does not exist</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">split the domain</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Sign chart</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">factor f′</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">mark the points</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">test intervals</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Example</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f = x³ − 3x</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">↑ ↓ ↑</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">x = −1 and 1</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">One root</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">monotonic f</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">at most one root</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">x³ + x − 5 = 0</text></svg><figcaption>The sign of the derivative shows where a function rises and falls: f′ > 0 means increasing, f′ < 0 means decreasing, and critical points split the domain into intervals of monotonicity.</figcaption></figure>
## mistakes
- Forgetting to find the domain first.
- Joining intervals across an excluded point into one union.
- Thinking f′(x₀) = 0 always means a change of direction (y = x³).
- Testing the sign of f instead of f′.
- Missing critical points where f′ does not exist.
## memorize
- f′ > 0 ⇒ increasing.
- f′ < 0 ⇒ decreasing.
- Critical: f′ = 0 or undefined.
- Sign chart on the number line.
- Monotonic ⇒ at most one root.
## connections
This lesson builds on **Derivatives of elementary functions**, **Rules of differentiation**, **Interval method** and **Domain and range**.
## advanced
**Lagrange’s mean value theorem.** If f is continuous on [a; b] and differentiable on (a; b), there is a point c in (a; b) with f′(c) = (f(b) − f(a))/(b − a): somewhere the tangent is parallel to the chord. It is the theoretical basis of the sign test.

**Strict and non-strict.** Some textbooks distinguish strictly increasing functions (f(x₁) < f(x₂)) from non-decreasing ones (f(x₁) ≤ f(x₂)); a constant function is non-decreasing but not strictly increasing.
## summary
A function is increasing on an interval if a larger argument always gives a larger value and decreasing if it gives a smaller one; such functions are called monotonic. By the sign test, f increases where f′ > 0 and decreases where f′ < 0. The derivative can change sign only at critical points — where f′ = 0 or does not exist — so these points, together with points excluded from the domain, split the domain into intervals of monotonicity. The sign chart method finds these intervals: find the domain, factor f′, mark the points and test each interval. Monotonic functions take each value at most once, which helps to show that an equation has a unique root and to prove inequalities such as eˣ ≥ 1 + x.
## revision
- Definitions.
- The sign test.
- Critical points.
- The sign chart method.
- Worked examples.
- Monotonicity in problems.
## practice
Find the intervals of monotonicity of f(x) = x² − 6x. :: **f′ = 2x − 6; decreasing on (−∞; 3], increasing on [3; +∞).**
Find the critical points of f(x) = 2x³ − 6x. :: **f′ = 6x² − 6 = 0, x = −1 and x = 1.**
Is f(x) = x⁵ + 2x increasing on ℝ? :: **Yes: f′ = 5x⁴ + 2 > 0 for all x.**
On which intervals does f(x) = 1/x decrease? :: **f′ = −1/x² < 0: on (−∞; 0) and on (0; +∞) separately.**
## mcq
If f′(x) > 0 on an interval, f is… | decreasing | *increasing | constant | zero || Sign test.
A critical point is where… | f(x) = 0 | *f′(x) = 0 or f′ does not exist | x = 0 | f is largest || Critical points.
f(x) = x³ − 3x decreases on… | (−∞; −1] | *[−1; 1] | [1; +∞) | ℝ || Example.
A monotonic function on an interval has… | at least two roots | *at most one root | exactly three roots | no values || Roots.
## written
Find the intervals of increase and decrease of f(x) = x⁴ − 2x². :: **f′(x) = 4x³ − 4x = 4x(x − 1)(x + 1). Critical points −1, 0, 1. Signs: − on (−∞; −1), + on (−1; 0), − on (0; 1), + on (1; +∞). Decreasing on (−∞; −1] and [0; 1], increasing on [−1; 0] and [1; +∞).**
Prove that the equation x³ + 2x − 7 = 0 has exactly one root. :: **f(x) = x³ + 2x − 7 has f′(x) = 3x² + 2 > 0, so f is increasing on ℝ and takes each value at most once. Since f(1) = −4 < 0 and f(2) = 5 > 0 and f is continuous, it takes the value 0 exactly once, between 1 and 2.**
## assessment
A function is decreasing if x₁ < x₂ implies… | f(x₁) < f(x₂) | *f(x₁) > f(x₂) | f(x₁) = f(x₂) | f(x₁) = 0 || Definition.
For f(x) = x², f′ < 0 when… | x > 0 | *x < 0 | x = 0 | always || Sign test.
y = x³ at x = 0 has f′ = 0, but the function… | decreases | *keeps increasing | is constant | has a maximum || Critical points.
f(x) = −2x + 5 is… | increasing | *decreasing | constant | not monotonic || Linear.
Before a sign chart you must first find… | the integral | *the domain | the range | the asymptote || Method.
eˣ ≥ 1 + x is proved by studying… | the sign of eˣ | *the monotonicity of eˣ − 1 − x | the limit of eˣ | the area under eˣ || Inequalities.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 11.
- OpenStax — Calculus Volume 1, Section 4.5: Derivatives and the shape of a graph (openstax.org).
- Khan Academy — Increasing and decreasing intervals (khanacademy.org).
