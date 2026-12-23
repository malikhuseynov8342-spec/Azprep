@title Loops
@level Grade 7 · Informatics · Programming basics
## intro
Imagine writing `print("Hello")` a thousand times. Boring — and computers are made precisely to do boring, repeated work for us! A **loop** is a construction that **repeats** a block of code many times. With one short loop a program can count to a million, add up all the marks in a class or move a game character until it reaches a wall. In this lesson you will learn the two main loops in Python — **for** and **while** — and how to use them safely.
## objectives
- Explain what a loop is and why it is useful.
- Use a for loop with range().
- Use a while loop with a condition.
- Calculate a sum or count with a loop.
- Avoid infinite loops and use break.
## explanation
**1. What is a loop?** A loop repeats the indented block below it. Each repetition is called an **iteration**. Like if, the loop line ends with a **colon**, and the body is **indented**.

**2. The for loop.** `for i in range(5):` → `print(i)` prints 0, 1, 2, 3, 4. The variable `i` takes each value in turn. Use for when you know **how many times** to repeat or when you go through a list of items: `for name in ["Aysel", "Murad"]:`.

**3. range().** `range(5)` gives 0 to 4 (five numbers, the end is **not included**). `range(1, 11)` gives 1 to 10. `range(0, 20, 2)` gives 0, 2, 4, … 18 (step 2).

**4. The while loop.** `while condition:` repeats **as long as** the condition is True. Example: `x = 1`, `while x <= 100:` → `print(x)` and `x = x * 2` prints 1, 2, 4, … 64. Use while when you **don’t know** in advance how many repetitions are needed, for example “repeat until the user types the right password”.

**5. Sum and counter.** To add numbers: `total = 0`, `for i in range(1, 11):` → `total = total + i`; after the loop `print(total)` gives 55. A **counter** adds 1 each time: `count = count + 1`.

**6. Infinite loops and break.** If the condition of while never becomes False, the loop never stops — an **infinite loop**. Always change the variable inside the loop. **break** stops a loop immediately: `if answer == "stop":` → `break`.
## concepts
- Loop: repeat a block.
- for: a known number of times.
- range(start, end, step), end not included.
- while: repeat while True.
- Sum and counter.
- Infinite loop; break.
## terms
Loop (dövr) :: a construction that repeats a block of code.
Iteration (iterasiya) :: one repetition of a loop.
Loop body (dövrün gövdəsi) :: the indented lines that are repeated.
Counter (sayğac) :: a variable that counts repetitions.
Infinite loop (sonsuz dövr) :: a loop that never stops.
break (break) :: a command that stops a loop immediately.
## definitions
Loops :: constructions that repeat an indented block of code: the for loop repeats for each value of a sequence, often given by range(start, end, step) where the end is not included, and is used when the number of repetitions is known; the while loop repeats as long as its condition is True and is used when it is not known; loops are used for sums and counters, and break stops a loop, while a while loop whose condition never becomes False is an infinite loop.
## steps
1. Decide what must repeat.
2. Decide: known number of times (for) or until a condition (while).
3. Write the loop line with a colon.
4. Indent the body.
5. For while, change the variable inside the body.
6. Test the first and last iterations.
## examples
- `for i in range(3):` → `print("Hi")` prints Hi three times.
- `for i in range(1, 6):` → `print(i * i)` prints 1, 4, 9, 16, 25.
- `n = 10`, `while n > 0:` → `n = n - 3`.
- Sum 1 to 100 with a for loop gives 5050.
- `while True:` with `break` when the right answer is typed.
## applications
Loops animate games frame by frame, process every photo in a folder, send a message to every contact, check sensors every second and calculate tables of values in science.
## formulas
$$ for i in range(a, b): → i = a, a+1, … b−1 || for loop
$$ total = total + i || sum in a loop
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards about loops. for: repeats for each value, for i in range(5). range: range(5) gives 0 to 4, range(1, 11) gives 1 to 10. while: repeats while the condition is True. Sum: total = total + i adds numbers in a loop. break: stops the loop early. Danger: an infinite loop never stops if the condition never becomes False." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Loops</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">for</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">repeat for</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">each value</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">for i in range(5):</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">range</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">range(5) → 0…4</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">range(1, 11)</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">→ 1…10</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">while</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">repeat while</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">condition is True</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">while x < 10:</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Sum</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">total = 0</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">total = total + i</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">after loop: print</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">break</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">stop</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">the loop</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">early</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Danger</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">infinite loop</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">condition never</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">becomes False</text></svg><figcaption>Loops repeat code: for repeats a known number of times, while repeats while a condition is True; change the variable so that a while loop can stop.</figcaption></figure>
## mistakes
- Thinking `range(5)` includes 5 (it stops at 4).
- Forgetting the colon or the indentation.
- Not changing the variable in a while loop → infinite loop.
- Setting `total = 0` inside the loop (it resets every time).
- Printing the result inside the loop when you need it once after.
## memorize
- for — known number of times.
- while — while True.
- range end not included.
- Change the variable in while.
- break stops a loop.
## connections
This lesson follows **Variables and data types** and **Conditions: if / else**. Next: **Number systems: binary**. It builds on Grade 6 **Variables and conditions in Scratch** (repeat and forever blocks).
## advanced
**Nested loops.** A loop inside a loop: `for i in range(1, 4):` → `for j in range(1, 4):` → `print(i * j)` makes a small multiplication table.

**continue.** `continue` skips the rest of the current iteration and goes to the next one.
## summary
A loop repeats an indented block of code; each repetition is an iteration. The for loop is used when the number of repetitions is known: `for i in range(5):` gives i the values 0 to 4, because the end of range is not included; range(start, end, step) can also start elsewhere and jump in steps. The while loop repeats as long as its condition is True and is used when the number of repetitions is not known. Loops can calculate sums (`total = total + i`) and counters. Always change the variable inside a while loop to avoid an infinite loop, and use break to stop a loop early.
## revision
- What is a loop.
- for.
- range().
- while.
- Sum and counter.
- Infinite loops and break.
## practice
What does `range(2, 6)` give? :: **2, 3, 4, 5.**
How many times does `for i in range(10):` repeat? :: **10 times.**
What is printed? `x = 1`, `while x < 20:` → `x = x * 3`, then `print(x)` after the loop. :: **27**
Why can `while x > 0:` with no change of x be dangerous? :: **x never changes, so the condition stays True and the loop never stops.**
## mcq
`range(4)` gives… | 1, 2, 3, 4 | *0, 1, 2, 3 | 0, 1, 2, 3, 4 | 4 || End not included.
Which loop repeats while a condition is True? | for | *while | if | range || Condition.
The command that stops a loop at once is… | stop | *break | end | exit loop || Early.
`total = 0`, then `for i in range(1, 4): total = total + i`. total is… | 3 | *6 | 10 | 4 || 1+2+3.
## written
Write a for loop that prints the even numbers from 2 to 20. :: **for i in range(2, 21, 2): print(i) — the print on an indented line.**
Explain when to use for and when to use while. :: **Use for when the number of repetitions is known or you go through a sequence; use while when you repeat until a condition changes and do not know in advance how many times.**
## assessment
One repetition of a loop is called… | a branch | *an iteration | a variable | a range || Repeat.
`range(1, 10, 3)` gives… | 1, 3, 9 | *1, 4, 7 | 1, 4, 7, 10 | 3, 6, 9 || Step.
A loop that never stops is… | a for loop | *an infinite loop | a nested loop | a break || Danger.
The loop body must be… | in quotes | *indented | in capitals | on one line || Block.
Where should `total = 0` be written? | inside the loop | *before the loop | after the loop | it is not needed || Start value.
`for c in "abc":` repeats… | once | *3 times | 0 times | forever || Letters.
## sources
- Azerbaijan Ministry of Science and Education — Informatics textbook, Grade 7.
- Python Software Foundation — The Python Tutorial: for Statements and range().
- Python Software Foundation — The while statement and break.
