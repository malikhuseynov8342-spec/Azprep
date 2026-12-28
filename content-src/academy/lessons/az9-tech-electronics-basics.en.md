@title Electronics basics
@level Grade 9 · Technology · Design and production
## intro
A night light that switches on by itself when the room gets dark, a fan that starts when it gets hot, a robot that stops before hitting a wall — all of these are simple **electronic systems**. They take information from the world through **sensors**, process it, and act through **outputs** such as LEDs, buzzers and motors. In this lesson you will learn the basic electronic components, how to calculate the resistor an LED needs using Ohm’s law, how to read circuit diagrams and how microcontrollers like Arduino make circuits programmable.
## objectives
- Draw and read simple circuit diagrams with standard symbols.
- Use Ohm’s law to calculate voltage, current and resistance.
- Explain the role of resistors, diodes, LEDs, switches and sensors.
- Describe an electronic system as input, process and output.
- Build circuits safely on a breadboard and describe what a microcontroller does.
## explanation
**1. Circuits and diagrams.** An electric **circuit** is a **closed loop** through which current flows: a **power source** (battery or power supply), **conductors** (wires), and **components** such as a switch and a **load** (lamp, LED, motor). If the loop is broken, current stops. Engineers draw **circuit diagrams** (schematics) with standard symbols: a cell or battery, a resistor (a rectangle), an LED (a triangle with a bar and arrows), a switch. On a **breadboard** components can be connected without soldering.

**2. Voltage, current, resistance.** **Voltage** (V, in **volts**) is the “push” that drives charges. **Current** (I, in **amperes**, A; often milliamperes, mA) is the flow of charge. **Resistance** (R, in **ohms**, Ω) opposes the current. **Ohm’s law** links them: **V = I × R**, so I = V / R and R = V / I. Example: a 9 V battery across a 450 Ω resistor gives I = 9 / 450 = 0.02 A = 20 mA.

**3. Resistors.** A **resistor** limits current and divides voltage. Its value is shown by **colour bands** (for example, brown–black–red = 1 kΩ = 1000 Ω) or printed on it, and can be measured with a **multimeter**. A **variable resistor** (potentiometer) changes its resistance when you turn a knob — used for volume and brightness controls.

**4. Diodes and LEDs.** A **diode** lets current flow in **one direction only**. An **LED** (light-emitting diode) gives light when current flows from its **anode** (+, the longer leg) to its **cathode** (−, the shorter leg, next to the flat edge). An LED needs a **series resistor**, otherwise too much current destroys it. Calculation: supply 5 V, LED voltage 2 V, desired current 20 mA → R = (5 − 2) / 0.02 = **150 Ω**. LEDs use much less energy than filament lamps.

**5. Switches and sensors (inputs).** A **switch** opens or closes a circuit; a **push button** works only while pressed. **Sensors** change electrical properties depending on the environment: an **LDR** (light-dependent resistor) has lower resistance in bright light; a **thermistor** changes resistance with temperature; other sensors detect distance, sound or movement. A **transistor** acts as an electronic switch: a small current from a sensor circuit can turn on a larger current to a motor or buzzer.

**6. Systems and microcontrollers.** Any electronic system can be described as **input → process → output**: *LDR detects darkness → circuit compares the level → LED switches on*. A **microcontroller** (for example, an **Arduino** board) is a tiny computer: it reads inputs on its pins, runs a **program** that you write and controls outputs. The same hardware can do different tasks just by changing the code. **Safety:** work only with **low voltages** (batteries, USB 5 V), never with mains 220 V; don’t short-circuit batteries; check polarity before connecting.
## concepts
- Circuit = closed loop: source, wires, components, load.
- V in volts, I in amperes, R in ohms.
- Ohm’s law: V = I × R.
- Resistors limit current; colour code; potentiometer.
- Diode and LED: one direction; LED needs a series resistor.
- Input → process → output; sensors, transistor, microcontroller; low voltage only.
## terms
Circuit (dövrə) :: a closed path through which electric current flows.
Resistor (rezistor) :: a component that limits current, measured in ohms.
LED (işıq diodu) :: a light-emitting diode that conducts in one direction.
Sensor (sensor) :: an input component that responds to light, heat, sound or movement.
Transistor (tranzistor) :: a component that works as an electronic switch or amplifier.
Microcontroller (mikrokontroller) :: a small programmable computer that controls a circuit.
## definitions
Electronics basics :: the fundamentals of building electronic systems — closed circuits drawn with standard symbols, the quantities voltage, current and resistance linked by Ohm’s law V = I × R, components such as resistors, diodes, LEDs, switches, sensors and transistors, and the description of a system as input, process and output, in which a programmable microcontroller such as Arduino can read sensors and control outputs, working safely at low voltage.
## steps
1. Decide the input, process and output of the system.
2. Draw the circuit diagram with standard symbols.
3. Calculate resistor values with Ohm’s law.
4. Build the circuit on a breadboard at low voltage.
5. Check polarity of LEDs and the battery; then power on.
6. Test with a multimeter and improve the design.
## examples
- Torch: battery + switch + LED + resistor.
- Night light: LDR → transistor → LED.
- Temperature alarm: thermistor → microcontroller → buzzer.
- R for a red LED at 9 V and 20 mA: (9 − 2) / 0.02 = 350 Ω (use 390 Ω).
- Arduino blink: the LED on pin 13 turns on and off every second.
## applications
Electronics is in phones, computers, cars, household appliances, medical devices, traffic lights, solar power systems and robots; school robotics clubs and competitions in Azerbaijan use microcontrollers, sensors and motors to build smart projects.
## formulas
$$ V = I × R || Ohm’s law
$$ R = (V supply − V LED) / I || resistor for an LED
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Circuit: source, wires, load; closed loop; schematic symbols. Ohm's law: V equals I times R; volts, amperes, ohms; R equals V divided by I. Resistor: limits current; colour bands; measured in ohms. LED and diode: current one way only; long leg is plus; needs a resistor. Switches and sensors: push button; LDR senses light; thermistor senses heat. Microcontroller: Arduino; input, process, output; you write the program." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Electronics basics</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Circuit</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">source, load</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">closed loop</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">symbols</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Ohm’s law</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">V = I × R</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">V, A, Ω</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">R = V / I</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Resistor</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">limits current</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">colour bands</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">ohms</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">LED, diode</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">one direction</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">long leg +</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">needs resistor</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Sensors</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">push button</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">LDR: light</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">thermistor: heat</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Microcontroller</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Arduino</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">input → output</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">program</text></svg><figcaption>Electronic circuits connect a power source, components and a load in a closed loop; Ohm’s law links voltage, current and resistance, and microcontrollers add programmable control.</figcaption></figure>
## mistakes
- Connecting an LED without a resistor.
- Putting an LED in backwards (long leg must go to +).
- Forgetting to convert mA to A in Ohm’s law (20 mA = 0.02 A).
- Making an open circuit and wondering why nothing works.
- Experimenting with mains electricity — extremely dangerous.
## memorize
- V = I × R.
- Volts, amperes, ohms.
- LED: long leg +, always with a resistor.
- Input → process → output.
- Only low voltage.
## connections
This lesson builds on **Electrical circuits at home**, **Ohm’s law**, **Series and parallel circuits** and **Intro to robotics**.
## advanced
**Series and parallel resistors.** In series, resistances add: R = R1 + R2. In parallel, the total is smaller: 1/R = 1/R1 + 1/R2. Two 100 Ω resistors give 200 Ω in series and 50 Ω in parallel.

**Power.** Electrical power P = V × I (watts). A resistor must be rated for the power it dissipates, otherwise it overheats.
## summary
Electronic systems are built from circuits — closed loops that connect a power source, wires and components to a load — and are drawn as diagrams with standard symbols. Voltage, measured in volts, drives current, measured in amperes, through resistance, measured in ohms, and Ohm’s law V = I × R links them. Resistors limit current, diodes conduct in one direction and LEDs give light but always need a series resistor, calculated as R = (V supply − V LED) / I. Switches and sensors such as LDRs and thermistors provide inputs, transistors act as electronic switches, and every system can be described as input, process and output. Microcontrollers such as Arduino read inputs and control outputs according to a program, and all experiments should use only safe low voltages.
## revision
- Circuits and diagrams.
- Voltage, current, resistance.
- Resistors.
- Diodes and LEDs.
- Switches and sensors.
- Systems and microcontrollers.
## practice
A 6 V battery is connected to a 300 Ω resistor. What is the current? :: **I = 6 / 300 = 0.02 A = 20 mA.**
Which leg of an LED goes to the positive terminal? :: **The longer leg (anode).**
Name the input, process and output of an automatic night light. :: **Input: LDR senses darkness; process: transistor or microcontroller; output: LED lights up.**
Why does an LED need a resistor? :: **To limit the current; too much current would destroy it.**
## mcq
Resistance is measured in… | volts | *ohms | amperes | watts || Units.
Ohm’s law is… | V = I + R | *V = I × R | V = I / R | V = R / I || Ohm’s law.
A diode allows current to flow… | both ways | *in one direction only | only at night | only in parallel || Diode.
An LDR responds to… | heat | *light | sound | pressure || Sensors.
## written
Calculate the resistor for a green LED (2 V, 15 mA) powered by a 5 V USB supply. Show working. :: **R = (5 − 2) / 0.015 = 200 Ω.**
Describe a system that switches on a fan when it is hot, using input, process and output. :: **Input: thermistor senses temperature; process: microcontroller compares with a set value; output: transistor switches on the motor of the fan.**
## assessment
A complete path for current is a… | switch | *closed circuit | short leg | sensor || Circuits.
20 mA equals… | 2 A | *0.02 A | 0.2 A | 20 A || Units.
A potentiometer is a… | fixed resistor | *variable resistor | diode | battery || Resistors.
The shorter leg of an LED is the… | anode | *cathode | resistor | base || LED.
A transistor can act as an… | battery | *electronic switch | LED | wire || Transistor.
Arduino is a… | sensor | *microcontroller board | battery | resistor || Microcontroller.
## sources
- Azerbaijan Ministry of Science and Education — Technology textbook, Grade 9.
- Arduino — Getting Started guide (arduino.cc).
- Khan Academy — Circuits: Ohm’s law (khanacademy.org).
