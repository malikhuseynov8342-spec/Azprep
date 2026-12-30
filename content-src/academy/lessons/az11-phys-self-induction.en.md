@title Self-induction
@level Grade 11 · Physics · Electromagnetism
## intro
When you pull the plug of a working vacuum cleaner, you may see a small blue spark in the socket. The spark is not a fault: the motor’s coils “resist” the sudden drop of current and briefly create a high voltage. The same effect makes a car’s ignition coil produce the 20 000 volts or more needed for a spark plug from a 12-volt battery. This is **self-induction** — electromagnetic induction in a circuit caused by changes of its **own** current. It was studied by the American physicist Joseph Henry, after whom the unit of inductance is named. In this lesson you will learn what self-induction is, the EMF of self-induction, inductance and its unit, the energy stored in a magnetic field and where self-induction is useful or dangerous.
## objectives
- Explain the phenomenon of self-induction.
- Calculate the EMF of self-induction ε = −L·ΔI/Δt.
- Describe inductance, its unit and what it depends on.
- Calculate the energy of a coil’s magnetic field W = LI²/2.
- Explain experiments with lamps and applications of self-induction.
## explanation
**1. The phenomenon.** A current in a coil creates a magnetic field, and the flux of this field passes through the coil itself. If the current **changes**, the coil’s **own flux** changes, and by Faraday’s law an EMF is induced **in the same coil**. This is **self-induction**. By Lenz’s rule, the EMF of self-induction **opposes the change of current**: when the current grows, it slows the growth; when the current falls, it tries to keep it flowing.

**2. Experiments with lamps.** Two identical lamps are connected in parallel to a battery: one through a resistor, the other through a coil with an iron core, with equal resistances. When the switch is closed, the lamp with the resistor lights at once, while the lamp with the coil lights up **with a delay** — the EMF of self-induction slows the rise of current. When a circuit with a large coil is **opened**, the current falls very fast, and the EMF of self-induction can be much larger than the battery voltage, producing a **spark** across the switch or a bright flash of a lamp connected across the coil.

**3. Inductance.** The flux through a coil is proportional to its current: **Φ = L·I**. The coefficient **L** is the **inductance** of the coil; it is measured in **henries (H)**: **1 H = 1 Wb/A = 1 V·s/A**. Inductance depends on the coil’s shape, size and number of turns, and especially on the **core**: an iron core can increase L hundreds or thousands of times. For a long coil L = μ₀μN²S/l, where N is the number of turns, S the cross-section area and l the length. Inductance does **not** depend on the current itself.

**4. The EMF of self-induction.** From Faraday’s law, **ε = −ΔΦ/Δt = −L·ΔI/Δt**. Example: in a coil of L = 0.5 H the current drops from 4 A to 0 in 0.1 s; ΔI/Δt = −40 A/s, so ε = 0.5·40 = **20 V**. If the same current is broken in 0.001 s, the EMF reaches **2 000 V** — this is why switching off large motors and electromagnets produces sparks and why special protective diodes are placed across relay coils.

**5. Energy of the magnetic field.** To build up the current in a coil, the source must do work against the EMF of self-induction. This work is stored as the **energy of the magnetic field**: **W = L·I²/2**. Example: L = 0.2 H and I = 3 A give W = 0.2·9/2 = **0.9 J**. There is a useful analogy with mechanics: inductance plays the role of **mass** (inertia), current the role of **velocity**, and W = LI²/2 is like kinetic energy mv²/2 — a coil “resists” changes of current just as a heavy body resists changes of speed.

**6. Applications and safety.** The **ignition coil** of a petrol engine uses a sudden interruption of current to produce a high-voltage spark. **Chokes** (inductors) smooth current in power supplies and filter out interference; together with capacitors they form the oscillating circuits of radios. Inductors store energy in switching chargers and in some electric-vehicle electronics. On the other hand, self-induction can be dangerous: opening circuits with large inductance can burn switch contacts and damage electronics, so engineers use arc-suppression devices.
## concepts
- Self-induction: a change of a coil’s own current induces an EMF in it.
- The EMF opposes the change of current (Lenz’s rule).
- Φ = L·I; inductance L in henries, 1 H = 1 V·s/A.
- L depends on turns, size and core, not on the current.
- ε = −L·ΔI/Δt; W = LI²/2.
- Ignition coils, chokes, filters; sparks when opening circuits.
## terms
Self-induction (öz-özünə induksiya) :: the induction of an EMF in a circuit by a change of its own current.
Inductance (induktivlik) :: the quantity L = Φ/I characterising a coil’s ability to create magnetic flux.
Henry (henri) :: the unit of inductance, 1 H = 1 V·s/A.
Core (içlik) :: a piece of iron or ferrite inside a coil that increases its inductance.
Choke (drossel) :: a coil used to limit or smooth changes of current.
Ignition coil (alışdırma sarğacı) :: a coil that produces a high-voltage spark in a petrol engine.
## definitions
Self-induction :: the phenomenon in which a change of current in a circuit changes the circuit’s own magnetic flux and induces in it an EMF ε = −L·ΔI/Δt opposing the change, where L is the inductance measured in henries; the magnetic field of a coil carrying current I stores the energy W = LI²/2.
## steps
1. Write down L, the initial and final current and the time.
2. Compute ΔI = I₂ − I₁ and the rate ΔI/Δt.
3. Find ε = −L·ΔI/Δt.
4. Use Lenz’s rule: the EMF opposes the change of current.
5. For energy, use W = LI²/2.
6. Check units: H·A/s = V, H·A² = J.
## examples
- L = 0.5 H, 4 A → 0 in 0.1 s: **ε = 20 V**.
- Same change in 0.001 s: **ε = 2 000 V**.
- L = 0.2 H, I = 3 A: **W = 0.9 J**.
- Lamp in series with a coil lights **later**.
- An iron core **increases** inductance.
## applications
Self-induction is used in the ignition systems of petrol cars and motorcycles, in chokes and filters of power supplies, in switching phone and laptop chargers, in the oscillating circuits of radios, in fluorescent-lamp ballasts and in energy-storage electronics; engineers must also protect switches, relays and transistors from the high voltages of self-induction.
## formulas
$$ Φ = L·I || flux through a coil
$$ ε = −L·ΔI/Δt || EMF of self-induction
$$ 1 H = 1 V·s/A || unit henry
$$ W = L·I²/2 || energy of the magnetic field
$$ L = μ₀μN²S/l || inductance of a long coil
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Self-induction: a changing current in a coil; changes its own flux; induces an EMF in the same coil. EMF: epsilon equals minus L times change of current over time; opposes the change of current; Lenz's rule. Inductance: L in henries; more turns, an iron core; 1 henry equals 1 volt second per ampere. Energy: W equals L I squared over 2; energy of the magnetic field; like m v squared over 2. Example: L 0.5 henry; 4 amperes to 0 in 0.1 second; EMF 20 volts. Applications: car ignition coil; filters and chokes; spark when switched off." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Self-induction</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Self-induction</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">changing current</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">own flux changes</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">EMF in the same coil</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">EMF</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ε = −L·ΔI/Δt</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">opposes ΔI</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">Lenz’s rule</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Inductance</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">L, henry (H)</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">turns, iron core</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">1 H = 1 V·s/A</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Energy</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">W = L·I²/2</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">magnetic field</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">like mv²/2</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Example</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">L = 0.5 H</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">4 A → 0 in 0.1 s</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">ε = 20 V</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Applications</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ignition coil</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">chokes, filters</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">spark at switch-off</text></svg><figcaption>A change of current in a coil induces in the same coil an EMF ε = −L·ΔI/Δt that opposes the change; the coil’s magnetic field stores energy W = LI²/2.</figcaption></figure>
## mistakes
- Thinking inductance depends on the current.
- Thinking the EMF of self-induction helps the change of current.
- Forgetting that a fast switch-off gives a very large EMF.
- Writing W = LI instead of W = LI²/2.
- Confusing inductance (henry) with capacitance (farad).
## memorize
- ε = −L·ΔI/Δt.
- Φ = LI.
- 1 H = 1 V·s/A.
- W = LI²/2.
- Coil = “inertia” of current.
## connections
This lesson builds on **Electromagnetic induction**, **Capacitors**, **Ohm’s law for a complete circuit** and **Electromagnets**.
## advanced
**Growth of current.** When a circuit with inductance L and resistance R is switched on, the current does not jump to ε/R but grows gradually; the characteristic time is τ = L/R. After about 5τ the current is practically steady. The same time constant describes the fall of current after switching off.

**Mutual induction.** If two coils are close, a change of current in one induces an EMF in the other; this mutual induction is the principle of the transformer, studied later in this course.
## summary
Self-induction is the appearance of an EMF in a circuit caused by a change of its own current: the changing current changes the coil’s own magnetic flux, and by Lenz’s rule the induced EMF opposes the change. The flux through a coil is Φ = L·I, where the inductance L, measured in henries, depends on the number of turns, the size and especially the iron core, but not on the current. The EMF of self-induction is ε = −L·ΔI/Δt, so fast switch-offs produce very high voltages and sparks. The magnetic field of a coil stores the energy W = LI²/2, and inductance acts like the inertia of current. Self-induction is used in ignition coils, chokes, filters and chargers, and circuits must be protected from its dangerous voltages.
## revision
- The phenomenon.
- Experiments with lamps.
- Inductance.
- The EMF of self-induction.
- Energy of the magnetic field.
- Applications and safety.
## practice
In a coil of 0.4 H the current grows from 0 to 2 A in 0.2 s. Find the EMF of self-induction. :: **ε = 0.4·2/0.2 = 4 V (in magnitude).**
Find the energy of a 0.1 H coil carrying 5 A. :: **W = 0.1·25/2 = 1.25 J.**
A current of 2 A creates a flux of 0.01 Wb through a coil. Find its inductance. :: **L = Φ/I = 0.01/2 = 0.005 H = 5 mH.**
Why does a lamp in series with a coil light up later than one in series with a resistor? :: **The EMF of self-induction opposes the growth of current in the coil.**
## mcq
The unit of inductance is the… | weber | *henry | tesla | farad || Units.
The EMF of self-induction… | helps the change of current | *opposes the change of current | does not depend on time | equals IR || Lenz.
The inductance of a coil increases if… | the current increases | *an iron core is inserted | the voltage decreases | the wire is shortened at fixed turns || Inductance.
The energy of a coil’s magnetic field is… | LI | *LI²/2 | L²I/2 | LI/2 || Energy.
## written
Explain why a spark may appear when a circuit with a large electromagnet is opened. :: **When the circuit is opened, the current falls to zero in a very short time, so ΔI/Δt is huge. By ε = −L·ΔI/Δt the EMF of self-induction becomes very large and tries to keep the current flowing. The high voltage ionises the air between the opening contacts and a spark jumps across them, releasing the energy LI²/2 stored in the magnetic field.**
The energy of a coil’s field is 4 J at a current of 2 A. Find its inductance and the EMF when the current is switched off uniformly in 0.05 s. :: **L = 2W/I² = 8/4 = 2 H; ε = L·ΔI/Δt = 2·2/0.05 = 80 V.**
## assessment
Self-induction is caused by a change of… | an external magnet | *the circuit’s own current | temperature | resistance only || Basics.
ε for L = 0.5 H, ΔI = 4 A, Δt = 0.1 s equals… | 2 V | *20 V | 0.2 V | 200 V || Calculation.
1 henry equals… | 1 V·A/s | *1 V·s/A | 1 T·m² | 1 A/V || Units.
W for L = 0.2 H and I = 3 A equals… | 0.6 J | *0.9 J | 1.8 J | 0.3 J || Energy.
Inductance plays a role similar to… | friction | *mass (inertia) | height | temperature || Analogy.
The ignition coil of a car uses self-induction to… | charge the battery | *produce a high-voltage spark | cool the engine | measure speed || Applications.
## sources
- Azerbaijan Ministry of Science and Education — Physics textbook, Grade 11.
- OpenStax — College Physics 2e, Sections 23.9–23.10: Inductance; RL circuits (openstax.org).
- HyperPhysics — Inductance and energy stored in an inductor (hyperphysics.phy-astr.gsu.edu).
