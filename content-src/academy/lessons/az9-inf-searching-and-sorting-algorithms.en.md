@title Searching and sorting algorithms
@level Grade 9 · Informatics · Data and programming
## intro
Imagine looking for a word in a dictionary by reading every page from the beginning. It would take hours. Instead, you open the book in the middle, see whether your word comes before or after, and keep halving the search area — and you find it in seconds. That is the difference between two **algorithms**. Computers search and sort huge amounts of data every second — contacts in your phone, products in an online shop, results in a search engine. In this lesson you will learn the main searching and sorting algorithms, trace them step by step and compare how fast they are.
## objectives
- Describe and trace linear search and binary search.
- Explain why binary search needs a sorted list.
- Describe and trace bubble sort and selection sort.
- Explain the idea of merge sort.
- Compare algorithms by the number of steps (efficiency).
## explanation
**1. Linear search.** **Linear (sequential) search** checks the items **one by one** from the start until it finds the target or reaches the end. It works on **any** list, sorted or not. In the worst case it checks all **n** items. In Python: `def linear(lst, x):` → `for i in range(len(lst)):` → `if lst[i] == x: return i` → after the loop `return -1` (not found).

**2. Binary search.** **Binary search** works only on a **sorted** list. Look at the **middle** item: if it is the target, stop; if the target is smaller, continue in the **left half**; if larger, in the **right half**. Each step **halves** the search area. For 1000 items at most about **10** comparisons are needed (2 to the power 10 = 1024); for a million items about **20**. In code it uses two pointers: `low, high = 0, len(lst) - 1`, `mid = (low + high) // 2`, while `low <= high`.

**3. Bubble sort.** **Bubble sort** goes through the list comparing **neighbouring** pairs and **swapping** them if they are in the wrong order. After the first pass the **largest** element has “bubbled” to the end; the passes repeat until no swaps are needed. Example: [5, 2, 4, 1] → after pass 1: [2, 4, 1, 5] → after pass 2: [2, 1, 4, 5] → after pass 3: [1, 2, 4, 5]. It is simple but slow: about n² / 2 comparisons.

**4. Selection sort.** **Selection sort** finds the **smallest** element in the unsorted part and **swaps** it into the first position, then finds the smallest of the rest and puts it second, and so on. Example: [5, 2, 4, 1] → [1, 2, 4, 5] after swapping 1 and 5; then 2, 4, 5 are already in place. It also needs about n² / 2 comparisons but fewer swaps than bubble sort. **Insertion sort** — like sorting playing cards in your hand — inserts each new element into its correct place among the sorted ones.

**5. Merge sort.** **Merge sort** uses the idea **“divide and conquer”**: split the list into two halves, sort each half (by splitting again until single elements remain) and then **merge** the sorted halves by repeatedly taking the smaller front element. It needs about **n · log₂ n** steps — much faster than n² for big lists. Python’s built-in `sorted()` and `list.sort()` use an efficient algorithm called Timsort, based on merge sort and insertion sort.

**6. Efficiency.** Algorithms are compared by how the number of steps grows with the size **n** of the data — written in **Big O notation**. Linear search is **O(n)**, binary search **O(log n)**, bubble and selection sort **O(n²)**, merge sort **O(n log n)**. For n = 1000: linear search up to 1000 checks, binary search about 10; bubble sort about half a million comparisons, merge sort about 10 000. For small lists the difference is tiny; for millions of records it decides whether a program takes a second or a day.
## concepts
- Linear search: any list, up to n checks.
- Binary search: sorted list, halve each step, about log₂ n.
- Bubble sort: swap neighbours; largest to the end.
- Selection sort: choose the minimum, put it in place.
- Merge sort: divide, sort, merge; n log n.
- Big O: O(n), O(log n), O(n²), O(n log n).
## terms
Algorithm (alqoritm) :: a finite sequence of steps that solves a problem.
Linear search (xətti axtarış) :: checking items one by one until the target is found.
Binary search (ikili axtarış) :: searching a sorted list by repeatedly halving it.
Swap (yerdəyişmə) :: exchanging the positions of two elements.
Efficiency (səmərəlilik) :: how many steps or how much memory an algorithm needs.
Big O notation (Böyük O yazılışı) :: a way to describe how the number of steps grows with data size.
## definitions
Searching and sorting algorithms :: step-by-step methods for finding an element in a collection and for arranging elements in order; linear search checks every item and works on any list, binary search repeatedly halves a sorted list, bubble sort swaps neighbouring elements, selection sort repeatedly moves the smallest remaining element into place and merge sort divides the list and merges sorted halves, and their efficiency is compared by how the number of steps grows with the size of the data.
## steps
1. Decide whether the data is sorted.
2. For searching: use binary search if sorted, otherwise linear.
3. For sorting small lists: bubble, selection or insertion sort.
4. For large lists: merge sort or the built-in sort.
5. Trace the algorithm by hand on a small example.
6. Count the comparisons to estimate efficiency.
## examples
- Linear search for 7 in [3, 9, 7, 1]: checks 3, 9, 7 → found at index 2.
- Binary search for 23 in [2, 5, 8, 12, 16, 23, 38]: middle 12 → right half → middle 23 → found.
- Bubble sort pass on [4, 3, 1]: [3, 4, 1] → [3, 1, 4].
- Selection sort on [3, 1, 2]: swap 1 and 3 → [1, 3, 2] → swap 2 and 3 → [1, 2, 3].
- `sorted([5, 2, 9])` returns [2, 5, 9].
## applications
Searching and sorting are used in phone contacts, search engines, online shops (sort by price), spreadsheets, databases, GPS navigation and games; efficient algorithms save time, energy and money when working with big data.
## formulas
$$ binary search steps ≈ log₂ n || 1000 items → about 10 steps
$$ bubble sort comparisons ≈ n² / 2 || 1000 items → about 500 000
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Linear search: check one by one; any list; up to n steps. Binary search: sorted list only; halve each step; about log2 n steps. Bubble sort: compare neighbours; swap if wrong; largest bubbles to the end. Selection sort: find the minimum; put it first; repeat for the rest. Merge sort: split in halves; sort each; merge, n log n. Efficiency: count the steps; 1000 items, 1000 or 10 steps; Big O." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Searching and sorting algorithms</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Linear search</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">one by one</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">any list</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">up to n steps</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Binary search</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sorted list</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">halve each step</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">~log₂ n steps</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Bubble sort</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">compare neighbours</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">swap</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">largest to end</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Selection sort</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">find minimum</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">put it first</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">repeat</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Merge sort</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">split halves</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sort each</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">merge: n log n</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Efficiency</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">count steps</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1000: 1000 vs 10</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">Big O</text></svg><figcaption>Linear search checks every item, binary search halves a sorted list; bubble and selection sort are simple but slow, while merge sort is much faster on big lists.</figcaption></figure>
## mistakes
- Using binary search on an unsorted list.
- Forgetting that list indexes start at 0 when tracing.
- Stopping bubble sort after one pass.
- Thinking a faster computer makes the algorithm’s choice unimportant.
- Confusing selection sort (choose the minimum) with bubble sort (swap neighbours).
## memorize
- Linear — any list, n steps.
- Binary — sorted list, log n steps.
- Bubble — swap neighbours.
- Selection — pick the minimum.
- Merge — divide and conquer.
## connections
This lesson builds on **Python: strings and lists**, **Algorithms and flowcharts**, **Loops** and **Functions**.
## advanced
**Binary search in Python.** `def binary(lst, x):` → `low, high = 0, len(lst) - 1` → `while low <= high:` → `mid = (low + high) // 2` → `if lst[mid] == x: return mid` → `elif lst[mid] < x: low = mid + 1` → `else: high = mid - 1` → after the loop `return -1`.

**Stable sorting.** A sort is **stable** if equal elements keep their original order — important, for example, when sorting students by class after sorting them by name.
## summary
Searching and sorting algorithms are basic tools of computer science. Linear search checks items one by one, works on any list and may need n steps, while binary search works only on sorted lists, halving the search area each time, so it needs only about log₂ n steps — about 10 for 1000 items. Bubble sort repeatedly swaps neighbouring elements so that the largest moves to the end, and selection sort repeatedly picks the smallest remaining element and puts it in place; both need about n² / 2 comparisons. Merge sort divides the list, sorts the halves and merges them, needing about n log n steps. Big O notation compares how the number of steps grows, and the right choice matters greatly for large amounts of data.
## revision
- Linear search.
- Binary search.
- Bubble sort.
- Selection sort.
- Merge sort.
- Efficiency.
## practice
Why can’t binary search be used on [7, 2, 9, 4]? :: **The list is not sorted.**
How many checks does linear search make to find 9 in [3, 5, 9, 1]? :: **Three (3, 5, 9).**
Show [3, 1, 2] after one pass of bubble sort. :: **[1, 2, 3] (3↔1, then 3↔2).**
About how many steps does binary search need for 1 000 000 items? :: **About 20.**
## mcq
Binary search requires the list to be… | short | *sorted | numeric only | reversed || Binary search.
Bubble sort compares… | the first and last | *neighbouring elements | random pairs | only the minimum || Bubble sort.
Selection sort repeatedly finds the… | middle | *smallest remaining element | largest pair | last element || Selection sort.
Which is fastest for a big list? | bubble sort | *merge sort | selection sort | checking by hand || Efficiency.
## written
Trace binary search for 16 in [2, 5, 8, 12, 16, 23, 38, 56]. :: **low=0, high=7, mid=3 → 12 < 16 → low=4; mid=5 → 23 > 16 → high=4; mid=4 → 16 found at index 4.**
Explain why merge sort is faster than bubble sort for 10 000 items. :: **Bubble sort needs about n² / 2 = 50 million comparisons; merge sort about n log₂ n ≈ 10 000 × 14 ≈ 140 000, because it divides the problem and merges sorted halves.**
## assessment
Linear search on 50 items needs at most… | 6 checks | *50 checks | 25 checks | 2500 checks || Linear search.
Each step of binary search… | adds one item | *halves the search area | sorts the list | doubles the list || Binary search.
After the first pass of bubble sort, the … is at the end. | smallest | *largest | middle | first || Bubble sort.
"Divide and conquer" describes… | linear search | *merge sort | bubble sort | selection sort || Merge sort.
O(n²) is typical for… | binary search | *bubble sort | merge sort | none || Big O.
Python’s built-in function that returns a sorted list is… | order() | *sorted() | arrange() | sortlist() || Python.
## sources
- Khan Academy — Algorithms: binary search, selection sort, merge sort (khanacademy.org).
- Python Software Foundation — Sorting HOW TO (docs.python.org).
- Azerbaijan Ministry of Science and Education — Informatics textbook, Grade 9.
