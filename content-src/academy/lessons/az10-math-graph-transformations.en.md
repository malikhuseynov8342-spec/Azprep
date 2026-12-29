@title Graph transformations
@level Grade 10 · Mathematics · Functions and their properties
## intro
Graphic designers rarely draw a shape from scratch: they copy it, move it, flip it and stretch it. Mathematicians do the same with graphs. If you know the graph of y = x², y = √x or y = sin x, you can draw y = (x − 2)² + 3, y = −√(x + 1) or y = 2 sin 3x in seconds — without a table of values. In this lesson you will learn the six basic **transformations** of graphs — vertical and horizontal shifts, reflections, and vertical and horizontal stretches — and how to combine them.
## objectives
- Shift graphs vertically and horizontally.
- Reflect graphs in the coordinate axes.
- Stretch and compress graphs vertically and horizontally.
- Combine several transformations in the correct order.
- Describe the transformation that turns one graph into another.
## explanation
**1. Vertical shift.** The graph of **y = f(x) + b** is the graph of y = f(x) moved **b units up** (if b > 0) or **down** (if b < 0). Every y-coordinate increases by b; the shape does not change. Example: y = x² − 4 is the parabola y = x² lowered by 4, with vertex (0; −4).

**2. Horizontal shift.** The graph of **y = f(x − a)** is the graph of y = f(x) moved **a units to the right** (if a > 0) or to the **left** (if a < 0). The sign seems “opposite”: y = (x − 3)² moves **right** by 3, y = (x + 3)² moves **left** by 3. Reason: the new function takes at x the value that f took at x − a, that is a units earlier. Example: y = √(x + 2) starts at (−2; 0).

**3. Reflections.** The graph of **y = −f(x)** is the **mirror image in the x-axis**: every point (x; y) goes to (x; −y). The graph of **y = f(−x)** is the **mirror image in the y-axis**: (x; y) goes to (−x; y). Example: y = −x² is the parabola opening downward; y = √(−x) is defined for x ≤ 0. For an even function f(−x) = f(x), so the reflection in the y-axis changes nothing.

**4. Vertical stretch.** The graph of **y = k · f(x)** (k > 0) is obtained by multiplying every y-coordinate by k: a **stretch** away from the x-axis if **k > 1**, a **compression** towards it if **0 < k < 1**. The points on the x-axis stay where they are. Example: y = 3 sin x has the same zeros as sin x but range [−3; 3].

**5. Horizontal stretch.** The graph of **y = f(kx)** (k > 0) is obtained by **dividing** every x-coordinate by k: a **compression** towards the y-axis if **k > 1**, a **stretch** if **0 < k < 1**. Points on the y-axis stay. Example: y = sin 2x is the sine wave squeezed twice horizontally, so its period is π instead of 2π; y = cos(x/2) has period 4π.

**6. Combining transformations.** Write the function in the form **y = k · f(x − a) + b** and apply the steps in order: **horizontal shift** by a, **vertical stretch** by k (and reflection if k < 0), **vertical shift** by b. Example: y = 2(x − 1)² − 3 from y = x²: move right 1, stretch vertically by 2, move down 3; vertex (1; −3). For trigonometric functions: y = 2 sin(x − π/3) + 1 is the sine wave moved right by π/3, stretched by 2 and raised by 1, with range [−1; 3].
## concepts
- y = f(x) + b: up/down by b.
- y = f(x − a): right/left by a.
- y = −f(x): reflection in the x-axis; y = f(−x): in the y-axis.
- y = k f(x): vertical stretch or compression.
- y = f(kx): horizontal compression or stretch.
- Combination y = k f(x − a) + b.
## terms
Transformation (çevirmə) :: a change of a graph by a shift, reflection or stretch.
Shift (paralel köçürmə) :: moving a graph without changing its shape.
Reflection (əks etdirmə) :: replacing a graph by its mirror image in a line.
Stretch (dartılma) :: multiplying all coordinates in one direction by a number greater than 1.
Compression (sıxılma) :: multiplying all coordinates in one direction by a number between 0 and 1.
Basic graph (əsas qrafik) :: a well-known graph such as y = x², y = √x or y = sin x.
## definitions
Graph transformations :: methods of obtaining the graph of a new function from the graph of y = f(x): y = f(x) + b is a vertical shift by b, y = f(x − a) a horizontal shift by a, y = −f(x) and y = f(−x) reflections in the x-axis and the y-axis, y = k f(x) a vertical stretch by factor k and y = f(kx) a horizontal compression by factor k.
## steps
1. Identify the basic function f.
2. Write the new function as k · f(x − a) + b.
3. Shift the graph horizontally by a.
4. Stretch vertically by k (reflect if k is negative).
5. Shift vertically by b.
6. Check with one or two key points.
## examples
- y = x² + 2: up 2.
- y = (x + 4)²: left 4.
- y = −√x: reflected in the x-axis.
- y = ½ x²: compressed vertically, wider parabola.
- y = cos 3x: period 2π/3.
## applications
Transformations explain how changing a parameter changes a model: raising a price shifts a revenue curve, changing the frequency of a sound compresses its wave, and moving a sensor shifts the time graph; designers and game developers use the same operations.
## formulas
$$ y = f(x) + b || vertical shift by b
$$ y = f(x − a) || horizontal shift by a
$$ y = −f(x) ; y = f(−x) || reflections in the x-axis and y-axis
$$ y = k f(x) ; y = f(kx) || vertical stretch; horizontal compression
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Vertical shift: f of x plus b; up by b; down if b is negative. Horizontal shift: f of x minus a; right by a; opposite sign. Reflections: minus f of x in the x axis; f of minus x in the y axis; mirror images. Vertical stretch: k times f of x; stretch if k greater than 1; y values times k. Horizontal: f of k x; compress by k; x values divided by k. Example: x minus 2 squared plus 3; right 2, up 3; from x squared." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Graph transformations</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Up/down</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f(x) + b</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">up by b</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">b < 0: down</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Left/right</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f(x − a)</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">right by a</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">sign is opposite</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Reflections</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">−f(x): in x-axis</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f(−x): in y-axis</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">mirror images</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Vertical</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">k · f(x)</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">k > 1: stretch</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">y-values × k</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Horizontal</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f(kx)</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">k > 1: compress</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">x-values ÷ k</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Example</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(x − 2)² + 3</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">right 2, up 3</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">from y = x²</text></svg><figcaption>From one known graph y = f(x) we get many others by shifting, reflecting and stretching it.</figcaption></figure>
## mistakes
- Moving y = (x − 3)² to the left instead of the right.
- Thinking y = f(2x) is stretched horizontally — it is compressed.
- Confusing −f(x) (x-axis) with f(−x) (y-axis).
- Applying the vertical shift before the stretch.
- Forgetting that a vertical shift does not change the period.
## memorize
- f(x) + b: up b.
- f(x − a): right a.
- −f(x): x-axis; f(−x): y-axis.
- k f(x): vertical × k.
- f(kx): horizontal ÷ k.
## connections
This lesson builds on **Vertex form and transformations**, **Graph of y = ax²**, **Even, odd and periodic functions**, **Inverse functions** and **Unit circle and trigonometric functions**.
## advanced
**Horizontal shift after compression.** In y = sin(2x − π/3) = sin 2(x − π/6), the shift is π/6, not π/3: factor out k first.

**Absolute value transformations.** Taking the modulus of f(x) reflects the parts below the x-axis upward, and replacing x by its modulus copies the right half of the graph to the left — two further useful transformations.
## summary
Knowing a basic graph y = f(x), we can draw many others. y = f(x) + b shifts the graph vertically by b; y = f(x − a) shifts it horizontally by a — to the right when a > 0. y = −f(x) reflects it in the x-axis, and y = f(−x) in the y-axis. y = k f(x) stretches it vertically by k (compresses if 0 < k < 1), and y = f(kx) compresses it horizontally by k (stretches if 0 < k < 1). To combine, write the function as y = k f(x − a) + b and apply the horizontal shift, the vertical stretch and the vertical shift in that order, then check key points.
## revision
- Vertical shift.
- Horizontal shift.
- Reflections.
- Vertical stretch.
- Horizontal stretch.
- Combining transformations.
## practice
How is y = (x − 5)² obtained from y = x²? :: **Shift 5 units right.**
How is y = √x − 2 obtained from y = √x? :: **Shift 2 units down.**
Find the vertex of y = −(x + 1)² + 4. :: **(−1; 4), parabola opening downward.**
Find the range of y = 3 cos x − 1. :: **[−4; 2].**
## mcq
y = f(x + 2) is the graph of f shifted… | right 2 | *left 2 | up 2 | down 2 || Horizontal shift.
y = −f(x) is a reflection in… | the y-axis | *the x-axis | y = x | the origin || Reflection.
y = f(3x) is… | stretched 3 times horizontally | *compressed 3 times horizontally | shifted 3 right | stretched vertically || Horizontal.
The period of y = sin(x/2) is… | π | *4π | 2π | π/2 || Period.
## written
Describe how to obtain y = 2(x + 3)² − 1 from y = x² and give its vertex. :: **Shift left 3, stretch vertically by factor 2, shift down 1; vertex (−3; −1).**
The graph of y = √x is shifted 4 units right and reflected in the x-axis. Write the new function and its domain and range. :: **y = −√(x − 4); D = [4; +∞), E = (−∞; 0].**
## assessment
y = x² + 5 is the parabola moved… | left 5 | *up 5 | right 5 | down 5 || Vertical shift.
y = f(−x) is a reflection in… | the x-axis | *the y-axis | the origin | y = x || Reflection.
The range of y = 2 sin x is… | [−1; 1] | *[−2; 2] | [0; 2] | R || Stretch.
y = (x − 1)² + 2 has vertex… | (−1; 2) | *(1; 2) | (1; −2) | (2; 1) || Combination.
y = ½ f(x) is… | stretched vertically | *compressed vertically | shifted down | reflected || Compression.
y = sin(x − π/2) is sine shifted… | left π/2 | *right π/2 | up π/2 | down π/2 || Trigonometry.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 10.
- OpenStax — Precalculus 2e, Transformation of Functions (openstax.org).
- Khan Academy — Transformations of functions (khanacademy.org).
