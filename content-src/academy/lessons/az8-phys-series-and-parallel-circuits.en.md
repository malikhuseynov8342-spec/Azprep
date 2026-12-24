@title Series and parallel circuits
@level Grade 8 · Physics · Electricity
## intro
In an old New Year garland, when one bulb burns out, all the others go dark. At home, when one lamp fails, the TV and the fridge keep working. The difference is in **how** the devices are connected: **in series** — one after another, or **in parallel** — on separate branches. Each type has its own rules for current, voltage and resistance. In this lesson you will learn these rules, calculate total resistance and explain where each connection is used.
## objectives
- Recognise series and parallel connections in diagrams.
- State the rules for current and voltage in each connection.
- Calculate the total resistance of series and parallel resistors.
- Solve problems using Ohm’s law for combined circuits.
- Explain the use of each connection in practice.
## explanation
**1. Series connection.** Devices are connected **one after another**, forming a single path. The **current is the same** everywhere: **I = I₁ = I₂**. The total voltage is the **sum**: **U = U₁ + U₂**. The total resistance is the **sum**: **R = R₁ + R₂**. If one device breaks, the whole circuit stops.

**2. Series example.** R₁ = 2 Ω, R₂ = 4 Ω, U = 12 V: R = 6 Ω, I = 12/6 = 2 A, U₁ = 2·2 = 4 V, U₂ = 2·4 = 8 V (4 + 8 = 12 ✓).

**3. Parallel connection.** Devices are connected between the **same two points**, each on its own branch. The **voltage is the same**: **U = U₁ = U₂**. The total current is the **sum**: **I = I₁ + I₂**. The total resistance: **1/R = 1/R₁ + 1/R₂**; for two resistors **R = R₁R₂/(R₁ + R₂)**. The total resistance is **smaller than the smallest** branch resistance.

**4. Parallel example.** R₁ = 6 Ω, R₂ = 3 Ω, U = 12 V: R = 18/9 = 2 Ω; I₁ = 12/6 = 2 A, I₂ = 12/3 = 4 A, I = 6 A (= 12/2 ✓). For **n equal** resistors R₀ in parallel: **R = R₀/n**.

**5. Where they are used.** **Parallel**: home wiring — every device gets **220 V** and works independently. **Series**: switches and fuses are placed in series with what they control; some garlands; resistors to reduce current.

**6. Mixed circuits.** In complex circuits, first find the resistance of parallel groups, then add series parts. Example: R₁ = 4 Ω in series with a parallel pair of 6 Ω and 6 Ω (= 3 Ω): R = 7 Ω.
## concepts
- Series: one path.
- Series: I same, U and R add.
- Parallel: separate branches.
- Parallel: U same, I adds.
- 1/R = 1/R₁ + 1/R₂.
- Home wiring is parallel.
## terms
Series connection (ardıcıl birləşmə) :: devices connected one after another in a single path.
Parallel connection (paralel birləşmə) :: devices connected between the same two points on separate branches.
Branch (budaq) :: one path of a parallel connection.
Total resistance (ümumi müqavimət) :: the resistance of the whole combination.
Junction (düyün) :: a point where several wires meet.
Garland (girlyand) :: a chain of small lamps.
## definitions
Series and parallel circuits :: in a series connection devices form one path, the current is the same, voltages add and the total resistance is R = R₁ + R₂; in a parallel connection devices are on separate branches between the same points, the voltage is the same, currents add and the total resistance satisfies 1/R = 1/R₁ + 1/R₂ and is smaller than the smallest branch resistance.
## steps
1. Identify the type of connection: one path or branches.
2. Write the rules for I and U for that type.
3. Find the total resistance (sum or reciprocal sum).
4. Use Ohm’s law to find the total current or voltage.
5. Find the current and voltage of each device.
6. Check: voltages (series) or currents (parallel) add up correctly.
## examples
- Three 5 Ω resistors in series: R = 15 Ω.
- Two 10 Ω resistors in parallel: R = 5 Ω.
- Four 20 Ω lamps in parallel: R = 5 Ω.
- Two lamps in series at 220 V, each takes 110 V if they are equal.
- Kettle and TV in parallel at home: both get 220 V.
## applications
Home and school electrical networks, car lighting, battery packs, voltage dividers in electronics, fuses and switches, decorative lights — all are built from series and parallel connections.
## formulas
$$ series: I = I₁ = I₂ ,  U = U₁ + U₂ ,  R = R₁ + R₂ || series
$$ parallel: U = U₁ = U₂ ,  I = I₁ + I₂ ,  1/R = 1/R₁ + 1/R₂ || parallel
$$ two in parallel: R = R₁R₂ / (R₁ + R₂) || shortcut
## diagram
<figure><svg viewBox="0 0 540 300" role="img" aria-label="Two circuits. Series: resistors R1 and R2 one after another with a battery; the current is the same, voltages add, resistances add. Parallel: R1 and R2 on separate branches between the same two points; the voltage is the same, currents add, and the reciprocal of the total resistance equals the sum of reciprocals." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Series and parallel connection</text><text x="135" y="48" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Series</text><text x="405" y="48" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Parallel</text><g transform="translate(0,36)"><path d="M30 170 L30 70 L60 70 M100 70 L150 70 M190 70 L240 70 L240 170 L150 170 M120 170 L30 170" fill="none" stroke="#e8e2d4" stroke-width="2"/><rect x="60" y="62" width="40" height="16" fill="#111" stroke="#ef3340" stroke-width="2"/><text x="80" y="56" text-anchor="middle" fill="#ef3340" font-size="12" font-weight="bold">R₁</text><rect x="150" y="62" width="40" height="16" fill="#111" stroke="#5dade2" stroke-width="2"/><text x="170" y="56" text-anchor="middle" fill="#5dade2" font-size="12" font-weight="bold">R₂</text><line x1="150" y1="158" x2="150" y2="182" stroke="#e8e2d4" stroke-width="2.5"/><line x1="124" y1="162" x2="124" y2="178" stroke="#e8e2d4" stroke-width="5"/><text x="135" y="204" text-anchor="middle" fill="#e8e2d4" font-size="12">I = I₁ = I₂</text><text x="135" y="224" text-anchor="middle" fill="#e8e2d4" font-size="12">U = U₁ + U₂</text><text x="135" y="244" text-anchor="middle" fill="#e8e2d4" font-size="12">R = R₁ + R₂</text><path d="M300 170 L300 70 L360 70 L360 60 M360 70 L360 110 M300 70 L300 70 M450 60 L450 110 M360 60 L380 60 M430 60 L450 60 M360 110 L380 110 M430 110 L450 110 M450 70 L510 70 L510 170 L420 170 M394 170 L300 170" fill="none" stroke="#e8e2d4" stroke-width="2"/><rect x="385" y="52" width="40" height="16" fill="#111" stroke="#ef3340" stroke-width="2"/><text x="405" y="46" text-anchor="middle" fill="#ef3340" font-size="12" font-weight="bold">R₁</text><rect x="385" y="102" width="40" height="16" fill="#111" stroke="#5dade2" stroke-width="2"/><text x="405" y="96" text-anchor="middle" fill="#5dade2" font-size="12" font-weight="bold">R₂</text><line x1="420" y1="158" x2="420" y2="182" stroke="#e8e2d4" stroke-width="2.5"/><line x1="394" y1="162" x2="394" y2="178" stroke="#e8e2d4" stroke-width="5"/><text x="405" y="204" text-anchor="middle" fill="#e8e2d4" font-size="12">U = U₁ = U₂</text><text x="405" y="224" text-anchor="middle" fill="#e8e2d4" font-size="12">I = I₁ + I₂</text><text x="405" y="244" text-anchor="middle" fill="#e8e2d4" font-size="12">1/R = 1/R₁ + 1/R₂</text></g></svg><figcaption>In series the current is the same and resistances add; in parallel the voltage is the same, currents add and the total resistance is smaller than the smallest one.</figcaption></figure>
## mistakes
- Adding resistances of parallel resistors.
- Thinking the current is the same in parallel branches.
- Forgetting to take the reciprocal after adding 1/R₁ + 1/R₂.
- Thinking the voltage is the same on series resistors of different R.
- Getting a parallel total larger than one of the resistors.
## memorize
- Series: I same, R adds.
- Parallel: U same, I adds.
- 1/R = 1/R₁ + 1/R₂.
- Parallel R < smallest R.
- Home — parallel.
## connections
This lesson applies **Ohm’s law** and **Current, voltage, resistance**. Next chapter: **Magnetic field**.
## advanced
**Voltage divider.** Two resistors in series split the voltage in proportion to their resistances: U₁/U₂ = R₁/R₂.

**Power in branches.** In parallel, the branch with the smaller resistance takes the larger current and the larger power.
## summary
In a series connection devices form one path: the current is the same in all of them, the total voltage equals the sum of voltages and the total resistance equals the sum of resistances; if one device breaks, the whole circuit stops. In a parallel connection devices are on separate branches between the same two points: the voltage is the same, the total current is the sum of branch currents, and the total resistance is found from 1/R = 1/R₁ + 1/R₂, being smaller than the smallest resistance. Home wiring is parallel so that every device gets 220 V and works independently; switches and fuses are in series with what they control.
## revision
- Series connection.
- Series example.
- Parallel connection.
- Parallel example.
- Where they are used.
- Mixed circuits.
## practice
Find the total resistance of 3 Ω and 9 Ω in series. :: **R = 12 Ω.**
Find the total resistance of 3 Ω and 6 Ω in parallel. :: **R = 18/9 = 2 Ω.**
Two 4 Ω resistors in series are connected to 16 V. Find the current. :: **R = 8 Ω, I = 2 A.**
Two 12 Ω resistors in parallel at 12 V: find the total current. :: **R = 6 Ω, I = 2 A (1 A in each branch).**
## mcq
In a series circuit the same value everywhere is… | voltage | *current | resistance | power || Series.
In a parallel circuit the same value on all branches is… | current | *voltage | resistance | charge || Parallel.
Three 6 Ω resistors in parallel give… | 18 Ω | *2 Ω | 6 Ω | 3 Ω || R₀/n.
Home appliances are connected… | in series | *in parallel | in a ring only | without wires || Home.
## written
Explain why home appliances are connected in parallel. :: **In parallel every appliance gets the full mains voltage of 220 V and works independently; switching off or breaking one does not affect the others.**
R₁ = 2 Ω is in series with a parallel group of 6 Ω and 3 Ω; U = 12 V. Find the total current. :: **Parallel group: 2 Ω; total R = 4 Ω; I = 12/4 = 3 A.**
## assessment
5 Ω and 15 Ω in series: R = … | 3.75 Ω | *20 Ω | 10 Ω | 75 Ω || Sum.
4 Ω and 4 Ω in parallel: R = … | 8 Ω | *2 Ω | 4 Ω | 16 Ω || Equal.
In series with 12 V and two equal lamps, each lamp gets… | 12 V | *6 V | 24 V | 3 V || Share.
In parallel, if I₁ = 1 A and I₂ = 3 A, the total current is… | 2 A | *4 A | 3 A | 1 A || Sum.
The total parallel resistance is always… | larger than each | *smaller than the smallest | equal to the largest | zero || Rule.
If one lamp in a series garland breaks… | the rest stay lit | *all go out | the others shine brighter | nothing changes || Break.
## sources
- Azerbaijan Ministry of Science and Education — Physics textbook, Grade 8.
- OpenStax — College Physics: resistors in series and parallel.
- Khan Academy — Series and parallel resistors.
