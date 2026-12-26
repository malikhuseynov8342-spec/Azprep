@title Infinite geometric series
@level Grade 9 · Mathematics · Sequences
## intro
Walk half the distance to a wall, then half of what is left, then half again… Will you ever add up to the whole distance? The ancient Greek Zeno thought this was a paradox. Today we know: 1/2 + 1/4 + 1/8 + … = 1 exactly. A sum of **infinitely many** numbers can be a **finite number** — if the terms shrink fast enough. In this lesson you will learn when an infinite geometric progression has a sum, how to compute it with one short formula and how to turn repeating decimals like 0.(3) into ordinary fractions.
## objectives
- Explain what an infinitely decreasing geometric progression is.
- Understand the sum as the limit of partial sums.
- Use the formula S = b₁/(1 − q) for |q| < 1.
- Find b₁ or q from a given sum.
- Convert repeating decimals into fractions.
## explanation
**1. Infinitely decreasing progression.** A geometric progression with **|q| < 1** is called **infinitely decreasing**: each term is smaller in absolute value than the previous one, and the terms get as close to 0 as we like. Examples: 8, 4, 2, 1, … (q = 1/2); 9, −3, 1, −1/3, … (q = −1/3).

**2. Partial sums.** Add the terms one by one: for 1/2 + 1/4 + 1/8 + …: S₁ = 0.5, S₂ = 0.75, S₃ = 0.875, S₄ = 0.9375… These **partial sums** grow but never pass 1, coming closer and closer to it. The number they approach is called the **sum of the infinite progression**.

**3. The formula.** From Sₙ = b₁(1 − qⁿ)/(1 − q): when |q| < 1, qⁿ becomes as small as we like as n grows (0.5¹⁰ ≈ 0.001), so qⁿ disappears and **S = b₁/(1 − q)**. For 1/2 + 1/4 + …: S = (1/2)/(1 − 1/2) = **1**. For 1 + 1/2 + 1/4 + …: S = 1/(1/2) = **2**.

**4. Negative ratio.** The formula also works for −1 < q < 0: 1 − 1/2 + 1/4 − 1/8 + … = 1/(1 + 1/2) = **2/3**. The partial sums jump above and below 2/3, getting closer each time.

**5. Repeating decimals.** 0.(3) = 0.333… = 0.3 + 0.03 + 0.003 + … — a progression with b₁ = 0.3 and q = 0.1: S = 0.3/0.9 = **1/3**. Similarly 0.(45) = 0.45 + 0.0045 + … = 0.45/0.99 = **5/11**, and 0.(9) = 0.9/0.9 = **1** — yes, 0.999… equals 1 exactly. So every repeating decimal is a rational number.

**6. When there is no sum.** If **|q| ≥ 1**, the terms do not tend to 0, and the infinite sum has no finite value: 1 + 2 + 4 + … grows without limit; 1 − 1 + 1 − 1 + … jumps between 1 and 0. The formula b₁/(1 − q) must **not** be used then — it would give the absurd 1 + 2 + 4 + … = −1.
## concepts
- Infinitely decreasing: |q| < 1.
- The sum is the limit of partial sums.
- qⁿ → 0 when |q| < 1.
- S = b₁/(1 − q).
- Repeating decimals are infinite progressions.
- |q| ≥ 1: no finite sum.
## terms
Infinitely decreasing progression (sonsuz azalan həndəsi silsilə) :: a geometric progression with |q| < 1.
Partial sum (xüsusi cəm) :: the sum Sₙ of the first n terms.
Limit (limit) :: the number that a quantity approaches as closely as we like.
Repeating decimal (dövri onluq kəsr) :: a decimal with a repeating group of digits, like 0.(3).
Period (dövr) :: the repeating group of digits.
Divergent sum (dağılan cəm) :: an infinite sum without a finite value.
## definitions
Sum of an infinitely decreasing geometric progression :: the number S that the partial sums Sₙ approach as n grows without limit; it exists when |q| < 1 and equals S = b₁/(1 − q), since qⁿ tends to 0; for |q| ≥ 1 the infinite sum has no finite value.
## steps
1. Find b₁ and q.
2. Check that |q| < 1.
3. Write S = b₁/(1 − q).
4. Substitute and simplify.
5. For decimals: find b₁ and q = 0.1, 0.01, …
6. Reduce the fraction.
## examples
- 6 + 3 + 1.5 + … = 6/(1 − 0.5) = 12.
- 9 − 3 + 1 − … = 9/(4/3) = 27/4.
- 0.(6) = 0.6/0.9 = 2/3.
- 0.(12) = 0.12/0.99 = 4/33.
- S = 10, q = 0.2 → b₁ = 8.
## applications
Infinite geometric series appear in Zeno's paradoxes, a bouncing ball's total distance, repeating decimals, the total effect of repeated discounts or medicine doses and fractal shapes like the Koch snowflake.
## formulas
$$ S = b₁ / (1 − q) ,  ∣q∣ < 1 || sum of the infinite progression
$$ 0.(a) = a / 9 ;  0.(ab) = ab / 99 || repeating decimals
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Condition: the absolute value of q is less than 1; terms get closer and closer to 0. Partial sums: Sn approaches a limit as n grows. Formula: S equals b1 over 1 minus q. Example: 1 plus one half plus one quarter and so on equals 2. Repeating decimals: 0.333 and so on equals 3 tenths over 1 minus one tenth, equals one third. No sum: if the absolute value of q is at least 1, the sum grows without limit or does not settle." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Infinite geometric series</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Condition</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">∣q∣ < 1</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">terms → 0</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">decreasing in size</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Partial sums</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">S₁, S₂, S₃, …</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">approach a limit</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">qⁿ → 0</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Formula</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">S = b₁ / (1 − q)</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">from Sₙ</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">when qⁿ → 0</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Example</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1 + 1/2 + 1/4 + …</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">b₁ = 1, q = 1/2</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">S = 2</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Decimals</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">0.333…</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">0.3 / (1 − 0.1)</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">= 1/3</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">No sum</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">∣q∣ ≥ 1</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">terms don't → 0</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">1 + 2 + 4 + … → ∞</text></svg><figcaption>If |q| < 1, the terms of a geometric progression shrink towards 0 and the infinite sum has a finite value S = b₁/(1 − q).</figcaption></figure>
## mistakes
- Using the formula when |q| ≥ 1.
- Writing S = b₁/(q − 1).
- Forgetting the sign for negative q: 1 − q becomes 1 + |q|.
- Taking q = 0.01 for a one-digit period.
- Thinking that 0.999… is less than 1.
## memorize
- Needs |q| < 1.
- S = b₁/(1 − q).
- Sum = limit of partial sums.
- 0.(3) = 1/3.
- 0.(9) = 1.
## connections
This lesson builds on **Geometric progression** and **Irrational numbers**, and is reviewed in **Progressions review**.
## advanced
**Bouncing ball.** A ball falls from 10 m and each time bounces to half the height. Total path: 10 + 2(5 + 2.5 + …) = 10 + 2 · 10 = 30 m.

**Mixed decimals.** 0.1(6) = 0.1 + 0.0(6) = 1/10 + 0.06/0.9 = 1/10 + 1/15 = 1/6.
## summary
A geometric progression with |q| < 1 is infinitely decreasing: its terms approach zero. Its partial sums Sₙ approach a definite number, the sum of the infinite progression, which equals S = b₁/(1 − q), because qⁿ tends to 0 in the formula for Sₙ. The formula works for negative q too, as long as |q| < 1. Repeating decimals are such sums: 0.(3) = 0.3/0.9 = 1/3 and 0.(9) = 1, so every repeating decimal is rational. If |q| ≥ 1, the terms do not tend to zero and the infinite sum has no finite value.
## revision
- Infinitely decreasing progression.
- Partial sums.
- The formula.
- Negative ratio.
- Repeating decimals.
- When there is no sum.
## practice
Find 4 + 2 + 1 + … :: **4/(1 − 1/2) = 8.**
Find 1 − 1/3 + 1/9 − … :: **1/(1 + 1/3) = 3/4.**
Write 0.(7) as a fraction. :: **0.7/0.9 = 7/9.**
S = 12, b₁ = 9. Find q. :: **12 = 9/(1 − q) → 1 − q = 3/4 → q = 1/4.**
## mcq
The sum 2 + 1 + 1/2 + … is… | 3 | *4 | ∞ | 2.5 || 2/(1/2).
An infinite sum exists for q equal to… | 2 | *−0.5 | 1 | −1 || ∣q∣ < 1.
0.(5) equals… | 1/2 | *5/9 | 5/10 | 1/5 || 0.5/0.9.
0.999… equals… | slightly less than 1 | *exactly 1 | 0.99 | 9/10 || 0.9/0.9.
## written
Find the sum of 27, 9, 3, 1, … and the 6th partial sum. :: **S = 27/(2/3) = 40.5; S₆ = 27(1 − 1/729)/(2/3) = 40.5 · 728/729 = 364/9 ≈ 40.4.**
Write 0.(36) as an ordinary fraction. :: **0.36/0.99 = 36/99 = 4/11.**
## assessment
An infinite geometric progression has a finite sum when… | q > 1 | *∣q∣ < 1 | q = 1 | q < −1 || Condition.
The formula of the sum is… | b₁/(q − 1) | *b₁/(1 − q) | b₁q/(1 − q) | b₁(1 − q) || Formula.
The sum is defined as… | the last term | *the limit of partial sums | b₁ · n | the largest term || Definition.
0.(1) equals… | 1/10 | *1/9 | 1/11 | 1/100 || Repeating decimal.
1 + 2 + 4 + 8 + … … | equals −1 | *has no finite sum | equals 16 | equals 2 || ∣q∣ ≥ 1.
S = 6, q = 1/3; b₁ = … | 2 | *4 | 18 | 9 || 6 · 2/3.
## sources
- Azerbaijan Ministry of Science and Education — Algebra textbook, Grade 9.
- DİM — Programme of the 9-year final exam in mathematics (dim.gov.az).
- Khan Academy — Infinite geometric series (khanacademy.org).
