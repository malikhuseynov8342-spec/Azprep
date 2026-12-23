@title Elimination method
@level Grade 7 · Mathematics · Systems of linear equations
## intro
Look at the system { x + y = 5; x − y = 1 }. If we simply **add** the two equations, y disappears: 2x = 6, so x = 3, and then y = 2. This trick is the **elimination method** (in Azerbaijani schools — *toplama üsulu*, "addition method"). It is often faster than substitution, especially when no variable has coefficient 1. In this lesson you will learn how and when to use it.
## objectives
- Explain the idea of the elimination (addition) method.
- Solve systems where coefficients are already opposite.
- Multiply equations to make coefficients opposite.
- Choose between substitution and elimination.
- Recognise systems with no solutions or infinitely many.
## explanation
**1. Idea.** If both equations are true, their **sum** (or difference) is also true. We add the equations so that **one variable disappears** (is eliminated).

**2. Opposite coefficients.** In { x + y = 5; x − y = 1 } the coefficients of y are 1 and −1. Adding: 2x = 6 → x = 3; then 3 + y = 5 → y = 2. Answer (3; 2).

**3. Equal coefficients — subtract.** In { 3x + 2y = 12; x + 2y = 8 } subtract the second from the first: 2x = 4 → x = 2; then 2 + 2y = 8 → y = 3.

**4. Making coefficients opposite.** Multiply one or both equations by suitable numbers:
{ 2x + 3y = 13; 3x − y = 3 }. Multiply the second by 3: 9x − 3y = 9. Add to the first: 11x = 22 → x = 2; then 3 · 2 − y = 3 → y = 3. Answer (2; 3).
Sometimes both equations must be multiplied: { 3x + 2y = 7; 2x + 3y = 8 } → first × 2, second × (−3) → 6x + 4y = 14 and −6x − 9y = −24 → −5y = −10 → y = 2, x = 1.

**5. Algorithm.**
1. Choose a variable to eliminate.
2. Multiply equations so its coefficients become opposite numbers.
3. Add the equations.
4. Solve the equation in one variable.
5. Substitute into an original equation to find the other variable.
6. Check.

**6. Special results.** 0 = 0 → infinitely many solutions; 0 = number ≠ 0 → no solutions.

**7. Which method?** Substitution — when a variable has coefficient ±1 or is already expressed. Elimination — when coefficients are opposite, equal or easy to make so.
## concepts
- Add equations → one variable disappears.
- Opposite coefficients — add.
- Equal coefficients — subtract.
- Multiply to make coefficients opposite.
- 0 = 0 or 0 = c — special cases.
## terms
Elimination (addition) method (toplama üsulu) :: solving a system by adding equations to remove a variable.
Opposite numbers (əks ədədlər) :: numbers like 3 and −3 whose sum is 0.
Eliminate (yox etmək) :: remove a variable from an equation.
Multiplier (vuruq) :: the number by which an equation is multiplied.
Equivalent system (eynigüclü sistem) :: a system with the same solutions.
Original equation (ilkin tənlik) :: an equation of the given system.
## definitions
Elimination (addition) method :: a method of solving a system of two linear equations in which the equations are multiplied by suitable numbers so that the coefficients of one variable become opposite, and then added term by term; the variable disappears, the resulting one-variable equation is solved, and the other variable is found by substituting into an original equation.
## steps
1. Write both equations in the form ax + by = c, one under the other.
2. Choose which variable to eliminate.
3. Multiply equation(s) to get opposite coefficients.
4. Add the equations; solve for the remaining variable.
5. Substitute to find the second variable.
6. Check in both equations; write (x; y).
## examples
- { 2x + y = 7; 3x − y = 8 } → 5x = 15 → x = 3, y = 1.
- { x + 4y = 9; x + y = 3 } → subtract: 3y = 6 → y = 2, x = 1.
- { 5x − 2y = 1; 3x + 4y = 11 } → first × 2: 10x − 4y = 2; add: 13x = 13 → x = 1, y = 2.
- { 2x − 3y = 4; 4x − 6y = 8 } → second − 2 × first: 0 = 0 — infinitely many.
- { x + y = 2; x + y = 5 } → subtract: 0 = 3 — no solutions.
## applications
The elimination method is used for systems from physics (forces, currents), chemistry (balancing), economics (prices) and in computer algorithms (Gaussian elimination), which solve systems with thousands of variables.
## formulas
$$ (a₁x + b₁y) + (a₂x + b₂y) = c₁ + c₂ || adding equations
$$ b₁ = −b₂ → y disappears || opposite coefficients
$$ multiply by k: kax + kby = kc || equivalent equation
## diagram
<figure><svg viewBox="0 0 540 300" role="img" aria-label="Two lines on a coordinate plane: blue x + y = 5 and green x − y = 1. They intersect at the red point (3; 2). Card: adding the equations gives 2x = 6, so x = 3, and then y = 2. The solution of the system is the intersection point." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11"><text x="270" y="18" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Elimination: x + y = 5, x − y = 1</text><defs><clipPath id="cp"><rect x="90" y="40" width="220" height="220"/></clipPath><marker id="ax" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#e8e2d4"/></marker></defs><line x1="90" y1="40" x2="90" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="90" y1="260" x2="310" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="112" y1="40" x2="112" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="90" y1="238" x2="310" y2="238" stroke="#2c3642" stroke-width="1"/><line x1="134" y1="40" x2="134" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="90" y1="216" x2="310" y2="216" stroke="#2c3642" stroke-width="1"/><line x1="156" y1="40" x2="156" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="90" y1="194" x2="310" y2="194" stroke="#2c3642" stroke-width="1"/><line x1="178" y1="40" x2="178" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="90" y1="172" x2="310" y2="172" stroke="#2c3642" stroke-width="1"/><line x1="200" y1="40" x2="200" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="90" y1="150" x2="310" y2="150" stroke="#2c3642" stroke-width="1"/><line x1="222" y1="40" x2="222" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="90" y1="128" x2="310" y2="128" stroke="#2c3642" stroke-width="1"/><line x1="244" y1="40" x2="244" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="90" y1="106" x2="310" y2="106" stroke="#2c3642" stroke-width="1"/><line x1="266" y1="40" x2="266" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="90" y1="84" x2="310" y2="84" stroke="#2c3642" stroke-width="1"/><line x1="288" y1="40" x2="288" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="90" y1="62" x2="310" y2="62" stroke="#2c3642" stroke-width="1"/><line x1="310" y1="40" x2="310" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="90" y1="40" x2="310" y2="40" stroke="#2c3642" stroke-width="1"/><line x1="86" y1="150" x2="318" y2="150" stroke="#e8e2d4" stroke-width="1.5" marker-end="url(#ax)"/><line x1="200" y1="266" x2="200" y2="34" stroke="#e8e2d4" stroke-width="1.5" marker-end="url(#ax)"/><text x="314" y="164" fill="#e8e2d4">x</text><text x="206" y="40" fill="#e8e2d4">y</text><text x="112" y="163" text-anchor="middle" fill="#a9a294" font-size="9">-4</text><text x="196" y="241" text-anchor="end" fill="#a9a294" font-size="9">-4</text><text x="156" y="163" text-anchor="middle" fill="#a9a294" font-size="9">-2</text><text x="196" y="197" text-anchor="end" fill="#a9a294" font-size="9">-2</text><text x="244" y="163" text-anchor="middle" fill="#a9a294" font-size="9">2</text><text x="196" y="109" text-anchor="end" fill="#a9a294" font-size="9">2</text><text x="288" y="163" text-anchor="middle" fill="#a9a294" font-size="9">4</text><text x="196" y="65" text-anchor="end" fill="#a9a294" font-size="9">4</text><text x="196" y="162" text-anchor="end" fill="#a9a294" font-size="9">0</text><line clip-path="url(#cp)" x1="68" y1="-92" x2="332" y2="172" stroke="#5dade2" stroke-width="2.4"/><circle cx="200" cy="40" r="4" fill="#5dade2"/><rect x="340" y="52" width="186" height="48" rx="8" fill="#1a2430" stroke="#5dade2"/><text x="433" y="72" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12.5">x + y = 5</text><text x="433" y="90" text-anchor="middle" fill="#a9a294" font-size="10">y = −x + 5</text><line clip-path="url(#cp)" x1="68" y1="304" x2="332" y2="40" stroke="#7bbf6a" stroke-width="2.4"/><circle cx="200" cy="172" r="4" fill="#7bbf6a"/><rect x="340" y="110" width="186" height="48" rx="8" fill="#1a2430" stroke="#7bbf6a"/><text x="433" y="130" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12.5">x − y = 1</text><text x="433" y="148" text-anchor="middle" fill="#a9a294" font-size="10">y = x − 1</text><circle cx="266" cy="106" r="4.5" fill="#ef3340" stroke="#111" stroke-width="1"/><rect x="340" y="168" width="186" height="48" rx="8" fill="#1a2430" stroke="#ef3340"/><text x="433" y="188" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12.5">add: 2x = 6</text><text x="433" y="206" text-anchor="middle" fill="#a9a294" font-size="10">x = 3, y = 2 → (3; 2)</text><text x="433" y="236" text-anchor="middle" fill="#c8b07e" font-size="10.5">y is eliminated</text><text x="433" y="254" text-anchor="middle" fill="#c8b07e" font-size="10.5">solution = intersection point</text></svg><figcaption>Elimination: adding x + y = 5 and x − y = 1 removes y; the solution (3; 2) is the intersection point of the two lines.</figcaption></figure>
## mistakes
- Multiplying only the left side of an equation by a number.
- Adding when the coefficients are equal (they should be subtracted).
- Sign errors when multiplying by a negative number.
- Forgetting to find the second variable.
- Not lining up like terms under each other.
## memorize
- Opposite → add.
- Equal → subtract.
- Multiply the whole equation.
- Find the second variable.
- Check.
## connections
This lesson follows **Substitution method** and **Linear equations in two variables**. Next: **Word problems with systems**.
## advanced
**Gaussian elimination.** The same idea, applied step by step, solves systems with three or more variables; it is the basis of many computer algorithms.

**Determinant test.** For { a₁x + b₁y = c₁; a₂x + b₂y = c₂ } there is exactly one solution if a₁b₂ − a₂b₁ ≠ 0.
## summary
In the elimination (addition) method the equations of a system are multiplied by suitable numbers so that the coefficients of one variable become opposite, and then the equations are added; that variable disappears, leaving an equation in one variable. If the coefficients are already equal, the equations are subtracted. After finding one variable, the other is found by substituting into an original equation, and the pair is checked. A result 0 = 0 means infinitely many solutions, 0 = c (c ≠ 0) means none. Elimination is convenient when no variable has coefficient ±1; substitution — when one does.
## revision
- Idea.
- Adding and subtracting.
- Multiplying equations.
- Algorithm.
- Choosing a method.
## practice
Solve { x + y = 9; x − y = 3 }. :: **(6; 3)**
Solve { 3x + 2y = 8; x + 2y = 4 }. :: **(2; 1)**
Solve { 2x + 5y = 1; 3x − 5y = 14 }. :: **(3; −1)**
What do you get for { x − y = 1; 2x − 2y = 5 }? :: **0 = 3 — no solutions.**
## mcq
In { 4x + y = 9; 2x − y = 3 } we should… | subtract | *add | multiply by 0 | divide || Opposite coefficients.
After adding { x + 3y = 7; −x + y = 1 } we get… | 2x = 8 | *4y = 8 | 4y = 6 | 0 = 8 || Addition.
To eliminate x in { 2x + y = 5; 3x − 2y = 4 } multiply… | only the first by 2 | *the first by 3 and the second by −2 | both by 0 | the second by 2 || Factors.
0 = 0 after adding means… | no solutions | *infinitely many solutions | one solution | error || Special case.
## written
Explain when elimination is more convenient than substitution. :: **When no variable has coefficient ±1 (expressing would give fractions) or when the coefficients of one variable are already opposite or equal, elimination avoids fractions and is faster.**
Solve { 3x + 4y = 18; 5x − 2y = 4 } by elimination and check. :: **Second × 2: 10x − 4y = 8; add: 13x = 26 → x = 2; 6 + 4y = 18 → y = 3. Check: 6 + 12 = 18 ✓, 10 − 6 = 4 ✓. Answer (2; 3).**
## assessment
{ 2x + y = 10; 2x − y = 2 } → x = … | 2 | *3 | 4 | 6 || 4x = 12.
In { x + 2y = 7; x − y = 1 } subtracting gives… | 3x = 6 | *3y = 6 | y = 8 | 2x = 8 || Subtraction.
Multiplying x − y = 2 by 3 gives… | 3x − y = 6 | *3x − 3y = 6 | 3x − 3y = 2 | x − 3y = 6 || Whole equation.
{ x + y = 3; x + y = 4 } has… | one solution | *no solutions | infinitely many | two solutions || 0 = 1.
The elimination method is the basis of… | Pythagoras' theorem | *Gaussian elimination in computers | the area formula | percentages || Application.
The solution of { x + y = 5; x − y = 1 } is… | (2; 3) | *(3; 2) | (4; 1) | (5; 0) || Calculate.
## sources
- Azerbaijan Ministry of Science and Education — Mathematics textbook, Grade 7.
- Azerbaijan Ministry of Science and Education — Mathematics curriculum, grades 5–9.
- Makarychev Yu. N. et al. — «Algebra 7».
