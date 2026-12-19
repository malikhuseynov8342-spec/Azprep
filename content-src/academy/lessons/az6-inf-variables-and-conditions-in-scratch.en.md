@title Variables and conditions in Scratch
@level Grade 6 · Informatics · Working with information
## intro
Every computer game keeps track of something: your score, your lives, the time left. And games constantly make decisions: *if* you touch the enemy, you lose a life; *if* your score reaches 100, you go to the next level. In programming, the things we remember are stored in **variables**, and decisions are made with **conditions**. In this lesson you will learn to use both in **Scratch** — a free visual programming language where you build programs from colourful blocks.
## objectives
- Explain what a variable is and create one in Scratch.
- Use the blocks set, change and show variable.
- Build conditions with comparison and logic operators.
- Use if–then and if–then–else blocks.
- Combine variables, conditions and loops in a simple game.
## explanation
**1. Scratch reminder.** A Scratch project has a **stage** and **sprites**. Scripts are built from blocks of different colours: **Events** (yellow, e.g. *when green flag clicked*), **Motion** (blue), **Looks** (purple), **Control** (orange-gold: loops and conditions), **Operators** (green) and **Variables** (dark orange).

**2. Variables.** A **variable** is a named box in the computer's memory that stores a value which can **change** while the program runs. In the Variables category click **Make a Variable**, give it a meaningful name (*score, lives, time*) and choose *For all sprites* or *For this sprite only*. A box on the stage shows its current value.

**3. Working with variables.**
- **set score to 0** — gives a starting value (usually at the beginning, after the green flag).
- **change score by 1** — adds a number (use −1 to subtract).
- The round reporter block **score** can be placed inside other blocks, e.g. *say (score)*.
- **show/hide variable** — shows or hides the box on the stage.

**4. Conditions.** A **condition** is a question whose answer is **true** or **false**. In Scratch conditions are hexagonal blocks: comparisons from Operators (**>, <, =**), sensing blocks (*touching mouse-pointer?*, *key space pressed?*) and logic operators **and, or, not**: *score > 10 and lives > 0*.

**5. if–then and if–then–else.** The Control block **if ⟨condition⟩ then** runs the blocks inside only when the condition is true. **if ⟨condition⟩ then … else …** has two branches: one for true, one for false. To check a condition all the time, put the if block inside a **forever** loop.

**6. Example game.** *When green flag clicked → set score to 0 → forever: if touching Apple then change score by 1 and move the apple; if score = 10 then say "You win!" and stop all.*
## concepts
- Variable = named box with a changing value.
- set (start value), change (add).
- Condition = true or false.
- Comparisons > < = and logic and, or, not.
- if–then, if–then–else, often inside forever.
## terms
Variable :: a named memory location whose value can change during a program.
Value :: the data stored in a variable, e.g. a number or text.
Condition :: an expression that is either true or false.
Branching :: choosing which part of a program to run depending on a condition.
Comparison operator :: a symbol that compares values: >, <, =.
Logical operator :: and, or, not — combine or reverse conditions.
## definitions
Variables and conditions in Scratch :: a variable is a named memory box whose value can be set and changed while a Scratch program runs (blocks set, change, show), and a condition is a true-or-false expression built with comparison, sensing and logical operators, used in if–then and if–then–else blocks so that the program chooses which blocks to run.
## steps
1. Create a variable with a clear name.
2. Give it a starting value with set after the green flag.
3. Change it when something happens (change … by 1).
4. Build a condition from Operators or Sensing blocks.
5. Put the condition into if–then or if–then–else.
6. Use forever to check the condition all the time, then test the program.
## examples
- *set lives to 3*; when touching an enemy, *change lives by −1*.
- *if lives = 0 then say "Game over"*.
- *if key space pressed then change y by 10*.
- *if answer = 12 then say "Correct!" else say "Try again"* (quiz).
- *set timer to 30; repeat 30: wait 1 second, change timer by −1*.
## applications
Variables and conditions are the basis of all programs: games (scores, levels), quizzes (checking answers), calculators, smart home devices (*if the temperature < 18 then turn on the heating*), traffic lights and apps that react to users. Learning them in Scratch prepares you for languages like Python.
## formulas
$$ set score to 0 → change score by 1 || variable updates
$$ if condition then A else B || branching
$$ condition: true / false || logic
## diagram
<figure><svg viewBox="0 0 540 300" role="img" aria-label="A Scratch script. When green flag clicked; set score to 0; change score by 1; if score > 10 then say You win!, else say Keep going! Notes: set gives the variable a starting value; change adds to it; the green block is a condition that is true or false; if–else chooses one of two branches. A box explains that a variable is a named box in memory whose value can change." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Variables and conditions in Scratch</text><path d="M20 54 q0 -16 40 -16 h60 q20 0 24 16 h100 v26 h-224 z" fill="#ffbf00"/><text x="30" y="70" fill="#ffffff" font-size="11" font-weight="bold">when ⚑ clicked</text><rect x="20" y="82" width="200" height="26" rx="5" fill="#ff8c1a"/><text x="30" y="99" fill="#ffffff" font-size="11" font-weight="bold">set score to 0</text><rect x="20" y="110" width="200" height="26" rx="5" fill="#ff8c1a"/><text x="30" y="127" fill="#ffffff" font-size="11" font-weight="bold">change score by 1</text><path d="M20 138 h240 v26 h-216 v28 h216 v22 h-216 v28 h216 v18 h-240 z" fill="#ffab19"/><text x="30" y="155" fill="#ffffff" font-size="11" font-weight="bold">if</text><rect x="76" y="142" width="110" height="18" rx="9" fill="#59c059"/><text x="131" y="155" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="bold">score > 10</text><text x="194" y="155" fill="#ffffff" font-size="11" font-weight="bold">then</text><rect x="44" y="164" width="180" height="26" rx="5" fill="#9966ff"/><text x="54" y="181" fill="#ffffff" font-size="11" font-weight="bold">say You win!</text><text x="30" y="207" fill="#ffffff" font-size="11" font-weight="bold">else</text><rect x="44" y="214" width="180" height="26" rx="5" fill="#9966ff"/><text x="54" y="231" fill="#ffffff" font-size="11" font-weight="bold">say Keep going!</text><line x1="268" y1="96" x2="286" y2="96" stroke="#ff8c1a" stroke-width="2"/><text x="292" y="100" fill="#e8e2d4" font-size="10.5">set — starting value</text><line x1="268" y1="124" x2="286" y2="124" stroke="#ff8c1a" stroke-width="2"/><text x="292" y="128" fill="#e8e2d4" font-size="10.5">change — add to the value</text><line x1="268" y1="152" x2="286" y2="152" stroke="#59c059" stroke-width="2"/><text x="292" y="156" fill="#e8e2d4" font-size="10.5">condition — true or false</text><line x1="268" y1="204" x2="286" y2="204" stroke="#ffab19" stroke-width="2"/><text x="292" y="208" fill="#e8e2d4" font-size="10.5">if–else — choose one branch</text><rect x="290" y="236" width="230" height="40" rx="8" fill="#1a2430" stroke="#ff8c1a"/><text x="405" y="254" text-anchor="middle" fill="#ff8c1a" font-size="11" font-weight="bold">variable = named box in memory</text><text x="405" y="269" text-anchor="middle" fill="#e8e2d4" font-size="10">score: 0 → 1 → 2 → …</text></svg><figcaption>A variable stores a value that can change; a condition decides which blocks run.</figcaption></figure>
## mistakes
- Forgetting to set a starting value — the score keeps the old value from last time.
- Using if outside a loop when the condition must be checked all the time.
- Confusing set (replace the value) with change (add to the value).
- Giving variables unclear names like a or x1.
- Using = when you mean > or < (score = 10 misses 11 if score jumps by 2).
## memorize
- Variable — named box with a value.
- set = start, change = add.
- Condition — true or false.
- if–then, if–then–else.
- Check often with forever.
## connections
This lesson builds on Grade 5 **Algorithms and flowcharts** — a condition is the rhombus in a flowchart. It follows **Spreadsheets: cells and formulas**, where IF works in a similar way.
## advanced
**Lists.** Scratch also has lists — a variable that stores many values, for example all the answers in a quiz.

**Nested conditions.** An if block can be inside another if block: *if lives > 0 then (if score > 50 then …)*. Combining with *and/or* is often simpler.
## summary
In Scratch, a variable is a named box in memory whose value can change while the program runs. You create it with Make a Variable, give it a starting value with set and update it with change. A condition is a true-or-false question built from comparison operators (>, <, =), sensing blocks and logical operators (and, or, not). The if–then block runs blocks only when a condition is true, and if–then–else chooses between two branches. Placing conditions inside a forever loop lets a program react all the time — the basis of games, quizzes and real-world programs.
## revision
- Scratch blocks.
- Variables.
- set and change.
- Conditions and operators.
- if–then, if–then–else.
## practice
Which block gives a variable its starting value? :: **set … to …**
score is 5. After "change score by 3", what is score? :: **8**
Is the condition 7 > 10 true or false? :: **False.**
Which block chooses between two actions? :: **if … then … else**
## mcq
A variable is… | a sprite | *a named box storing a value | a background | a sound || Variable.
"change score by −1"… | sets score to −1 | *subtracts 1 from score | doubles score | deletes score || Change.
Conditions in Scratch have the shape of a… | circle | *hexagon | square | star || Hexagon.
To check a condition all the time, put if inside… | when flag clicked only | *forever | say | wait || Forever.
## written
Explain the difference between "set" and "change". :: **"set" replaces the value with a new one (set score to 0 makes it 0); "change" adds a number to the current value (change score by 1 makes 5 into 6).**
Describe a script for a quiz question "What is 6 × 7?" using a condition. :: **ask "What is 6 × 7?" and wait; if answer = 42 then say "Correct!" and change score by 1, else say "Try again".**
## assessment
Variables are found in the category coloured… | blue | *dark orange | green | purple || Category.
The result of a condition is… | a number | *true or false | a sprite | a colour || Boolean.
"score > 10 and lives > 0" is true when… | one part is true | *both parts are true | both are false | never || And.
Which operator reverses a condition? | and | *not | or | = || Not.
If score = 10 and you run "set score to 0", score becomes… | 10 | *0 | 1 | −10 || Set.
In a flowchart, a condition is drawn as a… | rectangle | *rhombus | oval | arrow || Rhombus.
## sources
- Scratch (MIT Media Lab) — «Scratch Wiki: Variables» and «If () Then».
- Code.org — «Conditionals» lessons.
- Azerbaijan Ministry of Science and Education — Informatics textbook, Grade 6.
