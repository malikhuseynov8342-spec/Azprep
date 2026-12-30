@title Transformers
@level Grade 11 · Physics · Electromagnetic oscillations and waves
## intro
A power station generates electricity at about 10–20 kV, high-voltage lines carry it across the country at hundreds of kilovolts, the socket in your room gives 220 V, and your phone charges at only 5 V. All these changes are made by **transformers** — devices without a single moving part that change the voltage of alternating current. The first practical transformers with closed iron cores were built in 1885 in Budapest by the engineers Zipernowsky, Bláthy and Déri, and they made the modern power grid possible. In this lesson you will learn how a transformer is built, why it works only with AC, the transformation ratio, the relation between currents, efficiency and losses, and why electricity is transmitted at high voltage.
## objectives
- Describe the structure of a transformer.
- Explain its principle of operation through mutual induction.
- Apply U₁/U₂ = N₁/N₂ and identify step-up and step-down transformers.
- Relate the currents in the windings and calculate efficiency.
- Explain why electricity is transmitted at high voltage.
## explanation
**1. Structure.** A transformer consists of a **closed core** made of thin insulated steel sheets and two (or more) **windings**. The **primary winding** with N₁ turns is connected to the AC source; the **secondary winding** with N₂ turns is connected to the load. The windings are not connected electrically — energy passes from one to the other only through the **magnetic field** in the core. Transformers range from tiny ones in chargers to giant units of hundreds of megavolt-amperes at power stations.

**2. Principle of operation.** The alternating current in the primary winding creates an **alternating magnetic flux** in the core. The core carries this flux through the secondary winding, and by Faraday’s law an EMF is induced in every turn of both windings — this is **mutual induction**. Because each turn has the same EMF, the voltage of a winding is proportional to its number of turns. A transformer **does not work with direct current**: a constant current gives a constant flux, and a constant flux induces nothing.

**3. The transformation ratio.** For a transformer with little loss, **U₁/U₂ = N₁/N₂ = k**, where k is the **transformation ratio**. If **N₂ > N₁** (k < 1) the transformer is **step-up**: it raises the voltage. If **N₂ < N₁** (k > 1) it is **step-down**. Example: N₁ = 1 000, N₂ = 50, U₁ = 220 V give U₂ = 220·50/1 000 = **11 V**. When the secondary is open (no load), the primary draws only a tiny current, because the self-induction of the primary winding opposes the current.

**4. Currents and efficiency.** In an **ideal** transformer, the power entering equals the power leaving: **U₁I₁ = U₂I₂**, so **I₁/I₂ = N₂/N₁**. A transformer that raises the voltage **lowers the current** by the same factor, and vice versa. In the example above, if the load takes I₂ = 2 A, the primary current is I₁ = 2·11/220 = **0.1 A**. Real transformers have **efficiency** η = P₂/P₁ of **95–99 %**. Losses come from heating of the windings (I²R), **eddy currents** in the core (reduced by using thin insulated sheets) and repeated magnetisation of the steel.

**5. Transmission of electricity.** Power lost in a line of resistance R is **ΔP = I²R**, and for a given power P = UI the current is I = P/U. Example: 10 MW sent through a line of 5 Ω at 10 kV needs I = 1 000 A and loses 1 000²·5 = **5 MW** — half of the power. At 500 kV, I = 20 A and the loss is only 20²·5 = **2 kW**, **2 500 times less**. Therefore step-up transformers at power stations raise the voltage for lines of **110–500 kV**, and step-down transformers at substations lower it in stages to 10 kV, 380 V and 220 V for consumers.

**6. Other uses.** Transformers are used in phone and laptop chargers (often as small high-frequency transformers in switching power supplies), in welding machines (low voltage, very high current), in microwave ovens and old televisions (high voltage), in measuring transformers that let ordinary meters measure huge currents and voltages, and in audio equipment to match loudspeakers to amplifiers. Isolating transformers also improve **safety**, because the secondary circuit is not connected electrically to the grid.
## concepts
- Core of thin insulated steel sheets; primary N₁ and secondary N₂ windings.
- Mutual induction; works only with AC.
- U₁/U₂ = N₁/N₂ = k; step-up if N₂ > N₁, step-down if N₂ < N₁.
- Ideal: U₁I₁ = U₂I₂, so I₁/I₂ = N₂/N₁.
- Efficiency 95–99 %; losses: windings, eddy currents, magnetisation.
- Line losses ΔP = I²R are reduced by high voltage.
## terms
Transformer (transformator) :: a device that changes the voltage of alternating current by mutual induction.
Primary winding (birinci dolaq) :: the winding connected to the AC source.
Secondary winding (ikinci dolaq) :: the winding connected to the load.
Transformation ratio (transformasiya əmsalı) :: k = N₁/N₂ = U₁/U₂.
Mutual induction (qarşılıqlı induksiya) :: the induction of an EMF in one circuit by a change of current in another.
Substation (yarımstansiya) :: a facility where transformers change the voltage of the grid.
## definitions
Transformer :: a device consisting of a closed steel core and two windings, which by mutual induction changes the voltage of alternating current in the ratio U₁/U₂ = N₁/N₂, while the currents change in the opposite ratio I₁/I₂ = N₂/N₁, with an efficiency of 95–99 %.
## steps
1. Write down N₁, N₂ and the known voltage or current.
2. Find k = N₁/N₂ and decide: step-up or step-down.
3. Find the other voltage from U₁/U₂ = N₁/N₂.
4. Find the currents from U₁I₁ = U₂I₂ (ideal transformer).
5. If powers are given, find η = P₂/P₁.
6. For transmission, compare losses I²R at different voltages.
## examples
- N₁ = 1 000, N₂ = 50, 220 V: **U₂ = 11 V**, step-down.
- I₂ = 2 A in that case: **I₁ = 0.1 A**.
- N₁ = 200, N₂ = 4 000, 10 kV: **U₂ = 200 kV**, step-up.
- 10 MW at 10 kV through 5 Ω: **loss 5 MW**.
- Same at 500 kV: **loss 2 kW**.
## applications
Transformers are used at power stations and substations of the national grid, in chargers and power supplies, welding machines, microwave ovens, railway electrification, measuring transformers for meters, audio amplifiers and isolating transformers for safety in bathrooms and laboratories.
## formulas
$$ U₁/U₂ = N₁/N₂ = k || transformation ratio
$$ U₁I₁ = U₂I₂ || ideal transformer
$$ I₁/I₂ = N₂/N₁ || currents
$$ η = P₂/P₁ || efficiency
$$ ΔP = I²R = (P/U)²·R || losses in a line
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Structure: two coils on a closed iron core; primary N1 turns; secondary N2 turns. Principle: mutual induction; a changing flux in the core; works only with AC. Ratio: U1 over U2 equals N1 over N2; k is the transformation ratio; step-up if N2 is greater than N1. Currents: U1 I1 equals U2 I2 for an ideal transformer; I1 over I2 equals N2 over N1; more voltage means less current. Example: 1000 and 50 turns; 220 volts to 11 volts; 2 amperes means 0.1 ampere. Transmission: losses equal I squared R; high voltage means a small current; lines of 110 to 500 kilovolts." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Transformers</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Structure</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">two coils</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">closed iron core</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">N₁ and N₂ turns</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Principle</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">mutual induction</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">changing flux</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">AC only</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Ratio</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">U₁/U₂ = N₁/N₂ = k</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">step-up: N₂ > N₁</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">step-down: N₂ < N₁</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Currents</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">U₁I₁ ≈ U₂I₂</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">I₁/I₂ = N₂/N₁</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">more U → less I</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Example</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1000 → 50 turns</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">220 V → 11 V</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">2 A ↔ 0.1 A</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Transmission</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">losses I²R</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">high U → small I</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">110–500 kV lines</text></svg><figcaption>A transformer changes alternating voltage in proportion to the number of turns, U₁/U₂ = N₁/N₂; raising the voltage lowers the current, which reduces losses I²R in power lines.</figcaption></figure>
## mistakes
- Thinking a transformer works with direct current.
- Thinking a step-up transformer increases power.
- Writing I₁/I₂ = N₁/N₂ instead of N₂/N₁.
- Confusing the transformation ratio k = N₁/N₂ with N₂/N₁.
- Forgetting that losses depend on the square of the current.
## memorize
- U₁/U₂ = N₁/N₂.
- More voltage → less current.
- AC only.
- η = 95–99 %.
- ΔP = I²R.
## connections
This lesson builds on **Alternating current**, **Electromagnetic induction**, **Self-induction**, **Work and power of current** and **Heat engines and efficiency**.
## advanced
**Why the iron core.** Steel has a very high magnetic permeability, so almost all the flux created by the primary passes through the secondary; without a core most of the flux would be lost. The sheets are insulated from each other so that eddy currents cannot flow through the whole core.

**High-voltage direct current.** For very long lines and undersea cables, power is sometimes sent as high-voltage direct current: converters change AC to DC at one end and back to AC at the other, because DC lines have no reactive losses over long distances.
## summary
A transformer consists of a closed core of thin insulated steel sheets with a primary winding of N₁ turns connected to the AC source and a secondary winding of N₂ turns connected to the load. The alternating flux created by the primary induces an EMF in the secondary by mutual induction, so a transformer works only with alternating current. The voltages are in the ratio U₁/U₂ = N₁/N₂ = k: a step-up transformer has N₂ > N₁ and a step-down transformer N₂ < N₁. In an ideal transformer U₁I₁ = U₂I₂, so raising the voltage lowers the current, and real efficiencies reach 95–99 %. Because line losses are ΔP = I²R, electricity is transmitted at 110–500 kV and stepped down at substations to 220 V.
## revision
- Structure.
- Principle of operation.
- The transformation ratio.
- Currents and efficiency.
- Transmission of electricity.
- Other uses.
## practice
A transformer has N₁ = 500 and N₂ = 2 500 turns. Find U₂ if U₁ = 220 V. :: **U₂ = 220·2 500/500 = 1 100 V; it is step-up.**
A step-down transformer changes 220 V to 22 V. Find the transformation ratio. :: **k = 220/22 = 10.**
An ideal transformer gives 12 V and 5 A. Find the primary current at 220 V. :: **I₁ = 12·5/220 ≈ 0.27 A.**
The input power is 1 000 W and the output 960 W. Find the efficiency. :: **η = 960/1 000 = 0.96 = 96 %.**
## mcq
A transformer works with… | direct current only | *alternating current only | any current | no current || Principle.
If N₂ > N₁, the transformer is… | step-down | *step-up | ideal | broken || Ratio.
In an ideal transformer, raising the voltage 10 times… | raises the current 10 times | *lowers the current 10 times | does not change the current | raises the power 10 times || Currents.
The core is made of thin insulated sheets to reduce… | the voltage | *eddy currents | the number of turns | the frequency || Losses.
## written
Explain why electricity is transmitted over long distances at high voltage. :: **The power lost in the wires is ΔP = I²R. For a given transmitted power P = UI, a higher voltage means a smaller current. Raising the voltage 50 times lowers the current 50 times and the losses 2 500 times. Therefore step-up transformers raise the voltage at power stations, and step-down transformers lower it near consumers.**
A transformer lowers 10 kV to 400 V. The secondary has 80 turns and delivers 50 A. Find N₁ and I₁ (ideal transformer). :: **N₁ = 80·10 000/400 = 2 000 turns; I₁ = 400·50/10 000 = 2 A.**
## assessment
Energy passes from the primary to the secondary winding through… | the wires connecting them | *the magnetic field in the core | the air | a battery || Structure.
U₁ = 220 V, N₁ = 1 000, N₂ = 50 give U₂ = … | 4 400 V | *11 V | 22 V | 110 V || Calculation.
The transformation ratio k equals… | N₂/N₁ | *N₁/N₂ | N₁·N₂ | N₁ − N₂ || Ratio.
The efficiency of a real transformer is about… | 50 % | *95–99 % | 30 % | 100 % exactly || Efficiency.
If the current in a line is halved, the losses… | halve | *become 4 times smaller | double | stay the same || Transmission.
The first practical transformers with closed cores were built in 1885 in… | London | *Budapest | Baku | New York || History.
## sources
- Azerbaijan Ministry of Science and Education — Physics textbook, Grade 11.
- OpenStax — College Physics 2e, Section 23.7: Transformers (openstax.org).
- HyperPhysics — Transformers (hyperphysics.phy-astr.gsu.edu).
