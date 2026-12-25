@title Functions
@level Grade 8 · Informatics · Algorithms and programming
## intro
You have already used many functions without writing them: `print()`, `input()`, `len()`, `max()`. Each one hides a piece of work behind a simple name — you just call it and get the result. Programmers also create **their own functions**. Imagine a game where you need to calculate the distance between two points in fifty different places: instead of writing the formula fifty times, you write it **once** in a function and call it whenever you need. In this lesson you will learn how to define functions, pass parameters, return results and understand local variables.
## objectives
- Explain why functions are useful.
- Define a function with def.
- Use parameters and arguments.
- Return a value with return and use it.
- Understand local variables and built-in functions.
## explanation
**1. Why functions?** A **function** is a named block of code that does one task. Functions let us **reuse** code instead of repeating it, make programs **shorter and clearer**, divide a big problem into small parts and test each part separately. If there is a mistake, we fix it in one place.

**2. Defining a function.** Use the keyword **def**, the function name, brackets and a colon; the body is **indented**: `def greet():` then `print("Salam!")`. Defining a function does **not** run it.

**3. Calling a function.** To run it, write its name with brackets: `greet()`. You can call a function many times. The function must be defined **before** it is called.

**4. Parameters and arguments.** **Parameters** are variables in the definition that receive values: `def greet(name):` → `print("Salam,", name)`. **Arguments** are the actual values passed in the call: `greet("Aysel")`. A function can have several parameters: `def area(a, b):`.

**5. return.** `return` sends a result back to the place where the function was called and **ends** the function: `def area(a, b):` → `return a * b`. Then `s = area(3, 4)` stores 12. A function without return gives `None`. Use **return** when you need the result for further calculations; use **print** only to show it.

**6. Local variables.** Variables created inside a function are **local**: they exist only while the function runs and are not visible outside. Built-in functions (`len`, `abs`, `round`, `max`) are ready to use; functions from **modules** are imported: `import math`, then `math.sqrt(16)`.
## concepts
- Function: named block of code for one task.
- def name(parameters): + indented body.
- Call: name(arguments).
- return gives a result back and ends the function.
- Local variables live only inside the function.
- Built-in functions and modules (import math).
## terms
Function (funksiya) :: a named block of code that performs a task and can be called many times.
Parameter (parametr) :: a variable in a function definition that receives a value.
Argument (arqument) :: a value passed to a function when it is called.
Return value (qaytarılan qiymət) :: the result a function sends back with return.
Local variable (lokal dəyişən) :: a variable that exists only inside a function.
Module (modul) :: a file with ready functions that can be imported, such as math.
## definitions
Function :: a named, reusable block of code defined with def, which receives input values through parameters, performs one task, may send a result back with return and runs only when it is called with arguments; variables created inside it are local, and besides user-defined functions Python provides built-in functions and modules such as math.
## steps
1. Decide what single task the function does.
2. Choose a clear name.
3. Decide which parameters it needs.
4. Write def, the name, parameters and a colon.
5. Write the indented body and return the result.
6. Call the function and test it with different arguments.
## examples
- `def square(n): return n * n` — `square(5)` gives 25.
- `def isEven(n): return n % 2 == 0` — `isEven(7)` gives False.
- `def average(lst): return sum(lst) / len(lst)`.
- `def maxOfTwo(a, b):` `if a > b: return a` `else: return b`.
- `import math` → `math.sqrt(81)` gives 9.0.
## applications
Functions are used in every real program: games (move, jump, score), apps (login, send message), science (formulas) and libraries that millions of programmers share.
## formulas
$$ def name(parameters): → body → return result || defining a function
$$ result = name(arguments) || calling a function
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Why: reuse code; shorter programs; easier to test. def: def greet(name): defines a function; colon and indented body. Parameters: values the function receives; def area(a, b). return: sends a result back; return a * b. Call: area(3, 4) gives 12; the function runs only when called. Scope: variables inside are local; built-in functions such as len, print, max." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Functions</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Why</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">reuse code</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">shorter programs</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">easy to test</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">def</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">def greet(name):</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">colon</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">indented body</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Parameters</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">inputs</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">def area(a, b):</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">arguments in call</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">return</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sends result back</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">return a * b</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">ends function</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Call</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">area(3, 4)</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">gives 12</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">runs when called</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Scope</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">local variables</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">inside only</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">built-in: len, max</text></svg><figcaption>A function is a named block of code defined with def; it takes parameters, may return a result with return, runs only when called and keeps its own local variables.</figcaption></figure>
## mistakes
- Defining a function but forgetting to call it.
- Calling a function before defining it.
- Forgetting brackets in the call: `greet` instead of `greet()`.
- Using print instead of return when the result is needed later.
- Trying to use a local variable outside the function.
## memorize
- def name(params):
- return sends the result back.
- Call: name(args).
- Local variables stay inside.
- import math → math.sqrt().
## connections
This lesson builds on **Lists and loops** and **Python: first programs**, and on Grade 7 **Conditions: if / else**. Next: **Computer networks basics**.
## advanced
**Default parameters.** `def greet(name="friend"):` — if no argument is given, the default is used.

**Recursion.** A function can call itself, for example to compute a factorial: n! = n × (n − 1)!.
## summary
A function is a named block of code that does one task; it lets us reuse code, shorten programs and test parts separately. We define it with def, the name, parameters in brackets and a colon, followed by an indented body. Defining does not run the function; it runs when we call it with arguments, for example area(3, 4). return sends a result back and ends the function, so the result can be stored or used in calculations; print only shows it. Variables inside a function are local. Python also has built-in functions such as len and max, and modules such as math that we import.
## revision
- Why functions?
- Defining a function.
- Calling a function.
- Parameters and arguments.
- return.
- Local variables.
## practice
What does this return: `def f(x): return x + 10` → `f(5)`? :: **15**
What is the difference between a parameter and an argument? :: **A parameter is the variable in the definition; an argument is the actual value passed in the call.**
Write a function `cube(n)` that returns n to the power 3. :: **def cube(n):** then, indented, **return n * n * n**
What does a function without return give? :: **None.**
## mcq
A function is defined with the keyword… | function | *def | return | call || Definition.
`return` in a function… | prints a value | *sends a result back | repeats the code | imports a module || Return.
In `def area(a, b):`, a and b are… | arguments | *parameters | modules | lists || Parameters.
A variable created inside a function is… | global | *local | a constant | a module || Scope.
## written
Write a function that takes a list of marks and returns the highest mark, without using max. :: **def highest(marks):**, **best = marks[0]**, **for m in marks: if m > best: best = m**, **return best**.
Explain why functions make programs easier to fix. :: **The code for a task is written in one place; if there is a mistake, you correct it once in the function and every call is fixed, instead of searching for repeated copies.**
## assessment
`def double(x): return x * 2` → `double(7)` equals… | 9 | *14 | 72 | 49 || Call.
Defining a function… | runs it immediately | *does not run it until called | deletes it | prints it || Definition.
To use `math.sqrt`, you first write… | include math | *import math | def math | return math || Modules.
`greet` without brackets… | calls the function | *does not call the function | causes SyntaxError always | returns None || Call.
Which line returns the sum of a and b? | print(a + b) | *return a + b | def a + b | sum = a + b only || Return.
A main advantage of functions is… | slower programs | *reusing code | more variables | longer code || Purpose.
## sources
- Azerbaijan Ministry of Science and Education — Informatics textbook, Grade 8.
- Python Software Foundation — The Python Tutorial: Defining Functions.
- W3Schools — Python Functions.
