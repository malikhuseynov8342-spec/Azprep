@title Step-by-step instructions
@level Grade 3 · Informatics · Information and algorithms
## intro
How do you make tea? Boil water, put a tea bag in a cup, pour the water, wait, take out the bag. If you mix up the steps — pour water before boiling it — the tea won't work! A list of clear steps in the right order is called an **algorithm** (*alqoritm*). Computers and robots can only do what an algorithm tells them, step by step. In this lesson you will write algorithms, guide a robot on a grid and find mistakes ("bugs").
## objectives
- Explain what an algorithm is.
- Name the properties of a good algorithm: clear, ordered, finite.
- Write an algorithm for an everyday task.
- Program a robot on a grid with commands.
- Find and fix a bug in an algorithm.
## explanation
**Algorithm.** An algorithm is a **sequence of clear steps** that leads to a goal. The word comes from the name of the 9th-century scholar **al-Khwarizmi**.

**Who carries it out?** The one who follows the algorithm is the **executor** (*icraçı*): a person, a robot, a computer. A computer does **exactly** what it is told — nothing more, nothing less.

**A good algorithm is:**
- **clear** — each step is understood in only one way ("put 2 spoons of sugar", not "put some sugar");
- **ordered** — steps go in the right sequence;
- **finite** — it has an end, the goal is reached.

**Robot on a grid.** Our robot understands three commands: **forward** (one square), **turn left**, **turn right** (on the spot, by a right angle). In the picture the robot starts facing up and reaches the star with: forward, forward, forward, turn right, forward, forward, forward, turn right, forward.

**Start and end.** An algorithm has a start and an end. In drawings (flowcharts) they are shown as ovals, and steps as rectangles.

**Bugs and debugging.** A mistake in an algorithm is called a **bug**. Finding and fixing it is **debugging**. Test the algorithm step by step and check where it goes wrong.

**Repeat.** If steps repeat, we can write **repeat 3 times: forward** — this is a **loop**.
## concepts
- Algorithm = clear steps in order to reach a goal.
- Executor = who follows it.
- Clear, ordered, finite.
- Commands: forward, turn left, turn right.
- Bug → debugging.
## terms
Algorithm (alqoritm) :: a sequence of clear steps that leads to a goal.
Executor (icraçı) :: the person or machine that carries out an algorithm.
Command :: one instruction the executor understands.
Bug :: a mistake in an algorithm or program.
Loop :: repeating a group of steps several times.
## definitions
Algorithm :: a finite sequence of clear, ordered steps that an executor (a person, robot or computer) follows to reach a goal; if the steps are mixed up or unclear, the goal is not reached.
## steps
1. Decide the goal: what must be done?
2. Break the task into small steps.
3. Put the steps in the right order.
4. Make every step clear (one meaning only).
5. Test it: follow it exactly like a robot and fix any bugs.
## examples
- **Brushing teeth:** take the brush → put toothpaste on it → brush for 2 minutes → rinse your mouth → wash the brush.
- **Crossing the road:** stop at the crossing → look left → look right → if it's clear, cross.
- **Planting a seed:** fill a pot with soil → make a hole → put the seed in → cover it → water it.
- **Robot:** forward, forward, turn left, forward — the robot moves 2 squares up, turns, and moves 1 square left.
- **Bug:** "Put on shoes → put on socks" — wrong order!
## applications
Algorithms are everywhere: recipes, instructions for building toys, washing machine programs, traffic lights, games, maps that find the route home. Programmers write algorithms so that computers, phones and robots know what to do.
## formulas
$$ goal → steps → order → test || making an algorithm
$$ clear + ordered + finite || good algorithm
$$ repeat 3 times: forward = forward, forward, forward || loop
## diagram
<figure><svg viewBox="0 0 540 282" role="img" aria-label="A robot on a 5 by 5 grid follows the program forward three times, turn right, forward three times, turn right, forward, and reaches the star" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><defs><marker id="aa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#7bbf6a"/></marker></defs><path d="M30 30 V250" stroke="#a9a294" stroke-opacity="0.35"/><path d="M74 30 V250" stroke="#a9a294" stroke-opacity="0.35"/><path d="M118 30 V250" stroke="#a9a294" stroke-opacity="0.35"/><path d="M162 30 V250" stroke="#a9a294" stroke-opacity="0.35"/><path d="M206 30 V250" stroke="#a9a294" stroke-opacity="0.35"/><path d="M250 30 V250" stroke="#a9a294" stroke-opacity="0.35"/><path d="M30 30 H250" stroke="#a9a294" stroke-opacity="0.35"/><path d="M30 74 H250" stroke="#a9a294" stroke-opacity="0.35"/><path d="M30 118 H250" stroke="#a9a294" stroke-opacity="0.35"/><path d="M30 162 H250" stroke="#a9a294" stroke-opacity="0.35"/><path d="M30 206 H250" stroke="#a9a294" stroke-opacity="0.35"/><path d="M30 250 H250" stroke="#a9a294" stroke-opacity="0.35"/><rect x="120" y="164" width="40" height="40" fill="#a9a294" fill-opacity="0.4"/><rect x="120" y="120" width="40" height="40" fill="#a9a294" fill-opacity="0.4"/><path d="M52.0 228.0 L52.0 184.0 L52.0 140.0 L52.0 96.0 L96.0 96.0 L140.0 96.0 L184.0 96.0 L184.0 140.0" fill="none" stroke="#7bbf6a" stroke-width="3" stroke-dasharray="7 5" marker-end="url(#aa)"/><rect x="38.0" y="214.0" width="28" height="28" rx="6" fill="#5dade2"/><circle cx="46.0" cy="224.0" r="3" fill="#121212"/><circle cx="58.0" cy="224.0" r="3" fill="#121212"/><path d="M52.0 214.0 V206.0" stroke="#5dade2" stroke-width="2"/><path d="M46.0 234.0 H58.0" stroke="#121212" stroke-width="2"/><path d="M184.0 125.0 L188.0 135.0 L199.0 135.0 L190.0 142.0 L194.0 153.0 L184.0 146.0 L174.0 153.0 L178.0 142.0 L169.0 135.0 L180.0 135.0 Z" fill="#c8b07e"/><text x="300" y="44" fill="#c8b07e" font-size="13" font-weight="bold">Program</text><text x="300" y="68" fill="#a9a294" font-size="12">1.</text><text x="322" y="68" fill="#f4efe4" font-size="12.5">forward</text><text x="300" y="88" fill="#a9a294" font-size="12">2.</text><text x="322" y="88" fill="#f4efe4" font-size="12.5">forward</text><text x="300" y="108" fill="#a9a294" font-size="12">3.</text><text x="322" y="108" fill="#f4efe4" font-size="12.5">forward</text><text x="300" y="128" fill="#a9a294" font-size="12">4.</text><text x="322" y="128" fill="#f4efe4" font-size="12.5">turn right</text><text x="300" y="148" fill="#a9a294" font-size="12">5.</text><text x="322" y="148" fill="#f4efe4" font-size="12.5">forward</text><text x="300" y="168" fill="#a9a294" font-size="12">6.</text><text x="322" y="168" fill="#f4efe4" font-size="12.5">forward</text><text x="300" y="188" fill="#a9a294" font-size="12">7.</text><text x="322" y="188" fill="#f4efe4" font-size="12.5">forward</text><text x="300" y="208" fill="#a9a294" font-size="12">8.</text><text x="322" y="208" fill="#f4efe4" font-size="12.5">turn right</text><text x="300" y="228" fill="#a9a294" font-size="12">9.</text><text x="322" y="228" fill="#f4efe4" font-size="12.5">forward</text><text x="270" y="274" text-anchor="middle" fill="#a9a294" font-size="12">The robot starts facing up and follows every command exactly.</text></svg><figcaption>An algorithm for the robot.</figcaption></figure>
## mistakes
- Steps in the wrong order: pouring water before boiling it.
- Unclear steps: "go there", "a little" — a robot won't understand.
- Missing a step: forgetting to turn before moving.
- Mixing up left and right from the robot's point of view — turn as the robot is facing.
- No end: the algorithm never stops.
## memorize
- Algorithm = clear steps in order.
- Executor follows it exactly.
- Clear, ordered, finite.
- Bug → debug.
## connections
This lesson builds on **What is information?** — an algorithm tells how to process information. Next is **Drawing in a graphics editor**. It uses **Right angles** (the robot turns 90°), **Order of operations** in maths (order matters) and **Prepositions of place** in English.
## advanced
**Branching.** Some algorithms make choices: *if it is raining, take an umbrella; otherwise, take a cap.*

**Programming languages.** In Scratch or Python we write algorithms that a computer can run. Children around the world learn coding with block languages like Scratch.
## summary
An algorithm is a sequence of clear steps that leads to a goal; the one who follows it is the executor. A good algorithm is clear, ordered and finite. A robot on a grid follows commands like forward, turn left and turn right exactly, so the order and every step matter. A mistake is called a bug, and fixing it is debugging. Repeated steps can be written as a loop: repeat 3 times forward.
## revision
- What an algorithm is.
- Properties of a good algorithm.
- Robot commands.
- Bugs and loops.
## practice
Put in order: *cross the road, look left, look right, stop.* :: **stop → look left → look right → cross the road**
Is "add some salt" a clear step? :: **No** — say exactly how much: "add 1 teaspoon of salt".
Write a loop for: forward, forward, forward, forward. :: **repeat 4 times: forward**
Find the bug: *put on shoes, put on socks.* :: **Wrong order** — socks first, then shoes.
## mcq
An algorithm is… | a robot | *a sequence of clear steps to a goal | a computer game | a drawing || Definition.
The one who carries out an algorithm is the… | programmer only | *executor | bug | loop || Executor.
Which step is clear? | Put some sugar. | Go over there. | *Turn right. | Do it well. || Clear.
A mistake in an algorithm is called a… | loop | *bug | command | goal || Bug.
## written
Write an algorithm (5 steps) for washing your hands. :: For example: **1) Turn on the water. 2) Wet your hands. 3) Put on soap and rub for 20 seconds. 4) Rinse. 5) Turn off the water and dry your hands.**
A robot faces up. Write commands to move it 2 squares up and then 1 square to the right. :: **forward, forward, turn right, forward**
## assessment
A good algorithm must be… | long | *clear, ordered and finite | secret | colourful || Properties.
The word "algorithm" comes from the name of… | Newton | *al-Khwarizmi | Pythagoras | Nizami || History.
Robot faces right. After *turn left* it faces… | down | *up | left | right || Turn.
*repeat 2 times: forward, turn right* equals… | forward, forward, turn right | *forward, turn right, forward, turn right | turn right, turn right | forward || Loop.
Finding and fixing mistakes is… | looping | *debugging | coding | drawing || Debug.
Which is NOT an algorithm? | a recipe | assembly instructions | a route plan | *a photo of a cat || Not steps.
## sources
- Ministry of Science and Education of the Republic of Azerbaijan, general education curriculum, Informatics, grade 3.
- Britannica — «algorithm»; «al-Khwarizmi».
- Code.org — CS Fundamentals: algorithms, sequencing and debugging.
