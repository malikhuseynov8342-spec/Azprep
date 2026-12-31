@title Algorithms complexity
@level Grade 11 · Informatics · Computer science and AI
## intro
Imagine you need to find one name in a list of a million students. If you check the names one by one, you may need a million steps. If the list is sorted and you use binary search, you need only about 20. Both programs give the same answer, but one is fifty thousand times faster. As data grows — millions of users, billions of web pages — the choice of algorithm becomes more important than the speed of the computer. **Algorithm complexity** measures how the time and memory an algorithm needs grow as the input grows, and **Big O notation** is the language programmers use to describe it. In this lesson you will learn why we measure efficiency, what Big O means, the common complexity classes, how to analyse code, how searching and sorting algorithms compare, and what space complexity and intractable problems are.
## objectives
- Explain why the efficiency of algorithms is measured by counting operations.
- Use Big O notation to describe the growth of running time.
- Recognise the common complexity classes from O(1) to O(n!).
- Determine the complexity of simple code with loops.
- Compare searching and sorting algorithms and explain space complexity.
## explanation
**1. Why we measure efficiency.** The same task can often be solved by very different algorithms. Measuring their speed in seconds is not reliable, because it depends on the computer, the programming language and other programs running. Instead, computer scientists count the number of **basic operations** — comparisons, assignments, arithmetic — as a function of the **input size n**. For example, finding the largest number in a list of n numbers needs about n comparisons. What matters most is how this number **grows** when n becomes large: an algorithm that is slightly slower for 10 elements may be thousands of times faster for a million. We also measure how much **memory** an algorithm needs.

**2. Big O notation.** **Big O** describes the **upper bound** of the growth rate of an algorithm’s running time for large n. We keep only the **fastest-growing term** and **ignore constant factors**: if an algorithm performs 3n² + 5n + 2 operations, its complexity is **O(n²)**, because for large n the n² term dominates. *O(n)* means that the time grows in proportion to n: doubling the input doubles the time. We usually analyse the **worst case** — the input that makes the algorithm work longest — because it gives a guarantee. Sometimes the **best case** and the **average case** are also considered: linear search finds an element in one step in the best case, but needs n steps in the worst case.

**3. Common complexity classes.** **O(1)** — **constant** time, independent of n: accessing an element of an array by its index. **O(log n)** — **logarithmic**: each step halves the problem, as in **binary search**; for a million elements, about 20 steps. **O(n)** — **linear**: looking at every element once, as in **linear search** or summing a list. **O(n log n)** — the best possible for general sorting by comparison, as in **merge sort**. **O(n²)** — **quadratic**: comparing every pair, as in **bubble sort** or two nested loops. **O(2ⁿ)** — **exponential**: checking all subsets. **O(n!)** — **factorial**: checking all orders, as in brute-force solutions of the travelling salesman problem. Exponential and factorial algorithms become impossible even for n of a few dozen.

**4. Analysing code.** A few simple rules help to find the complexity of code. A **single loop** that runs n times, with constant work inside, is **O(n)**. **Two nested loops**, each running n times, are **O(n²)**; three nested loops are O(n³). A loop in which the variable is **halved or doubled** each time — *while n > 1: n = n // 2* — is **O(log n)**. Code blocks that follow **one after another** are added, and the largest term remains: O(n) + O(n²) = O(n²). A function call inside a loop multiplies the complexities. Simple **recursion** can be dangerous: the naive recursive Fibonacci function calls itself twice for each number and has exponential complexity, while a loop or memoisation computes it in O(n).

**5. Comparing searching and sorting.** **Linear search** works on any list and is O(n); **binary search** is O(log n) but requires a **sorted** list. For one million elements that means up to 1,000,000 comparisons against about 20. Simple sorting algorithms — **bubble sort**, **selection sort** and **insertion sort** — are **O(n²)**. **Merge sort** divides the list into halves, sorts them recursively and merges them, always in **O(n log n)**. **Quicksort** is O(n log n) on average but O(n²) in the worst case, though in practice it is very fast. For n = 1,000,000, n² is 10¹² operations, while n log n is about 2 × 10⁷ — the difference between hours and a fraction of a second. Built-in sorting in Python uses an O(n log n) algorithm.

**6. Space complexity and hard problems.** **Space complexity** measures how much extra memory an algorithm uses as n grows. Merge sort needs O(n) extra memory, while bubble sort needs O(1). Often there is a **time–memory trade-off**: a **hash table**, such as a Python dictionary, uses extra memory but finds elements in O(1) on average, and **memoisation** stores results to avoid repeated work. Some problems have no known fast algorithm: for many scheduling, routing and puzzle problems the best known methods are exponential. Whether every problem whose solution can be **checked** quickly can also be **solved** quickly is the famous **P versus NP** question, one of the Millennium Prize Problems, with a reward of one million dollars.
## concepts
- Efficiency is measured by counting basic operations as a function of input size n.
- Big O: the growth rate for large n; keep the largest term, ignore constants.
- Classes: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ), O(n!).
- Code: one loop — O(n); nested loops — O(n²); halving loop — O(log n).
- Binary search O(log n) needs sorted data; merge sort O(n log n); bubble sort O(n²).
- Space complexity, time–memory trade-off, hard problems, P versus NP.
## terms
Complexity (mürəkkəblik) :: a measure of how the time or memory needed by an algorithm grows with the size of the input.
Big O notation (Böyük O işarəsi) :: a notation that describes the upper bound of the growth rate of an algorithm’s resources for large inputs.
Input size (giriş ölçüsü) :: the amount of data an algorithm processes, usually written n.
Worst case (ən pis hal) :: the input for which an algorithm performs the largest number of operations.
Logarithmic time (loqarifmik vaxt) :: complexity O(log n), in which each step reduces the problem by a constant factor.
Space complexity (yaddaş mürəkkəbliyi) :: a measure of how much extra memory an algorithm needs as the input grows.
## definitions
Time complexity :: a characteristic of an algorithm that shows how the number of basic operations it performs grows as a function of the input size n, usually expressed in Big O notation by keeping the fastest-growing term and ignoring constant factors.
## steps
1. Decide what n is — the size of the input.
2. Find the basic operation that is repeated most.
3. Count how many times loops run, including nested loops.
4. Add the costs of sequential parts and multiply for nested parts.
5. Keep the fastest-growing term and drop constants.
6. Write the result in Big O notation and compare it with alternatives.
## examples
- Getting *a[5]* from an array — **O(1)**.
- Binary search in a sorted list of 1,000,000 names — **O(log n)**, about 20 steps.
- Finding the maximum in a list — **O(n)**.
- Merge sort of a list — **O(n log n)**.
- Checking every pair of students for the same birthday with two nested loops — **O(n²)**.
## applications
Understanding complexity helps programmers write software that works quickly with large data: search engines, navigation apps, banking systems and social networks all depend on efficient algorithms. In programming olympiads and job interviews, analysing complexity is a basic skill — a correct but slow solution often fails. It also explains why some tasks, such as breaking strong encryption, are practically impossible, which keeps online data secure.
## formulas
$$ 3n² + 5n + 2 → O(n²) || keep the largest term, drop constants
$$ O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!) || order of growth
$$ one loop = O(n); nested loops = O(n²); halving loop = O(log n) || analysing code
$$ log₂ 1,000,000 ≈ 20 || binary search steps
$$ n = 10⁶: n² = 10¹², n log n ≈ 2 × 10⁷ || why sorting algorithms matter
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Big O: growth of running time; as n increases; constants ignored. Fast: O of 1, constant; O of log n, binary search; O of n, linear search. Medium: O of n log n; merge sort; quicksort on average. Slow: O of n squared; bubble sort; nested loops. Very slow: O of 2 to the n; O of n factorial; brute force. Memory: space complexity; time and memory trade-off; hash tables." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Algorithms complexity</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Big O</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">growth of time</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">as n increases</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">constants ignored</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Fast</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">O(1) constant</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">O(log n) binary</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">O(n) linear</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Medium</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">O(n log n)</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">merge sort</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">quicksort (average)</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Slow</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">O(n²)</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">bubble sort</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">nested loops</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Very slow</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">O(2ⁿ)</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">O(n!)</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">brute force</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Memory</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">space complexity</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">time–memory trade-off</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">hash tables</text></svg><figcaption>Big O notation describes how the running time or memory of an algorithm grows with the size of the input; algorithms with O(log n) or O(n log n) scale well, while O(n²), O(2ⁿ) and O(n!) quickly become too slow.</figcaption></figure>
## mistakes
- Thinking O(2n) and O(n) are different classes; constants are ignored, so both are O(n).
- Using binary search on an unsorted list; it works only on sorted data.
- Thinking a faster computer makes the choice of algorithm unimportant; for large n, the growth rate decides.
- Thinking two loops always mean O(n²); two loops one after another are O(n), only nested loops give O(n²).
- Confusing the best case with the worst case when stating complexity.
## memorize
- Big O = growth rate for large n.
- Binary search O(log n); linear search O(n).
- Merge sort O(n log n); bubble sort O(n²).
- Nested loops multiply; sequential blocks add.
- Exponential O(2ⁿ) is impractical for large n.
## connections
This lesson builds on **Searching and sorting algorithms**, **Python: strings and lists**, **Python: dictionaries and files** and **Boolean logic**.
## advanced
**Logarithms in algorithms.** The logarithm answers the question “how many times can we halve n until we reach 1?” — for n = 1,024 the answer is 10, because 2¹⁰ = 1,024. That is why algorithms that halve the problem, such as binary search, or that build balanced trees, have logarithmic factors. In Big O the base of the logarithm does not matter, because logarithms with different bases differ only by a constant factor.

**Amortised complexity.** Some operations are usually fast but occasionally slow. Adding an element to the end of a Python list is O(1) on average, even though sometimes the list must be copied to a larger block of memory, which takes O(n). Spread over many operations, the average cost per operation remains constant — this is called **amortised** complexity.
## summary
The efficiency of an algorithm is measured by how the number of basic operations and the memory it needs grow with the input size n. Big O notation describes this growth for large n, keeping only the fastest-growing term and ignoring constants, and usually refers to the worst case. The common classes, from fastest to slowest, are O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ) and O(n!). A single loop is O(n), nested loops are O(n²), and a loop that halves the problem is O(log n). Binary search, which needs sorted data, is O(log n), compared with O(n) for linear search, and merge sort is O(n log n), compared with O(n²) for bubble sort. Space complexity measures memory use, there is often a trade-off between time and memory, and some problems have no known fast algorithm, as the P versus NP question shows.
## revision
- Why we measure efficiency.
- Big O notation.
- Common complexity classes.
- Analysing code.
- Comparing searching and sorting.
- Space complexity and hard problems.
## practice
Simplify to Big O: *4n³ + 10n² + 7* :: **O(n³)**
What is the complexity of two nested loops, each running n times? :: **O(n²)**
About how many steps does binary search need for 1,000,000 sorted elements? :: **About 20.**
Which sorting algorithm is always O(n log n): bubble sort or merge sort? :: **Merge sort.**
## mcq
Accessing an array element by its index is… | O(n) | *O(1) | O(log n) | O(n²) || Constant time.
Binary search has complexity… | O(n) | *O(log n) | O(n²) | O(1) || Halving the problem.
The complexity of 5n² + 3n + 100 is… | O(5n²) | *O(n²) | O(n) | O(100) || Ignore constants.
Bubble sort in the worst case is… | O(n log n) | *O(n²) | O(n) | O(log n) || Simple sorting.
## written
Determine the complexity of this code and explain: *for i in range(n): for j in range(n): print(i, j)* :: **The outer loop runs n times, and for each of its iterations the inner loop also runs n times, so print is called n × n = n² times. The work inside is constant, so the complexity is O(n²).**
Explain why binary search is much faster than linear search for large lists, and what its condition is. :: **Linear search checks the elements one by one, so in the worst case it needs n comparisons — O(n). Binary search compares the target with the middle element and discards half of the list each time, so it needs only about log₂ n comparisons — O(log n); for a million elements that is about 20 instead of a million. Its condition is that the list must be sorted.**
## assessment
What does n usually mean in complexity analysis? | the number of programmers | *the size of the input | the speed of the processor | the number of lines of code || Basics.
Which class grows fastest? | O(n²) | *O(2ⁿ) | O(n log n) | O(n) || Order of growth.
A loop in which n is halved each time has complexity… | O(n) | *O(log n) | O(n²) | O(1) || Analysing code.
The best general comparison-based sorting has complexity… | O(n²) | *O(n log n) | O(n) | O(log n) || Sorting.
A Python dictionary finds an element on average in… | O(n) | *O(1) | O(n²) | O(log n) || Hash tables.
Which famous open question asks whether problems that are easy to check are also easy to solve? | the halting problem | *P versus NP | Fermat’s Last Theorem | the four-colour problem || Hard problems.
## sources
- Ministry of Science and Education of Azerbaijan — Informatics textbook, Grade 11.
- Thomas H. Cormen et al. — Introduction to Algorithms, 4th edition (MIT Press, 2022).
- Khan Academy — Asymptotic notation (khanacademy.org).
