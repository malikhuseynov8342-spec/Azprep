@title Lists and loops
@level Grade 8 · Informatics · Algorithms and programming
## intro
Your class has 25 students, and you want a program that finds the average mark. Creating 25 separate variables — `mark1`, `mark2`, … — would be slow and messy. Instead, Python lets you keep all the values in **one list** and process them with **one loop**. Lists and loops together are among the most powerful tools in programming: they work the same for 5 items or 5 million. In this lesson you will learn how to create and change lists and how to process them with for loops and range.
## objectives
- Create lists and access items by index.
- Change lists with append, remove, insert and sort.
- Go through a list with a for loop.
- Use range to repeat actions and work with indexes.
- Use sum, max, min, len and the in operator.
## explanation
**1. What is a list?** A **list** is an ordered collection of values in **square brackets**, separated by commas: `marks = [5, 4, 5, 3]`, `cities = ["Baku", "Ganja", "Shaki"]`. A list can be empty: `items = []`.

**2. Indexes.** Each item has a number — an **index** — starting from **0**. `cities[0]` is `"Baku"`, `cities[2]` is `"Shaki"`. Negative indexes count from the end: `cities[-1]` is the last item. `len(cities)` gives the number of items (3). Using an index that does not exist gives an **IndexError**.

**3. Changing a list.** Lists can be changed: `cities[1] = "Sumgait"` replaces an item. `append(x)` adds to the end: `cities.append("Quba")`. `insert(i, x)` adds at position i. `remove(x)` deletes the first item equal to x. `sort()` sorts in ascending order.

**4. The for loop over a list.** `for c in cities:` — then, indented, `print(c)`. The loop variable `c` takes **each item in turn**. To find a total, use an **accumulator**: start with `total = 0`, then inside the loop `total = total + m`.

**5. range.** `range(n)` gives the numbers 0, 1, …, n − 1. `range(a, b)` gives a, …, b − 1; `range(a, b, step)` uses a step. `for i in range(len(marks)):` lets you work with indexes, for example `print(i, marks[i])`.

**6. Useful functions.** `sum(marks)`, `max(marks)`, `min(marks)` work on lists of numbers. The **in** operator checks membership: `"Baku" in cities` is True. Average: `sum(marks) / len(marks)`.
## concepts
- List: values in square brackets.
- Indexes start at 0; −1 is the last.
- append, insert, remove, sort change a list.
- for item in list: visits each item.
- range(n): 0 to n − 1.
- sum, max, min, len, in.
## terms
List (siyahı) :: an ordered, changeable collection of values.
Element (element) :: one value in a list.
Index (indeks) :: the position number of an element, starting from 0.
Method (metod) :: a function that belongs to an object, called with a dot, such as list.append().
Iteration (iterasiya) :: one repetition of a loop.
Accumulator (yığıcı dəyişən) :: a variable that collects a total during a loop.
## definitions
Lists and loops :: a list is an ordered, changeable collection of values written in square brackets and indexed from 0, which can be changed with methods such as append, insert, remove and sort, while a for loop goes through each element in turn or through numbers produced by range, allowing totals, maximums, searches and other processing with functions such as sum, max, min and len.
## steps
1. Create the list.
2. Decide what to do with each item.
3. Prepare an accumulator if needed.
4. Write the for loop.
5. Process each item inside the indented block.
6. Print the result after the loop.
## examples
- `for c in ["Baku", "Ganja"]: print(c)` prints both cities.
- `total = 0`, `for m in marks: total = total + m`, then `print(total / len(marks))` — average.
- `for i in range(1, 11): print(i * 7)` — the multiplication table of 7.
- `evens = []`, `for n in range(20): if n % 2 == 0: evens.append(n)`.
- `if "Quba" in cities: print("Found")`.
## applications
Lists and loops are used for class registers, shopping lists, game scores, sensor readings, playlists, search and sorting, and any program that processes many values.
## formulas
$$ average = sum(list) / len(list) || average of a list
$$ range(a, b) → a, a + 1, …, b − 1 || range
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Create: marks = [5, 4, 5, 3]; square brackets; items separated by commas. Index: the first item is marks[0]; the last is marks[-1]; len gives the length. Change: append adds to the end; remove deletes a value; insert adds at a position; sort sorts. for loop: for m in marks visits each item. range: range(5) gives 0 to 4; for i in range(len(marks)). Built-in: sum, max, min; the in operator checks membership." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Lists and loops</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Create</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">[5, 4, 5, 3]</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">square brackets</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">commas</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Index</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">first: [0]</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">last: [−1]</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">len(list)</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Change</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">append()</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">remove(), insert()</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">sort()</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">for loop</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">for m in marks:</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">each item</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">indent body</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">range</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">range(5)</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">0, 1, 2, 3, 4</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">range(len(a))</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Built-in</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sum(), max()</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">min()</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">x in list</text></svg><figcaption>A list stores many values in order; items are numbered from 0, list methods change it, and a for loop with or without range processes every item.</figcaption></figure>
## mistakes
- Thinking the first index is 1; it is 0.
- Using `list[len(list)]` — the last index is len − 1.
- Forgetting the colon or the indentation of the loop body.
- Putting `total = 0` inside the loop, so it resets every time.
- Expecting `range(5)` to include 5.
## memorize
- List: [a, b, c].
- First index 0, last −1.
- list.append(x).
- for x in list:
- range(n) → 0 … n − 1.
## connections
This lesson builds on **Python: first programs** and Grade 7 **Loops** and **Variables and data types**. Next: **Functions**.
## advanced
**Slices.** `marks[1:3]` gives the items with indexes 1 and 2; `marks[:2]` the first two.

**List comprehension.** `squares = [n ** 2 for n in range(10)]` builds a list in one line.
## summary
A list stores many values in order inside square brackets. Items are numbered from 0, and −1 means the last item; len gives the length. Lists can be changed: assign by index, add with append or insert, delete with remove and sort with sort. A for loop takes each item in turn; an accumulator such as total = 0 collects sums. range(n) produces the numbers 0 to n − 1 and is used to repeat actions or to work with indexes. Functions sum, max and min and the in operator make common tasks short, for example the average is sum divided by len.
## revision
- What is a list?
- Indexes.
- Changing a list.
- The for loop over a list.
- range.
- Useful functions.
## practice
`a = [10, 20, 30, 40]`. What is `a[1]`? What is `a[-1]`? :: **20 and 40.**
What numbers does `range(2, 6)` give? :: **2, 3, 4, 5.**
What does `a.append(50)` do? :: **Adds 50 to the end of the list.**
Write a loop that prints every item of the list `names`. :: **for n in names:** then, indented, **print(n)**
## mcq
The first index of a list is… | 1 | *0 | −1 | 10 || Index.
`len([3, 7, 9])` equals… | 2 | *3 | 9 | 19 || Length.
To add an item to the end, use… | insert | *append | remove | sort || Methods.
`for i in range(3)` gives i values… | 1, 2, 3 | *0, 1, 2 | 0, 1, 2, 3 | 3 only || Range.
## written
Write a program that finds the average of the list `t = [12, 15, 9, 20]` using a loop. :: **total = 0**, **for x in t: total = total + x**, **print(total / len(t))** — the result is 14.0.
Explain the difference between `for x in a:` and `for i in range(len(a)):`. :: **The first gives the values of the items directly; the second gives their indexes, so you use a[i] to get the value — useful when you need positions or want to change items.**
## assessment
`[1, 2, 3][-1]` equals… | 1 | *3 | −1 | an error || Negative index.
`sum([4, 5, 6])` equals… | 456 | *15 | 6 | 3 || Sum.
`"x" in ["a", "x"]` is… | False | *True | "x" | 1 || Membership.
Using an index that does not exist causes… | NameError | *IndexError | TypeError | SyntaxError || Errors.
`range(0, 10, 2)` gives… | 0 to 10 | *0, 2, 4, 6, 8 | 2, 4, 6, 8, 10 | 1, 3, 5, 7, 9 || Step.
`sort()` arranges numbers… | randomly | *in ascending order | in descending order only | by length || Sort.
## sources
- Azerbaijan Ministry of Science and Education — Informatics textbook, Grade 8.
- Python Software Foundation — The Python Tutorial: Lists; for Statements.
- W3Schools — Python Lists.
