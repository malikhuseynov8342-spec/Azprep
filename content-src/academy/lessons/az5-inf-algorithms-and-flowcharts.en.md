@title Algorithms and flowcharts
@level Grade 5 · Informatics · Information and computers
## intro
A recipe for dolma, directions to your friend's house, the rules of a game, a program in a phone — all of them are **algorithms**: exact sequences of steps that lead to a result. The word comes from the name of the 9th-century scholar **al-Khwarizmi**, whose books taught step-by-step methods of calculation. In this lesson you will learn what an algorithm is, what properties it must have, how to draw it as a **flowchart** and what the three basic structures are.
## objectives
- Define an algorithm and give everyday examples.
- Name the properties of an algorithm.
- Name the ways of writing algorithms.
- Use flowchart symbols correctly.
- Recognise linear, branching and loop algorithms.
## explanation
**1. What is an algorithm?** An **algorithm** (*alqoritm*) is a clear, ordered sequence of instructions that leads from the starting data to the result. The one who carries it out — a person, a robot or a computer — is the **executor**.

**2. Properties of an algorithm.**
- **Discreteness** — it is divided into separate steps.
- **Clarity** — each step is understandable to the executor.
- **Determinacy** — each step is exact; the same input always gives the same result.
- **Finiteness** — it ends after a finite number of steps.
- **Effectiveness** — it leads to the needed result.

**3. Ways of writing.** In words (a numbered list), as a **flowchart** (a diagram), or in a programming language.

**4. Flowchart symbols.**
- **Oval** — start and end.
- **Parallelogram** — input and output of data.
- **Rectangle** — an action (calculation, command).
- **Diamond** — a decision (condition) with two exits: *yes* and *no*.
- **Arrows** — the order of steps.

**5. Three basic structures.**
- **Linear** — steps follow one after another: *get up → wash → dress → have breakfast*.
- **Branching** — the next step depends on a condition: *If it is raining, take an umbrella; otherwise, take a cap.*
- **Loop** (cyclic) — steps repeat while a condition holds or a set number of times: *Repeat 10 times: jump.*

**6. Example (branching).** Check if a number is even: input *n*; if the remainder of *n* ÷ 2 (written *n mod 2*) is 0, output "even", otherwise output "odd".
## concepts
- Algorithm = exact ordered steps to a result.
- Properties: discrete, clear, determinate, finite, effective.
- Words, flowchart, program.
- Oval, parallelogram, rectangle, diamond, arrows.
- Linear, branching, loop.
## terms
Algorithm (alqoritm) :: an exact, ordered sequence of steps leading to a result.
Executor (icraçı) :: the one who carries out an algorithm: a person, robot or computer.
Flowchart (blok-sxem) :: a diagram of an algorithm made of standard shapes and arrows.
Condition (şərt) :: a question with the answer yes or no that decides the next step.
Branching (budaqlanma) :: a structure in which the path depends on a condition.
Loop (dövr) :: a structure in which steps are repeated.
## definitions
Algorithm and flowchart :: an algorithm is a clear, finite, ordered sequence of instructions that an executor carries out to get a result; it must be discrete, clear, determinate, finite and effective; it can be written in words, as a program or as a flowchart, where ovals mark start and end, parallelograms input and output, rectangles actions, diamonds conditions and arrows the order; algorithms are built from three structures — linear, branching and loop.
## steps
1. State the task and the result you need.
2. Identify the input data.
3. Break the solution into simple steps.
4. Decide where conditions or repetitions are needed.
5. Draw the flowchart with the correct shapes.
6. Test it on an example ("trace" it step by step).
## examples
- Linear: boil water → put tea in the pot → pour water → wait 5 minutes.
- Branching: if the traffic light is green, cross; otherwise, wait.
- Loop: while there are dirty plates, wash a plate.
- Calculation: input a, b → s = a + b → output s.
- Robot: repeat 4 times: move forward 10 steps, turn right 90° — a square.
## applications
Algorithms are everywhere: navigation apps find routes, search engines sort results, games control characters, washing machines run programs, and doctors follow treatment protocols. Learning to think in algorithms helps you solve problems step by step in maths and in life.
## formulas
$$ input → steps → output || algorithm
$$ oval · parallelogram · rectangle · diamond · arrow || flowchart symbols
$$ linear + branching + loop || basic structures
## diagram
<figure><svg viewBox="0 0 540 330" role="img" aria-label="Flowchart of an algorithm that checks whether a number is even: start, input n, decision 'is the remainder of n divided by 2 equal to 0?', output even or odd, end; with a legend of flowchart symbols" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><defs><marker id="ah" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#a9a294"/></marker></defs><text x="270" y="20" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Flowchart: is the number even?</text><rect x="120" y="32" width="100" height="28" rx="14" fill="#7bbf6a" fill-opacity="0.2" stroke="#7bbf6a"/><text x="170" y="51" text-anchor="middle" fill="#f4efe4">Start</text><line x1="170" y1="60" x2="170" y2="76" stroke="#a9a294" stroke-width="1.6" marker-end="url(#ah)"/><polygon points="120,78 230,78 220,108 110,108" fill="#5dade2" fill-opacity="0.2" stroke="#5dade2"/><text x="170" y="98" text-anchor="middle" fill="#f4efe4">Input n</text><line x1="170" y1="108" x2="170" y2="124" stroke="#a9a294" stroke-width="1.6" marker-end="url(#ah)"/><polygon points="170,126 250,158 170,190 90,158" fill="#c8b07e" fill-opacity="0.2" stroke="#c8b07e"/><text x="170" y="162" text-anchor="middle" fill="#f4efe4" font-size="11.5">n mod 2 = 0?</text><line x1="90" y1="158" x2="60" y2="158" stroke="#a9a294" stroke-width="1.6"/><line x1="60" y1="158" x2="60" y2="206" stroke="#a9a294" stroke-width="1.6" marker-end="url(#ah)"/><text x="74" y="150" text-anchor="middle" fill="#7bbf6a" font-size="11">yes</text><line x1="250" y1="158" x2="280" y2="158" stroke="#a9a294" stroke-width="1.6"/><line x1="280" y1="158" x2="280" y2="206" stroke="#a9a294" stroke-width="1.6" marker-end="url(#ah)"/><text x="266" y="150" text-anchor="middle" fill="#ef3340" font-size="11">no</text><polygon points="10,208 115,208 105,236 0,236" fill="#5dade2" fill-opacity="0.2" stroke="#5dade2"/><text x="58" y="227" text-anchor="middle" fill="#f4efe4" font-size="11.5">Output “even”</text><line x1="60" y1="236" x2="60" y2="262" stroke="#a9a294" stroke-width="1.6"/><polygon points="230,208 335,208 325,236 220,236" fill="#5dade2" fill-opacity="0.2" stroke="#5dade2"/><text x="278" y="227" text-anchor="middle" fill="#f4efe4" font-size="11.5">Output “odd”</text><line x1="280" y1="236" x2="280" y2="262" stroke="#a9a294" stroke-width="1.6"/><line x1="60" y1="262" x2="280" y2="262" stroke="#a9a294" stroke-width="1.6"/><line x1="170" y1="262" x2="170" y2="280" stroke="#a9a294" stroke-width="1.6" marker-end="url(#ah)"/><rect x="120" y="282" width="100" height="28" rx="14" fill="#ef3340" fill-opacity="0.2" stroke="#ef3340"/><text x="170" y="301" text-anchor="middle" fill="#f4efe4">End</text><rect x="352" y="36" width="172" height="250" rx="9" fill="#1a2430" stroke="#a9a294"/><text x="438" y="58" text-anchor="middle" fill="#f4efe4" font-weight="bold">Symbols</text><rect x="366" y="72" width="40" height="20" rx="10" fill="none" stroke="#7bbf6a"/><text x="416" y="87" fill="#e8e2d4" font-size="11">start / end</text><polygon points="370,112 406,112 400,132 364,132" fill="none" stroke="#5dade2"/><text x="416" y="127" fill="#e8e2d4" font-size="11">input / output</text><rect x="366" y="152" width="40" height="20" fill="none" stroke="#c97fb0"/><text x="416" y="167" fill="#e8e2d4" font-size="11">action</text><polygon points="386,190 408,202 386,214 364,202" fill="none" stroke="#c8b07e"/><text x="416" y="207" fill="#e8e2d4" font-size="11">decision</text><line x1="366" y1="244" x2="404" y2="244" stroke="#a9a294" stroke-width="1.6" marker-end="url(#ah)"/><text x="416" y="248" fill="#e8e2d4" font-size="11">direction</text></svg><figcaption>A branching algorithm as a flowchart; each shape has its own meaning.</figcaption></figure>
## mistakes
- Writing vague steps like "do it properly".
- Forgetting the end — an algorithm must be finite.
- Using a rectangle for a condition — conditions use a diamond.
- Leaving one exit of a diamond without an arrow.
- Mixing up input/output (parallelogram) with actions (rectangle).
## memorize
- Algorithm — from al-Khwarizmi.
- Five properties: discrete, clear, determinate, finite, effective.
- Oval — start/end; diamond — condition.
- Linear, branching, loop.
- Test by tracing.
## connections
This lesson develops Grade 3 **Step-by-step instructions** and Grade 4 **Loops in block programming**. It finishes the chapter with **Units of information: bit and byte**, **Hardware and software** and **Word processing basics**. In maths, **Order of operations with powers** is itself an algorithm.
## advanced
**Al-Khwarizmi.** Muhammad ibn Musa al-Khwarizmi (c. 780–850) worked in Baghdad's House of Wisdom. His book on calculation with Hindu–Arabic numerals was translated into Latin; the name *Algoritmi* gave us the word "algorithm", and his book *al-jabr* gave us "algebra".

**Loops with conditions.** A loop can run "while a condition is true" (*while*) or a fixed number of times (*for / repeat n*). A loop whose condition never becomes false is an **infinite loop** — a common bug.
## summary
An algorithm is an exact, ordered sequence of steps that an executor follows to get a result. It must be discrete, clear, determinate, finite and effective. Algorithms are written in words, as programs or as flowcharts, using ovals (start/end), parallelograms (input/output), rectangles (actions), diamonds (conditions) and arrows. All algorithms are built from three structures: linear, branching and loop.
## revision
- Definition and executor.
- Five properties.
- Ways of writing.
- Flowchart symbols.
- Three structures.
## practice
Which shape shows a condition? :: **A diamond.**
Which structure is "If it's cold, wear a jacket"? :: **Branching.**
Why must an algorithm be finite? :: **Otherwise it never ends and gives no result.**
Where does the word "algorithm" come from? :: **From the name of the scholar al-Khwarizmi.**
## mcq
Start and end of a flowchart are shown by… | a diamond | *an oval | a rectangle | a parallelogram || Oval.
Input and output use… | a rectangle | *a parallelogram | a circle | a diamond || Parallelogram.
"Repeat 5 times: clap" is a… | linear algorithm | *loop | branching | flowchart symbol || Loop.
An algorithm that always ends has the property of… | clarity | *finiteness | discreteness | effectiveness only || Finite.
## written
Write a linear algorithm (4–5 steps) for making a sandwich. :: **For example: 1) take two slices of bread; 2) spread butter on one slice; 3) put cheese and tomato on it; 4) cover with the second slice; 5) end.**
Describe in words a flowchart that outputs the larger of two numbers a and b. :: **Start → input a, b → condition "a > b?" → yes: output a; no: output b → end.**
## assessment
Who carries out an algorithm? | the flowchart | *the executor | the arrow | the condition || Executor.
A diamond in a flowchart has… | one exit | *two exits: yes and no | no exits | four exits || Diamond.
Which is a branching algorithm? | Brush teeth, then wash face. | *If the bus is late, walk. | Clap 3 times. | Read page 1, page 2, page 3. || Branching.
Which is NOT a property of an algorithm? | finiteness | *beauty | clarity | determinacy || Properties.
An action like "s = a + b" goes in a… | parallelogram | *rectangle | oval | diamond || Rectangle.
A loop that never stops is called… | linear | *infinite | branching | finite || Infinite.
## sources
- Azerbaijan Ministry of Science and Education — Informatics textbook, Grade 5.
- ISO 5807 — Information processing: documentation symbols for flowcharts.
- Encyclopaedia Britannica — «al-Khwārizmī».
