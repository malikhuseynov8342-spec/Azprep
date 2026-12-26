@title Sum of an arithmetic progression
@level Grade 9 · Mathematics · Sequences
## intro
A famous story says that young Carl Friedrich Gauss was asked to add all numbers from 1 to 100 — and answered in a minute: 5050. He noticed that 1 + 100, 2 + 99, 3 + 98 … all equal 101, and there are 50 such pairs. This trick works for **every arithmetic progression**. In this lesson you will turn Gauss's idea into a formula for the **sum of the first n terms**, learn its second version and use both to solve practical problems: how many seats are in a theatre, how much money is saved in a year.
## objectives
- Explain the pairing idea behind the sum formula.
- Use Sₙ = (a₁ + aₙ)/2 · n.
- Use Sₙ = (2a₁ + (n − 1)d)/2 · n.
- Find n, a₁ or d from a given sum.
- Solve word problems with sums.
## explanation
**1. Gauss's pairing.** Write the sum twice, once forwards and once backwards: S = 1 + 2 + … + 100 and S = 100 + 99 + … + 1. Adding the two lines term by term gives 100 sums, each equal to 101: 2S = 100 · 101, so **S = 5050**.

**2. Why the pairs are equal.** In an arithmetic progression, moving one step right adds d and moving one step left subtracts d, so **a₁ + aₙ = a₂ + aₙ₋₁ = a₃ + aₙ₋₂ = …** Every pair of terms equally distant from the ends has the same sum.

**3. First formula.** Doing the same for any progression: 2Sₙ = n(a₁ + aₙ), so **Sₙ = (a₁ + aₙ)/2 · n**. In words: the sum equals the **average of the first and last terms** times the **number of terms**. Example: 5 + 8 + … + 62, where a₁ = 5, aₙ = 62, d = 3: n = (62 − 5)/3 + 1 = 20, S₂₀ = 67/2 · 20 = **670**.

**4. Second formula.** If aₙ is unknown, substitute aₙ = a₁ + (n − 1)d: **Sₙ = (2a₁ + (n − 1)d)/2 · n**. Example: 3, 7, 11, …, 20 terms: S₂₀ = (6 + 19 · 4)/2 · 20 = 82/2 · 20 = **820**. Check: a₂₀ = 79, (3 + 79)/2 · 20 = 820.

**5. Finding n.** Given the sum, the second formula gives a **quadratic equation in n**. How many terms of 2, 4, 6, … add up to 110? (4 + 2(n − 1))/2 · n = 110 → n(n + 1) = 110 → n² + n − 110 = 0 → n = 10 (n = −11 is rejected, since n must be natural).

**6. Word problems.** A theatre has 25 rows: 20 seats in the first, each next row 2 more. Total: a₂₅ = 68, S₂₅ = (20 + 68)/2 · 25 = **1100** seats. A student saves 5 manat in the first week and 1 manat more each week: in 10 weeks S₁₀ = (10 + 9)/2 · 10 = **95** manat.
## concepts
- Terms equally distant from the ends have equal sums.
- Sₙ = (a₁ + aₙ)/2 · n.
- Sₙ = (2a₁ + (n − 1)d)/2 · n.
- Number of terms n = (aₙ − a₁)/d + 1.
- Given Sₙ, n is found from a quadratic equation.
- n must be natural.
## terms
Sum of the first n terms (ilk n həddin cəmi) :: Sₙ = a₁ + a₂ + … + aₙ.
Number of terms (həddlərin sayı) :: n, the count of terms added.
Last term (sonuncu hədd) :: aₙ, the term with number n.
Pairing method (cütləşdirmə üsulu) :: adding terms equally distant from both ends.
Natural number (natural ədəd) :: 1, 2, 3, …
Natural numbers sum (natural ədədlərin cəmi) :: 1 + 2 + … + n = n(n + 1)/2.
## definitions
Sum of an arithmetic progression :: the sum Sₙ of its first n terms, equal to the arithmetic mean of the first and n-th terms multiplied by n: Sₙ = (a₁ + aₙ)/2 · n, or, using the difference, Sₙ = (2a₁ + (n − 1)d)/2 · n; it follows from the fact that terms equally distant from the ends have equal sums.
## steps
1. Identify a₁ and d.
2. Find n (count the terms).
3. Find aₙ if needed.
4. Choose the suitable formula.
5. Substitute and compute.
6. Check with the other formula.
## examples
- 1 + 2 + … + 50 = 51/2 · 50 = 1275.
- 2 + 4 + … + 40: n = 20, S = 42/2 · 20 = 420.
- 1 + 3 + 5 + … (n terms) = n².
- 10, 7, 4, …, 8 terms: S₈ = (20 − 21)/2 · 8 = −4.
- S₅ = 40, a₁ = 2 → a₅ = 14, d = 3.
## applications
Sum formulas compute total savings or payments with a regular increase, the number of seats or bricks in rows, distances in uniformly accelerated motion measured per second and the number of handshakes or games in a tournament.
## formulas
$$ Sₙ = (a₁ + aₙ)/2 · n || first formula
$$ Sₙ = (2a₁ + (n − 1)d)/2 · n || second formula
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Gauss's idea: 1 plus 2 plus up to 100; pair the first and last terms: 50 pairs of 101 give 5050. Pairs: a1 plus an equals a2 plus a n minus 1; all pairs are equal. Formula 1: Sn equals a1 plus an over 2 times n. Formula 2: Sn equals 2a1 plus n minus 1 times d over 2 times n. Example: 3, 7, 11, 20 terms: a20 equals 79, S20 equals 820. Finding n: from Sn solve a quadratic equation; n must be natural." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Sum of an arithmetic progression</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Gauss</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1 + 2 + … + 100</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">50 pairs of 101</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">= 5050</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Pairs</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">a₁ + aₙ</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">= a₂ + aₙ₋₁</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">all pairs equal</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Formula 1</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Sₙ = (a₁ + aₙ)/2 · n</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">average × count</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">know a₁, aₙ</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Formula 2</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Sₙ = (2a₁ + (n−1)d)/2 · n</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">know a₁, d</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">no aₙ needed</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Example</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">3, 7, 11, …</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">a₂₀ = 79</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">S₂₀ = 41 · 20 = 820</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Finding n</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Sₙ given</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">quadratic in n</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">n natural</text></svg><figcaption>The sum of the first n terms of an arithmetic progression is Sₙ = (a₁ + aₙ)/2 · n — the average of the first and last terms times the number of terms.</figcaption></figure>
## mistakes
- Counting the terms as (aₙ − a₁)/d without + 1.
- Using n instead of n − 1 in the second formula.
- Keeping a negative or fractional n.
- Forgetting to divide by 2.
- Adding the last term instead of the n-th term asked.
## memorize
- Pairs from the ends are equal.
- Sₙ = (a₁ + aₙ)/2 · n.
- Sₙ = (2a₁ + (n − 1)d)/2 · n.
- n = (aₙ − a₁)/d + 1.
- 1 + 2 + … + n = n(n + 1)/2.
## connections
This lesson builds on **Arithmetic progression** and **The quadratic formula and the discriminant**, and is reviewed in **Progressions review**.
## advanced
**Term from sums.** aₙ = Sₙ − Sₙ₋₁. If Sₙ = n² + 2n, then aₙ = 2n + 1 — a progression with d = 2.

**Sum of odd numbers.** 1 + 3 + … + (2n − 1) = n²: the first n odd numbers form a square, which can be drawn with dots.
## summary
The sum of the first n terms of an arithmetic progression is found by Gauss's pairing idea: terms equally distant from the ends have the same sum a₁ + aₙ, so Sₙ = (a₁ + aₙ)/2 · n — the average of the first and last terms times the number of terms. Substituting aₙ = a₁ + (n − 1)d gives Sₙ = (2a₁ + (n − 1)d)/2 · n, useful when aₙ is unknown. The number of terms is n = (aₙ − a₁)/d + 1. If the sum is given, n is found from a quadratic equation, and only its natural root is kept.
## revision
- Gauss's pairing.
- Why the pairs are equal.
- First formula.
- Second formula.
- Finding n.
- Word problems.
## practice
Find 1 + 2 + … + 200. :: **201/2 · 200 = 20 100.**
Find the sum of the first 15 terms of 4, 7, 10, … :: **(8 + 14 · 3)/2 · 15 = 50/2 · 15 = 375.**
Find 3 + 8 + 13 + … + 98. :: **n = 95/5 + 1 = 20, S = 101/2 · 20 = 1010.**
How many terms of 1, 3, 5, … give 144? :: **n² = 144 → n = 12.**
## mcq
1 + 2 + … + 10 = … | 45 | *55 | 50 | 100 || 11/2 · 10.
a₁ = 2, a₁₀ = 20; S₁₀ = … | 220 | *110 | 100 | 200 || 22/2 · 10.
The number of terms in 7, 10, …, 37 is… | 10 | *11 | 12 | 30 || 30/3 + 1.
a₁ = 1, d = 2, n = 6; S₆ = … | 30 | *36 | 12 | 42 || n².
## written
A theatre has 20 rows; the first row has 16 seats and each next row has 2 more. How many seats are there? :: **a₂₀ = 16 + 38 = 54, S₂₀ = 70/2 · 20 = 700 seats.**
Sₙ = 3n² + n. Find a₁, a₂ and d. :: **a₁ = S₁ = 4, S₂ = 14 → a₂ = 10, d = 6.**
## assessment
The sum formula is based on… | multiplying terms | *equal sums of pairs from the ends | squaring | dividing by d || Idea.
Sₙ = (a₁ + aₙ)/2 · n means… | product of terms | *average of first and last × number of terms | last term × n | first term × d || Meaning.
2 + 5 + 8 + … (10 terms) = … | 145 | *155 | 160 | 150 || (4 + 27)/2 · 10.
1 + 3 + 5 + … + 19 = … | 90 | *100 | 81 | 110 || 10 terms, n².
If the sum gives n = 8 or n = −9, the answer is… | −9 | *8 | both | none || Natural.
aₙ can be found from sums as… | Sₙ + Sₙ₋₁ | *Sₙ − Sₙ₋₁ | Sₙ/n | Sₙ · n || Term from sums.
## sources
- Azerbaijan Ministry of Science and Education — Algebra textbook, Grade 9.
- DİM — Programme of the 9-year final exam in mathematics (dim.gov.az).
- Khan Academy — Arithmetic series (khanacademy.org).
