@title Python: first programs
@level Grade 8 · Informatics · Algorithms and programming
## intro
The YouTube recommendation system, Instagram’s servers and NASA’s data analysis all use **Python** — one of the most popular programming languages in the world. Its code is short and readable, almost like English. In Grade 7 you met variables, conditions and loops. Now you will write complete small programs that **talk to the user**: ask for data, calculate and show a result. In this lesson you will learn print and input, type conversion, arithmetic operators, comments and how to read error messages.
## objectives
- Display output with print.
- Read user input with input.
- Convert between strings and numbers with int, float and str.
- Use arithmetic operators, including //, % and power.
- Write comments and fix common errors.
## explanation
**1. Output: print.** `print()` shows text or values on the screen. Text is written in quotes: `print("Salam, dünya!")`. You can print several values separated by commas: `print("Age:", 14)` shows *Age: 14*. An **f-string** puts values inside text: `print(f"Hello, {name}!")`.

**2. Input: input.** `input()` waits for the user to type something and press Enter. You can show a prompt: `name = input("What is your name? ")`. Important: `input()` **always returns a string** (text), even if the user types a number.

**3. Type conversion.** To calculate with input, convert it: `age = int(input("Age: "))` for whole numbers, `price = float(input("Price: "))` for decimals. `str(15)` turns a number into text. Without conversion `"5" + "3"` gives `"53"`, not 8.

**4. Arithmetic operators.** `+` add, `-` subtract, `*` multiply, `/` divide (always gives a decimal: `7 / 2` is `3.5`), `//` **floor division** (`7 // 2` is `3`), `%` **remainder** (`7 % 2` is `1`), `**` **power** (`2 ** 3` is `8`). Python follows the usual order of operations; use brackets to change it.

**5. Comments.** A **comment** starts with `#`. Python ignores it; it explains the code to people: `# calculate the area`. Good comments say **why**, not just what.

**6. Errors.** Python shows an error message with the line number. **SyntaxError** — the code is written incorrectly (missing bracket or quote). **NameError** — a variable is used before it is created or is misspelled. **TypeError** — wrong types are mixed, for example `"Age: " + 14`. **ValueError** — `int("abc")` cannot be converted. Read the message, find the line, fix and run again.
## concepts
- print shows output; f-strings insert values.
- input reads text from the keyboard.
- int, float, str convert types.
- Operators: + − * / // % and power.
- Comments start with #.
- SyntaxError, NameError, TypeError, ValueError.
## terms
Program (proqram) :: a sequence of instructions for a computer.
String (sətir) :: a value of text type, written in quotes.
Integer (tam ədəd) :: a whole number, type int.
Float (onluq kəsr) :: a number with a decimal point, type float.
Comment (şərh) :: a note in the code that the computer ignores.
Syntax error (sintaksis xətası) :: an error caused by breaking the rules of writing code.
## definitions
First Python program :: a simple program that receives data from the user with input, converts the text into numbers with int or float, processes it with arithmetic operators such as +, −, *, /, //, % and power, and displays the result with print, using comments to explain the code and error messages such as SyntaxError, NameError, TypeError and ValueError to find and fix mistakes.
## steps
1. Decide what the program should do.
2. Read the input with input.
3. Convert it to the right type.
4. Calculate the result.
5. Display it with print.
6. Test with different values and fix errors.
## examples
- Greeting: `name = input("Name: ")` then `print(f"Hello, {name}!")`.
- Rectangle area: `a = float(input())`, `b = float(input())`, `print("Area:", a * b)`.
- Minutes to hours: `m = int(input())`, `print(m // 60, "h", m % 60, "min")` — 135 gives 2 h 15 min.
- Even or odd: `n % 2 == 0` means even.
- Price with 18% VAT: `print(price * 1.18)`.
## applications
Simple Python programs are used for calculators, converters, quizzes, games, data processing, school projects and as the first step to web development, data science and AI.
## formulas
$$ input → convert → calculate → print || program structure
$$ a == (a // b) × b + a % b || floor division and remainder
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. print: shows text and numbers; print("Hello"). input: reads text from the keyboard; always returns a string. Convert: int() and float() turn text into numbers; str() turns a number into text. Operators: plus, minus, times, divide; floor division and remainder; power. Comments: start with the hash sign; Python ignores them; explain the code. Errors: SyntaxError for wrong writing; NameError for an unknown name; TypeError for mixing types." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Python: first programs</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">print</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">shows output</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">print("Hello")</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">text and numbers</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">input</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">reads keyboard</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">returns a string</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">name = input()</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Convert</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">int(), float()</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">str()</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">text ↔ number</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Operators</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">+ − * /</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">// and %</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">** power</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Comments</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5"># comment</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Python ignores</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">explain code</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Errors</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">SyntaxError</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">NameError</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">TypeError</text></svg><figcaption>A first Python program reads data with input, converts it with int or float, calculates with arithmetic operators and shows the result with print; comments explain code, and error messages help fix it.</figcaption></figure>
## mistakes
- Forgetting that input returns a string: `"5" + "3"` gives `"53"`.
- Missing quotes or brackets: `print("Hi)`.
- Mixing text and numbers with +: use commas or f-strings.
- Writing `Print` instead of `print` — Python is case-sensitive.
- Confusing `/` (decimal result) with `//` (whole result).
## memorize
- print — output; input — input (string).
- int(), float(), str() — conversion.
- // — floor division; % — remainder.
- ** — power.
- # — comment.
## connections
This lesson builds on Grade 7 **Variables and data types**, **Conditions: if / else** and **Loops**. Next: **Lists and loops**.
## advanced
**round.** `round(3.14159, 2)` gives 3.14 — useful for money and measurements.

**Multiple assignment.** `a, b = b, a` swaps two values in one line.
## summary
A simple Python program reads data, processes it and shows a result. print displays text and values; f-strings put values inside text. input reads what the user types and always returns a string, so we convert it with int for whole numbers or float for decimals; str turns numbers into text. Arithmetic operators include +, −, *, / (decimal result), // (floor division), % (remainder) and power. Comments start with # and explain the code. Error messages such as SyntaxError, NameError, TypeError and ValueError show the line and type of mistake so we can fix it.
## revision
- Output: print.
- Input: input.
- Type conversion.
- Arithmetic operators.
- Comments.
- Errors.
## practice
What does `print(17 // 5, 17 % 5)` show? :: **3 2**
What type does `input()` return? :: **A string (str).**
Why does `"4" + "4"` give `"44"`? :: **Because both are strings, so + joins them; convert with int to get 8.**
Write a line that reads a decimal number into x. :: **x = float(input())**
## mcq
`2 ** 4` equals… | 8 | *16 | 6 | 24 || Power.
`10 / 4` gives… | 2 | *2.5 | 3 | 2.0 remainder 2 || Division.
Comments in Python start with… | // | *# | -- | %% || Comments.
Using a misspelled variable causes… | SyntaxError | *NameError | TypeError | ValueError || Errors.
## written
Write a program that asks for two whole numbers and prints their sum and product. :: **a = int(input("First: "))**, **b = int(input("Second: "))**, **print("Sum:", a + b)**, **print("Product:", a * b)**.
Explain why input must often be converted. :: **input always returns text; to do arithmetic we must convert it to a number with int or float, otherwise + joins strings and other operators cause a TypeError.**
## assessment
`print(9 % 4)` shows… | 2 | *1 | 2.25 | 0 || Remainder.
`int("12") + 3` equals… | 123 | *15 | "15" | an error || Conversion.
Python is case-sensitive, so `Print` is… | the same as print | *an error | a comment | a string || Names.
`print("Hi"` causes… | NameError | *SyntaxError | ValueError | no error || Syntax.
`int("abc")` causes… | TypeError | *ValueError | NameError | no error || Value.
`float(input())` is used for… | text only | *decimal numbers | comments | lists || Input.
## sources
- Azerbaijan Ministry of Science and Education — Informatics textbook, Grade 8.
- Python Software Foundation — The Python Tutorial.
- W3Schools — Python Tutorial.
