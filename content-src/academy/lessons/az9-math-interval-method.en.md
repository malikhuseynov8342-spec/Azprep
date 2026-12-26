@title Interval method
@level Grade 9 · Mathematics · Quadratic function
## intro
Sketching a parabola works well for quadratic inequalities. But what about (x − 1)(x + 2)(x − 4) > 0, a product of three factors, or a fraction like (x − 3)/(x + 1) ≤ 0? Drawing such graphs is hard. The **interval method** solves them without any graph. It is based on one simple fact: an expression made of factors can change its sign **only at its zeros**. In this lesson you will learn to mark zeros on a number line, find the signs on the intervals and read off the answer — a tool you will use all the way to Grade 11.
## objectives
- Explain why the sign changes only at zeros.
- Find the zeros of a product and of a fraction.
- Determine signs on intervals and use alternation.
- Solve inequalities with products and fractions.
- Handle repeated (squared) factors and excluded points.
## explanation
**1. The key idea.** A linear factor (x − a) is negative for x < a and positive for x > a — it changes sign only at **x = a**. A product or a quotient of such factors therefore keeps its sign on every interval between the zeros and can change sign only when passing through a zero.

**2. Preparation.** Bring the inequality to the form **f(x) ∨ 0**, where f(x) is a product or a fraction of factors: x² − x − 6 > 0 → **(x − 3)(x + 2) > 0**. Make the coefficient of x in every factor positive: (2 − x) = −(x − 2), and change the sign of the inequality when you take out −1.

**3. Zeros and the number line.** Find the zeros of every factor (numerator and denominator). Mark them on a number line **in increasing order**. Zeros that **can be included** (non-strict sign, numerator) are filled dots; the rest — and **always** the zeros of the denominator — are **open dots**.

**4. Signs.** When all factors have the form (x − a), the expression is **positive on the rightmost interval** (take a large x). Moving left, the sign **alternates** at each simple zero: +, −, +, − … If unsure, test one point: for x = 0, (0 − 3)(0 + 2) = −6 < 0.

**5. Example.** (x − 1)(x + 2)(x − 4) > 0. Zeros: −2, 1, 4. Signs from the right: (4; +∞) +, (1; 4) −, (−2; 1) +, (−∞; −2) −. Answer: **(−2; 1) ∪ (4; +∞)**.

**6. Fractions and squares.** (x − 3)/(x + 1) ≤ 0: zeros 3 (filled) and −1 (open, denominator). Signs: + on (3; +∞), − on (−1; 3), + on (−∞; −1). Answer: **(−1; 3]**. A factor in an **even power**, like (x − 2)², does **not** change the sign: (x − 2)²(x − 5) < 0 → signs: + on (5; +∞), − on (2; 5), − on (−∞; 2) — answer **(−∞; 2) ∪ (2; 5)**.
## concepts
- A product changes sign only at its zeros.
- Factors written as (x − a).
- Zeros on the number line in increasing order.
- Rightmost interval +, then alternate.
- Denominator zeros are always open dots.
- Even powers do not change the sign.
## terms
Interval method (intervallar üsulu) :: solving inequalities by finding signs on intervals between zeros.
Zero of a factor (vuruğun sıfırı) :: the value of x that makes the factor equal to 0.
Filled dot (dolu nöqtə) :: a point included in the answer.
Open dot (deşilmiş nöqtə) :: a point excluded from the answer.
Sign alternation (işarələrin növbələşməsi) :: the change of sign from one interval to the next.
Double root (cüt kök) :: a zero of a factor in an even power, where the sign does not change.
## definitions
Interval method :: a way of solving inequalities f(x) ∨ 0, where f(x) is a product or quotient of factors: the zeros of all factors are marked on the number line (zeros of the denominator always excluded), the sign of f(x) is found on each resulting interval — it alternates at zeros of odd multiplicity and stays the same at zeros of even multiplicity — and the intervals with the required sign form the answer.
## steps
1. Move everything to one side.
2. Factorise; write factors as (x − a).
3. Find all zeros.
4. Mark them: filled or open dots.
5. Put signs, starting with + on the right.
6. Choose intervals and write the answer.
## examples
- (x + 5)(x − 2) < 0 → (−5; 2).
- x(x − 3)(x + 1) ≥ 0 → [−1; 0] ∪ [3; +∞).
- (x − 4)/(x − 1) > 0 → (−∞; 1) ∪ (4; +∞).
- (2 − x)(x + 3) > 0 → (x − 2)(x + 3) < 0 → (−3; 2).
- (x + 1)²(x − 3) ≥ 0 → {−1} ∪ [3; +∞).
## applications
The interval method is used for inequalities of any degree, rational inequalities, domains of functions such as √((x − 1)/(x + 2)) and later in analysing where a function increases or decreases.
## formulas
$$ (x − a)(x − b) > 0 ,  a < b  ⇔  x < a or x > b || two factors
$$ f(x) / g(x) ≥ 0:  g(x) ≠ 0 || fractions
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. The idea: the sign of a product or fraction changes only at its zeros. Zeros: set each factor equal to 0. Number line: mark the zeros; they split it into intervals. Signs: find the sign in the rightmost interval, then alternate at simple zeros. Example: x minus 1 times x plus 2 times x minus 4 greater than 0 gives minus 2 to 1 and 4 to infinity. Fractions: zeros of the denominator are always excluded; at a squared factor the sign does not change." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Interval method</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">The idea</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sign changes</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">only at zeros</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">of the factors</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Zeros</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">each factor = 0</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(x − 1) → 1</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">(x + 2) → −2</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Number line</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">mark the zeros</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">→ intervals</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">in increasing order</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Signs</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">rightmost: + if a > 0</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">then alternate</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">check one point</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Example</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(x−1)(x+2)(x−4) > 0</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(−2; 1) ∪ (4; +∞)</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">zeros −2, 1, 4</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Careful</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">denominator ≠ 0</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(x − 3)²: no change</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">open dot for ≠</text></svg><figcaption>The interval method: mark the zeros of all factors on a number line, find the sign on each interval (signs alternate at simple zeros) and pick the intervals with the required sign.</figcaption></figure>
## mistakes
- Including the zeros of the denominator.
- Forgetting to change the inequality sign when taking out −1.
- Alternating signs at a squared factor.
- Marking zeros out of order on the line.
- Multiplying both sides of a fraction inequality by the denominator.
## memorize
- Sign changes only at zeros.
- Factors as (x − a).
- Right interval: +.
- Denominator: open dot.
- Even power: no change.
## connections
This lesson builds on **Quadratic inequalities**, **Factorisation** and **Systems of inequalities**, and is reviewed in **Inequalities review**.
## advanced
**Never multiply by the denominator.** (x − 3)/(x + 1) ≤ 0 is not equivalent to x − 3 ≤ 0, because x + 1 may be negative — that is exactly why the interval method is needed.

**Higher degrees.** x³ − 4x > 0 → x(x − 2)(x + 2) > 0 → (−2; 0) ∪ (2; +∞).
## summary
The interval method solves inequalities whose left side is a product or a fraction of factors. Since each linear factor changes sign only at its zero, the whole expression keeps its sign on the intervals between zeros. Move everything to one side, factorise, write each factor as (x − a), mark all zeros on the number line (zeros of the denominator always as open dots), put + on the rightmost interval and alternate the signs at each simple zero; at a factor in an even power the sign stays the same. The intervals with the required sign give the answer.
## revision
- The key idea.
- Preparation.
- Zeros and the number line.
- Signs.
- Example.
- Fractions and squares.
## practice
Solve (x − 2)(x + 4) ≤ 0. :: **[−4; 2].**
Solve x(x − 5) > 0. :: **(−∞; 0) ∪ (5; +∞).**
Solve (x + 3)/(x − 2) < 0. :: **(−3; 2).**
Solve (x − 1)²(x + 2) > 0. :: **(−2; 1) ∪ (1; +∞).**
## mcq
The sign of (x − 1)(x − 3) on (1; 3) is… | + | *− | 0 | changes || Between the zeros.
In (x − 2)/(x + 5) ≥ 0 the point −5 is… | included | *excluded | a double root | the answer || Denominator.
(x + 1)(x − 4) < 0 gives… | (−∞; −1) | *(−1; 4) | (4; +∞) | [−1; 4] || Strict.
At a factor (x − 3)² the sign… | always changes | *does not change | becomes 0 everywhere | is negative || Even power.
## written
Solve (x + 2)(x − 1)(x − 5) ≤ 0. :: **Zeros −2, 1, 5; signs from right: +, −, +, − → (−∞; −2] ∪ [1; 5].**
Solve (3 − x)/(x + 4) ≥ 0. :: **(x − 3)/(x + 4) ≤ 0 → (−4; 3].**
## assessment
The interval method is based on the fact that the sign changes only… | at the vertex | *at the zeros of the factors | at x = 0 | at integers || Idea.
On the rightmost interval (x − a)(x − b) is… | negative | *positive | zero | undefined || Large x.
Zeros of the denominator are marked as… | filled dots | *open dots | crosses | not marked || Denominator.
(5 − x)(x + 1) > 0 is equivalent to… | (x − 5)(x + 1) > 0 | *(x − 5)(x + 1) < 0 | x > 5 | x < −1 || Take out −1.
x(x + 2) ≥ 0 gives… | [−2; 0] | *(−∞; −2] ∪ [0; +∞) | (−2; 0) | x ≥ 0 || Outside.
(x − 4)²(x + 1) < 0 gives… | (−1; 4) | *(−∞; −1) | (4; +∞) | all x || Even power.
## sources
- Azerbaijan Ministry of Science and Education — Algebra textbook, Grade 9.
- DİM — Programme of the 9-year final exam in mathematics (dim.gov.az).
- Khan Academy — Rational inequalities (khanacademy.org).
