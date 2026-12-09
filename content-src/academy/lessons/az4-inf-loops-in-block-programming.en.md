@title Loops in block programming
@level Grade 4 · Informatics · Digital skills
## intro
Imagine telling a robot to walk around a square room: *"Walk, turn. Walk, turn. Walk, turn. Walk, turn."* You say the same thing four times. Programmers do not like repeating themselves — they use a **loop**: *"Repeat 4 times: walk, turn."* In block programming environments like **Scratch**, loops are coloured blocks that wrap around other blocks. In this lesson you will learn what a loop is, how *repeat*, *forever* and *repeat until* work, and how to draw shapes with loops.
## objectives
- Explain what a loop is and why programmers use it.
- Use the blocks *repeat N*, *forever* and *repeat until*.
- Find the repeating pattern in an algorithm and replace it with a loop.
- Draw a square, a triangle and other shapes using a loop.
- Find and fix mistakes (bugs) in a program with a loop.
## explanation
**What is a loop?** A **loop** is an instruction that repeats a group of commands. The commands inside the loop are called the **loop body**. One run through the body is an **iteration**.

**Why use loops?**
- Programs become **shorter**: 4 blocks instead of 9.
- They are **easier to read** and **easier to change**: to change the side of the square, you change one number, not four.
- They avoid copy-paste mistakes.

**Scratch loop blocks** (orange "Control" blocks):
- **repeat 10** — repeats the body an exact number of times.
- **forever** — repeats again and again until you press the red Stop sign (good for animations and games).
- **repeat until ⟨condition⟩** — repeats until something becomes true, e.g. *repeat until touching edge*.

**Drawing a square.** A square has 4 equal sides and 4 right angles (90°). Using the **Pen** extension:
- *when green flag clicked → pen down → repeat 4 { move 100 steps, turn ↻ 90 degrees }*.

**Other shapes.** The sprite must turn a full circle (360°) in total, so for a shape with *n* equal sides: **turn = 360 ÷ n**.
- Triangle: repeat 3, turn 120°.
- Hexagon: repeat 6, turn 60°.

**Find the pattern.** To build a loop: write the steps, find the part that repeats, count how many times, put that part inside *repeat*.

**Bugs.** A mistake in a program is a **bug**; finding and fixing it is **debugging**. Common loop bugs: wrong number of repeats, a block outside the loop that should be inside, or the wrong angle.
## concepts
- A loop repeats a group of commands.
- Loop body; iteration.
- repeat N, forever, repeat until.
- Shapes: repeat n, turn 360 ÷ n.
- Debugging loops.
## terms
Loop :: a programming instruction that repeats a group of commands.
Loop body :: the commands inside a loop that are repeated.
Iteration :: one run through the loop body.
Sprite :: a character or object that moves on the Scratch stage.
Bug :: a mistake in a program; debugging means finding and fixing it.
## definitions
A loop in block programming :: a control block (such as repeat N, forever or repeat until) that wraps around other blocks and repeats them, making programs shorter, clearer and easier to change; for example repeat 4 × (move 100 steps, turn 90°) draws a square.
## steps
1. Write the algorithm step by step.
2. Find the steps that repeat.
3. Count how many times they repeat.
4. Put the repeating blocks inside a *repeat* block and set the number.
5. Run the program, check the result and debug if needed.
## examples
- Square: repeat 4 × (move 100, turn 90°).
- Triangle: repeat 3 × (move 100, turn 120°).
- A cat walking across the screen: forever × (move 10, next costume, wait 0.1 seconds).
- A ball falling: repeat until touching ground × (change y by −5).
- Clapping 5 times: repeat 5 × (play sound "clap").
## applications
Loops are everywhere: a washing machine repeats spins, a traffic light repeats its colours, a music app repeats a playlist, a game checks the keys again and again in a *forever* loop. In every programming language — Python, JavaScript, C++ — loops are one of the most important ideas.
## formulas
$$ repeat N × (body) || loop
$$ turn = 360° ÷ number of sides || regular shapes
$$ 4 × (move, turn 90°) = square || example
## diagram
<figure><svg viewBox="0 0 540 300" role="img" aria-label="Drawing a square: without a loop it takes 9 blocks; with a repeat 4 loop it takes 4 blocks; the result is a square of 4 equal sides" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="10.5"><text x="98" y="20" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Without a loop</text><rect x="16" y="30" width="164" height="20" rx="4" fill="#7bbf6a" fill-opacity="0.22" stroke="#7bbf6a"/><text x="23" y="44" fill="#f4efe4" font-size="10.5">when green flag clicked</text><rect x="16" y="54" width="164" height="20" rx="4" fill="#5dade2" fill-opacity="0.22" stroke="#5dade2"/><text x="23" y="68" fill="#f4efe4" font-size="10.5">move 100 steps</text><rect x="16" y="76" width="164" height="20" rx="4" fill="#5dade2" fill-opacity="0.22" stroke="#5dade2"/><text x="23" y="90" fill="#f4efe4" font-size="10.5">turn ↻ 90 degrees</text><rect x="16" y="98" width="164" height="20" rx="4" fill="#5dade2" fill-opacity="0.22" stroke="#5dade2"/><text x="23" y="112" fill="#f4efe4" font-size="10.5">move 100 steps</text><rect x="16" y="120" width="164" height="20" rx="4" fill="#5dade2" fill-opacity="0.22" stroke="#5dade2"/><text x="23" y="134" fill="#f4efe4" font-size="10.5">turn ↻ 90 degrees</text><rect x="16" y="142" width="164" height="20" rx="4" fill="#5dade2" fill-opacity="0.22" stroke="#5dade2"/><text x="23" y="156" fill="#f4efe4" font-size="10.5">move 100 steps</text><rect x="16" y="164" width="164" height="20" rx="4" fill="#5dade2" fill-opacity="0.22" stroke="#5dade2"/><text x="23" y="178" fill="#f4efe4" font-size="10.5">turn ↻ 90 degrees</text><rect x="16" y="186" width="164" height="20" rx="4" fill="#5dade2" fill-opacity="0.22" stroke="#5dade2"/><text x="23" y="200" fill="#f4efe4" font-size="10.5">move 100 steps</text><rect x="16" y="208" width="164" height="20" rx="4" fill="#5dade2" fill-opacity="0.22" stroke="#5dade2"/><text x="23" y="222" fill="#f4efe4" font-size="10.5">turn ↻ 90 degrees</text><text x="98" y="244" text-anchor="middle" fill="#a9a294" font-size="11">9 blocks</text><text x="276" y="20" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">With a loop</text><rect x="194" y="30" width="164" height="20" rx="4" fill="#7bbf6a" fill-opacity="0.22" stroke="#7bbf6a"/><text x="201" y="44" fill="#f4efe4" font-size="10.5">when green flag clicked</text><path d="M194 54 h164 v22 h-146 v48 h146 v16 h-164 z" fill="#c8b07e" fill-opacity="0.22" stroke="#c8b07e"/><text x="201" y="69" fill="#f4efe4" font-size="10.5" font-weight="bold">repeat 4</text><rect x="212" y="80" width="146" height="20" rx="4" fill="#5dade2" fill-opacity="0.22" stroke="#5dade2"/><text x="219" y="94" fill="#f4efe4" font-size="10.5">move 100 steps</text><rect x="212" y="102" width="146" height="20" rx="4" fill="#5dade2" fill-opacity="0.22" stroke="#5dade2"/><text x="219" y="116" fill="#f4efe4" font-size="10.5">turn ↻ 90 degrees</text><text x="276" y="160" text-anchor="middle" fill="#a9a294" font-size="11">4 blocks</text><text x="276" y="196" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="11.5">loop body</text><text x="276" y="212" text-anchor="middle" fill="#e8e2d4" font-size="10.5">the blocks that repeat</text><text x="455" y="20" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="12">Result</text><line x1="405" y1="80" x2="505" y2="80" stroke="#5dade2" stroke-width="3"/><circle cx="455.0" cy="80.0" r="9" fill="#1a2430" stroke="#c8b07e"/><text x="455.0" y="84.0" text-anchor="middle" fill="#c8b07e" font-size="10" font-weight="bold">1</text><line x1="505" y1="80" x2="505" y2="180" stroke="#5dade2" stroke-width="3"/><circle cx="505.0" cy="130.0" r="9" fill="#1a2430" stroke="#c8b07e"/><text x="505.0" y="134.0" text-anchor="middle" fill="#c8b07e" font-size="10" font-weight="bold">2</text><line x1="505" y1="180" x2="405" y2="180" stroke="#5dade2" stroke-width="3"/><circle cx="455.0" cy="180.0" r="9" fill="#1a2430" stroke="#c8b07e"/><text x="455.0" y="184.0" text-anchor="middle" fill="#c8b07e" font-size="10" font-weight="bold">3</text><line x1="405" y1="180" x2="405" y2="80" stroke="#5dade2" stroke-width="3"/><circle cx="405.0" cy="130.0" r="9" fill="#1a2430" stroke="#c8b07e"/><text x="405.0" y="134.0" text-anchor="middle" fill="#c8b07e" font-size="10" font-weight="bold">4</text><circle cx="405" cy="80" r="5" fill="#7bbf6a"/><text x="455" y="210" text-anchor="middle" fill="#e8e2d4" font-size="11">a square: 4 sides × 90°</text><rect x="16" y="258" width="508" height="34" rx="8" fill="#1a2430" stroke="#6f6a60"/><text x="270" y="280" text-anchor="middle" fill="#e8e2d4" font-size="11.5">Triangle: repeat 3 × (move 100, turn 120°) · Hexagon: repeat 6 × (move, turn 60°)</text></svg><figcaption>A loop repeats the blocks inside it: repeat 4 × (move, turn 90°) draws a square.</figcaption></figure>
## mistakes
- Putting *turn* outside the loop — the sprite draws one long line.
- Wrong number of repeats: *repeat 3* with *turn 90°* gives three sides of a square, not a triangle.
- Using *forever* when the action should stop.
- Forgetting *pen down* — nothing is drawn.
- Turning 60° for a triangle — the outside turn is 120°.
## memorize
- A loop repeats commands.
- repeat N · forever · repeat until.
- Body = blocks inside; iteration = one run.
- Shape with n sides: repeat n, turn 360 ÷ n.
- Bug → debugging.
## connections
This lesson builds on Grade 3 **Step-by-step instructions** (algorithms). It uses maths from **Types of angles** (right angle 90°) and multiplication: repeat 4 × 100 steps = 400 steps.
## advanced
**Nested loops** — a loop inside a loop. *repeat 6 × (repeat 4 × (move 50, turn 90°), turn 60°)* draws 6 squares turned around a point — a flower pattern.

**Loops with variables.** A variable can change on every iteration: *set size to 10, repeat 5 × (move size, turn 90°, change size by 10)* draws a spiral.
## summary
A loop repeats a group of commands. In Scratch, *repeat N* repeats an exact number of times, *forever* repeats until the program stops, and *repeat until* repeats until a condition is true. The blocks inside are the loop body; one run is an iteration. Loops make programs shorter and easier to change: repeat 4 × (move 100, turn 90°) draws a square, and for any shape with n equal sides the turn is 360° ÷ n. Mistakes are bugs; finding and fixing them is debugging.
## revision
- What a loop is.
- repeat, forever, repeat until.
- Drawing shapes.
- Debugging.
## practice
How many times should the loop repeat to draw a triangle? :: **3 times.**
What angle does the sprite turn for a hexagon? :: **360 ÷ 6 = 60 degrees.**
Rewrite with a loop: clap, clap, clap, clap, clap. :: **repeat 5 × (clap)**
Which loop is best for a game that runs all the time? :: **forever**
## mcq
A loop is used to… | delete blocks | *repeat commands | change colour only | stop the program || Repeat.
To draw a square, repeat… | 3 times | *4 times | 5 times | 6 times || 4 sides.
The blocks inside a loop are the… | sprite | *loop body | stage | costume || Body.
Turn for a triangle is… | 60° | *120° | 90° | 180° || 360 ÷ 3.
## written
Write a program with a loop that draws a hexagon with sides of 50 steps. :: **when green flag clicked → pen down → repeat 6 × (move 50 steps, turn 60 degrees)**
Find the bug: repeat 4 × (move 100 steps), turn 90 degrees. :: **The turn is outside the loop, so the sprite draws a straight line of 400 steps. Move the turn inside the loop.**
## assessment
Which block repeats until you press Stop? | repeat 10 | *forever | move 10 steps | turn 15 degrees || Forever.
One run through the loop body is called… | a bug | *an iteration | a sprite | a costume || Iteration.
repeat 5 × (move 20 steps) moves the sprite… | 20 steps | *100 steps | 25 steps | 5 steps || 5 × 20.
A mistake in a program is called… | a loop | *a bug | a block | a sprite || Bug.
Why use loops? | to make programs longer | *to make programs shorter and clearer | to slow down the computer | to remove the sprite || Shorter.
"repeat until touching edge" stops when… | the flag is clicked | *the sprite touches the edge | 10 seconds pass | the colour changes || Until.
## sources
- Scratch (MIT Media Lab) — «Getting Started» and Pen extension.
- Code.org — «Course C/D: Loops».
- Azerbaijan Ministry of Science and Education — Informatics textbook, Grade 4.
