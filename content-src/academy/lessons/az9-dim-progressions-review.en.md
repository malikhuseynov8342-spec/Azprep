@title Progressions review
@level Grade 9 · DİM exam prep · Mathematics exam
## intro
Exam task: *In an arithmetic progression a₃ = 7 and a₇ = 19. Find the sum of the first 10 terms.* From a₇ − a₃ = 4d = 12 we get d = 3, then a₁ = a₃ − 2d = 1 and a₁₀ = 1 + 9 · 3 = 28. The sum is S₁₀ = (1 + 28) · 10 / 2 = **145**. Progressions are a favourite exam topic because a few formulas cover every task: the n-th term, the sum and the middle-term property — for arithmetic and for geometric progressions. The skill is choosing the right formula and turning the conditions into a small system for a₁ and d (or b₁ and q).
## objectives
- Recognise arithmetic and geometric progressions.
- Find any term with the n-th term formulas.
- Find sums with the sum formulas.
- Use the middle-term properties.
- Solve word problems and find the sum of an infinite geometric progression.
## explanation
**1. Arithmetic progression (AP).** Each term equals the previous one **plus d** (the common difference): 3, 7, 11, 15, … has d = 4. **aₙ = a₁ + (n − 1)d**. Any two terms give d: aₘ − aₖ = (m − k)d. d > 0 — increasing, d < 0 — decreasing.

**2. Sum of an AP.** **Sₙ = (a₁ + aₙ) · n / 2** or Sₙ = (2a₁ + (n − 1)d) · n / 2. The young Gauss summed 1 + 2 + … + 100 by pairing ends: 50 pairs of 101 give 5 050.

**3. Geometric progression (GP).** Each term equals the previous one **times q** (the common ratio), b₁ ≠ 0, q ≠ 0: 2, 6, 18, 54, … has q = 3. **bₙ = b₁ · qⁿ⁻¹**. Two terms give q: bₘ / bₖ = qᵐ⁻ᵏ. If b₂ = 6 and b₄ = 54, then q² = 9 and q = ±3 — both can fit!

**4. Sum of a GP.** **Sₙ = b₁(qⁿ − 1)/(q − 1)** for q ≠ 1 (if q = 1, Sₙ = n · b₁). 1 + 2 + 4 + … + 2⁹ = (2¹⁰ − 1)/(2 − 1) = 1 023.

**5. Middle-term properties.** In an AP each term (except the first) is the **arithmetic mean** of its neighbours: aₙ = (aₙ₋₁ + aₙ₊₁)/2. In a GP with positive terms, each term is the **geometric mean**: bₙ² = bₙ₋₁ · bₙ₊₁. Quick test: x − 1, 5, x + 3 form an AP when 2 · 5 = 2x + 2, so x = 4.

**6. Infinite GP and word problems.** If **|q| < 1**, the sum of all terms is **S = b₁/(1 − q)**: 1 + 1/2 + 1/4 + … = 1/(1 − 1/2) = 2. This also converts periodic decimals: 0.(3) = 0.3 + 0.03 + … = 0.3/(1 − 0.1) = 1/3. Word problems: rows of seats 20, 22, 24, … (AP); a population growing by the same percent each year (GP).
## concepts
- AP: add d; aₙ = a₁ + (n − 1)d.
- Sₙ = (a₁ + aₙ)n/2.
- GP: multiply by q; bₙ = b₁qⁿ⁻¹.
- Sₙ = b₁(qⁿ − 1)/(q − 1).
- Middle term: arithmetic or geometric mean of neighbours.
- |q| < 1: S = b₁/(1 − q).
## terms
Arithmetic progression (ədədi silsilə) :: a sequence where each term differs from the previous one by the same number d.
Common difference (silsilənin fərqi) :: the number d added at each step of an AP.
Geometric progression (həndəsi silsilə) :: a sequence where each term is the previous one multiplied by the same number q.
Common ratio (silsilənin vuruğu) :: the number q by which each term of a GP is multiplied.
n-th term (n-ci hədd) :: the term standing in place number n.
Infinite geometric progression (sonsuz həndəsi silsilə) :: a GP with infinitely many terms; with |q| < 1 its sum is finite.
## definitions
Progressions in the exam :: the part of the maths exam where arithmetic progressions (aₙ = a₁ + (n − 1)d, Sₙ = (a₁ + aₙ)n/2) and geometric progressions (bₙ = b₁qⁿ⁻¹, Sₙ = b₁(qⁿ − 1)/(q − 1)) are recognised and used, together with the middle-term properties and the sum b₁/(1 − q) of an infinite geometric progression with |q| < 1, often by setting up a system for the first term and d or q.
## steps
1. Decide whether the sequence adds (AP) or multiplies (GP).
2. Write the given terms through a₁ and d (or b₁ and q).
3. Solve the system for these two numbers.
4. Choose the n-th term or the sum formula.
5. Calculate carefully, especially powers of q.
6. Check whether several values of q fit.
## examples
- 5, 9, 13, …: a₂₀ = 5 + 19 · 4 = 81.
- a₁ = 2, d = 3: S₁₀ = (2 · 2 + 9 · 3) · 10/2 = 155.
- 3, 6, 12, …: b₆ = 3 · 2⁵ = 96; S₅ = 3(2⁵ − 1) = 93.
- 81, 27, 9, …: q = 1/3, S = 81/(1 − 1/3) = 121.5.
- 15 rows: 20, 22, 24, … seats → a₁₅ = 48, S = (20 + 48) · 15/2 = 510.
## applications
Progressions describe equal steps and equal growth: savings with a fixed addition, bank interest, population growth, radioactive decay, staircases and seating in theatres.
## formulas
$$ aₙ = a₁ + (n − 1)d ;  Sₙ = (a₁ + aₙ)·n/2 || arithmetic progression
$$ bₙ = b₁·qⁿ⁻¹ ;  Sₙ = b₁(qⁿ − 1)/(q − 1) ;  S = b₁/(1 − q), ∣q∣ < 1 || geometric progression
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Arithmetic progression: each term is the previous plus d; a n equals a1 plus (n minus 1) d; 3, 7, 11 has d equal to 4. Sum of an arithmetic progression: S n equals (a1 plus a n) times n over 2; 1 plus 2 up to 100 equals 5050. Geometric progression: each term is the previous times q; b n equals b1 times q to the n minus 1; 2, 6, 18 has q equal to 3. Sum of a geometric progression: S n equals b1 times (q to the n minus 1) over (q minus 1), q not 1. Middle term: in an arithmetic progression a term is the mean of its neighbours; in a geometric one its square equals their product. Infinite geometric progression: if the absolute value of q is less than 1, S equals b1 over (1 minus q)." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Progressions review</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Arithmetic</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">aₙ₊₁ = aₙ + d</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">aₙ = a₁ + (n − 1)d</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">3, 7, 11: d = 4</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Sum (AP)</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Sₙ = (a₁ + aₙ)·n/2</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1 + 2 + … + 100</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">= 5 050</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Geometric</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">bₙ₊₁ = bₙ·q</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">bₙ = b₁·qⁿ⁻¹</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">2, 6, 18: q = 3</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Sum (GP)</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Sₙ = b₁(qⁿ − 1)/(q − 1)</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">q ≠ 1</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">1 + 2 + … + 2⁹ = 1 023</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Middle term</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">AP: aₙ = (aₙ₋₁ + aₙ₊₁)/2</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">GP: bₙ² = bₙ₋₁·bₙ₊₁</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">mean of neighbours</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Infinite GP</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">∣q∣ < 1</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">S = b₁/(1 − q)</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">1 + 1/2 + 1/4 + … = 2</text></svg><figcaption>Progression tasks use four formulas — the n-th term and the sum for each type — plus the middle-term property.</figcaption></figure>
## mistakes
- Using n instead of n − 1 in the n-th term formula.
- Confusing d and q.
- Taking only q = 3 when q² = 9 also allows q = −3.
- Using S = b₁/(1 − q) when |q| ≥ 1.
- Counting terms wrongly: from a₅ to a₁₂ there are 8 terms.
## memorize
- aₙ = a₁ + (n − 1)d.
- Sₙ = (a₁ + aₙ)n/2.
- bₙ = b₁qⁿ⁻¹.
- Sₙ = b₁(qⁿ − 1)/(q − 1).
- S = b₁/(1 − q) for |q| < 1.
## connections
This lesson builds on **Powers with natural exponent** and **Solving linear equations**. Previous: **Functions and graphs review**.
## advanced
**Symmetric terms.** In an AP, a₁ + aₙ = a₂ + aₙ₋₁ = …; so if a₃ + a₈ = 20, then S₁₀ = (a₁ + a₁₀) · 5 = 100 without finding a₁ or d.

**Choosing unknowns.** Three numbers in an AP are easier as a − d, a, a + d; in a GP as a/q, a, aq.
## summary
An arithmetic progression adds the same d at each step: aₙ = a₁ + (n − 1)d and Sₙ = (a₁ + aₙ)n/2. A geometric progression multiplies by the same q: bₙ = b₁qⁿ⁻¹ and Sₙ = b₁(qⁿ − 1)/(q − 1) for q ≠ 1. In an AP each term is the arithmetic mean of its neighbours, in a GP with positive terms its square equals their product. If |q| < 1, an infinite GP has the sum b₁/(1 − q). Typical tasks give two terms; write them through a₁ and d (or b₁ and q), solve the small system and remember that q² = 9 means q = ±3.
## revision
- Arithmetic progression.
- Sum of an AP.
- Geometric progression.
- Sum of a GP.
- Middle-term properties.
- Infinite GP and word problems.
## practice
Find a₁₅ for 2, 5, 8, … :: **d = 3, a₁₅ = 2 + 14 · 3 = 44.**
Find the sum 1 + 3 + 5 + … + 99. :: **50 terms: (1 + 99) · 50/2 = 2 500.**
Find b₅ for 5, 10, 20, … :: **5 · 2⁴ = 80.**
Find the sum 12 + 6 + 3 + … :: **q = 1/2, S = 12/(1 − 1/2) = 24.**
## mcq
The common difference of 10, 7, 4, … is… | 3 | *−3 | 7 | −7 || 7 − 10.
b₁ = 2, q = 3; b₄ equals… | 18 | *54 | 162 | 24 || 2 · 3³.
2, x, 18 is a GP with positive terms; x is… | 10 | *6 | 9 | 12 || x² = 36.
S₅ of the AP 1, 4, 7, … is… | 25 | *35 | 40 | 13 || (1 + 13) · 5/2.
## written
In a geometric progression b₂ = 6 and b₅ = 162. Find b₁ and S₄. :: **q³ = 162/6 = 27 → q = 3, b₁ = 2. S₄ = 2(3⁴ − 1)/(3 − 1) = 80.**
A worker made 30 parts on the first day and each day 4 more than the day before. How many parts did he make in 12 days? :: **AP: a₁ = 30, d = 4, a₁₂ = 30 + 44 = 74. S₁₂ = (30 + 74) · 12/2 = 624 parts.**
## assessment
aₙ = a₁ + (n − 1)d is the formula for… | a GP sum | *an AP term | a GP term | an AP sum || n-th term.
1 + 2 + … + 50 equals… | 2 500 | *1 275 | 1 250 | 2 550 || 51 · 25.
The ratio of 4, −8, 16, … is… | 2 | *−2 | −4 | 4 || −8/4.
In an AP a₄ = 10, a₆ = 16; a₅ is… | 12 | *13 | 14 | 26 || Mean of neighbours.
An infinite GP has a sum only if… | q > 1 | *∣q∣ < 1 | q = 1 | q < 0 || Convergence.
3, 9, 27, … — S₄ equals… | 81 | *120 | 117 | 108 || 3(81 − 1)/2.
## sources
- Azerbaijan Ministry of Science and Education — Algebra textbook, Grade 9.
- DİM — Programme of the 9-year final exam in mathematics (dim.gov.az).
- DİM — Sample tasks for the 9th-grade final exam (dim.gov.az).
