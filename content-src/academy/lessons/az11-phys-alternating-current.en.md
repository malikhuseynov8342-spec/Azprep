@title Alternating current
@level Grade 11 · Physics · Electromagnetic oscillations and waves
## intro
The current in the sockets of your home is not steady like the current from a battery. It flows back and forth, changing direction 100 times every second. This is **alternating current (AC)**, produced by the generators of power stations and delivered through the national grid at a frequency of **50 Hz** and an effective voltage of **220 V**. At the end of the nineteenth century there was a famous “war of currents” between Thomas Edison, who favoured direct current, and Nikola Tesla and George Westinghouse, who promoted alternating current; AC won mainly because its voltage can be changed easily with transformers. In this lesson you will learn how AC is produced, how it is described mathematically, what effective values are, how coils and capacitors behave in AC circuits and how AC power is calculated.
## objectives
- Explain how a generator produces a sinusoidal EMF.
- Describe AC by its amplitude, period, frequency and angular frequency.
- Calculate effective (rms) values of current and voltage.
- Calculate inductive and capacitive reactance.
- Calculate the power of an AC circuit.
## explanation
**1. Producing alternating current.** In a generator, a frame of N turns and area S rotates with constant angular speed ω in a uniform field B. The flux through it changes as **Φ = B·S·cos ωt**, and by Faraday’s law the induced EMF is **e = εmax·sin ωt**, where the **amplitude** is **εmax = N·B·S·ω**. Example: N = 100, B = 0.2 T, S = 0.05 m², ω = 100π rad/s ≈ 314 rad/s give εmax = 100·0.2·0.05·314 ≈ **314 V**. A current that changes with time by a sine or cosine law is called **alternating current**. In power stations it is usually the magnet (rotor) that rotates inside fixed coils (stator).

**2. Describing AC.** An alternating quantity is described by its **amplitude** (maximum value), its **period T** — the time of one full cycle — and its **frequency ν = 1/T**, measured in hertz. The **angular (cyclic) frequency** is **ω = 2πν = 2π/T**. For the grid in Azerbaijan and most of Europe and Asia ν = 50 Hz, so T = 0.02 s and ω = 100π ≈ 314 rad/s; in the USA and some other countries the grid uses 60 Hz. During one period the current changes direction twice, so at 50 Hz it changes direction 100 times a second.

**3. Effective values.** Because AC keeps changing, we describe it by **effective (rms) values**: the effective value of an alternating current equals the direct current that would produce **the same heat** in the same resistor in the same time. For sinusoidal AC, **I = Imax/√2** and **U = Umax/√2**. The “220 V” in the socket is the effective value, so the amplitude is Umax = 220·√2 ≈ **311 V**. Ammeters and voltmeters for AC show effective values, and the formulas P = UI and Q = I²Rt work with them as with direct current.

**4. Coils and capacitors in AC circuits.** A **resistor** has the same resistance R for DC and AC, and its current and voltage are **in phase**. A **coil** resists AC more than DC because of self-induction; its **inductive reactance** is **XL = ωL**, growing with frequency. A **capacitor** does not pass DC, but AC flows through the circuit as the capacitor charges and discharges; its **capacitive reactance** is **XC = 1/(ωC)**, falling with frequency. Example at 50 Hz: L = 0.1 H gives XL ≈ **31.4 Ω**; C = 100 μF gives XC ≈ **31.8 Ω**. In a coil the current lags the voltage by a quarter of a period; in a capacitor it leads by a quarter.

**5. Power in AC circuits.** For a resistor, the average power is **P = U·I = I²R** with effective values. If a circuit contains coils or capacitors, current and voltage are shifted by an angle φ, and the average power is **P = U·I·cos φ**; cos φ is called the **power factor**. Motors and transformers lower cos φ, so power companies install capacitor banks to raise it. Example: a heater with R = 44 Ω at 220 V draws I = 5 A and uses P = **1 100 W**.

**6. Why AC is used.** The main advantage of AC is that its voltage can be **raised or lowered with transformers** almost without losses, which makes long-distance transmission efficient: power is sent at hundreds of kilovolts and reduced to 220 V near homes. AC generators and induction motors are simple and reliable. DC is still used in electronics, batteries, electric vehicles and some very long undersea or high-voltage DC lines, and chargers convert AC to DC with rectifiers.
## concepts
- Generator: Φ = B·S·cos ωt, e = εmax·sin ωt, εmax = NBSω.
- Period T, frequency ν = 1/T, ω = 2πν.
- Grid in Azerbaijan: 50 Hz, 220 V effective, 311 V peak.
- Effective values: I = Imax/√2, U = Umax/√2.
- XL = ωL, XC = 1/(ωC).
- P = UI·cos φ; AC is easy to transform.
## terms
Alternating current (dəyişən cərəyan) :: a current that periodically changes its magnitude and direction, usually by a sine law.
Amplitude (amplitud) :: the maximum value of an alternating quantity.
Frequency (tezlik) :: the number of cycles per second, ν = 1/T, measured in hertz.
Effective value (təsiredici qiymət) :: the value of direct current that produces the same heat, I = Imax/√2.
Reactance (reaktiv müqavimət) :: the opposition of a coil (ωL) or capacitor (1/(ωC)) to alternating current.
Power factor (güc əmsalı) :: cos φ, the fraction of U·I that is converted into useful power.
## definitions
Alternating current :: an electric current whose strength and direction change periodically, usually according to the law i = Imax·sin ωt, produced by generators through electromagnetic induction and described by its amplitude, period T, frequency ν = 1/T and effective values I = Imax/√2 and U = Umax/√2.
## steps
1. Identify the amplitude and ω from the equation, e.g. u = 311·sin 314t.
2. Find ν = ω/(2π) and T = 1/ν.
3. Find effective values by dividing the amplitude by √2.
4. Calculate XL = ωL or XC = 1/(ωC) if a coil or capacitor is present.
5. Find the current I = U/X (or U/R).
6. Find the power P = U·I·cos φ.
## examples
- N = 100, B = 0.2 T, S = 0.05 m², ω = 314: **εmax ≈ 314 V**.
- ν = 50 Hz: **T = 0.02 s, ω ≈ 314 rad/s**.
- 220 V effective: **amplitude ≈ 311 V**.
- L = 0.1 H at 50 Hz: **XL ≈ 31.4 Ω**.
- Heater 44 Ω at 220 V: **I = 5 A, P = 1 100 W**.
## applications
Alternating current powers homes, schools and industry through the national grid, runs induction motors in pumps, lifts and factories, is transformed for long-distance transmission, is converted to direct current in chargers and electronics, and its frequency is used in clocks, filters and radio circuits.
## formulas
$$ e = εmax·sin ωt || instantaneous EMF
$$ εmax = N·B·S·ω || amplitude of a generator EMF
$$ ω = 2πν = 2π/T || angular frequency
$$ I = Imax/√2, U = Umax/√2 || effective values
$$ XL = ωL, XC = 1/(ωC) || reactances
$$ P = U·I·cos φ || AC power
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Generator: a frame rotates in a field; flux equals B S cos omega t; EMF changes sinusoidally. EMF: e equals EMF max times sin omega t; EMF max equals N B S omega; omega equals 2 pi nu. Grid in Azerbaijan: 50 hertz; period 0.02 second; 220 volts. Effective values: I equals I max over root 2; U equals U max over root 2; 220 volts means an amplitude of about 311 volts. Reactance: inductive X L equals omega L; capacitive X C equals 1 over omega C; measured in ohms. Power: P equals U I for a resistor; P equals U I cos phi in general; transmission at high voltage." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Alternating current</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Generator</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">frame rotates in B</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Φ = B·S·cos ωt</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">sinusoidal EMF</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">EMF</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">e = εmax·sin ωt</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">εmax = N·B·S·ω</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">ω = 2πν</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Grid in Azerbaijan</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">50 Hz</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">T = 0.02 s</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">220 V</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Effective values</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">I = Imax/√2</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">U = Umax/√2</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">220 V → 311 V peak</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Reactance</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">XL = ωL</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">XC = 1/(ωC)</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">in ohms</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Power</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">P = U·I (resistor)</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">P = U·I·cos φ</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">high-voltage lines</text></svg><figcaption>A frame rotating in a magnetic field produces a sinusoidal EMF e = εmax·sin ωt; the grid in Azerbaijan supplies 50 Hz with an effective voltage of 220 V, whose amplitude is about 311 V.</figcaption></figure>
## mistakes
- Thinking 220 V is the maximum voltage of the grid.
- Confusing frequency ν with angular frequency ω.
- Thinking a capacitor blocks AC as it blocks DC.
- Forgetting that XL grows and XC falls with frequency.
- Using amplitudes instead of effective values in P = UI.
## memorize
- e = εmax·sin ωt.
- ω = 2πν.
- Effective = amplitude/√2.
- XL = ωL; XC = 1/(ωC).
- 50 Hz, 220 V.
## connections
This lesson builds on **Electromagnetic induction**, **Self-induction**, **Capacitors**, **Work and power of current** and **Unit circle and trigonometric functions**.
## advanced
**Impedance and resonance.** For a resistor, coil and capacitor in series, the total opposition is the impedance Z = √(R² + (XL − XC)²), and I = U/Z. When XL = XC, that is ω = 1/√(LC), the impedance is minimal and the current maximal — this is resonance, used to tune radios to a station.

**Rectification.** Diodes let current pass in one direction only; a bridge of four diodes turns AC into pulsating DC, and a capacitor smooths it. Every phone charger contains such a rectifier.
## summary
Alternating current is produced by generators in which a frame rotates in a magnetic field: the flux changes as Φ = BS·cos ωt and the EMF as e = εmax·sin ωt with amplitude εmax = NBSω. AC is described by its amplitude, period, frequency ν = 1/T and angular frequency ω = 2πν; the grid in Azerbaijan uses 50 Hz. Effective values I = Imax/√2 and U = Umax/√2 give the same heat as equal direct currents, so the 220 V in a socket has an amplitude of about 311 V. A coil has inductive reactance XL = ωL and a capacitor capacitive reactance XC = 1/(ωC), and the power is P = U·I·cos φ. AC is used because transformers can change its voltage easily, making long-distance transmission efficient.
## revision
- Producing alternating current.
- Describing AC.
- Effective values.
- Coils and capacitors in AC circuits.
- Power in AC circuits.
- Why AC is used.
## practice
The voltage is u = 311·sin 314t (V). Find the amplitude, effective value and frequency. :: **Umax = 311 V, U ≈ 220 V, ν = 314/(2·3.14) = 50 Hz.**
Find the period of AC with frequency 60 Hz. :: **T = 1/60 ≈ 0.017 s.**
Find the inductive reactance of a 0.2 H coil at 50 Hz. :: **XL = 2·3.14·50·0.2 ≈ 62.8 Ω.**
An effective current of 2 A flows through a 50 Ω resistor. Find the power. :: **P = I²R = 4·50 = 200 W.**
## mcq
The frequency of the electric grid in Azerbaijan is… | 60 Hz | *50 Hz | 100 Hz | 220 Hz || Grid.
The effective value of a sinusoidal voltage equals… | Umax·√2 | *Umax/√2 | Umax/2 | 2·Umax || Effective values.
The reactance of a capacitor… | grows with frequency | *falls with frequency | does not depend on frequency | equals ωL || Reactance.
The amplitude of a 220 V grid voltage is about… | 220 V | *311 V | 155 V | 440 V || Amplitude.
## written
Explain why AC rather than DC is used for transmitting electricity over long distances. :: **Power losses in wires are P = I²R, so they are small if the current is small. For the same power the current is small when the voltage is high. Transformers can raise the voltage of AC to hundreds of kilovolts at the power station and lower it to 220 V near consumers almost without losses; with simple DC this is not possible, so AC transmission is more efficient.**
A generator frame with 200 turns and area 0.02 m² rotates at 50 revolutions per second in a field of 0.1 T. Find the amplitude and effective value of the EMF. :: **ω = 2π·50 ≈ 314 rad/s; εmax = 200·0.1·0.02·314 ≈ 125.6 V; ε = 125.6/√2 ≈ 89 V.**
## assessment
A generator works on the basis of… | the photoelectric effect | *electromagnetic induction | the Ampère force only | thermal expansion || Basics.
If ν = 50 Hz, the period is… | 0.2 s | *0.02 s | 50 s | 0.5 s || Period.
ω for ν = 50 Hz is about… | 50 rad/s | *314 rad/s | 100 rad/s | 157 rad/s || Angular frequency.
The inductive reactance XL equals… | 1/(ωL) | *ωL | ωC | L/ω || Reactance.
The power factor is… | sin φ | *cos φ | tan φ | φ || Power.
AC won the “war of currents” mainly because… | it is safer | *its voltage is easily transformed | it is cheaper to store | batteries produce it || History.
## sources
- Azerbaijan Ministry of Science and Education — Physics textbook, Grade 11.
- OpenStax — College Physics 2e, Sections 20.5 and 23.11–23.12: Alternating current; reactance; RLC circuits (openstax.org).
- HyperPhysics — AC circuits (hyperphysics.phy-astr.gsu.edu).
