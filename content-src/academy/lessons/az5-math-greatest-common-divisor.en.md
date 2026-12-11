@title Greatest common divisor
@level Grade 5 · Mathematics · Divisibility
## intro
You have 48 apples and 36 pears and want to make identical gift bags with nothing left over. What is the largest number of bags you can make? The answer is the **greatest common divisor** of 48 and 36 — the biggest number that divides both. In this lesson you will learn two ways to find it and where it is used.
## objectives
- Define common divisors and the greatest common divisor (GCD).
- Find the GCD by listing divisors.
- Find the GCD using prime factorisation.
- Recognise coprime numbers.
- Solve word problems about dividing into equal groups.
## explanation
**1. Common divisors.** A number that divides each of the given numbers is their **common divisor**. Divisors of 12: 1, 2, 3, 4, 6, 12. Divisors of 18: 1, 2, 3, 6, 9, 18. Common divisors: 1, 2, 3, 6.

**2. GCD.** The largest common divisor is the **greatest common divisor** (*ən böyük ortaq bölən*, ƏBOB). Written GCD(12, 18) = 6.

**3. Method 1 — list divisors.** Good for small numbers: write all divisors of each number and choose the largest common one.

**4. Method 2 — prime factorisation.**
1. Factorise each number: 48 = 2⁴ · 3, 36 = 2² · 3².
2. Take the primes that appear in **both** factorisations.
3. Take each with the **smaller** exponent: 2² and 3¹.
4. Multiply: GCD(48, 36) = 2² · 3 = **12**.
So 12 gift bags, each with 48 : 12 = 4 apples and 36 : 12 = 3 pears.

**5. Coprime numbers.** If GCD(a, b) = 1, the numbers are **coprime** (*qarşılıqlı sadə*): GCD(8, 15) = 1. They do not have to be prime themselves!

**6. Useful facts.**
- If *a* is divisible by *b*, then GCD(a, b) = b: GCD(24, 8) = 8.
- Two different primes are always coprime.
- Two neighbouring numbers are always coprime: GCD(20, 21) = 1.
## concepts
- Common divisor divides all given numbers.
- GCD — the greatest of them.
- Factorise, take common primes with smaller exponents.
- GCD = 1 → coprime numbers.
- If a ⋮ b, GCD(a, b) = b.
## terms
Common divisor (ortaq bölən) :: a number that divides each of the given numbers.
Greatest common divisor (ən böyük ortaq bölən, ƏBOB) :: the largest common divisor.
Coprime numbers (qarşılıqlı sadə ədədlər) :: numbers whose GCD is 1.
Prime factorisation :: writing a number as a product of primes.
Exponent :: the small number showing how many times a prime is a factor.
## definitions
Greatest common divisor :: the largest natural number by which each of the given numbers is divisible; it is found by listing divisors or by prime factorisation — taking the primes common to all factorisations, each with the smallest exponent, and multiplying them; numbers whose GCD is 1 are called coprime.
## steps
1. Factorise each number into primes.
2. Underline the primes that appear in every factorisation.
3. For each, choose the smallest exponent.
4. Multiply them — this is the GCD.
5. Check: divide each number by the GCD; the quotients must be coprime.
## examples
- GCD(12, 18) = 6.
- GCD(48, 36) = 12.
- GCD(60, 90) = 30 (60 = 2² · 3 · 5, 90 = 2 · 3² · 5).
- GCD(8, 15) = 1 — coprime.
- GCD(35, 7) = 7.
## applications
The GCD is used to divide things into the largest equal groups (gift bags, teams, rows of plants), to cut materials into the biggest equal squares without waste, and to **simplify fractions**: 36/48 = 3/4 after dividing by GCD = 12.
## formulas
$$ GCD(a, b) = product of common primes with smaller exponents || method
$$ 48 = 2⁴ · 3; 36 = 2² · 3² → GCD = 2² · 3 = 12 || example
$$ GCD(a, b) = 1 ⇔ a and b are coprime || coprime
## diagram
<figure><svg viewBox="0 0 540 280" role="img" aria-label="Venn diagram of prime factors of 48 and 36; the common part 2, 2, 3 gives the GCD 12" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">GCD with prime factors</text><circle cx="220" cy="130" r="92" fill="#5dade2" fill-opacity="0.12" stroke="#5dade2" stroke-width="2"/><circle cx="320" cy="130" r="92" fill="#c8b07e" fill-opacity="0.12" stroke="#c8b07e" stroke-width="2"/><path d="M270 53 A92 92 0 0 1 270 207 A92 92 0 0 1 270 53z" fill="#7bbf6a" fill-opacity="0.35"/><text x="72" y="74" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="14">48 = 2⁴ · 3</text><text x="468" y="74" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="14">36 = 2² · 3²</text><text x="180" y="115" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="20">2</text><text x="180" y="155" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="20">2</text><text x="260" y="105" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="20">2</text><text x="280" y="135" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="20">2</text><text x="260" y="165" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="20">3</text><text x="360" y="130" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="20">3</text><text x="270" y="244" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="16">GCD(48, 36) = 2 · 2 · 3 = 12</text><text x="270" y="266" text-anchor="middle" fill="#e8e2d4" font-size="11.5">take common primes with the smaller powers</text></svg><figcaption>The GCD is the product of the prime factors the numbers share: GCD(48, 36) = 2² · 3 = 12.</figcaption></figure>
## mistakes
- Taking the larger exponents (that gives the LCM, not the GCD).
- Including primes that are in only one number.
- Thinking coprime numbers must be prime: 8 and 15 are coprime but not prime.
- Forgetting 1 is a common divisor of any numbers.
- Factorising incorrectly — always check by multiplying back.
## memorize
- GCD — greatest common divisor.
- Common primes, smaller exponents.
- GCD = 1 → coprime.
- a ⋮ b → GCD = b.
- Neighbours are coprime.
## connections
This lesson uses **Prime and composite numbers** and **Divisibility rules for 2, 3, 5, 9, 10**. Next comes **Least common multiple**, which uses the same factorisations. The GCD is the key to **Equivalent fractions and simplifying**.
## advanced
**Euclid's algorithm.** For large numbers there is a faster way: GCD(a, b) = GCD(b, remainder of a : b). GCD(252, 105): 252 = 2 · 105 + 42 → GCD(105, 42); 105 = 2 · 42 + 21 → GCD(42, 21) = 21. This algorithm is over 2 000 years old and is still used in computers.

**GCD of three numbers.** Take primes common to all three: GCD(12, 18, 30) = 2 · 3 = 6.
## summary
A common divisor of several numbers divides each of them; the largest is the greatest common divisor (GCD). Find it by listing divisors or, better, by prime factorisation: take the primes common to all numbers, each with the smallest exponent, and multiply: GCD(48, 36) = 2² · 3 = 12. If the GCD is 1, the numbers are coprime. The GCD helps to split things into the largest equal groups and to simplify fractions.
## revision
- Common divisors.
- Listing method.
- Factorisation method.
- Coprime numbers.
## practice
Find GCD(24, 36). :: **12.**
Find GCD(45, 60). :: **15 (45 = 3² · 5, 60 = 2² · 3 · 5).**
Are 14 and 25 coprime? :: **Yes, GCD = 1.**
Find GCD(16, 64). :: **16 — because 64 is divisible by 16.**
## mcq
Common divisors of 12 and 18 are… | 1, 2, 3, 4, 6 | *1, 2, 3, 6 | 2, 3 | 6, 12, 18 || Common.
GCD(20, 30) = | 5 | *10 | 60 | 2 || GCD.
Coprime numbers have GCD equal to… | 0 | *1 | 2 | themselves || Coprime.
GCD(7, 21) = | 3 | *7 | 21 | 1 || Divisible.
## written
48 pencils and 60 pens are packed into identical sets with nothing left. What is the largest number of sets, and what is in each? :: **GCD(48, 60) = 12 sets; each has 4 pencils and 5 pens.**
Find GCD(84, 126) by prime factorisation. :: **84 = 2² · 3 · 7, 126 = 2 · 3² · 7; GCD = 2 · 3 · 7 = 42.**
## assessment
In the factorisation method, for the GCD we take… | all primes | *common primes with smaller exponents | common primes with larger exponents | only the number 2 || Method.
GCD(18, 27) = | 3 | *9 | 54 | 27 || GCD.
Which pair is coprime? | 6 and 9 | *9 and 10 | 12 and 15 | 4 and 6 || Coprime.
GCD(100, 75) = | 5 | *25 | 50 | 15 || GCD.
GCD(a, b) where a is divisible by b equals… | a | *b | 1 | a · b || Rule.
GCD(12, 18, 30) = | 3 | *6 | 2 | 12 || Three numbers.
## sources
- Azerbaijan Ministry of Science and Education — Mathematics textbook, Grade 5.
- Encyclopaedia Britannica — «Greatest common divisor», «Euclidean algorithm».
- Khan Academy — «Greatest common factor».
