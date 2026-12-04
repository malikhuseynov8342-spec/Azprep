@title The definition of the derivative
@level Grade 11 · Mathematics · Derivative
## intro
A car’s speedometer shows how fast you are going *right now*, not your average speed over the whole trip. Mathematics has a precise tool for “how fast something changes at one instant”: the **derivative**. It was developed independently by Isaac Newton and Gottfried Leibniz in the 17th century and is the central idea of calculus. In this lesson you will see where the definition comes from, how to use it, and why it matters.
## objectives
- Explain the derivative as an instantaneous rate of change and as the slope of a tangent line.
- Write the limit definition of the derivative.
- Calculate derivatives of simple functions directly from the definition.
- Interpret the derivative in physics (velocity) and economics (marginal change).
- Recognise points where a function has no derivative.
## explanation
**Average rate of change.** For a function y = f(x), when x changes from x₀ to x₀ + Δx, the function changes by Δy = f(x₀ + Δx) − f(x₀). The ratio Δy / Δx is the **average rate of change**. On the graph, it is the slope of the **secant line** through the points (x₀, f(x₀)) and (x₀ + Δx, f(x₀ + Δx)).

**From secant to tangent.** Now make Δx smaller and smaller. The second point slides along the curve towards the first, and the secant line turns until it becomes the **tangent line** at x₀. The slope of the tangent is the limit of the slopes of the secants.

**Definition.** The derivative of f at the point x₀ is
$$ f′(x₀) = lim_{Δx→0} [ f(x₀ + Δx) − f(x₀) ] / Δx || if this limit exists and is finite
If the limit exists, f is called **differentiable** at x₀. Doing this for every x gives a new function, f′(x), called the derivative function. Other notations: y′, dy/dx (Leibniz’s notation).

**Meaning.** The derivative tells you how fast f changes near x₀: f′(x₀) > 0 means f is increasing there, f′(x₀) < 0 means it is decreasing, and f′(x₀) = 0 means the tangent is horizontal.
## concepts
- **Increment**: Δx is a small change in the argument; Δy is the resulting change in the function.
- **Limit**: the value that an expression approaches as Δx gets arbitrarily close to 0 (without being equal to 0).
- **Tangent line**: the line that touches the curve at one point and has the same direction as the curve there.
- **Differentiability** implies continuity, but a continuous function is not always differentiable.
## terms
Derivative :: the limit of Δy / Δx as Δx → 0; the instantaneous rate of change.
Secant line :: a line through two points of a graph.
Tangent line :: the limiting position of secant lines; its slope equals f′(x₀).
Differentiable function :: a function that has a derivative at a point or on an interval.
Differentiation :: the process of finding a derivative.
## definitions
Derivative at a point :: f′(x₀) = lim (Δx→0) [f(x₀ + Δx) − f(x₀)] / Δx.
Geometric meaning :: f′(x₀) is the slope (angular coefficient) k of the tangent line at x₀: k = tan α.
Physical meaning :: if s(t) is position, then v(t) = s′(t) is instantaneous velocity.
## steps
1. Write f(x₀ + Δx) by substituting x₀ + Δx into the formula.
2. Find Δy = f(x₀ + Δx) − f(x₀) and simplify.
3. Divide by Δx and simplify (usually Δx cancels).
4. Let Δx → 0 and find the limit.
5. **Example:** f(x) = x². Then Δy = (x + Δx)² − x² = 2x·Δx + (Δx)². Δy / Δx = 2x + Δx → 2x. So (x²)′ = 2x.
## examples
- **Speed**: if a ball’s height is h(t) = 20t − 5t² metres, its vertical velocity at time t is h′(t) = 20 − 10t m/s. At t = 2 s the ball is at its highest point: h′(2) = 0.
- **Economics**: if C(q) is the cost of producing q items, C′(q) is the **marginal cost** — the approximate cost of producing one more item.
- **Medicine**: the derivative of drug concentration in the blood shows whether it is rising or falling at a given moment.
- **Maps**: the steepness of a road at a point is the derivative of height with respect to distance.
## applications
Derivatives are used to find maximum profit and minimum cost, to design roads and roller coasters with smooth curves, to model population growth and the spread of diseases, to control robots and rockets, and to train machine-learning models (gradient descent follows the derivative downhill).
## formulas
$$ f′(x₀) = lim_{Δx→0} [ f(x₀ + Δx) − f(x₀) ] / Δx || definition
$$ y − f(x₀) = f′(x₀)·(x − x₀) || equation of the tangent line at x₀
$$ (c)′ = 0 ,  (x)′ = 1 ,  (x²)′ = 2x ,  (x^{n})′ = n·x^{n−1} || first results (proved from the definition)
$$ v(t) = s′(t) ,  a(t) = v′(t) || physics
## diagram
<figure><svg viewBox="0 0 520 300" role="img" aria-label="Secant lines approaching the tangent line"><line x1="40" y1="260" x2="500" y2="260" stroke="currentColor" stroke-width="1.5"/><line x1="60" y1="280" x2="60" y2="20" stroke="currentColor" stroke-width="1.5"/><path d="M70 250 Q 250 240 330 150 T 470 30" fill="none" stroke="currentColor" stroke-width="2.5"/><circle cx="230" cy="214" r="5" fill="#c8b07e"/><circle cx="420" cy="62" r="4" fill="#00b5e2"/><circle cx="330" cy="150" r="4" fill="#00b5e2"/><line x1="150" y1="278" x2="470" y2="22" stroke="#00b5e2" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="160" y1="259" x2="380" y2="118" stroke="#00b5e2" stroke-width="1.5" stroke-dasharray="6 5"/><line x1="100" y1="268" x2="400" y2="132" stroke="#c8b07e" stroke-width="3"/><g font-size="14" fill="currentColor"><text x="190" y="236">x₀</text><text x="405" y="92">secants</text><text x="300" y="190">tangent</text></g></svg><figcaption>As the second point moves towards x₀, the secant lines (dashed) approach the tangent line (gold). Its slope is f′(x₀).</figcaption></figure>
## mistakes
- **Substituting Δx = 0 too early.** Δy / Δx would become 0/0. First simplify, then take the limit.
- **Thinking f′(x₀) is a value of the function.** It is a slope, not a height.
- **Assuming every continuous function is differentiable.** f(x) = |x| is continuous at 0, but it has a sharp corner there, so f′(0) does not exist.
- **Forgetting brackets** when expanding f(x₀ + Δx), e.g. (x + Δx)² ≠ x² + Δx².
## memorize
- f′(x₀) = lim (Δx→0) Δy / Δx.
- Geometric meaning: slope of the tangent, k = tan α.
- Physical meaning: velocity is the derivative of position.
- (c)′ = 0, (x)′ = 1, (x²)′ = 2x, (xⁿ)′ = n·xⁿ⁻¹.
- Differentiable ⇒ continuous (not the other way round).
## connections
The derivative relies on **limits** and **functions and graphs** (Grade 10). It leads directly to the **rules of differentiation**, **the tangent line equation**, **increasing and decreasing functions**, **extrema** and **optimisation**. In physics it links position, velocity and acceleration (**kinematics**), and its reverse process is the **integral**.
## advanced
The limit definition is due to the 19th-century work of Cauchy and Weierstrass, who made calculus rigorous using the ε–δ definition of a limit; Newton and Leibniz used “infinitely small” quantities more intuitively. A function may fail to be differentiable at a corner (|x| at 0), at a vertical tangent (∛x at 0), or at a jump. There are even continuous functions that are differentiable nowhere — Weierstrass constructed one in 1872. In more advanced courses the derivative is generalised to functions of several variables (partial derivatives and the gradient), which is the language of modern physics, economics and machine learning.
## summary
The derivative measures instantaneous change. It is defined as the limit of the average rate of change Δy / Δx as Δx tends to zero, equals the slope of the tangent line, and in physics gives velocity from position. Computing it from the definition follows four steps: substitute, subtract, divide, take the limit.
## revision
- Average rate: Δy / Δx (secant). Instantaneous rate: limit as Δx → 0 (tangent).
- Four steps: f(x₀ + Δx) → Δy → Δy/Δx → limit.
- f′ > 0 increasing, f′ < 0 decreasing, f′ = 0 horizontal tangent.
- |x| has no derivative at 0.
## practice
Using the definition, find the derivative of f(x) = 3x + 5. :: Δy = 3(x + Δx) + 5 − (3x + 5) = 3Δx; Δy/Δx = 3 → **f′(x) = 3**.
Find f′(2) for f(x) = x². :: f′(x) = 2x, so **f′(2) = 4**.
A body moves by s(t) = t² (metres). What is its speed at t = 3 s? :: v = s′(t) = 2t, so v(3) = **6 m/s**.
Write the equation of the tangent to y = x² at x₀ = 1. :: f(1) = 1, f′(1) = 2: y − 1 = 2(x − 1), so **y = 2x − 1**.
## mcq
What does the derivative f′(x₀) represent geometrically? | The value of the function at x₀ | *The slope of the tangent line at x₀ | The area under the graph | The x-intercept of the graph || The derivative is the limit of secant slopes, i.e. the slope of the tangent.
For f(x) = x², what is Δy / Δx at the point x? | 2x | x² | *2x + Δx | Δx || (x + Δx)² − x² = 2xΔx + Δx², divided by Δx gives 2x + Δx.
Which function is not differentiable at x = 0? | x² | 3x | *|x| | x³ || |x| has a corner at 0: the slopes from the left (−1) and right (+1) differ.
If s(t) is the position of a body, then s′(t) is its: | acceleration | *velocity | mass | distance travelled || The derivative of position with respect to time is instantaneous velocity.
## written
Prove from the definition that (x³)′ = 3x². :: Δy = (x + Δx)³ − x³ = 3x²Δx + 3x(Δx)² + (Δx)³. Dividing by Δx: 3x² + 3xΔx + (Δx)². As Δx → 0, the last two terms tend to 0, so the limit is **3x²**.
Explain the difference between average speed and instantaneous speed using the idea of the derivative. :: Average speed is Δs/Δt over a time interval — the slope of a secant line on the position–time graph. Instantaneous speed is the limit of Δs/Δt as Δt → 0 — the slope of the tangent, s′(t). The speedometer shows instantaneous speed.
## assessment
The derivative is defined as the limit of: | f(x₀ + Δx) as Δx → 0 | *Δy / Δx as Δx → 0 | Δx / Δy as Δy → 0 | f(x₀)·Δx || By definition f′(x₀) = lim Δy/Δx as Δx → 0.
For f(x) = 5, f′(x) equals: | 5 | *0 | 1 | 5x || A constant does not change, so its rate of change is 0.
If f′(x₀) > 0, then near x₀ the function is: | decreasing | constant | *increasing | not defined || A positive slope of the tangent means the function is increasing.
The slope of the tangent to y = x² at x = −3 is: | 9 | 6 | *−6 | −9 || f′(x) = 2x, so f′(−3) = −6.
A ball’s height is h(t) = 20t − 5t². When is its vertical velocity zero? | t = 0 s | t = 1 s | *t = 2 s | t = 4 s || h′(t) = 20 − 10t = 0 gives t = 2 s.
Which statement is true? | Every continuous function is differentiable | *Every differentiable function is continuous | A derivative is always positive | f′(x) is the value of f at x || Differentiability implies continuity, but not conversely (example: |x|).
## sources
- OpenStax, *Calculus Volume 1*, Rice University, 2016 — Section 3.1 “Defining the Derivative” (free online).
- J. Stewart, *Calculus: Early Transcendentals*, Cengage — chapter on derivatives.
- M. Spivak, *Calculus*, Publish or Perish — rigorous treatment of limits and derivatives.
