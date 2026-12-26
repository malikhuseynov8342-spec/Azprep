@title Classical probability
@level Grade 9 · Mathematics · Statistics and probability
## intro
Before a football match the referee tosses a coin. Is it fair? What are the chances of rolling a six on a die, or of drawing your own name in a class lottery? **Probability** measures how likely an event is, with a number from 0 to 1. Its oldest and simplest form, the **classical probability**, was developed in the 17th century by Pascal and Fermat while solving gamblers' questions. Today it is used in insurance, medicine, weather forecasts and games. In this lesson you will learn the basic terms, the formula P = m/n and how to count outcomes carefully.
## objectives
- Explain the terms experiment, outcome and event.
- Recognise equally likely outcomes.
- Compute P(A) = m/n.
- Use the properties 0 ≤ P ≤ 1 and P(not A) = 1 − P(A).
- List outcomes of two-step experiments in a table.
## explanation
**1. Experiment and outcomes.** A **random experiment** is an action whose result cannot be predicted exactly: tossing a coin, rolling a die, drawing a card. Each possible result is an **outcome**. A die has **6** outcomes: 1, 2, 3, 4, 5, 6. In the classical model all outcomes must be **equally likely** — a fair coin, a fair die, well-mixed cards.

**2. Events.** An **event** is a set of outcomes. "An even number" = {2, 4, 6}; "a number greater than 4" = {5, 6}. Outcomes in the event are **favourable** to it. An event that always happens is **certain** ("a number ≤ 6"), one that never happens is **impossible** ("a 7").

**3. The formula.** **P(A) = m/n**, where n is the number of all equally likely outcomes and m the number favourable to A. Even number on a die: m = 3, n = 6, **P = 1/2**. A bag has 5 red and 3 blue balls: P(red) = **5/8**.

**4. Properties.** Since 0 ≤ m ≤ n, **0 ≤ P(A) ≤ 1**: P = 0 for an impossible event, P = 1 for a certain one. Probabilities are written as fractions, decimals or percentages: 1/4 = 0.25 = 25 %.

**5. The complement.** The event **not A** happens exactly when A does not. **P(not A) = 1 − P(A)**. P(not a six) = 1 − 1/6 = **5/6**. This is often easier than counting directly: P(at least one head in two tosses) = 1 − P(no heads) = 1 − 1/4 = 3/4.

**6. Two-step experiments.** List all outcomes systematically. **Two coins**: HH, HT, TH, TT — **4** outcomes (HT and TH are different!), so P(two heads) = 1/4 and P(exactly one head) = 2/4 = 1/2. **Two dice**: a 6 × 6 table gives **36** outcomes; the sum 7 appears 6 times, so P(sum = 7) = 6/36 = **1/6**.
## concepts
- Experiment, outcome, event.
- Outcomes must be equally likely.
- P(A) = m/n.
- 0 ≤ P(A) ≤ 1.
- P(not A) = 1 − P(A).
- Tables and lists for two-step experiments.
## terms
Random experiment (təsadüfi sınaq) :: an action with an unpredictable result.
Outcome (nəticə) :: one possible result of an experiment.
Event (hadisə) :: a set of outcomes.
Favourable outcome (əlverişli nəticə) :: an outcome belonging to the event.
Certain event (yəqin hadisə) :: an event with probability 1.
Impossible event (mümkün olmayan hadisə) :: an event with probability 0.
## definitions
Classical probability :: if an experiment has n equally likely outcomes and m of them are favourable to an event A, then the probability of A is P(A) = m/n; it lies between 0 (impossible event) and 1 (certain event), and the probability of the complementary event is P(not A) = 1 − P(A).
## steps
1. Describe the experiment.
2. List or count all outcomes n.
3. Check that they are equally likely.
4. Count favourable outcomes m.
5. Compute P = m/n and simplify.
6. Consider using the complement.
## examples
- Coin: P(heads) = 1/2.
- Die: P(number < 3) = 2/6 = 1/3.
- 10 tickets, 2 winning: P(win) = 1/5.
- Letter of "MATHEMATICS" chosen at random: P(M) = 2/11.
- Two dice: P(double) = 6/36 = 1/6.
## applications
Probability is used in insurance and banking, medical tests, weather forecasts, quality control in factories, games and sports analysis, genetics and computer simulations.
## formulas
$$ P(A) = m / n || classical probability
$$ P(not A) = 1 − P(A) ;  0 ≤ P(A) ≤ 1 || properties
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Experiment and outcomes: a die has 6 equally likely outcomes. Event: a set of outcomes, for example an even number. Formula: P of A equals favourable outcomes m over all outcomes n. Range: probability is from 0, impossible, to 1, certain. Complement: P of not A equals 1 minus P of A. Example: two coins, 4 outcomes; P of two heads is one quarter." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Classical probability</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Experiment</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">die: 1, 2, …, 6</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">n = 6 outcomes</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">equally likely</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Event</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">A = even number</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">{2, 4, 6}</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">m = 3</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Formula</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">P(A) = m / n</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">favourable / all</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">= 3/6 = 1/2</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Range</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">0 ≤ P ≤ 1</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">0: impossible</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">1: certain</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Complement</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">P(not A) = 1 − P(A)</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">not a 6</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">1 − 1/6 = 5/6</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Two coins</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">HH, HT, TH, TT</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">P(HH) = 1/4</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">P(one H) = 1/2</text></svg><figcaption>In the classical model all outcomes are equally likely and P(A) = m/n, the number of favourable outcomes divided by the number of all outcomes.</figcaption></figure>
## mistakes
- Counting HT and TH as one outcome.
- Using outcomes that are not equally likely (sums of two dice as 11 equal outcomes).
- Getting a probability greater than 1.
- Forgetting to simplify the fraction.
- Confusing "at least one" with "exactly one".
## memorize
- P = favourable / all.
- Equally likely outcomes.
- 0 ≤ P ≤ 1.
- P(not A) = 1 − P(A).
- Two dice: 36 outcomes.
## connections
This lesson builds on **Mean, median, mode** and **Ratio**, and is reviewed in **Statistics and probability review**.
## advanced
**Frequency and probability.** If a coin is tossed many times, the relative frequency of heads gets close to 1/2 — the law of large numbers.

**Geometric probability.** A point is thrown at random into a square of side 2 with a circle of radius 1 inside: P(inside the circle) = π/4.
## summary
A random experiment has outcomes that cannot be predicted exactly; an event is a set of outcomes. If all n outcomes are equally likely and m of them are favourable to event A, the classical probability is P(A) = m/n. It lies between 0 for an impossible event and 1 for a certain one. The probability of the complementary event is P(not A) = 1 − P(A), which often simplifies counting. For two-step experiments list all outcomes systematically: two coins give 4 outcomes, two dice give 36.
## revision
- Experiment and outcomes.
- Events.
- The formula.
- Properties.
- The complement.
- Two-step experiments.
## practice
A die is rolled. Find P(a multiple of 3). :: **{3, 6} → 2/6 = 1/3.**
A box has 4 white, 6 black and 10 red balls. Find P(not red). :: **10/20 = 1/2.**
Two coins are tossed. Find P(at least one tail). :: **1 − 1/4 = 3/4.**
Two dice are rolled. Find P(sum = 10). :: **(4,6), (5,5), (6,4) → 3/36 = 1/12.**
## mcq
P(an odd number on a die) = … | 1/6 | *1/2 | 1/3 | 2/3 || {1, 3, 5}.
A probability cannot be… | 0 | *1.2 | 1 | 0.5 || Range.
If P(A) = 0.3, then P(not A) = … | 0.3 | *0.7 | 1.3 | 0 || Complement.
How many outcomes do two dice have? | 12 | *36 | 11 | 6 || 6 × 6.
## written
The numbers 1 to 20 are written on cards. One card is drawn. Find the probability that the number is prime. :: **2, 3, 5, 7, 11, 13, 17, 19 → 8/20 = 2/5.**
Two dice are rolled. Find the probability that the sum is less than 5. :: **Sums 2, 3, 4: 1 + 2 + 3 = 6 outcomes → 6/36 = 1/6.**
## assessment
In the classical model the outcomes must be… | different | *equally likely | at least 10 | numbers || Condition.
An impossible event has probability… | 1 | *0 | 0.5 | −1 || Impossible.
P(A) = m/n; m is… | all outcomes | *favourable outcomes | experiments | events || Formula.
Three coins have … outcomes. | 6 | *8 | 3 | 9 || 2³.
P(certain event) = … | 0 | *1 | 0.5 | 100 || Certain.
A class of 25 has 15 girls. P(a random student is a boy) = … | 3/5 | *2/5 | 1/25 | 10/15 || 10/25.
## sources
- Azerbaijan Ministry of Science and Education — Algebra textbook, Grade 9.
- DİM — Programme of the 9-year final exam in mathematics (dim.gov.az).
- Khan Academy — Basic probability (khanacademy.org).
