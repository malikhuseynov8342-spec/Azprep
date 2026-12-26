@title Combinatorics: permutations
@level Grade 9 · Mathematics · Statistics and probability
## intro
In how many ways can 5 friends stand in a line for a photo? In how many ways can a 4-digit PIN be made from different digits? Counting such possibilities one by one is slow and easy to get wrong. **Combinatorics** is the art of counting without listing. Its basic tool is the **product rule**, and its first important formula counts **permutations** — the different orders of a set of objects. These counts grow astonishingly fast: 10 books can be arranged on a shelf in more than 3 million ways. In this lesson you will learn the product rule, the factorial and how to use permutations in probability.
## objectives
- Apply the product rule for counting.
- Define a permutation and compute n!.
- Use Pₙ = n! in problems.
- Count orderings of k objects chosen from n.
- Use counting to find probabilities.
## explanation
**1. The product rule.** If one choice can be made in **m** ways and, after it, another choice in **n** ways, then both choices together can be made in **m · n** ways. 3 shirts and 2 pairs of trousers give 3 · 2 = **6** outfits. The rule extends to several steps: a code of 3 letters from {A, B} has 2 · 2 · 2 = 8 variants.

**2. Permutations.** A **permutation** of n different objects is any **arrangement of all of them in a row** (order matters). The letters A, B, C have 6 permutations: ABC, ACB, BAC, BCA, CAB, CBA.

**3. Counting permutations.** For the 1st place there are n choices, for the 2nd n − 1 (one object is used), for the 3rd n − 2, …, for the last 1. By the product rule: **Pₙ = n · (n − 1) · … · 2 · 1 = n!**

**4. The factorial.** **n!** (read "n factorial") = 1 · 2 · 3 · … · n. Values: 1! = 1, 2! = 2, 3! = 6, 4! = 24, 5! = 120, 6! = 720, 10! = 3 628 800. By agreement **0! = 1**. Useful property: **n! = n · (n − 1)!**, so 7!/5! = 7 · 6 = 42.

**5. Examples with conditions.** 5 friends in a line: 5! = **120** ways. If Ali must stand first: the other 4 are arranged in 4! = **24** ways. If two friends must stand together, treat them as one block: 4! · 2! = **48**. Digits 1, 2, 3, 4 without repetition form 4! = 24 four-digit numbers; numbers ending in 4: 3! = 6.

**6. Ordering k of n, and probability.** Choosing and ordering **k** objects out of **n**: n · (n − 1) · … · (n − k + 1) ways (k factors). Gold, silver and bronze among 10 runners: 10 · 9 · 8 = **720**. Probability: 3 books placed on a shelf at random; P(alphabetical order) = 1/3! = **1/6**.
## concepts
- Product rule: m · n.
- Permutation: order of all n objects.
- Pₙ = n!.
- n! = n · (n − 1)!, 0! = 1.
- Conditions: fix places or glue blocks.
- k of n in order: n(n − 1)…(n − k + 1).
## terms
Combinatorics (kombinatorika) :: the branch of mathematics about counting arrangements and choices.
Product rule (hasil qaydası) :: m ways followed by n ways give m · n ways.
Permutation (yerdəyişmə) :: an arrangement of all given objects in a row.
Factorial (faktorial) :: n! = 1 · 2 · … · n.
Arrangement (yerləşdirmə) :: an ordered choice of k objects from n.
Order matters (sıra vacibdir) :: AB and BA are counted as different.
## definitions
Permutations :: the different arrangements of n distinct objects in a row, where order matters; by the product rule their number is Pₙ = n! = 1 · 2 · … · n, since the first place can be filled in n ways, the second in n − 1 ways and so on, with 0! = 1 by agreement.
## steps
1. Decide whether order matters.
2. Count the places to fill.
3. Count the choices for each place.
4. Multiply (product rule).
5. Handle conditions first (fixed places, blocks).
6. For probability divide by the total.
## examples
- 6 people in a queue: 6! = 720.
- Words from letters of "BOOK"? Not all different — careful!
- 3-digit numbers from 1, 2, 3, 4, 5 without repetition: 5 · 4 · 3 = 60.
- 8!/6! = 56.
- 4 children, 4 chairs: 24 seatings.
## applications
Permutations are used to count passwords and codes, timetables, seating plans, sports rankings, routes for delivery vans, DNA sequences and the security of locks and ciphers.
## formulas
$$ Pₙ = n! = 1 · 2 · … · n || permutations
$$ n(n − 1)…(n − k + 1) || ordered choice of k from n
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Product rule: if one choice has m ways and the next n ways, together m times n. Permutation: an ordering of all n different objects. Factorial: n factorial is 1 times 2 times up to n; 0 factorial is 1. Formula: the number of permutations of n objects is n factorial. Example: 4 books on a shelf: 24 ways. Arrangements: choosing and ordering k of n: n times n minus 1 and so on, k factors." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Combinatorics: permutations</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Product rule</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">m ways, then n ways</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">m · n together</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">3 shirts · 2 pants = 6</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Permutation</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">order of all n</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">different objects</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">ABC, ACB, …</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Factorial</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">n! = 1 · 2 · … · n</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">0! = 1</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">5! = 120</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Formula</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Pₙ = n!</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">n choices, then n − 1</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">then n − 2 …</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Example</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">4 books</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">4! = 24</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">ways on a shelf</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">k of n</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">n(n − 1)…(n − k + 1)</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">k factors</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">1st, 2nd, 3rd of 10: 720</text></svg><figcaption>A permutation is an ordering of n different objects; by the product rule there are Pₙ = n! = 1 · 2 · … · n of them.</figcaption></figure>
## mistakes
- Adding choices instead of multiplying them.
- Forgetting that 0! = 1.
- Computing n! as n · n.
- Ignoring conditions such as "must stand together".
- Counting orders when order does not matter.
## memorize
- m ways then n ways → m · n.
- Pₙ = n!.
- 5! = 120, 6! = 720.
- n! = n · (n − 1)!.
- 0! = 1.
## connections
This lesson builds on **Classical probability** and **Powers with natural exponent**, and is reviewed in **Statistics and probability review**.
## advanced
**Combinations.** If order does not matter, divide by k!: the number of ways to choose 3 people out of 10 is 720/3! = 120.

**Repeated letters.** The word "LEVEL" has 5!/(2! · 2!) = 30 different arrangements because the L's and E's repeat.
## summary
The product rule says that a choice made in m ways followed by one made in n ways can be done together in m · n ways. A permutation is an arrangement of all n different objects in a row, and their number is Pₙ = n! = 1 · 2 · … · n, because each next place has one choice fewer; 0! = 1 and n! = n · (n − 1)!. Conditions are handled by fixing places or treating objects that must be together as one block. An ordered choice of k objects from n can be made in n(n − 1)…(n − k + 1) ways, and dividing favourable counts by total counts gives probabilities.
## revision
- The product rule.
- Permutations.
- Counting permutations.
- The factorial.
- Examples with conditions.
- Ordering k of n, and probability.
## practice
Compute 6! and 8!/7!. :: **720 and 8.**
In how many ways can 7 books stand on a shelf? :: **7! = 5040.**
How many 3-digit numbers with different digits can be made from 1, 3, 5, 7? :: **4 · 3 · 2 = 24.**
5 people sit in a row; two must sit together. How many ways? :: **4! · 2! = 48.**
## mcq
4! = … | 16 | *24 | 10 | 12 || 1 · 2 · 3 · 4.
3 roads from A to B and 4 from B to C: routes A → C … | 7 | *12 | 34 | 1 || Product rule.
0! = … | 0 | *1 | undefined | −1 || Agreement.
Permutations of the letters K, L, M, N: … | 16 | *24 | 4 | 12 || 4!.
## written
In a class election, a president, vice-president and secretary are chosen from 12 students. How many outcomes are possible? :: **12 · 11 · 10 = 1320.**
The letters A, B, C, D, E are arranged at random. Find the probability that A is first. :: **4!/5! = 1/5.**
## assessment
A permutation is… | a choice where order doesn't matter | *an arrangement of all objects in order | a sum of objects | a fraction || Definition.
The number of permutations of n objects is… | n² | *n! | 2ⁿ | n || Formula.
n! / (n − 1)! = … | 1 | *n | n − 1 | (n − 1)! || Property.
5 runners, ways to give gold and silver: … | 10 | *20 | 25 | 120 || 5 · 4.
P(3 cards fall in a given order) = … | 1/3 | *1/6 | 1/9 | 1/2 || 1/3!.
4 shirts and 5 caps make … outfits. | 9 | *20 | 45 | 4 || 4 · 5.
## sources
- Azerbaijan Ministry of Science and Education — Algebra textbook, Grade 9.
- DİM — Programme of the 9-year final exam in mathematics (dim.gov.az).
- Khan Academy — Permutations (khanacademy.org).
