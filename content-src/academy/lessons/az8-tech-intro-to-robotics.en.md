@title Intro to robotics
@level Grade 8 · Technology · Engineering basics
## intro
A robot vacuum cleaner moves around a room, stops before hitting a wall, turns and continues. On Mars the rover Perseverance drives over rocks and collects samples millions of kilometres from Earth. In factories robotic arms weld car bodies faster than any person. All these machines share the same idea: they **sense** the world, **decide** what to do and **act**. The word *robot* first appeared in a 1920 play by the Czech writer Karel Čapek. In this lesson you will learn what a robot is, its main parts — sensors, controller, actuators, power and body — and how a simple robot is programmed.
## objectives
- Define a robot and the sense–think–act cycle.
- Name common sensors and what they measure.
- Explain the role of a microcontroller.
- Compare DC motors, servo motors and stepper motors.
- Describe a simple robot program with loops and conditions.
## explanation
**1. What is a robot?** A **robot** is a **programmable machine** that can **sense** its environment, **process** information and **act** — move or change something — with some independence. A toy that only moves when you push a button is not a full robot; a machine that reacts to obstacles by itself is.

**2. Sensors — “senses”.** Sensors measure the world and send signals to the controller. **Ultrasonic distance sensor** — sends sound and measures the echo (like a bat). **Light sensor** — measures brightness, used for following a black line. **Touch sensor** — detects a press or collision. **Infrared sensor** — detects objects or heat. **Gyroscope and accelerometer** — measure rotation and tilt (balance).

**3. Controller — “brain”.** A **microcontroller** (a small computer on one chip, such as on an **Arduino** board) reads sensor data, runs the program and sends commands to the motors. The program is written on a computer — in a block language or in code (C++, Python) — and uploaded to the controller.

**4. Actuators — “muscles”.** Actuators produce motion. A **DC motor** turns continuously — used for wheels. A **servo motor** turns to an exact angle (for example 0–180°) — used for robot arms, grippers and steering. A **stepper motor** turns in small precise steps — used in 3D printers. Gears and wheels transmit the motion.

**5. Power and body.** **Batteries** supply energy; the controller and motors often need different voltages. The **chassis** (frame) holds all parts; wheels, tracks or legs let the robot move. Robot arms have **joints**; the number of independent joints is the number of **degrees of freedom**.

**6. Programming a robot.** A robot program repeats a cycle: **read sensors → decide → act**. Example — **line follower**: *forever:* read the light sensor; **if** it sees black, turn left; **else** turn right. Obstacle avoider: **if** distance < 20 cm, stop and turn; **else** go forward. Robots are tested, debugged and improved step by step.
## concepts
- Robot: programmable machine; sense → think → act.
- Sensors: ultrasonic, light, touch, infrared, gyroscope.
- Controller: microcontroller, Arduino.
- Actuators: DC, servo and stepper motors.
- Power, chassis, joints, degrees of freedom.
- Program: loop + conditions; line follower.
## terms
Robot (robot) :: a programmable machine that senses, processes information and acts.
Sensor (sensor) :: a device that measures a physical quantity and sends a signal.
Microcontroller (mikrokontroller) :: a small computer on one chip that controls a device.
Actuator (icra qurğusu) :: a device that produces motion, such as a motor.
Servo motor (servomühərrik) :: a motor that turns to a precise angle.
Degree of freedom (sərbəstlik dərəcəsi) :: an independent direction in which a robot part can move.
## definitions
Robot :: a programmable machine that works in a sense–think–act cycle: sensors such as ultrasonic, light, touch and gyroscope sensors collect information, a microcontroller runs a program with loops and conditions to make decisions, and actuators such as DC, servo and stepper motors produce movement, all powered by batteries and held together by a chassis with wheels or joints.
## steps
1. Define the task of the robot.
2. Choose the sensors it needs.
3. Choose motors and build the chassis.
4. Connect sensors and motors to the controller.
5. Write the program: read, decide, act.
6. Test, debug and improve.
## examples
- Robot vacuum cleaner: bumper touch sensors and distance sensors avoid furniture.
- Line follower: two light sensors keep the robot on a black line.
- Industrial robot arm with six joints (six degrees of freedom) welds cars.
- Mars rover Perseverance uses cameras and sensors to move safely.
- A smart door opens when an infrared sensor detects a person.
## applications
Robots are used in manufacturing, medicine (surgical robots), agriculture, space exploration, rescue operations, warehouses, homes and education, including school robotics competitions.
## formulas
$$ sense → think → act → repeat || robot cycle
$$ distance = speed of sound × time ÷ 2 || ultrasonic sensor
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Robot: a programmable machine that senses, thinks and acts. Sensors: ultrasonic distance sensor, light and touch sensors, gyroscope. Controller: a microcontroller such as Arduino runs the program. Actuators: DC motors, servo motors, stepper motors. Power and body: battery, chassis, wheels and joints. Program: input, decision, output; loops and if statements; example, a line-following robot." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Intro to robotics</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Robot</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">programmable machine</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sense, think</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">act</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Sensors</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ultrasonic distance</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">light, touch</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">gyroscope</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Controller</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">microcontroller</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Arduino</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">runs the program</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Actuators</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">DC motor</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">servo motor</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">stepper motor</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Power, body</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">battery</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">chassis</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">wheels, joints</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Program</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">input → decision</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">→ output</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">loop, if</text></svg><figcaption>A robot senses the environment with sensors, processes the data with a controller running a program and acts with motors and other actuators, powered by a battery and built on a chassis.</figcaption></figure>
## mistakes
- Thinking every remote-controlled toy is a robot.
- Confusing sensors (input) with actuators (output).
- Using a DC motor where an exact angle is needed instead of a servo.
- Forgetting the loop, so the robot reads the sensor only once.
- Powering motors directly from the controller pins without a driver.
## memorize
- Sense → think → act.
- Sensors — input; motors — output.
- Microcontroller runs the program.
- Servo — exact angle; DC — continuous rotation.
- Program: forever + if/else.
## connections
This lesson builds on **Mechanisms and gears**, Grade 7 **Electrical circuits at home** and informatics **Functions**. Next: **3D modelling**.
## advanced
**Feedback.** Robots use **feedback**: they compare the measured value with the target and correct their motion, like a thermostat.

**Artificial intelligence.** Modern robots use AI and cameras to recognise objects, faces and speech.
## summary
A robot is a programmable machine that senses its environment, processes information and acts. Sensors such as ultrasonic, light, touch, infrared and gyroscope sensors provide input. A microcontroller, for example on an Arduino board, runs the program and makes decisions. Actuators produce motion: DC motors turn continuously, servo motors turn to exact angles and stepper motors move in precise steps. Batteries provide power, and the chassis, wheels and joints form the body; the number of independent joints gives the degrees of freedom. A robot program repeats the cycle read, decide, act using loops and if statements, for example in a line-following robot.
## revision
- What is a robot?
- Sensors.
- Controller.
- Actuators.
- Power and body.
- Programming a robot.
## practice
Name the three steps of the robot cycle. :: **Sense, think (decide), act.**
Which sensor measures distance using echoes? :: **The ultrasonic distance sensor.**
Which motor is best for turning a gripper to exactly 90°? :: **A servo motor.**
Write the logic of an obstacle-avoiding robot. :: **Forever: if distance < 20 cm, stop and turn; else move forward.**
## mcq
The “brain” of a robot is the… | motor | *microcontroller | battery | chassis || Controller.
A light sensor is used to… | measure temperature | *follow a black line | turn wheels | store energy || Sensors.
Motors are examples of… | sensors | *actuators | programs | controllers || Actuators.
A stepper motor is typical of… | fans | *3D printers | batteries | microphones || Stepper.
## written
Explain the difference between a sensor and an actuator with examples. :: **A sensor is an input device that measures something, such as an ultrasonic distance sensor; an actuator is an output device that produces motion, such as a DC motor turning a wheel.**
Describe how a line-following robot works. :: **Light sensors look at the floor; the controller repeatedly reads them in a loop; if the sensor sees the black line on one side, the program turns the motors to correct the direction, so the robot stays on the line.**
## assessment
The word “robot” first appeared in a play by… | Isaac Newton | *Karel Čapek | Leonardo da Vinci | Thomas Edison || History.
A touch sensor detects… | distance | *a press or collision | colour | sound frequency || Touch.
A servo motor turns… | continuously only | *to a precise angle | in a straight line | randomly || Servo.
A robot arm with six independent joints has… | one degree of freedom | *six degrees of freedom | no motors | no controller || Joints.
Arduino is a… | sensor | *microcontroller board | motor | battery || Controller.
Reading the sensor only once happens when you forget the… | battery | *loop | wheels | chassis || Program.
## sources
- Azerbaijan Ministry of Science and Education — Technology textbook, Grade 8.
- Arduino — Getting Started guides.
- NASA — Mars 2020 Perseverance Rover.
