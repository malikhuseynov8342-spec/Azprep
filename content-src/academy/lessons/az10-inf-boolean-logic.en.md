@title Boolean logic
@level Grade 10 · Informatics · Computer science
## intro
A computer may look as if it can do anything — play videos, recognise faces, translate languages — but deep inside it works with only two values: **1** and **0**, **true** and **false**. Every decision a program makes, from *“Is the password correct?”* to *“Should the car brake now?”*, comes down to combining such true-or-false answers. The mathematics of these operations was invented in the 19th century by the English mathematician **George Boole**, long before computers existed, and is therefore called **Boolean logic**. In this lesson you will learn Boolean values and statements, the main operations **NOT**, **AND**, **OR** and **XOR**, truth tables, the order of operations and important laws, how logic gates build computer circuits, and how Boolean logic is used in programming and searching.
## objectives
- Explain what Boolean values and logical statements are.
- Apply the operations NOT, AND, OR and XOR and build truth tables.
- Evaluate logical expressions using the order of operations.
- Use De Morgan’s laws to simplify and negate expressions.
- Describe logic gates and the use of Boolean logic in programming.
## explanation
**1. Boolean values and statements.** A **Boolean value** can be only **true** or **false**, written in computers as **1** and **0**. A **logical statement** is a sentence that is either true or false: *“Baku is the capital of Azerbaijan”* (true), *“5 > 8”* (false). Questions and commands such as *“Close the door!”* are not statements. In 1854 **George Boole** (1815–1864) described an algebra of such statements, and in 1937 the American engineer **Claude Shannon** showed that it can describe electrical switching circuits — the idea on which all digital computers are based. Statements are often denoted by letters: A, B, C.

**2. NOT, AND, OR.** **NOT** (negation, ¬A) **inverts** a value: NOT 1 = 0 and NOT 0 = 1. **AND** (conjunction, A ∧ B) is true **only when both** operands are true: 1 AND 1 = 1, but 1 AND 0 = 0, 0 AND 1 = 0, 0 AND 0 = 0 — it works like **multiplication** of 0s and 1s. **OR** (disjunction, A ∨ B) is true when **at least one** operand is true: 0 OR 0 = 0, while 0 OR 1 = 1, 1 OR 0 = 1 and 1 OR 1 = 1. Example: *“I will go to the park if it is sunny AND I have finished my homework”* requires both conditions; *“The shop accepts cash OR card”* is satisfied by either one.

**3. XOR and truth tables.** **XOR** (exclusive OR, A ⊕ B) is true when the operands are **different**: 1 XOR 0 = 1 and 0 XOR 1 = 1, but 1 XOR 1 = 0 and 0 XOR 0 = 0. A **truth table** lists the result of an expression for **every combination** of input values. With **n** variables there are **2ⁿ** rows: 2 variables give 4 rows, 3 variables give 8 rows. To build a table, list all combinations in binary order (00, 01, 10, 11), add a column for each intermediate result and finally the column for the whole expression.

**4. Order of operations and laws.** Without brackets, operations are performed in the order **NOT → AND → OR** (like multiplication before addition in arithmetic); brackets change the order. Example: for A = 1, B = 0, C = 1, the expression *NOT A OR B AND C* = 0 OR (0 AND 1) = 0 OR 0 = **0**, while *NOT (A OR B) AND C* = NOT 1 AND 1 = 0 AND 1 = **0**. Useful laws: **double negation** NOT (NOT A) = A; A AND 1 = A; A OR 0 = A; A AND NOT A = 0; A OR NOT A = 1. **De Morgan’s laws** show how to negate combined statements: **NOT (A AND B) = NOT A OR NOT B**, and **NOT (A OR B) = NOT A AND NOT B**. *“It is not true that the shop is open and has bread”* means *“the shop is closed or it has no bread”*.

**5. Logic gates.** Inside a processor, Boolean operations are performed by **logic gates** — tiny electronic circuits made of **transistors**. An **AND gate** outputs 1 only if both inputs are 1; an **OR gate** if at least one input is 1; a **NOT gate** (inverter) reverses its input; **NAND** and **NOR** are AND and OR followed by NOT; an **XOR gate** outputs 1 for different inputs. Combining gates produces circuits that calculate: a **half adder** adds two bits using an XOR gate for the **sum** and an AND gate for the **carry** (1 + 1 = 10 in binary). A modern processor contains **billions** of transistors forming such gates; NAND alone is enough to build any other gate.

**6. Boolean logic in programming and searching.** Programming languages use Boolean expressions in conditions and loops. In Python the operators are **and**, **or** and **not**: `if age >= 16 and hasTicket:` lets a person in only if both are true; `if day == "Saturday" or day == "Sunday":` checks for the weekend; `while not found:` repeats until something is found. Comparisons such as `==`, `!=`, `<`, `>=` produce Boolean values. Python uses **short-circuit evaluation**: in *A and B*, if A is False, B is not checked. Search engines and databases also use Boolean logic: *cats AND dogs* narrows a search, *cats OR dogs* widens it, and *cats NOT lions* excludes results.
## concepts
- Boolean values: true / false, 1 / 0; a logical statement is either true or false.
- NOT inverts; AND is true only if both are true; OR is true if at least one is true.
- XOR is true when the inputs are different; a truth table has 2ⁿ rows.
- Order: NOT, then AND, then OR; brackets change the order.
- De Morgan: NOT (A AND B) = NOT A OR NOT B; NOT (A OR B) = NOT A AND NOT B.
- Logic gates build circuits; programs use and, or, not in conditions.
## terms
Boolean value (bul qiyməti) :: a value that can only be true (1) or false (0).
Logical statement (məntiqi ifadə) :: a sentence that is either true or false.
Conjunction (konyunksiya) :: the AND operation, true only when both operands are true.
Disjunction (dizyunksiya) :: the OR operation, true when at least one operand is true.
Truth table (doğruluq cədvəli) :: a table showing the result of an expression for all input combinations.
Logic gate (məntiqi ventil) :: an electronic circuit that performs a Boolean operation.
## definitions
Boolean logic :: the branch of mathematics and computer science that deals with values that are either true or false and with operations such as NOT, AND, OR and XOR on them; it is the basis of digital electronic circuits and of conditions in computer programs.
## steps
1. Identify the variables and their values.
2. Calculate NOT operations first.
3. Then calculate AND operations.
4. Then calculate OR operations.
5. Respect brackets — they are calculated first.
6. For a truth table, repeat for all 2ⁿ combinations.
## examples
- NOT 0 = 1; 1 AND 0 = 0; 1 OR 0 = 1; 1 XOR 1 = 0.
- `5 > 3 and 2 > 4` → True and False → **False**.
- `not (x > 10)` is the same as `x <= 10`.
- Half adder: 1 + 1 → sum 0 (XOR), carry 1 (AND).
- Search: *Azerbaijan AND tourism NOT oil*.
## applications
Boolean logic is used in designing processors and memory, writing conditions in every program, building search filters in online shops and libraries, setting up spreadsheet formulas (IF with AND/OR), database queries and even in electronic devices such as alarms and traffic lights.
## formulas
$$ A AND B = 1 only if A = 1 and B = 1 || conjunction
$$ A OR B = 0 only if A = 0 and B = 0 || disjunction
$$ NOT (A AND B) = NOT A OR NOT B; NOT (A OR B) = NOT A AND NOT B || De Morgan’s laws
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Values: True or False; 1 or 0; George Boole. NOT: inverts; NOT 1 equals 0; NOT 0 equals 1. AND: 1 only if both are 1; like multiplication; A and B. OR: 1 if at least one is 1; 0 only if both are 0; A or B. Laws: NOT first, then AND, then OR; De Morgan’s laws; truth table has 2 to the n rows. Uses: logic gates; if conditions; search queries." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Boolean logic</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Values</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">True / False</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1 / 0</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">George Boole</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">NOT</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">inverts</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">NOT 1 = 0</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">NOT 0 = 1</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">AND</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1 only if both 1</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">like ×</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">A and B</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">OR</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1 if any is 1</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">0 only if both 0</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">A or B</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Rules</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">NOT → AND → OR</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">De Morgan</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">2ⁿ rows</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Uses</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">logic gates</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">if conditions</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">search queries</text></svg><figcaption>Boolean logic works with two values, true and false, and the operations NOT, AND and OR — the basis of computer circuits and program conditions.</figcaption></figure>
## mistakes
- Thinking OR means “only one of them” — that is XOR; OR is also true when both are true.
- Calculating from left to right and ignoring the priority NOT → AND → OR.
- Negating “A and B” as “not A and not B” — by De Morgan it is “not A or not B”.
- Forgetting that a truth table for 3 variables needs 8 rows, not 6.
- In Python writing `if x == 1 or 2:` — it must be `if x == 1 or x == 2:`.
## memorize
- NOT 1 = 0; NOT 0 = 1.
- AND: 1 only if both 1.
- OR: 0 only if both 0.
- Order: NOT → AND → OR.
- 2ⁿ rows in a truth table.
## connections
This lesson builds on **Number systems: binary**, **Conditions: if / else**, **Loops**, **Variables and data types** and **Hardware and software**.
## advanced
**Logic in exams.** Tasks often ask for which values of x an expression such as *NOT (x > 3) AND (x < 7)* is true; solve each part and combine.

**From logic to arithmetic.** A full adder joins two half adders to add three bits; chains of full adders add whole binary numbers, which is how the arithmetic unit of a processor works.
## summary
Boolean logic works with only two values, true and false (1 and 0), and was created by George Boole in the 19th century; Claude Shannon applied it to electrical circuits in 1937. NOT inverts a value, AND is true only when both operands are true, OR is true when at least one is true, and XOR is true when they are different. A truth table lists the result for all 2ⁿ combinations of n variables. Without brackets the order is NOT, then AND, then OR, and De Morgan’s laws show how to negate combined statements. Logic gates built from transistors perform these operations in processors, and combinations such as the half adder carry out arithmetic. In programming, the operators and, or and not are used in conditions and loops, and search engines use Boolean operators to filter results.
## revision
- Boolean values and statements.
- NOT, AND, OR.
- XOR and truth tables.
- Order of operations and laws.
- Logic gates.
- Boolean logic in programming and searching.
## practice
Calculate: NOT 1 OR 0 AND 1. :: **0** (NOT 1 = 0; 0 AND 1 = 0; 0 OR 0 = 0).
How many rows does a truth table for 4 variables have? :: **16 (2⁴).**
Apply De Morgan’s law to NOT (A OR B). :: **NOT A AND NOT B.**
What does `True and not False` give in Python? :: **True.**
## mcq
1 AND 0 = … | 1 | *0 | 2 | 10 || AND.
0 OR 1 = … | 0 | *1 | 01 | 10 || OR.
Which operation is performed first without brackets? | OR | *NOT | AND | XOR || Priority.
1 XOR 1 = … | 1 | *0 | 2 | 11 || XOR.
## written
Build the truth table for A AND NOT B. :: **A=0,B=0 → 0; A=0,B=1 → 0; A=1,B=0 → 1; A=1,B=1 → 0. The expression is true only when A = 1 and B = 0.**
Write a Python condition that is true for numbers from 10 to 20 inclusive and explain it. :: **`if x >= 10 and x <= 20:` — both comparisons must be true, so AND is used (in Python also `10 <= x <= 20`).**
## assessment
A Boolean value can be… | any number | *true or false | a word | a fraction || Values.
NOT (A AND B) equals… | NOT A AND NOT B | *NOT A OR NOT B | A OR B | A AND B || De Morgan.
A truth table for 3 variables has… | 3 rows | *8 rows | 6 rows | 9 rows || Truth tables.
In a half adder the carry is produced by… | an OR gate | *an AND gate | a NOT gate | an XOR gate || Gates.
The founder of Boolean algebra is… | Alan Turing | *George Boole | Claude Shannon | Charles Babbage || History.
In a search engine, “cats NOT lions”… | adds results about lions | *excludes results about lions | finds only lions | finds nothing || Searching.
## sources
- Azerbaijan Ministry of Science and Education — Informatics textbook, Grade 10.
- Khan Academy — Computer science: Boolean logic (khanacademy.org).
- Python Software Foundation — Python documentation: Boolean operations (docs.python.org).
