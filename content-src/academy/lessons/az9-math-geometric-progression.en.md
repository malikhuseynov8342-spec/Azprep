@title Geometric progression
@level Grade 9 · Mathematics · Sequences
## intro
One bacterium divides into two every 20 minutes. After an hour there are 8, after a day — more than a billion billion. A deposit in a bank grows by 10 % a year: 1000, 1100, 1210 manat… Here each number is not *plus* a step but *times* a factor. Such sequences are called **geometric progressions**. They describe growth and decay everywhere — populations, interest, radioactive decay, viral videos. In this lesson you will learn the definition, the n-th term formula and the formula for the sum of the first n terms.
## objectives
- Recognise a geometric progression and find its ratio q.
- Use the formula bₙ = b₁qⁿ⁻¹.
- Find b₁, q or n from given data.
- Use the property of the middle term.
- Find the sum Sₙ = b₁(qⁿ − 1)/(q − 1).
## explanation
**1. Definition.** A **geometric progression** is a sequence of non-zero numbers in which every term, starting from the second, equals the previous term **multiplied by the same number q**: **bₙ₊₁ = bₙ · q**. The number q (q ≠ 0) is the **common ratio**. Examples: 2, 6, 18, 54 (q = 3); 80, 40, 20, 10 (q = 1/2); 1, −2, 4, −8 (q = −2).

**2. The ratio.** Find q by dividing any term by the previous one: **q = b₂/b₁ = b₃/b₂**. If q > 1 and b₁ > 0, the progression **grows**, and very fast; if 0 < q < 1, it **decreases** towards 0; if q < 0, the **signs alternate**; if q = 1, it is constant. Check: 2, 4, 8, 14 is not geometric (8/4 ≠ 14/8).

**3. The n-th term.** To get from b₁ to bₙ you multiply by q exactly **(n − 1)** times: **bₙ = b₁ · qⁿ⁻¹**. Bacteria: b₁ = 1, q = 2; after 3 divisions b₄ = 2³ = 8. Deposit: b₁ = 1000, q = 1.1; after 3 years b₄ = 1000 · 1.1³ = **1331** manat.

**4. Finding unknowns.** If b₂ = 6 and b₄ = 54, then b₄/b₂ = q² = 9, so **q = 3 or q = −3**, and b₁ = 2 or −2 — both progressions fit. Which term of 3, 6, 12, … equals 384? 3 · 2ⁿ⁻¹ = 384 → 2ⁿ⁻¹ = 128 = 2⁷ → **n = 8**.

**5. The middle-term property.** For positive terms, each term (except the first) is the **geometric mean** of its neighbours: **bₙ² = bₙ₋₁ · bₙ₊₁**. For 3, 6, 12: 6² = 3 · 12. Three numbers 4, x, 25 form a progression when x² = 100, x = ±10.

**6. Sum of the first n terms.** For q ≠ 1: **Sₙ = b₁(qⁿ − 1)/(q − 1)**. Reason: S − qS = b₁ − b₁qⁿ, all middle terms cancel. Example: 3 + 6 + 12 + … (6 terms) = 3(2⁶ − 1)/(2 − 1) = 3 · 63 = **189**. If q = 1, simply Sₙ = n · b₁. The legend of the chessboard — 1 + 2 + 4 + … + 2⁶³ = 2⁶⁴ − 1 grains of wheat — shows how huge such sums become.
## concepts
- Geometric progression: bₙ₊₁ = bₙ · q, b₁ ≠ 0, q ≠ 0.
- q = b₂/b₁.
- bₙ = b₁qⁿ⁻¹.
- q < 0: alternating signs.
- bₙ² = bₙ₋₁ · bₙ₊₁.
- Sₙ = b₁(qⁿ − 1)/(q − 1), q ≠ 1.
## terms
Geometric progression (həndəsi silsilə) :: a sequence where each term is the previous one times q.
Common ratio (silsilənin vuruğu) :: the constant q = bₙ₊₁/bₙ.
Geometric mean (həndəsi orta) :: √(ab) for positive a and b.
Exponential growth (eksponensial artım) :: growth by multiplying by the same factor.
Compound interest (mürəkkəb faiz) :: interest added to the deposit each period.
Alternating sequence (növbələşən ardıcıllıq) :: a sequence whose signs alternate.
## definitions
Geometric progression :: a sequence of non-zero numbers in which every term from the second on equals the previous term multiplied by the same non-zero number q, called the common ratio; its n-th term is bₙ = b₁qⁿ⁻¹, the square of each middle term equals the product of its neighbours, and the sum of the first n terms is Sₙ = b₁(qⁿ − 1)/(q − 1) for q ≠ 1.
## steps
1. Find q = b₂/b₁ and check other ratios.
2. Write bₙ = b₁qⁿ⁻¹.
3. Substitute the known values.
4. Solve, using powers.
5. For a sum, use Sₙ = b₁(qⁿ − 1)/(q − 1).
6. Check the case q = 1 or q < 0.
## examples
- 5, 15, 45, …: q = 3, b₅ = 5 · 81 = 405.
- 64, 32, 16, …: b₇ = 64 · (1/2)⁶ = 1.
- 2, −6, 18, …: q = −3, b₄ = −54.
- 1 + 2 + 4 + … + 512: n = 10, S = 1023.
- b₁ = 1000, q = 1.05: after 2 years 1102.5.
## applications
Geometric progressions model compound interest and loans, population growth, cell division, the spread of news and viruses, radioactive decay, sound attenuation and the halving of image sizes in computer graphics.
## formulas
$$ bₙ = b₁ · qⁿ⁻¹ || n-th term
$$ Sₙ = b₁(qⁿ − 1)/(q − 1) ,  q ≠ 1 || sum
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Definition: each term is the previous one times q; b1 not 0, q not 0. Ratio: q equals b2 over b1. n-th term: bn equals b1 times q to the power n minus 1. Example: 3, 6, 12 and so on; q equals 2; b6 equals 96. Sum: Sn equals b1 times q to the n minus 1 over q minus 1, for q not 1. Property: bn squared equals the product of its neighbours." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Geometric progression</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Definition</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">bₙ₊₁ = bₙ · q</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">b₁ ≠ 0</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">q ≠ 0</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Ratio</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">q = b₂ / b₁</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">q > 1: grows fast</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">q < 0: signs alternate</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">n-th term</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">bₙ = b₁ · qⁿ⁻¹</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">n − 1 factors q</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">any term</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Example</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">3, 6, 12, …</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">q = 2</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">b₆ = 3 · 32 = 96</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Sum</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Sₙ = b₁(qⁿ − 1)/(q − 1)</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">q ≠ 1</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">q = 1: Sₙ = nb₁</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Property</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">bₙ² = bₙ₋₁ · bₙ₊₁</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">geometric mean</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">6² = 3 · 12</text></svg><figcaption>In a geometric progression each term is the previous one multiplied by the same number q; bₙ = b₁qⁿ⁻¹ and Sₙ = b₁(qⁿ − 1)/(q − 1).</figcaption></figure>
## mistakes
- Writing bₙ = b₁qⁿ instead of qⁿ⁻¹.
- Computing q as b₁/b₂.
- Forgetting the negative q when q² is known.
- Using the sum formula with q = 1.
- Confusing arithmetic (add d) with geometric (multiply by q).
## memorize
- bₙ₊₁ = bₙ · q.
- q = b₂/b₁.
- bₙ = b₁qⁿ⁻¹.
- bₙ² = bₙ₋₁ · bₙ₊₁.
- Sₙ = b₁(qⁿ − 1)/(q − 1).
## connections
This lesson builds on **Arithmetic progression**, **Sum of an arithmetic progression** and **Powers with natural exponent**, and is reviewed in **Progressions review**.
## advanced
**Arithmetic vs geometric.** 2, 4, 6, 8 adds 2; 2, 4, 8, 16 doubles. After 30 steps the first reaches 62, the second more than a billion.

**Another form of the sum.** For q < 1 it is convenient to write Sₙ = b₁(1 − qⁿ)/(1 − q).
## summary
A geometric progression is a sequence of non-zero numbers in which each term is the previous one multiplied by the same number q ≠ 0, the common ratio q = b₂/b₁. Its n-th term is bₙ = b₁qⁿ⁻¹. With q > 1 (b₁ > 0) it grows fast, with 0 < q < 1 it decreases towards zero, with q < 0 the signs alternate. For positive terms each middle term is the geometric mean of its neighbours: bₙ² = bₙ₋₁bₙ₊₁. The sum of the first n terms is Sₙ = b₁(qⁿ − 1)/(q − 1) for q ≠ 1 and Sₙ = nb₁ for q = 1.
## revision
- Definition.
- The ratio.
- The n-th term.
- Finding unknowns.
- The middle-term property.
- Sum of the first n terms.
## practice
Find q and b₆ for 2, 6, 18, … :: **q = 3, b₆ = 2 · 243 = 486.**
b₁ = 81, q = 1/3. Find b₅. :: **81 · 1/81 = 1.**
Find x if 2, x, 18 is geometric with positive terms. :: **x² = 36 → x = 6.**
Find 1 + 3 + 9 + … (5 terms). :: **(3⁵ − 1)/2 = 242/2 = 121.**
## mcq
The ratio of 48, 24, 12, … is… | 2 | *1/2 | −24 | 24 || q = b₂/b₁.
b₁ = 3, q = 2; b₅ = … | 30 | *48 | 96 | 24 || 3 · 2⁴.
Which is geometric? | 1, 3, 5, 7 | *1, 3, 9, 27 | 1, 4, 9, 16 | 2, 4, 6, 8 || Equal ratios.
1 + 2 + 4 + 8 + 16 = … | 32 | *31 | 30 | 16 || 2⁵ − 1.
## written
In a geometric progression b₁ = 5 and b₄ = 40. Find q and the sum of the first 6 terms. :: **q³ = 8 → q = 2; S₆ = 5(64 − 1) = 315.**
A deposit of 2000 manat grows by 10 % per year. How much is it after 3 years? :: **2000 · 1.1³ = 2662 manat.**
## assessment
In bₙ = b₁qⁿ⁻¹ the number q is… | the first term | *the common ratio | the difference | the number of terms || Notation.
If q < 0, the terms… | all grow | *alternate in sign | are equal | are zero || Sign.
b₂ = 4, b₄ = 36 (positive terms); b₃ = … | 20 | *12 | 18 | 9 || Geometric mean.
2, 6, 18, 54 has q = … | 4 | *3 | 2 | 12 || Ratio.
For q = 1 the sum Sₙ equals… | 0 | *n · b₁ | b₁ | undefined || Special case.
Which term of 1, 2, 4, … equals 64? | 6 | *7 | 8 | 32 || 2ⁿ⁻¹ = 64.
## sources
- Azerbaijan Ministry of Science and Education — Algebra textbook, Grade 9.
- DİM — Programme of the 9-year final exam in mathematics (dim.gov.az).
- Khan Academy — Geometric sequences (khanacademy.org).
