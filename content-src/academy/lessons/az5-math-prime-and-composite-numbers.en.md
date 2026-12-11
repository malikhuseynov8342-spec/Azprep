@title Prime and composite numbers
@level Grade 5 · Mathematics · Divisibility
## intro
Every natural number greater than 1 is either a "building block" or is built from such blocks. The blocks are **prime numbers**: 2, 3, 5, 7, 11, … — they cannot be split into smaller factors. All other numbers are **composite**: 60 = 2 · 2 · 3 · 5. In this lesson you will learn to recognise primes, find them with the ancient "sieve" and break numbers into prime factors.
## objectives
- Define prime and composite numbers.
- Explain why 1 is neither prime nor composite.
- Find all primes up to 50 with the sieve of Eratosthenes.
- Factorise a number into primes with a factor tree.
- Write a factorisation using powers.
## explanation
**1. Divisors.** Every natural number *n* > 1 has at least two divisors: 1 and *n* itself.

**2. Prime number.** A **prime number** (*sadə ədəd*) has **exactly two** divisors: 1 and itself. Examples: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.

**3. Composite number.** A **composite number** (*mürəkkəb ədəd*) has **more than two** divisors. Example: 12 has divisors 1, 2, 3, 4, 6, 12.

**4. The number 1** has only one divisor, so it is **neither prime nor composite**.

**5. Interesting facts.**
- **2** is the only **even** prime; all other even numbers are divisible by 2, so they are composite.
- There are **15 primes up to 50**: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.
- There are **infinitely many** primes (proved by Euclid about 2 300 years ago).

**6. Sieve of Eratosthenes.** Write the numbers 2 to 50. Circle 2 and cross out all other multiples of 2. Circle the next uncrossed number, 3, and cross out its multiples. Repeat with 5 and 7. All circled and uncrossed numbers are prime.

**7. Prime factorisation.** Every composite number can be written as a **product of primes** in only one way (ignoring order). Use a **factor tree**: 60 → 6 · 10 → 2 · 3 · 2 · 5. With powers: **60 = 2² · 3 · 5**. Or divide step by step by the smallest prime: 60 : 2 = 30, 30 : 2 = 15, 15 : 3 = 5, 5 : 5 = 1.
## concepts
- Prime: exactly two divisors.
- Composite: more than two divisors.
- 1 is neither.
- 2 is the only even prime.
- Every composite number = product of primes.
## terms
Prime number (sadə ədəd) :: a natural number with exactly two divisors: 1 and itself.
Composite number (mürəkkəb ədəd) :: a natural number with more than two divisors.
Prime factor (sadə vuruq) :: a prime number that divides a given number.
Prime factorisation (sadə vuruqlara ayırma) :: writing a number as a product of primes: 60 = 2² · 3 · 5.
Factor tree :: a diagram that splits a number into factors until all are prime.
Sieve of Eratosthenes (Eratosfen ələyi) :: a method of finding primes by crossing out multiples.
## definitions
Prime and composite numbers :: a natural number greater than 1 is prime if it has exactly two divisors (1 and itself) and composite if it has more than two; 1 is neither; every composite number can be written uniquely as a product of prime factors (prime factorisation), found with a factor tree or by repeated division by primes.
## steps
1. Check divisibility by 2, 3, 5 using the rules.
2. Try 7, 11, 13 … while the divisor squared is not greater than the number.
3. If no divisor is found, the number is prime.
4. To factorise, divide by the smallest prime again and again.
5. Write the result as a product with powers.
## examples
- 29 — prime (not divisible by 2, 3, 5; 7² = 49 > 29).
- 51 = 3 · 17 — composite (digit sum 6).
- 91 = 7 · 13 — composite (a tricky one!).
- 72 = 2³ · 3².
- 100 = 2² · 5².
## applications
Primes are the "atoms" of numbers. Factorisation helps to find the GCD and LCM, simplify fractions and add fractions with different denominators. Very large primes are used in **internet security**: encrypting bank cards and messages relies on the fact that multiplying two huge primes is easy, but finding them from the product is extremely hard.
## formulas
$$ prime: divisors = {1, n}; composite: more than 2 divisors || definitions
$$ 60 = 2² · 3 · 5 || prime factorisation
$$ test divisors p while p · p ≤ n || checking primality
## diagram
<figure><svg viewBox="0 0 540 250" role="img" aria-label="Sieve of numbers 1 to 50 with the 15 primes highlighted, and a factor tree of 60 equal to 2 squared times 3 times 5" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Prime numbers and factor trees</text><rect x="17" y="41" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#a9a294"/><text x="29.5" y="57.5" text-anchor="middle" fill="#a9a294" font-weight="normal">1</text><rect x="44" y="41" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="56.5" y="57.5" text-anchor="middle" fill="#1a2430" font-weight="bold">2</text><rect x="71" y="41" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="83.5" y="57.5" text-anchor="middle" fill="#1a2430" font-weight="bold">3</text><rect x="98" y="41" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="110.5" y="57.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">4</text><rect x="125" y="41" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="137.5" y="57.5" text-anchor="middle" fill="#1a2430" font-weight="bold">5</text><rect x="152" y="41" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="164.5" y="57.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">6</text><rect x="179" y="41" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="191.5" y="57.5" text-anchor="middle" fill="#1a2430" font-weight="bold">7</text><rect x="206" y="41" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="218.5" y="57.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">8</text><rect x="233" y="41" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="245.5" y="57.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">9</text><rect x="260" y="41" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="272.5" y="57.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">10</text><rect x="17" y="68" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="29.5" y="84.5" text-anchor="middle" fill="#1a2430" font-weight="bold">11</text><rect x="44" y="68" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="56.5" y="84.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">12</text><rect x="71" y="68" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="83.5" y="84.5" text-anchor="middle" fill="#1a2430" font-weight="bold">13</text><rect x="98" y="68" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="110.5" y="84.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">14</text><rect x="125" y="68" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="137.5" y="84.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">15</text><rect x="152" y="68" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="164.5" y="84.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">16</text><rect x="179" y="68" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="191.5" y="84.5" text-anchor="middle" fill="#1a2430" font-weight="bold">17</text><rect x="206" y="68" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="218.5" y="84.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">18</text><rect x="233" y="68" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="245.5" y="84.5" text-anchor="middle" fill="#1a2430" font-weight="bold">19</text><rect x="260" y="68" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="272.5" y="84.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">20</text><rect x="17" y="95" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="29.5" y="111.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">21</text><rect x="44" y="95" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="56.5" y="111.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">22</text><rect x="71" y="95" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="83.5" y="111.5" text-anchor="middle" fill="#1a2430" font-weight="bold">23</text><rect x="98" y="95" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="110.5" y="111.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">24</text><rect x="125" y="95" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="137.5" y="111.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">25</text><rect x="152" y="95" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="164.5" y="111.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">26</text><rect x="179" y="95" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="191.5" y="111.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">27</text><rect x="206" y="95" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="218.5" y="111.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">28</text><rect x="233" y="95" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="245.5" y="111.5" text-anchor="middle" fill="#1a2430" font-weight="bold">29</text><rect x="260" y="95" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="272.5" y="111.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">30</text><rect x="17" y="122" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="29.5" y="138.5" text-anchor="middle" fill="#1a2430" font-weight="bold">31</text><rect x="44" y="122" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="56.5" y="138.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">32</text><rect x="71" y="122" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="83.5" y="138.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">33</text><rect x="98" y="122" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="110.5" y="138.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">34</text><rect x="125" y="122" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="137.5" y="138.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">35</text><rect x="152" y="122" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="164.5" y="138.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">36</text><rect x="179" y="122" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="191.5" y="138.5" text-anchor="middle" fill="#1a2430" font-weight="bold">37</text><rect x="206" y="122" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="218.5" y="138.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">38</text><rect x="233" y="122" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="245.5" y="138.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">39</text><rect x="260" y="122" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="272.5" y="138.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">40</text><rect x="17" y="149" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="29.5" y="165.5" text-anchor="middle" fill="#1a2430" font-weight="bold">41</text><rect x="44" y="149" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="56.5" y="165.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">42</text><rect x="71" y="149" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="83.5" y="165.5" text-anchor="middle" fill="#1a2430" font-weight="bold">43</text><rect x="98" y="149" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="110.5" y="165.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">44</text><rect x="125" y="149" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="137.5" y="165.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">45</text><rect x="152" y="149" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="164.5" y="165.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">46</text><rect x="179" y="149" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="191.5" y="165.5" text-anchor="middle" fill="#1a2430" font-weight="bold">47</text><rect x="206" y="149" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="218.5" y="165.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">48</text><rect x="233" y="149" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="245.5" y="165.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">49</text><rect x="260" y="149" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="272.5" y="165.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">50</text><rect x="16" y="186" width="14" height="14" rx="3" fill="#c8b07e"/><text x="36" y="197" fill="#e8e2d4" font-size="11.5">prime</text><rect x="156" y="186" width="14" height="14" rx="3" fill="#1a2430" stroke="#33414f"/><text x="176" y="197" fill="#e8e2d4" font-size="11.5">composite</text><text x="16" y="220" fill="#a9a294" font-size="11">1 is neither prime nor composite</text><text x="16" y="238" fill="#a9a294" font-size="11">15 primes up to 50; 2 is the only even prime</text><line x1="420" y1="60" x2="372" y2="108" stroke="#a9a294"/><line x1="420" y1="60" x2="468" y2="108" stroke="#a9a294"/><line x1="372" y1="108" x2="340" y2="156" stroke="#a9a294"/><line x1="372" y1="108" x2="400" y2="156" stroke="#a9a294"/><line x1="468" y1="108" x2="440" y2="156" stroke="#a9a294"/><line x1="468" y1="108" x2="500" y2="156" stroke="#a9a294"/><circle cx="420" cy="60" r="16" fill="#5dade2" fill-opacity="0.2" stroke="#5dade2"/><text x="420" y="65" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">60</text><circle cx="372" cy="108" r="16" fill="#5dade2" fill-opacity="0.2" stroke="#5dade2"/><text x="372" y="113" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">6</text><circle cx="468" cy="108" r="16" fill="#5dade2" fill-opacity="0.2" stroke="#5dade2"/><text x="468" y="113" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">10</text><circle cx="340" cy="156" r="16" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="340" y="161" text-anchor="middle" fill="#1a2430" font-weight="bold" font-size="13">2</text><circle cx="400" cy="156" r="16" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="400" y="161" text-anchor="middle" fill="#1a2430" font-weight="bold" font-size="13">3</text><circle cx="440" cy="156" r="16" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="440" y="161" text-anchor="middle" fill="#1a2430" font-weight="bold" font-size="13">2</text><circle cx="500" cy="156" r="16" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="500" y="161" text-anchor="middle" fill="#1a2430" font-weight="bold" font-size="13">5</text><text x="420" y="204" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="15">60 = 2² · 3 · 5</text><text x="420" y="224" text-anchor="middle" fill="#a9a294" font-size="11">factor tree: split until all leaves are prime</text></svg><figcaption>Primes up to 50 (sieve of Eratosthenes) and the prime factorisation of 60 by a factor tree.</figcaption></figure>
## mistakes
- Calling 1 a prime number.
- Thinking all odd numbers are prime: 9, 15, 21, 91 are composite.
- Thinking 2 is composite because it is even.
- Stopping the factor tree before all leaves are prime: 60 = 4 · 15 is not finished.
- Forgetting repeated factors: 72 = 2³ · 3², not 2 · 3.
## memorize
- Prime: exactly 2 divisors.
- 1 — neither prime nor composite.
- 2 — the only even prime.
- Primes to 50: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.
- Factor until all factors are prime.
## connections
This lesson uses **Divisibility rules for 2, 3, 5, 9, 10** and **Powers with natural exponent**. Prime factorisation is the main tool for the next lessons: **Greatest common divisor** and **Least common multiple**, and later for **Equivalent fractions and simplifying**.
## advanced
**Twin primes.** Pairs of primes differing by 2: (3, 5), (5, 7), (11, 13), (17, 19), (29, 31), (41, 43). Nobody knows yet whether there are infinitely many — it is an unsolved problem.

**Goldbach's conjecture.** Every even number greater than 2 seems to be a sum of two primes: 10 = 3 + 7, 28 = 5 + 23. It has been checked for enormous numbers but never proved.
## summary
A natural number greater than 1 is prime if it has exactly two divisors — 1 and itself — and composite if it has more. The number 1 is neither. 2 is the only even prime; there are 15 primes up to 50 and infinitely many in total. The sieve of Eratosthenes finds primes by crossing out multiples. Every composite number is a product of primes in a unique way, found with a factor tree: 60 = 2² · 3 · 5.
## revision
- Prime and composite.
- The number 1.
- Sieve of Eratosthenes.
- Prime factorisation.
## practice
Is 37 prime? :: **Yes — divisible only by 1 and 37.**
Is 57 prime? :: **No: 57 = 3 · 19 (digit sum 12).**
Factorise 84. :: **84 = 2² · 3 · 7.**
How many primes are there between 1 and 20? :: **8: 2, 3, 5, 7, 11, 13, 17, 19.**
## mcq
A prime number has… | one divisor | *exactly two divisors | three divisors | no divisors || Definition.
Which number is prime? | 21 | *23 | 25 | 27 || Prime.
1 is… | prime | *neither prime nor composite | composite | even prime || One.
36 = | 2 · 3² | *2² · 3² | 2³ · 3 | 6² · 1 only || Factorisation.
## written
Factorise 90 with a factor tree and write the result with powers. :: **90 → 9 · 10 → 3 · 3 · 2 · 5; 90 = 2 · 3² · 5.**
Explain why every even number greater than 2 is composite. :: **It is divisible by 1, by itself and by 2 — that is more than two divisors.**
## assessment
The only even prime is… | 4 | *2 | 0 | 6 || Two.
Which number is composite? | 13 | *91 | 31 | 97 || 7 · 13.
How many divisors does 12 have? | 4 | *6 | 5 | 3 || 1, 2, 3, 4, 6, 12.
2³ · 5 = | 30 | *40 | 15 | 80 || Product.
The sieve of Eratosthenes crosses out… | primes | *multiples | odd numbers | squares || Sieve.
Who proved there are infinitely many primes? | Pythagoras | *Euclid | Newton | al-Khwarizmi || History.
## sources
- Azerbaijan Ministry of Science and Education — Mathematics textbook, Grade 5.
- Encyclopaedia Britannica — «Prime number», «Sieve of Eratosthenes».
- MacTutor History of Mathematics — «Euclid of Alexandria».
