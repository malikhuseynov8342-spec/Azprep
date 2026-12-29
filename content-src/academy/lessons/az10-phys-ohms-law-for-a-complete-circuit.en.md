@title Ohm’s law for a complete circuit
@level Grade 10 · Physics · Direct current
## intro
A fresh 1.5 V battery connected to a small lamp gives slightly less than 1.5 V across it, and when you start a car the headlights dim for a moment. Why does the voltage of a source “sag” when it delivers current? The answer is that every source has its own **internal resistance**, and the current must flow not only through the external circuit but also through the source itself. In this lesson you will learn what makes charges move around a circuit — **external forces** and the **electromotive force (EMF)** — and the law that connects the current with the EMF and the resistances: **Ohm’s law for a complete circuit**. You will also see why a **short circuit** is dangerous.
## objectives
- Explain the role of a current source and external (non-electrostatic) forces.
- Define the electromotive force and its unit.
- State Ohm’s law for a complete circuit.
- Calculate the terminal voltage of a source.
- Explain the short circuit and how circuits are protected.
## explanation
**1. Why a source is needed.** The electrostatic field alone cannot keep a current flowing in a closed circuit: its work around a closed path is zero, and charges would simply even out the potentials. Inside a **current source** there act **external forces** of non-electrostatic origin that move charges **against** the electric field: positive charges to the + terminal, negative to the − terminal. In a battery these forces are **chemical**, in a generator **electromagnetic**, in a solar cell they come from **light**.

**2. Electromotive force.** The **EMF** of a source is the ratio of the work done by the external forces in moving a charge through the source to that charge: **ℰ = A/q** (A here is the work of external forces). It is measured in **volts**, like voltage. EMF shows how much energy the source gives to each coulomb: a 1.5 V cell gives 1.5 J to every coulomb passing through it. Despite its name, EMF is **not a force**, but an energy per unit charge.

**3. Internal resistance.** Inside the source, current flows through electrolyte, windings or semiconductor, which have a resistance called the **internal resistance r**. A complete circuit consists of the **external part** with resistance R (lamps, wires, devices) and the **internal part** with resistance r. Part of the source’s energy is always spent heating the source itself — this is why phones and batteries get warm while working hard.

**4. Ohm’s law for a complete circuit.** By energy conservation, the work of external forces equals the heat released in the whole circuit: ℰq = I²Rt + I²rt. Since q = It, we get **ℰ = IR + Ir**, and therefore **I = ℰ/(R + r)**: **the current in a complete circuit equals the EMF divided by the total resistance of the circuit**. Example: ℰ = 12 V, r = 0.5 Ω, R = 5.5 Ω: I = 12/6 = **2 A**.

**5. Terminal voltage.** The voltage across the terminals of the source (and across the external circuit) is **U = IR = ℰ − Ir**. In the example above U = 2 · 5.5 = **11 V**: 1 V is “lost” inside the source. The larger the current, the lower the terminal voltage. When the circuit is **open** (I = 0), **U = ℰ**: a voltmeter with a very high resistance connected directly to a battery shows almost exactly its EMF. Measuring U at two different currents lets us find both ℰ and r.

**6. Short circuit.** If the terminals are joined by a conductor of almost zero resistance (R ≈ 0), the current reaches its maximum value **I = ℰ/r**, the **short-circuit current**. For a car battery with ℰ = 12 V and r ≈ 0.01 Ω it would be about **1200 A** — enough to melt wires and start a fire. Circuits are protected by **fuses** and **circuit breakers**, which open the circuit when the current is too large. Cells in **series** add their EMFs and internal resistances: ℰ = ℰ₁ + ℰ₂, r = r₁ + r₂.
## concepts
- External forces inside the source separate charges.
- EMF ℰ = A/q; unit: volt.
- Every source has an internal resistance r.
- I = ℰ/(R + r).
- U = ℰ − Ir; open circuit: U = ℰ.
- Short circuit: I = ℰ/r; fuses protect circuits.
## terms
Current source (cərəyan mənbəyi) :: a device in which external forces separate charges and maintain a voltage.
External forces (kənar qüvvələr) :: non-electrostatic forces that move charges inside a source.
Electromotive force (elektrik hərəkət qüvvəsi) :: the work of external forces per unit charge, ℰ = A/q.
Internal resistance (daxili müqavimət) :: the resistance of the source itself.
Terminal voltage (sıxaclardakı gərginlik) :: the voltage across the terminals of a working source, U = ℰ − Ir.
Short circuit (qısa qapanma) :: joining the terminals of a source by a conductor of almost zero resistance.
## definitions
Ohm’s law for a complete circuit :: the law stating that the current in a closed circuit is directly proportional to the electromotive force of the source and inversely proportional to the total resistance of the circuit, I = ℰ/(R + r), where R is the resistance of the external part and r the internal resistance of the source.
## steps
1. Write down ℰ, r and the external resistance R.
2. If the external circuit has several resistors, find R first.
3. Find the current I = ℰ/(R + r).
4. Find the terminal voltage U = IR or U = ℰ − Ir.
5. For a short circuit, use I = ℰ/r.
6. For cells in series, add EMFs and internal resistances.
## examples
- ℰ = 12 V, r = 0.5 Ω, R = 5.5 Ω: I = 2 A, U = 11 V.
- Open circuit: U = ℰ.
- Car battery short circuit: I ≈ 1200 A.
- Two 1.5 V cells in series: ℰ = 3 V.
- Headlights dim while the starter draws a large current.
## applications
Ohm’s law for a complete circuit is used to choose batteries and power supplies, to estimate the short-circuit current for selecting fuses and breakers, to test batteries (a worn battery has a large internal resistance), and to design chargers, solar panels and electric vehicles.
## formulas
$$ ℰ = A/q || EMF (A — work of external forces)
$$ I = ℰ/(R + r) || Ohm’s law for a complete circuit
$$ U = IR = ℰ − Ir || terminal voltage
$$ I = ℰ/r || short-circuit current
$$ ℰ = ℰ₁ + ℰ₂ ; r = r₁ + r₂ || cells in series
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Source: external forces; separate charges; battery, generator. EMF: script E equals A over q; work per coulomb; unit volt. Internal resistance: r inside the source; heats the source; lowers the voltage. Complete circuit: I equals E over R plus r; R outside; r inside. Terminal voltage: U equals E minus I r; open circuit U equals E; U equals I R. Short circuit: R nearly zero; I equals E over r; fuses protect." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Ohm’s law for a complete circuit</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Source</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">external forces</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">separate charges</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">battery, generator</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">EMF</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ℰ = A/q</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">work per 1 C</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">unit: volt</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Internal r</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">r inside source</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">heats the source</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">lowers U</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Complete circuit</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">I = ℰ/(R + r)</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">R outside</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">r inside</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Terminal voltage</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">U = ℰ − Ir</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">open: U = ℰ</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">U = IR</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Short circuit</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">R ≈ 0</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">I = ℰ/r</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">fuses protect</text></svg><figcaption>The current in a complete circuit equals the EMF of the source divided by the total resistance of the external and internal parts.</figcaption></figure>
## mistakes
- Forgetting the internal resistance in I = ℰ/(R + r).
- Thinking that EMF is a force.
- Thinking the terminal voltage always equals the EMF.
- Believing a short circuit gives an infinite current — it is limited by r.
- Adding internal resistances of cells connected in parallel.
## memorize
- ℰ = A/q.
- I = ℰ/(R + r).
- U = ℰ − Ir.
- Open circuit: U = ℰ.
- Short circuit: I = ℰ/r.
## connections
This lesson builds on **Ohm’s law**, **Current, voltage, resistance**, **Series and parallel circuits** and **Potential and voltage**.
## advanced
**Maximum power.** The power delivered to the external circuit, P = ℰ²R/(R + r)², is greatest when R = r; then the efficiency of the source is only 50%.

**Efficiency of the source.** The efficiency of a source is η = U/ℰ = R/(R + r): it is close to 100% when the external resistance is much larger than the internal one.
## summary
A current source contains external (non-electrostatic) forces that separate charges; their work per unit charge is the electromotive force ℰ = A/q, measured in volts. Every source has an internal resistance r. By energy conservation, the current in a complete circuit is I = ℰ/(R + r) — Ohm’s law for a complete circuit. The terminal voltage U = IR = ℰ − Ir is smaller than the EMF when current flows and equals ℰ in an open circuit. In a short circuit (R ≈ 0) the current reaches ℰ/r and can be dangerous, so circuits are protected by fuses and breakers.
## revision
- Why a source is needed.
- Electromotive force.
- Internal resistance.
- Ohm’s law for a complete circuit.
- Terminal voltage.
- Short circuit.
## practice
ℰ = 4.5 V, r = 1 Ω, R = 8 Ω. Find I. :: **I = 4.5/9 = 0.5 A.**
Find the terminal voltage in the previous problem. :: **U = 0.5 · 8 = 4 V.**
Find the short-circuit current of a source with ℰ = 6 V and r = 0.2 Ω. :: **I = 6/0.2 = 30 A.**
Three 1.5 V cells, each with r = 0.5 Ω, are in series. Find ℰ and r of the battery. :: **ℰ = 4.5 V; r = 1.5 Ω.**
## mcq
EMF is measured in… | amperes | *volts | ohms | newtons || Unit.
In an open circuit the terminal voltage… | is zero | *equals the EMF | equals Ir | is infinite || Open circuit.
Ohm’s law for a complete circuit: | I = U/R | *I = ℰ/(R + r) | I = ℰR | I = ℰ/r − R || Law.
Short-circuit current equals… | ℰ/R | *ℰ/r | ℰR | zero || Short circuit.
## written
A voltmeter connected to a battery shows 9 V with the circuit open and 8 V when a current of 2 A flows. Find ℰ and r. :: **ℰ = 9 V (open circuit); ℰ − Ir = 8, so r = (9 − 8)/2 = 0.5 Ω.**
Why do the headlights of a car dim when the starter motor is switched on? :: **The starter draws a very large current, so the voltage drop Ir inside the battery becomes large and the terminal voltage U = ℰ − Ir falls; the lamps get a lower voltage.**
## assessment
External forces in a battery are of… | electrostatic origin | *chemical origin | gravitational origin | magnetic origin only || Source.
EMF equals… | F/q | *A/q | qU | IR || Definition.
When the current increases, the terminal voltage… | increases | *decreases | stays equal to ℰ | becomes zero || Terminal voltage.
ℰ = 10 V, r = 1 Ω, R = 4 Ω. The current is… | 10 A | *2 A | 2.5 A | 0.4 A || Calculation.
Cells in series: the internal resistances… | do not matter | *add | are divided | multiply || Series.
Fuses protect a circuit from… | low voltage | *too large currents | magnetic fields | EMF || Protection.
## sources
- Azerbaijan Ministry of Science and Education — Physics textbook, Grade 10.
- OpenStax — University Physics Volume 2, Electromotive Force (openstax.org).
- The Physics Classroom — Electric Circuits (physicsclassroom.com).
