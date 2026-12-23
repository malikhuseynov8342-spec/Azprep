@title Conditions: if / else
@level Grade 7 · Informatics · Programming basics
## intro
“If it is raining, take an umbrella; otherwise, wear sunglasses.” We make decisions like this all day. Programs make decisions too: a game checks **if** your lives are zero, a login page checks **if** the password is correct, a thermostat checks **if** the room is too cold. In Python these decisions are written with **if**, **elif** and **else**. In this lesson you will learn how to write conditions, compare values and combine conditions with logical operators.
## objectives
- Explain what a condition is.
- Write if and if–else statements in Python.
- Use elif to check several conditions.
- Use comparison operators.
- Combine conditions with and, or and not.
## explanation
**1. Condition.** A **condition** is an expression that is either **True** or **False**: `age >= 18`, `answer == "yes"`. Comparison operators: `==` equal, `!=` not equal, `>` greater, `<` less, `>=` greater or equal, `<=` less or equal.

**2. if.** `if temperature > 30:` — then on the next line, **indented** by four spaces, `print("It is hot!")`. The indented block runs **only** if the condition is True. Do not forget the **colon** `:` at the end of the if line.

**3. if–else.** `else:` gives a second branch that runs when the condition is **False**. Example: `if mark >= 5:` → `print("Passed")`, `else:` → `print("Try again")`. Exactly one of the two branches runs.

**4. elif.** For more than two cases use **elif** (“else if”). Python checks the conditions **from top to bottom** and runs the **first** True branch: `if t > 30:` hot, `elif t > 20:` warm, `elif t > 10:` cool, `else:` cold.

**5. Logical operators.** **and** — both conditions must be True: `age >= 7 and age <= 17`. **or** — at least one must be True: `day == "Saturday" or day == "Sunday"`. **not** — reverses: `not raining`.

**6. Indentation.** In Python, **indentation** (usually 4 spaces) shows which lines belong to a branch. Lines after the block that are not indented run in all cases. Wrong indentation causes an `IndentationError` or wrong results.
## concepts
- Condition: True or False.
- if: run only when True.
- else: run when False.
- elif: check the next condition.
- and, or, not.
- Colon and indentation.
## terms
Condition (şərt) :: an expression that is True or False.
Branch (budaq) :: a block of code that runs in one case.
Comparison operator (müqayisə operatoru) :: a sign such as ==, !=, >, < that compares values.
Logical operator (məntiqi operator) :: and, or, not — combine or reverse conditions.
Indentation (abzas) :: spaces at the start of a line that show the block.
Nested condition (iç-içə şərt) :: an if inside another if.
## definitions
Conditions if / else :: programming constructions that let a program choose what to do: if runs an indented block only when its condition is True, else runs another block when it is False, and elif checks further conditions from top to bottom; conditions use comparison operators (==, !=, >, <, >=, <=) and can be combined with and, or and not, while the colon and indentation mark each branch.
## steps
1. Decide what the program must check.
2. Write the condition with a comparison.
3. Write if condition: with a colon.
4. Indent the lines of the branch.
5. Add elif or else for other cases.
6. Test with values for every branch.
## examples
- `if password == "1234":` → `print("Welcome")`.
- `if n % 2 == 0:` even, `else:` odd.
- `if score >= 90:` A, `elif score >= 75:` B, `else:` C.
- `if age >= 13 and age <= 19:` teenager.
- `if not logged:` → `print("Please log in")`.
## applications
Conditions control traffic lights, check passwords and PIN codes, decide whether a game is won or lost, filter spam and switch on heating when the room is cold.
## formulas
$$ if condition: … elif condition: … else: … || structure
$$ True and False = False · True or False = True || logic
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards about conditions. if: runs code only when the condition is True. else: runs when the condition is False. elif: checks another condition. Comparisons: equal, not equal, greater, less. Logic: and, or, not. Indentation: four spaces show which lines belong to the branch." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Conditions: if / else</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">if</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">condition True</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">→ run block</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">if t > 30:</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">else</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">condition False</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">→ other block</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">else:</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">elif</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">check another</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">condition</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">elif t > 20:</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Compare</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">==  !=</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">>  <</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">>=  <=</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Logic</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">and</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">or</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">not</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Indent</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">4 spaces</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">after the colon</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">block = branch</text></svg><figcaption>A condition is True or False; if, elif and else choose which block of code runs, and indentation shows where each block begins and ends.</figcaption></figure>
## mistakes
- Using `=` instead of `==` in a condition.
- Forgetting the colon after if, elif or else.
- Not indenting the block or mixing spaces.
- Writing elif conditions in the wrong order (the first True wins).
- Writing `if x > 5 and < 10` → `if x > 5 and x < 10`.
## memorize
- == equal, != not equal.
- if → elif → else.
- Colon at the end.
- Indent 4 spaces.
- and, or, not.
## connections
This lesson follows **Variables and data types** and builds on Grade 6 **Variables and conditions in Scratch**. Next: **Loops**.
## advanced
**Chained comparison.** Python allows `10 < x < 20`, which means `x > 10 and x < 20`.

**Truth table.** For and the result is True only if both are True; for or it is False only if both are False.
## summary
A condition is an expression that is True or False, built with comparison operators: == equal, != not equal, >, <, >= and <=. In Python, `if condition:` runs the indented block only when the condition is True; `else:` runs another block when it is False; `elif` checks further conditions from top to bottom, and only the first True branch runs. Conditions can be combined with and (both True), or (at least one True) and reversed with not. Every if, elif and else line ends with a colon, and indentation shows which lines belong to each branch.
## revision
- Condition.
- if.
- if–else.
- elif.
- Logical operators.
- Indentation.
## practice
What does `7 != 7` give? :: **False.**
Write a condition: x is between 1 and 10 inclusive. :: **x >= 1 and x <= 10**
What is printed when t = 25? `if t > 30:` hot, `elif t > 20:` warm, `else:` cold. :: **warm**
What is missing: `if age > 12` :: **The colon: if age > 12:**
## mcq
The operator for “equal” in a condition is… | = | *== | => | != || Comparison.
`True or False` gives… | False | *True | an error | None || Or.
When does the else branch run? | always | *when the condition is False | when it is True | never || Second branch.
With `if`, `elif`, `elif`, `else`, how many branches can run at once? | all | *one | two | none || First True.
## written
Write a program that reads a number and prints whether it is positive, negative or zero. :: **For example: n = int(input()) ; if n > 0: print("positive") ; elif n < 0: print("negative") ; else: print("zero") — each print on its own indented line.**
Explain why the order of elif conditions matters. :: **Python checks conditions from top to bottom and runs only the first True branch, so a wider condition placed first (for example score >= 50 before score >= 90) would catch cases meant for later branches.**
## assessment
A condition is always… | a number | *True or False | a string | a loop || Logic.
Python marks a block with… | brackets | *indentation | semicolons | quotes || Spaces.
`5 >= 5` is… | False | *True | an error | 0 || Greater or equal.
`not True` is… | True | *False | 1 | None || Reverse.
Which line is correct? | if x = 3: | *if x == 3: | if x == 3 | if (x == 3) then || Colon and ==.
`True and False` is… | True | *False | an error | 2 || Both needed.
## sources
- Azerbaijan Ministry of Science and Education — Informatics textbook, Grade 7.
- Python Software Foundation — The Python Tutorial: if Statements.
- Python Software Foundation — Boolean operations: and, or, not.
