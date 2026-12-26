@title Arithmetic progression
@level Grade 9 · Mathematics · Sequences
## intro
Seats in a theatre: 20 in the first row, 22 in the second, 24 in the third… How many seats are in row 25? You could count row by row, but there is a faster way. Numbers that grow by the same step form an **arithmetic progression** — one of the most common patterns in mathematics and life: savings that grow by a fixed amount each month, a taxi fare per kilometre, the floors of a building. In this lesson you will learn what a sequence is, how to recognise an arithmetic progression and how to find any of its terms with one formula.
## objectives
- Explain what a number sequence and its n-th term are.
- Recognise an arithmetic progression and find its difference d.
- Use the formula aₙ = a₁ + (n − 1)d.
- Find a₁, d or n from given data.
- Use the property of the middle term.
## explanation
**1. Sequences.** A **sequence** is a list of numbers in a definite order: a₁, a₂, a₃, …, aₙ, … Here **aₙ** is the **n-th term** and n is its number (1, 2, 3, …). A sequence can be given by a **formula** (aₙ = 2n + 1 gives 3, 5, 7, …) or by a **rule** that gets each term from the previous one.

**2. Definition.** An **arithmetic progression** is a sequence in which every term, starting from the second, equals the previous term **plus the same number d**: **aₙ₊₁ = aₙ + d**. The number d is the **common difference**. Examples: 2, 5, 8, 11 (d = 3); 10, 6, 2, −2 (d = −4); 7, 7, 7 (d = 0).

**3. The difference.** Find d by subtracting any term from the next: **d = a₂ − a₁ = a₃ − a₂**. If d > 0, the progression **increases**; if d < 0, it **decreases**; if d = 0, it is **constant**. To check whether a sequence is arithmetic, make sure all the differences are equal: 1, 4, 9 is not (3 ≠ 5).

**4. The n-th term formula.** To get from a₁ to aₙ you add d exactly **(n − 1)** times, so **aₙ = a₁ + (n − 1)d**. The theatre: a₁ = 20, d = 2, a₂₅ = 20 + 24 · 2 = **68** seats.

**5. Finding unknowns.** The formula links four quantities, so any one can be found from the others. Which term of 5, 9, 13, … equals 101? 5 + (n − 1) · 4 = 101 → n − 1 = 24 → **n = 25**. If a₃ = 10 and a₇ = 22, then 4d = 22 − 10 → **d = 3**, a₁ = 10 − 2 · 3 = **4**. In general **aₙ − aₖ = (n − k)d**.

**6. The middle-term property.** Each term (except the first) is the **arithmetic mean of its neighbours**: **aₙ = (aₙ₋₁ + aₙ₊₁)/2**. For 3, 7, 11: 7 = (3 + 11)/2. This also lets you insert terms: three numbers x, 8, 14 form a progression when x = 2 · 8 − 14 = 2.
## concepts
- Sequence a₁, a₂, …, aₙ; aₙ — the n-th term.
- Arithmetic progression: aₙ₊₁ = aₙ + d.
- d = a₂ − a₁; sign of d — increasing or decreasing.
- aₙ = a₁ + (n − 1)d.
- aₙ − aₖ = (n − k)d.
- Middle term = mean of neighbours.
## terms
Sequence (ardıcıllıq) :: an ordered list of numbers a₁, a₂, a₃, …
Term (hədd) :: one number of a sequence.
Arithmetic progression (ədədi silsilə) :: a sequence where each term is the previous one plus d.
Common difference (silsilənin fərqi) :: the constant d = aₙ₊₁ − aₙ.
n-th term formula (n-ci hədd düsturu) :: aₙ = a₁ + (n − 1)d.
Arithmetic mean (ədədi orta) :: (a + b)/2.
## definitions
Arithmetic progression :: a number sequence in which every term from the second on equals the previous term plus the same number d, called the common difference; its n-th term is aₙ = a₁ + (n − 1)d, it increases for d > 0 and decreases for d < 0, and each term except the first is the arithmetic mean of its neighbours.
## steps
1. Write down a₁.
2. Find d = a₂ − a₁ and check other differences.
3. Write aₙ = a₁ + (n − 1)d.
4. Substitute the known values.
5. Solve for the unknown.
6. Check that n is a natural number.
## examples
- 4, 9, 14, …: d = 5, a₂₀ = 4 + 95 = 99.
- 50, 47, 44, …: a₁₁ = 50 − 30 = 20.
- aₙ = 3n − 2 is arithmetic with d = 3.
- Is 100 a term of 2, 6, 10, …? 2 + 4(n − 1) = 100 → n = 25.5 — no.
- a₂ = 7, a₄ = 15 → a₃ = 11.
## applications
Arithmetic progressions describe regular savings or payments, seat rows, uniform motion measured each second, stacked objects and the numbering of years in calendars.
## formulas
$$ aₙ = a₁ + (n − 1)d || n-th term
$$ d = aₙ₊₁ − aₙ ;  aₙ = (aₙ₋₁ + aₙ₊₁)/2 || difference and property
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Sequence: numbers in order a1, a2, a3 and so on; an is the n-th term. Arithmetic progression: each term is the previous plus d. Difference: d equals a2 minus a1; d positive increasing, negative decreasing. n-th term: an equals a1 plus n minus 1 times d. Example: 3, 7, 11 and so on; d equals 4; a10 equals 39. Property: each middle term is the average of its neighbours." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Arithmetic progression</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Sequence</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">a₁, a₂, a₃, …</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">aₙ: n-th term</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">n = 1, 2, 3, …</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Arithmetic</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">aₙ₊₁ = aₙ + d</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">same step</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">every time</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Difference</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">d = a₂ − a₁</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">d > 0: increases</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">d < 0: decreases</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">n-th term</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">aₙ = a₁ + (n − 1)d</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">find any term</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">without listing</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Example</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">3, 7, 11, …</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">d = 4</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">a₁₀ = 3 + 36 = 39</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Property</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">aₙ = (aₙ₋₁ + aₙ₊₁)/2</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">middle = average</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">7 = (3 + 11)/2</text></svg><figcaption>In an arithmetic progression each term is the previous one plus the same number d; the n-th term is aₙ = a₁ + (n − 1)d.</figcaption></figure>
## mistakes
- Writing aₙ = a₁ + nd instead of (n − 1)d.
- Computing d as a₁ − a₂.
- Accepting a non-natural n as a term number.
- Checking only the first difference.
- Confusing the term number n with the term aₙ.
## memorize
- aₙ₊₁ = aₙ + d.
- d = a₂ − a₁.
- aₙ = a₁ + (n − 1)d.
- n must be natural.
- Middle = mean of neighbours.
## connections
This lesson builds on **Concept of a function** and **Solving linear equations**, and is reviewed in **Progressions review**.
## advanced
**Linear formula.** aₙ = a₁ + (n − 1)d = dn + (a₁ − d), so an arithmetic progression is a linear function of n; its points (n; aₙ) lie on a straight line with slope d.

**Symmetric terms.** a₁ + aₙ = a₂ + aₙ₋₁ = a₃ + aₙ₋₂ — this fact gives the sum formula.
## summary
A sequence is an ordered list of numbers a₁, a₂, …, where aₙ is the n-th term. An arithmetic progression is a sequence in which each term is the previous one plus the same number d, the common difference: d = a₂ − a₁. It increases for d > 0 and decreases for d < 0. Any term is found by aₙ = a₁ + (n − 1)d, which also lets you find a₁, d or n (n must be natural); more generally aₙ − aₖ = (n − k)d. Every term except the first is the arithmetic mean of its two neighbours.
## revision
- Sequences.
- Definition.
- The difference.
- The n-th term formula.
- Finding unknowns.
- The middle-term property.
## practice
Find d and a₈ for 6, 10, 14, … :: **d = 4, a₈ = 6 + 28 = 34.**
Find a₁ if a₁₀ = 40 and d = 3. :: **a₁ = 40 − 27 = 13.**
Which term of 3, 8, 13, … is 98? :: **3 + 5(n − 1) = 98 → n = 20.**
Find x so that 5, x, 17 is arithmetic. :: **x = (5 + 17)/2 = 11.**
## mcq
The difference of 12, 9, 6, … is… | 3 | *−3 | 12 | −6 || d = a₂ − a₁.
a₁ = 2, d = 5; a₆ = … | 30 | *27 | 32 | 25 || 2 + 5 · 5.
Which sequence is arithmetic? | 1, 2, 4, 8 | *1, 4, 7, 10 | 1, 4, 9, 16 | 1, 3, 4, 7 || Equal differences.
a₄ = 10, a₆ = 18; d = … | 8 | *4 | 2 | 6 || 2d = 8.
## written
In a progression a₂ = 9 and a₅ = 21. Find a₁, d and a₂₀. :: **3d = 12 → d = 4, a₁ = 5, a₂₀ = 5 + 76 = 81.**
Is −47 a term of 13, 10, 7, …? If so, which one? :: **13 − 3(n − 1) = −47 → n − 1 = 20 → yes, n = 21.**
## assessment
In aₙ = a₁ + (n − 1)d the number d is… | the first term | *the common difference | the number of terms | the sum || Notation.
If d < 0, the progression… | increases | *decreases | is constant | doesn't exist || Sign of d.
aₙ = 5n + 1 has d equal to… | 1 | *5 | 6 | 11 || Linear.
a₁ = 100, d = −7; a₁₁ = … | 23 | *30 | 37 | 170 || 100 − 70.
For an arithmetic progression a₅ = (a₄ + a₆)/2 is… | false | *always true | true only for d > 0 | true only for a₁ = 0 || Property.
a₃ = 8, a₈ = 23; d = … | 5 | *3 | 15 | 2 || 5d = 15.
## sources
- Azerbaijan Ministry of Science and Education — Algebra textbook, Grade 9.
- DİM — Programme of the 9-year final exam in mathematics (dim.gov.az).
- Khan Academy — Arithmetic sequences (khanacademy.org).
