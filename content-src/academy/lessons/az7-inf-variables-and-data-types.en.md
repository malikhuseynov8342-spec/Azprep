@title Variables and data types
@level Grade 7 · Informatics · Programming basics
## intro
A game remembers your score, a shop app remembers the price of each item, a chat remembers your name. All programs need to **store information** while they run. They do it with **variables** — named places in the computer’s memory. Each value also has a **data type**: a number, a piece of text or a yes/no answer. In this lesson you will learn to create variables in **Python**, choose the right data type and convert between types.
## objectives
- Explain what a variable is.
- Create and change variables with the assignment operator.
- Name the main data types: int, float, str, bool.
- Read input from the user and convert it to a number.
- Choose good names for variables.
## explanation
**1. What is a variable?** A **variable** is a named box in memory that stores a value. The value can **change** while the program runs. In Python we create a variable by **assignment**: `age = 13`. The sign `=` here means “put the value into the box”, not “is equal to”.

**2. Changing a value.** `score = 0`, then `score = score + 1` — now score is 1. The old value is replaced by the new one. `print(score)` shows the value on the screen.

**3. Numbers: int and float.** **int** (integer) stores whole numbers: `apples = 5`, `t = -3`. **float** stores decimal numbers: `price = 2.5`, `pi = 3.14`. Note: Python uses a **point**, not a comma: `2.5`. Arithmetic: `+ - * /`; `/` always gives a float (`7 / 2` is `3.5`), `//` gives the whole part (`7 // 2` is `3`) and `%` the remainder (`7 % 2` is `1`).

**4. Text: str.** A **string** (str) is text in quotes: `name = "Aysel"`. Strings can be joined with `+`: `"Hello, " + name`. Careful: `"13"` is text, not a number, and `"2" + "3"` gives `"23"`!

**5. Logic: bool.** A **Boolean** (bool) has only two values: `True` or `False`. Comparisons give booleans: `5 > 3` is `True`, `age == 10` is `False` when age is 13. (`==` checks equality.)

**6. Input and conversion.** `input()` always returns a **string**. To do maths, convert: `age = int(input("Your age: "))`. Other conversions: `float("2.5")`, `str(13)`. The function `type(x)` shows the type of x.
## concepts
- Variable: a named box in memory.
- Assignment: name = value.
- int: whole numbers; float: decimals.
- str: text in quotes.
- bool: True or False.
- input() gives a string; convert with int().
## terms
Variable (dəyişən) :: a named place in memory that stores a value.
Assignment (mənimsətmə) :: giving a variable a value with =.
Data type (verilən tipi) :: the kind of value: number, text, logical.
Integer (tam ədəd) :: a whole number without a fractional part.
String (sətir) :: a sequence of characters in quotes.
Boolean (məntiqi tip) :: a type with only two values, True and False.
## definitions
Variables and data types :: a variable is a named place in memory whose value is set with the assignment operator (=) and can change while a program runs; every value has a data type — int for whole numbers, float for decimal numbers, str for text in quotes and bool for True or False — and values can be converted between types with int(), float() and str(), which is needed because input() always returns a string.
## steps
1. Decide what information the program must remember.
2. Choose a clear name (score, price, name).
3. Choose the data type.
4. Assign a starting value with =.
5. Convert input to a number if needed.
6. Use print() to check the value.
## examples
- `name = "Leyla"`
- `age = 13`
- `height = 1.58`
- `student = True`
- `age = age + 1` makes 14.
## applications
Variables are in every app: the number of likes, your game level, the temperature in a weather app, the total in a shopping basket. Choosing the right type avoids errors, such as adding text instead of numbers.
## formulas
$$ name = value || assignment
$$ int(input()) → number || reading a number
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards about variables and data types. Variable: a named box in memory, its value can change. Integer int: whole numbers, age = 13. Float: decimal numbers, price = 2.5. String str: text in quotes, name = "Aysel". Boolean bool: True or False. Input and conversion: int(input()), type() shows the type." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Variables and data types</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Variable</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">named box</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">in memory</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">value can change</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">int</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">whole numbers</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">age = 13</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">−5, 0, 100</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">float</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">decimal numbers</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">price = 2.5</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">3.14</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">str</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">text in quotes</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">name = "Aysel"</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">"13" is text</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">bool</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">True</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">or False</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">ok = True</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Convert</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">int("13") → 13</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">str(13) → "13"</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">type(x)</text></svg><figcaption>A variable stores a value under a name; the data type — int, float, str or bool — decides what you can do with the value.</figcaption></figure>
## mistakes
- Forgetting quotes around text: `name = Aysel` → `name = "Aysel"`.
- Doing maths with input() without int(): `"5" + "3"` → `"53"`.
- Using a comma in decimals: `2,5` → `2.5`.
- Confusing `=` (assignment) and `==` (comparison).
- Starting a name with a digit or using spaces: `2score`, `my score`.
## memorize
- Variable = named box.
- int, float, str, bool.
- = puts a value in.
- == compares.
- input() is always a string.
## connections
This lesson builds on Grade 6 **Variables and conditions in Scratch** and **Spreadsheets: cells and formulas**. Next: **Conditions: if / else**, **Loops** and **Number systems: binary**.
## advanced
**Naming rules.** Names may contain letters, digits and the underscore, cannot start with a digit and are case-sensitive: `Age` and `age` are different variables.

**Memory.** Every value is stored in memory as binary code — zeros and ones; you will learn about it in **Number systems: binary**.
## summary
A variable is a named box in memory that stores a value; in Python it is created by assignment, for example `age = 13`, and its value can change, as in `score = score + 1`. Every value has a data type: int for whole numbers, float for decimal numbers written with a point, str for text in quotes and bool for True or False. The operator `=` assigns, while `==` compares. Because `input()` always returns a string, convert it with `int()` or `float()` before doing maths, and use `type()` to check a type.
## revision
- What is a variable.
- Changing a value.
- int and float.
- str.
- bool.
- Input and conversion.
## practice
What is the type of `3.0`? :: **float.**
What does `"4" + "4"` give? :: **"44" — joined text.**
What is `17 % 5`? :: **2 — the remainder.**
Fix: `age = input("Age: ") + 1` :: **age = int(input("Age: ")) + 1**
## mcq
Which value is a string? | 13 | *"13" | 13.0 | True || Quotes.
The type of `True` is… | int | *bool | str | float || Logic.
After `x = 5` and `x = x * 2`, x is… | 5 | *10 | 52 | 7 || Assignment.
`7 // 2` gives… | 3.5 | *3 | 1 | 4 || Whole part.
## written
Explain the difference between = and == in Python. :: **= assigns a value to a variable (puts the value into the box); == compares two values and gives True or False.**
Write a short program that asks for the user’s name and age and prints the age next year. :: **For example: name = input("Name: ") ; age = int(input("Age: ")) ; print(name, "will be", age + 1)**
## assessment
A variable is… | a fixed number | *a named place in memory | a type of loop | a screen || Box.
Which name is NOT allowed? | score | *2score | total | x1 || Digit first.
`input()` always returns… | an int | *a string | a float | a bool || Convert.
The type of `2.5` is… | int | *float | str | bool || Decimal.
`5 > 8` is… | True | *False | 3 | an error || Comparison.
`str(25)` gives… | 25 | *"25" | 2.5 | True || Text.
## sources
- Azerbaijan Ministry of Science and Education — Informatics textbook, Grade 7.
- Python Software Foundation — The Python Tutorial: An informal introduction.
- Python Software Foundation — Built-in types.
