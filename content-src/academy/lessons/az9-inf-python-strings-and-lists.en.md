@title Python: strings and lists
@level Grade 9 · Informatics · Data and programming
## intro
A chat app checks whether a message contains a bad word. A game keeps a list of high scores and sorts it. A school program takes a student’s full name and prints only the initials. All of these work with two of Python’s most important data types: **strings** (text) and **lists** (collections of values). In this lesson you will learn how to index and slice them, use their most common methods, loop over them and solve typical tasks.
## objectives
- Create strings and access characters by index and slices.
- Use string methods such as upper, lower, replace, split and find.
- Create lists and change them with append, insert, remove and pop.
- Loop through strings and lists and use in, len, sum, min and max.
- Understand the difference between mutable and immutable types.
## explanation
**1. Strings.** A **string** is a sequence of characters in quotes: `city = "Baku"` or `'Baku'`. Strings can be joined with `+` (`"Salam, " + name`) and repeated with `*` (`"ha" * 3` gives `"hahaha"`). `len(s)` returns the number of characters. **f-strings** insert values into text: `print(f"{name} is {age} years old")`. Numbers typed by the user arrive as strings, so convert them: `int(input())`.

**2. Indexing and slicing.** Each character has an **index**, starting at **0**. For `s = "Azerbaijan"`: `s[0]` is `"A"`, `s[1]` is `"z"`, and **negative indexes** count from the end: `s[-1]` is `"n"`. A **slice** `s[start:stop]` takes characters from *start* up to but **not including** *stop*: `s[0:4]` is `"Azer"`. Omitted values mean “from the beginning” or “to the end”: `s[5:]` is `"baijan"`. A step can be added: `s[::-1]` reverses the string.

**3. String methods.** A **method** is a function attached to an object, called with a dot. `s.upper()` and `s.lower()` change case; `s.strip()` removes spaces at the ends; `s.replace("a", "o")` replaces text; `s.find("baijan")` returns the index of a substring (or -1); `s.count("a")` counts occurrences; `s.split()` breaks a string into a **list** of words: `"Baku Ganja Sheki".split()` gives `["Baku", "Ganja", "Sheki"]`. `" ".join(words)` joins a list back into a string. Strings are **immutable**: methods return a **new** string; `s[0] = "B"` causes an error.

**4. Lists.** A **list** is an ordered collection in square brackets: `marks = [5, 3, 4]`. A list can hold any types, even mixed: `["Ali", 15, True]`. Indexing and slicing work as with strings: `marks[0]` is 5, `marks[-1]` is 4. Lists are **mutable** — you can change elements: `marks[1] = 4`. An empty list is `[]`.

**5. List methods and functions.** `append(x)` adds to the end; `insert(i, x)` inserts at position *i*; `remove(x)` deletes the first occurrence of *x*; `pop()` removes and returns the last element (or `pop(i)` at index *i*); `sort()` sorts the list, `sort(reverse=True)` from largest; `reverse()` reverses it; `index(x)` finds a position. Built-in functions: `len()`, `sum()`, `min()`, `max()`, `sorted()` (returns a new sorted list). The operator **in** checks membership: `"Baku" in cities`.

**6. Loops over strings and lists.** A `for` loop goes through every element: `for m in marks: print(m)`. With **range** and indexes: `for i in range(len(marks)): print(i, marks[i])`. Typical tasks: counting vowels in a word, finding the average of a list (`sum(marks) / len(marks)`), building a new list of only the passing marks, or checking whether a word is a **palindrome** (`word == word[::-1]`).
## concepts
- String = text in quotes; immutable.
- Indexes start at 0; negative from the end.
- Slice s[a:b] includes a, excludes b.
- Methods: upper, lower, replace, split, find, join.
- List = ordered, mutable collection in [ ].
- append, insert, remove, pop, sort; len, sum, min, max, in; for loops.
## terms
String (sətir) :: a sequence of characters in quotes.
List (siyahı) :: an ordered, changeable collection of values in square brackets.
Index (indeks) :: the position number of an element, starting from 0.
Slice (kəsik) :: a part of a string or list taken with [start:stop].
Method (metod) :: a function belonging to an object, called with a dot.
Immutable (dəyişməz) :: a type whose value cannot be changed after it is created.
## definitions
Python: strings and lists :: two sequence data types in Python — the immutable string, a sequence of characters in quotes, and the mutable list, an ordered collection of values in square brackets — whose elements are accessed by indexes starting from 0 and by slices, which have built-in methods (such as upper, split and replace for strings, and append, remove and sort for lists), and which can be processed element by element with for loops and functions such as len, sum, min and max.
## steps
1. Create the string or list.
2. Decide whether you need one element, a slice or all elements.
3. Use an index, a slice or a for loop.
4. Apply a method or built-in function.
5. Store the result in a variable (strings return new values).
6. Print and test with different inputs.
## examples
- `name = "Leyla Mammadova"` → `name.split()[0]` gives `"Leyla"`.
- `"salam".upper()` gives `"SALAM"`.
- `cities = ["Baku", "Ganja"]`; `cities.append("Shusha")`.
- `marks = [5, 3, 4, 5]` → `sum(marks) / len(marks)` gives 4.25.
- `"level" == "level"[::-1]` gives True (palindrome).
## applications
Strings and lists are used in nearly every program: processing user input, searching text, validating passwords and emails, storing scores, shopping carts and contact lists, analysing data from files and building chatbots and games.
## formulas
$$ s[start:stop:step] || stop is not included
$$ average = sum(lst) / len(lst) || mean of a list
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Strings: text in quotes; "Baku"; cannot be changed. Indexing: s[0] is first; s[-1] is last; len(s). Slicing: s[0:3]; s[2:]; s[::-1] reverses. String methods: upper, lower; replace; split. Lists: [5, 4, 5]; can be changed; any types. List methods: append, remove; sort; in and for." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Python: strings and lists</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Strings</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">text in quotes</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">"Baku"</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">immutable</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Indexing</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">s[0]: first</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">s[-1]: last</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">len(s)</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Slicing</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">s[0:3]</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">s[2:]</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">s[::-1] reverse</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">String methods</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">upper(), lower()</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">replace()</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">split()</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Lists</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">[5, 4, 5]</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">mutable</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">any types</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">List methods</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">append(), remove()</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sort()</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">in, for</text></svg><figcaption>Strings store text and lists store collections of values; both use indexes from 0, slicing and methods, but only lists can be changed.</figcaption></figure>
## mistakes
- Thinking the first index is 1 — it is 0.
- Expecting `s[0:3]` to include index 3.
- Calling `s.upper()` without saving the result: `s = s.upper()`.
- Trying to change a string: `s[0] = "B"` → error.
- Using an index equal to `len(lst)` → IndexError.
## memorize
- Index from 0; -1 is last.
- Slice stop is not included.
- Strings immutable, lists mutable.
- split() → list; join() → string.
- for x in lst: …
## connections
This lesson builds on **Python: first programs**, **Lists and loops**, **Functions** and **Variables and data types**.
## advanced
**List comprehensions.** A short way to build lists: `squares = [x * x for x in range(1, 6)]` gives [1, 4, 9, 16, 25]; `passed = [m for m in marks if m >= 3]` keeps only passing marks.

**Copy or reference?** `b = a` makes both names refer to the same list — changing `b` changes `a`. Use `b = a.copy()` or `b = a[:]` to make an independent copy.
## summary
Strings and lists are sequences in Python. A string is text in quotes; it can be joined with +, measured with len and formatted with f-strings, but it is immutable, so methods such as upper, lower, replace, strip and split return new values. A list is an ordered, mutable collection in square brackets that can hold any types and can be changed with append, insert, remove, pop and sort. Both use indexes starting at 0, negative indexes from the end and slices of the form [start:stop:step], where stop is not included. The operator in checks membership, and for loops process every element, which makes it easy to count, search, filter and calculate averages.
## revision
- Strings.
- Indexing and slicing.
- String methods.
- Lists.
- List methods and functions.
- Loops over strings and lists.
## practice
For `s = "Python"`, what is `s[1:4]`? :: **"yth"**
What does `"Baku Ganja".split()` return? :: **["Baku", "Ganja"]**
`lst = [3, 1, 2]`; after `lst.sort()`, what is `lst`? :: **[1, 2, 3]**
Write code that prints every letter of `word` on its own line. :: **for ch in word: print(ch)**
## mcq
`len("Salam")` returns… | 4 | *5 | 6 | 0 || len.
For `s = "Shusha"`, `s[-1]` is… | "S" | *"a" | "h" | error || Negative index.
Which method adds an element to the end of a list? | add() | *append() | insert() | push() || append.
Which type is immutable? | list | *string | both | neither || Immutable.
## written
Write a program that reads a full name and prints the initials, for example "Nigar Aliyeva" → "N.A.". :: **parts = input().split(); print(parts[0][0] + "." + parts[1][0] + ".")**
Write a program that counts how many marks in the list `marks` are 5. Give two ways. :: **marks.count(5); or c = 0; for m in marks: if m == 5: c += 1 — then print(c).**
## assessment
The first index in a Python list is… | 1 | *0 | -1 | depends || Index.
`"ana"[::-1]` gives… | "an" | *"ana" | "naa" | error || Slicing.
`"Baku".lower()` returns… | "BAKU" | *"baku" | "Baku" | "bAKU" || Methods.
`[1, 2, 3] + [4]` gives… | [5, 6, 7] | *[1, 2, 3, 4] | [1, 2, 3] | error || Lists.
`lst = [5, 8, 2]`; `max(lst)` returns… | 2 | *8 | 5 | 15 || Functions.
`"x" in "box"` gives… | False | *True | 1 | error || in.
## sources
- Python Software Foundation — The Python Tutorial: strings and lists (docs.python.org).
- W3Schools — Python Strings; Python Lists (w3schools.com).
- Azerbaijan Ministry of Science and Education — Informatics textbook, Grade 9.
