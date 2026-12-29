@title Even, odd and periodic functions
@level Grade 10 · Mathematics · Functions and their properties
## intro
Fold a sheet of paper along the y-axis and the parabola y = x² lands exactly on itself. Rotate the graph of y = x³ by 180° around the origin and it does the same. And the sine wave repeats itself again and again like the pattern of a carpet. These three kinds of symmetry — **evenness**, **oddness** and **periodicity** — make functions easier to study: you need to examine only part of the graph, and the rest follows. In this lesson you will learn how to recognise and use them.
## objectives
- Define even and odd functions.
- Check a function for evenness and oddness algebraically.
- Describe the symmetry of graphs of even and odd functions.
- Define a periodic function and its period.
- Find the period of functions such as sin kx and tan kx.
## explanation
**1. Symmetric domain.** Evenness and oddness can only be discussed if the domain is **symmetric about zero**: whenever x belongs to D(f), so does −x. For y = √x the domain [0; +∞) is not symmetric, so the function is **neither even nor odd**. Always check this condition first.

**2. Even functions.** A function is **even** if **f(−x) = f(x)** for every x in its domain. Examples: x², x⁴, cos x, x² + 1. The graph of an even function is **symmetric about the y-axis**: the points (x; y) and (−x; y) both lie on it. Check: f(x) = 3x⁴ − x²: f(−x) = 3(−x)⁴ − (−x)² = 3x⁴ − x² = f(x) — even.

**3. Odd functions.** A function is **odd** if **f(−x) = −f(x)** for every x in its domain. Examples: x, x³, 1/x, sin x, tan x. The graph of an odd function is **symmetric about the origin**: with (x; y) it contains (−x; −y). If 0 is in the domain, an odd function satisfies f(0) = 0. Check: f(x) = x³ − 2x: f(−x) = −x³ + 2x = −(x³ − 2x) = −f(x) — odd.

**4. Neither.** Most functions are **neither** even nor odd. For f(x) = x² + x: f(−x) = x² − x, which is not equal to f(x) and not equal to −f(x). Useful rules: the sum of two even functions is even; the sum of two odd functions is odd; the product of two odd functions is even; the product of an even and an odd function is odd. So x sin x is even, and x² sin x is odd.

**5. Periodic functions.** A function is **periodic** with period **T ≠ 0** if, for every x in its domain, x + T and x − T are also in the domain and **f(x + T) = f(x)**. The smallest positive such T is called **the period**. Sine and cosine have period **2π**; tangent and cotangent have period **π**. The graph of a periodic function consists of identical pieces repeated every T along the x-axis.

**6. Finding periods.** For y = sin kx or y = cos kx (k > 0) the period is **T = 2π/k**; for y = tan kx it is **T = π/k**. Examples: sin 2x has period π; cos(x/3) has period 6π; tan 4x has period π/4. Shifting or stretching vertically does not change the period: y = 3 sin x + 1 still has period 2π. To prove periodicity, substitute x + T: sin 2(x + π) = sin(2x + 2π) = sin 2x.
## concepts
- Domain symmetric about 0 is necessary for evenness and oddness.
- Even: f(−x) = f(x); graph symmetric about the y-axis.
- Odd: f(−x) = −f(x); graph symmetric about the origin.
- Most functions are neither.
- Periodic: f(x + T) = f(x); the smallest positive T is the period.
- sin kx, cos kx: T = 2π/k; tan kx: T = π/k.
## terms
Even function (cüt funksiya) :: a function with f(−x) = f(x) for all x in its domain.
Odd function (tək funksiya) :: a function with f(−x) = −f(x) for all x in its domain.
Symmetric domain (simmetrik oblast) :: a domain that contains −x whenever it contains x.
Periodic function (dövri funksiya) :: a function whose values repeat after a constant T.
Period (dövr) :: the smallest positive T with f(x + T) = f(x).
Axis of symmetry (simmetriya oxu) :: a line about which a figure is symmetric.
## definitions
Even, odd and periodic functions :: a function with a domain symmetric about zero is even if f(−x) = f(x) for all x, so its graph is symmetric about the y-axis, and odd if f(−x) = −f(x), so its graph is symmetric about the origin; a function is periodic if there is a number T ≠ 0 such that f(x + T) = f(x) for all x in its domain, the smallest positive such number being its period.
## steps
1. Check that the domain is symmetric about 0.
2. Compute f(−x) by substituting −x.
3. Simplify f(−x).
4. Compare with f(x) and with −f(x).
5. Conclude: even, odd or neither.
6. For periodicity, find T and check f(x + T) = f(x).
## examples
- f(x) = x⁶ − 3x²: even.
- f(x) = x⁵ + x: odd.
- f(x) = x³ + 1: neither.
- f(x) = cos x + x²: even.
- y = sin(x/2): period 4π.
## applications
Symmetry halves the work of drawing graphs and calculating areas; periodic functions model seasons, tides, heartbeat, sound, alternating current and any repeating process.
## formulas
$$ even: f(−x) = f(x) || symmetry about the y-axis
$$ odd: f(−x) = −f(x) || symmetry about the origin
$$ T(sin kx) = T(cos kx) = 2π/k ; T(tan kx) = π/k || periods, k > 0
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Even: f of minus x equals f of x; symmetric about the y axis; x squared, cos x. Odd: f of minus x equals minus f of x; symmetric about the origin; x cubed, sin x, tan x. First check: domain symmetric; minus x in D; root x neither. Neither: x squared plus x; no symmetry; most functions. Periodic: f of x plus T equals f of x; smallest T is the period; graph repeats. Periods: sin and cos 2 pi; tan pi; sin kx is 2 pi over k." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Even, odd and periodic functions</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Even</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f(−x) = f(x)</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">about y-axis</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">x², cos x</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Odd</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f(−x) = −f(x)</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">about origin</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">x³, sin x, tan x</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">First check</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">D symmetric</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">−x ∈ D</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">√x: neither</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Neither</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">x² + x</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">no symmetry</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">most functions</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Periodic</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f(x + T) = f(x)</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">smallest T</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">graph repeats</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Periods</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sin, cos: 2π</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">tan: π</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">sin kx: 2π/k</text></svg><figcaption>An even function is symmetric about the y-axis, an odd one about the origin; a periodic function repeats its values after a period T.</figcaption></figure>
## mistakes
- Forgetting to check that the domain is symmetric.
- Thinking every function is either even or odd.
- Checking only one value of x instead of all x.
- Writing the period of sin 2x as 4π instead of π.
- Thinking a vertical shift changes the period.
## memorize
- Even: f(−x) = f(x), y-axis.
- Odd: f(−x) = −f(x), origin.
- cos even; sin, tan odd.
- sin, cos: 2π; tan: π.
- sin kx: 2π/k.
## connections
This lesson builds on **Domain and range**, **Trigonometric identities**, **Unit circle and trigonometric functions**, **Graph of y = ax²** and **Concept of a function**.
## advanced
**Every function splits.** Any function with a symmetric domain can be written as the sum of an even and an odd function: f(x) = (f(x) + f(−x))/2 + (f(x) − f(−x))/2.

**Sum of periodic functions.** sin 2x + cos 3x has period 2π, the least common multiple of π and 2π/3; but sin x + sin(√2 x) is not periodic at all.
## summary
Evenness and oddness are defined only for functions with a domain symmetric about zero. An even function satisfies f(−x) = f(x) and its graph is symmetric about the y-axis (x², cos x); an odd function satisfies f(−x) = −f(x) and its graph is symmetric about the origin (x³, sin x, tan x); most functions are neither. To check, substitute −x and compare with f(x) and −f(x). A function is periodic if f(x + T) = f(x) for some T ≠ 0; the smallest positive T is the period. Sine and cosine have period 2π, tangent π, and y = sin kx has period 2π/k.
## revision
- Symmetric domain.
- Even functions.
- Odd functions.
- Neither.
- Periodic functions.
- Finding periods.
## practice
Is f(x) = x⁴ + cos x even or odd? :: **Even: f(−x) = x⁴ + cos x = f(x).**
Is f(x) = x³ sin x even or odd? :: **Even: odd × odd = even.**
Find the period of y = cos 3x. :: **2π/3.**
Find the period of y = tan(x/2). :: **2π.**
## mcq
The graph of an odd function is symmetric about… | the y-axis | *the origin | the x-axis | the line y = x || Odd.
f(x) = x² is… | odd | *even | neither | periodic || Even.
The period of sin x is… | π | *2π | π/2 | 4π || Period.
The period of sin 4x is… | 8π | *π/2 | 4π | 2π || Period.
## written
Determine whether f(x) = (x³ − x)/(x² + 1) is even, odd or neither. :: **D = R is symmetric; f(−x) = (−x³ + x)/(x² + 1) = −f(x), so f is odd.**
Prove that y = sin 3x has period 2π/3. :: **sin 3(x + 2π/3) = sin(3x + 2π) = sin 3x, and no smaller positive T works because 2π is the smallest period of sine.**
## assessment
f(x) = √x is… | even | *neither | odd | periodic || Domain.
cos(−x) equals… | −cos x | *cos x | sin x | −sin x || Even.
The product of two odd functions is… | odd | *even | neither | periodic || Rules.
For an odd function with 0 in D, f(0) equals… | 1 | *0 | −1 | any number || Odd.
The period of y = 2 cos x + 5 is… | 5 | *2π | π | 10π || Period.
f(x) = x² + x is… | even | *neither | odd | periodic || Neither.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 10.
- OpenStax — Precalculus 2e, Transformation of Functions: even and odd functions (openstax.org).
- Khan Academy — Even and odd functions (khanacademy.org).
