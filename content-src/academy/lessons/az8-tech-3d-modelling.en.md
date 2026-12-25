@title 3D modelling
@level Grade 8 · Technology · Engineering basics
## intro
Before a new car, phone or building is made, engineers create it on a computer as a **3D model**. They can rotate it, look inside, test how parts fit and change the size with a few clicks. With a 3D printer, a model on the screen can become a real plastic object in a few hours — a keychain, a phone stand or a spare part for a robot. In this lesson you will learn how 3D space is described, which programs are used, how models are built from simple shapes and operations, and how a model is prepared for 3D printing.
## objectives
- Describe 3D space with the X, Y and Z axes.
- Name 3D modelling (CAD) programs.
- Build models from primitives and sketches.
- Use transformations and Boolean operations.
- Prepare a model for 3D printing.
## explanation
**1. 3D space.** A **3D model** is a digital representation of an object with **width, depth and height**. Its position is described by three axes: **X** (left–right), **Y** (forward–back) and **Z** (up–down). For objects that will be made, sizes are usually given in **millimetres**.

**2. Software.** **CAD** (computer-aided design) programs are used for technical models: **Tinkercad** (simple, in a browser, good for beginners), **Fusion 360**, **SolidWorks**, **FreeCAD**. **Blender** and similar programs are used for animation, games and art.

**3. Primitives.** Complex objects are built from simple shapes — **primitives**: **cube (box), cylinder, sphere, cone, pyramid, torus**. Each has parameters you can change: length, width, height, radius.

**4. Transformations.** **Move** changes the position, **rotate** turns the object around an axis, **scale** makes it bigger or smaller (proportionally or along one axis). **Align** and **snap to grid** help place parts accurately; **duplicate** and **mirror** save time.

**5. Operations.** **Extrude** — a flat **2D sketch** is pulled up to give it thickness (a star becomes a 3D star). **Revolve** — a profile is rotated around an axis (a vase or a cup). **Boolean operations** combine shapes: **union** joins them, **difference** subtracts one from another (making a **hole**), **intersection** keeps only the common part. In Tinkercad a shape can be set as a “hole” and grouped to cut it out.

**6. 3D printing.** The finished model is exported as an **STL** file. A **slicer** program cuts it into thin **layers** and creates instructions for the printer. An **FDM** printer melts plastic filament (often **PLA**) and builds the object layer by layer. **Infill** sets how solid the inside is; **supports** hold overhanging parts. Check that the model has a flat base, walls are not too thin and parts fit together.
## concepts
- X, Y, Z axes; sizes in millimetres.
- CAD programs: Tinkercad, Fusion 360; Blender.
- Primitives: cube, cylinder, sphere, cone.
- Move, rotate, scale; align, mirror.
- Extrude, revolve; union, difference, intersection.
- STL, slicer, layers, PLA, infill, supports.
## terms
3D model (3D model) :: a digital representation of an object in three dimensions.
CAD (CAD) :: computer-aided design — software for creating technical drawings and models.
Primitive (primitiv) :: a basic 3D shape such as a cube, cylinder or sphere.
Extrude (sıxışdırıb çıxarmaq) :: to give a 2D sketch thickness by pulling it along an axis.
Boolean operation (Bul əməliyyatı) :: combining shapes by union, difference or intersection.
STL file (STL faylı) :: a common file format describing a 3D surface for printing.
## definitions
3D modelling :: creating a digital three-dimensional object in X, Y and Z space using CAD or other software, by combining primitives and sketches and changing them with transformations (move, rotate, scale) and operations (extrude, revolve, Boolean union, difference and intersection), after which the model can be exported as an STL file, sliced into layers and produced on a 3D printer.
## steps
1. Sketch the idea on paper with sizes.
2. Choose the program.
3. Build the base shapes from primitives or sketches.
4. Move, rotate and scale the parts.
5. Combine them with Boolean operations.
6. Check sizes, export STL and slice for printing.
## examples
- Keychain: a flat cylinder (40 × 40 × 3 mm), extruded letters on top, a small cylinder as a hole.
- Phone stand: two boxes joined at an angle, a groove made with difference.
- Cup: a profile revolved around the vertical axis.
- Robot wheel: a cylinder with a hole in the centre for the motor shaft.
- A model printed at 20% infill uses much less plastic than a solid one.
## applications
3D modelling is used in engineering, architecture, product design, medicine (prosthetics), games, films, animation, archaeology (reconstructions) and school projects.
## formulas
$$ primitives + transformations + Boolean operations → model || building a model
$$ model → STL → slicer → layers → 3D print || printing workflow
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Space: three axes X, Y and Z; width, depth and height; sizes in millimetres. Software: CAD programs such as Tinkercad, Fusion 360, Blender. Primitives: cube, cylinder, sphere, cone. Transform: move, rotate, scale. Operations: extrude a 2D sketch; revolve; Boolean union, difference and intersection. Output: export an STL file; a slicer prepares layers; a 3D printer prints with PLA plastic." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">3D modelling</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Space</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">X, Y, Z axes</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">width, depth, height</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">millimetres</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Software</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">CAD</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Tinkercad</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">Fusion 360, Blender</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Primitives</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cube</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cylinder, sphere</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">cone</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Transform</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">move</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">rotate</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">scale</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Operations</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">extrude</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">revolve</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">Boolean: union, hole</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Output</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">STL file</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">slicer: layers</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">3D printer, PLA</text></svg><figcaption>In 3D modelling an object is built in X, Y and Z space from primitives and sketches, changed by transformations and Boolean operations, then exported as STL and printed layer by layer.</figcaption></figure>
## mistakes
- Forgetting units and making a model 10 times too big or small.
- Leaving parts floating instead of joining them.
- Making walls too thin to print.
- Designing overhangs without supports.
- Not grouping a hole with the shape, so nothing is cut out.
## memorize
- X, Y, Z — width, depth, height.
- Primitives — basic shapes.
- Extrude — 2D to 3D.
- Difference — makes a hole.
- STL → slicer → printer.
## connections
This lesson builds on Grade 7 **Technical drawing** and **Design project**, and on **Mechanisms and gears** and **Intro to robotics**.
## advanced
**Parametric modelling.** In programs like Fusion 360 sizes are parameters: change one number, and the whole model updates.

**Tolerance.** Parts that must fit together need a small gap (about 0.2–0.3 mm for printed parts).
## summary
A 3D model is a digital object with width, depth and height, positioned with the X, Y and Z axes and usually measured in millimetres. CAD programs such as Tinkercad and Fusion 360 are used for technical models, and Blender for animation and art. Models are built from primitives — cubes, cylinders, spheres, cones — and from 2D sketches. Transformations move, rotate and scale parts. Extrude gives a sketch thickness, revolve rotates a profile, and Boolean operations join shapes (union), cut holes (difference) or keep the common part (intersection). For printing, the model is exported as STL, sliced into layers and printed, often in PLA plastic with chosen infill and supports.
## revision
- 3D space.
- Software.
- Primitives.
- Transformations.
- Operations.
- 3D printing.
## practice
Which axis usually shows height? :: **The Z axis.**
How do you make a hole in a block? :: **Place a cylinder set as a hole (difference) and group it with the block.**
What does extrude do? :: **It turns a flat 2D sketch into a 3D shape by giving it thickness.**
Which file format is commonly used for 3D printing? :: **STL.**
## mcq
A cup is easiest to make with… | union | *revolve | intersection | scale || Revolve.
Joining two shapes into one is… | difference | *union | intersection | mirror || Boolean.
Software that cuts a model into layers is a… | browser | *slicer | renderer | compiler || Printing.
A beginner-friendly CAD program in a browser is… | Excel | *Tinkercad | Word | Photoshop || Software.
## written
Describe how you would model a simple phone stand. :: **Make a base box and a back box, rotate the back box to an angle and join them with union; cut a groove for the phone with a box set as a hole (difference); check the sizes in millimetres and export STL.**
Explain the difference between union, difference and intersection. :: **Union joins shapes into one; difference subtracts one shape from another, making a hole or cut; intersection keeps only the volume where shapes overlap.**
## assessment
In 3D space positions are described by… | two axes | *three axes X, Y, Z | one axis | four axes || Space.
Making an object bigger is called… | rotate | *scale | extrude | slice || Transform.
Infill controls… | the colour | *how solid the inside is | the file name | the screen size || Printing.
Overhanging parts need… | more colour | *supports | a bigger file | fewer layers || Supports.
CAD means… | computer art display | *computer-aided design | central access drive | coded animation data || Term.
A common printing plastic is… | glass | *PLA | steel | wood || Material.
## sources
- Azerbaijan Ministry of Science and Education — Technology textbook, Grade 8.
- Autodesk Tinkercad — Learning centre.
- Prusa Research — Basics of 3D printing.
