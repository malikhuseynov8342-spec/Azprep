@title Vectors in space
@level Grade 11 · Mathematics · Solid geometry: solids
## intro
A drone flies 300 m east, 400 m north and rises 100 m. Where is it now, and how far from the start? A game developer must rotate a 3D character and light it from the right angle; a satellite navigator calculates your position from distances to satellites. All of this uses **vectors in space** — arrows with three coordinates. Vectors turn geometric questions about lengths, angles and perpendicularity into simple calculations with numbers. In this lesson you will learn the rectangular coordinate system in space, the coordinates and length of a vector, operations with vectors, collinearity, the dot product and its applications.
## objectives
- Find coordinates of points, distances and midpoints in space.
- Find the coordinates and length of a vector.
- Add vectors, multiply them by numbers and recognise collinear vectors.
- Calculate the dot product and the angle between vectors.
- Apply vectors to perpendicularity, work and the equation of a sphere.
## explanation
**1. Coordinates in space.** Three mutually perpendicular axes **Ox, Oy and Oz** with a common origin O form a **rectangular coordinate system** in space. Every point A has three coordinates **A(x; y; z)**. The **distance** between A(x₁; y₁; z₁) and B(x₂; y₂; z₂) is **AB = √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²)** — the Pythagorean theorem applied twice. The **midpoint** of AB has coordinates ((x₁ + x₂)/2; (y₁ + y₂)/2; (z₁ + z₂)/2). The drone from the introduction is at (300; 400; 100), at a distance √(90,000 + 160,000 + 10,000) ≈ **510 m** from the start.

**2. Vectors and their coordinates.** A **vector** is a directed segment; it has a length and a direction. The coordinates of the vector AB are “**end minus start**”: **(x₂ − x₁; y₂ − y₁; z₂ − z₁)**. The **length** of a vector a(x; y; z) is **‖a‖ = √(x² + y² + z²)**. Two vectors are **equal** if their coordinates are equal. The **unit vectors** i(1; 0; 0), j(0; 1; 0), k(0; 0; 1) point along the axes, and every vector can be written as **a = x·i + y·j + z·k**.

**3. Operations with vectors.** Vectors are **added** coordinate by coordinate: (x₁; y₁; z₁) + (x₂; y₂; z₂) = (x₁ + x₂; y₁ + y₂; z₁ + z₂); geometrically, by the triangle or parallelogram rule. **Multiplying by a number** k multiplies every coordinate by k and stretches the vector k times (reversing it for k < 0). Vectors are **collinear** (parallel) if one is a multiple of the other — their coordinates are **proportional**: (2; −4; 6) and (−1; 2; −3) are collinear. Three vectors parallel to one plane are called **coplanar**.

**4. The dot product.** The **dot product** of vectors a and b is the number **a·b = ‖a‖·‖b‖·cos φ**, where φ is the angle between them; in coordinates **a·b = x₁x₂ + y₁y₂ + z₁z₂**. Hence **cos φ = a·b / (‖a‖·‖b‖)**. Most importantly, **a ⊥ b ⇔ a·b = 0**. Also a·a = ‖a‖². The sign of a·b shows the type of angle: positive — acute, zero — right, negative — obtuse.

**5. Worked examples.** For a(1; 2; 2) and b(2; −1; 2): a·b = 2 − 2 + 4 = **4**, ‖a‖ = ‖b‖ = 3, so cos φ = 4/9 and **φ ≈ 63.6°**. Are c(1; 1; 0) and d(1; −1; 3) perpendicular? c·d = 1 − 1 + 0 = 0 — **yes**. In a cube with edge 1, placed with a vertex at the origin, the diagonal is (1; 1; 1) and an edge is (1; 0; 0): cos φ = 1/√3, so the angle between a diagonal and an edge is **≈ 54.7°**.

**6. Applications.** In physics, the **work** of a constant force F along a displacement s is **A = F·s = ‖F‖·‖s‖·cos φ**: a force perpendicular to the motion does no work. The **sphere** with centre (a; b; c) and radius R has the equation **(x − a)² + (y − b)² + (z − c)² = R²**, which follows from the distance formula. A plane can be described by a perpendicular vector n(A; B; C) and the equation Ax + By + Cz + D = 0. Vectors in space are the language of 3D computer graphics, robotics, navigation and mechanics.
## concepts
- Point A(x; y; z); distance √(Δx² + Δy² + Δz²); midpoint.
- Vector AB = end − start; length √(x² + y² + z²).
- a = x·i + y·j + z·k.
- Addition by coordinates; k·a; collinear ⇔ proportional.
- Dot product: x₁x₂ + y₁y₂ + z₁z₂ = ‖a‖‖b‖cos φ.
- a ⊥ b ⇔ a·b = 0; sphere (x − a)² + (y − b)² + (z − c)² = R².
## terms
Rectangular coordinate system (düzbucaqlı koordinat sistemi) :: three mutually perpendicular axes Ox, Oy, Oz with a common origin.
Vector (vektor) :: a directed segment characterised by length and direction.
Length of a vector (vektorun uzunluğu) :: the number ‖a‖ = √(x² + y² + z²).
Collinear vectors (kollinear vektorlar) :: vectors lying on parallel lines; their coordinates are proportional.
Dot product (skalyar hasil) :: the number a·b = ‖a‖‖b‖cos φ = x₁x₂ + y₁y₂ + z₁z₂.
Unit vector (vahid vektor) :: a vector of length 1, such as i, j, k.
## definitions
Vectors in space :: directed segments described in a rectangular coordinate system by three coordinates (x; y; z); they are added coordinate by coordinate and multiplied by numbers, have length √(x² + y² + z²), and their dot product x₁x₂ + y₁y₂ + z₁z₂ = ‖a‖‖b‖cos φ is zero exactly when the vectors are perpendicular.
## steps
1. Write the coordinates of the given points.
2. Find vector coordinates as end minus start.
3. Find lengths with √(x² + y² + z²).
4. Compute the dot product x₁x₂ + y₁y₂ + z₁z₂.
5. Find cos φ = a·b / (‖a‖‖b‖) and the angle.
6. Interpret: zero dot product — perpendicular; proportional coordinates — parallel.
## examples
- Distance from (0; 0; 0) to (2; 3; 6): **7**.
- Vector from A(1; 2; 3) to B(4; 6; 3): **(3; 4; 0)**, length 5.
- (2; −4; 6) and (−1; 2; −3): **collinear**.
- (1; 1; 0)·(1; −1; 3) = 0: **perpendicular**.
- Angle between a cube diagonal and an edge: **≈ 54.7°**.
## applications
Vectors in space are used in 3D computer graphics and games (positions, lighting, camera directions), robotics and drones (motion planning), satellite navigation (GPS), physics (forces, velocities, work, fields), architecture and engineering (structural analysis) and in machine learning, where data points are vectors in many dimensions.
## formulas
$$ AB = √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²) || distance
$$ vector AB = (x₂ − x₁; y₂ − y₁; z₂ − z₁) || coordinates of a vector
$$ ‖a‖ = √(x² + y² + z²) || length
$$ a·b = x₁x₂ + y₁y₂ + z₁z₂ = ‖a‖·‖b‖·cos φ || dot product
$$ (x − a)² + (y − b)² + (z − c)² = R² || equation of a sphere
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Coordinates: three axes x, y and z; a point has three coordinates; the distance formula. Vector AB: end minus start; coordinates x2 minus x1 and so on; the length is the root of the sum of squares. Operations: add coordinates; multiply by a number; collinear vectors are proportional. Dot product: x1 x2 plus y1 y2 plus z1 z2; equals the product of lengths times cos phi; zero means perpendicular. Example: a equals 1, 2, 2 and b equals 2, minus 1, 2; dot product 4; cos phi equals 4 over 9. Applications: work equals F dot s; the sphere equation; 3D graphics and GPS." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Vectors in space</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Coordinates</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">axes Ox, Oy, Oz</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">A(x; y; z)</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">distance formula</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Vector AB</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">end − start</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(x₂ − x₁; …)</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">‖a‖ = √(x² + y² + z²)</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Operations</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">add coordinates</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">multiply by k</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">collinear: proportional</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Dot product</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">x₁x₂ + y₁y₂ + z₁z₂</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">= ‖a‖‖b‖cos φ</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">0 ⇔ perpendicular</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Example</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">a(1; 2; 2), b(2; −1; 2)</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">a·b = 4</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">cos φ = 4/9</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Applications</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">work A = F·s</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sphere equation</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">3D graphics, GPS</text></svg><figcaption>In space a vector has three coordinates; vectors are added coordinate by coordinate, and the dot product x₁x₂ + y₁y₂ + z₁z₂ gives lengths, angles and perpendicularity.</figcaption></figure>
## mistakes
- Subtracting start minus end for vector coordinates.
- Forgetting the z-coordinate in the distance formula.
- Thinking the dot product is a vector.
- Concluding perpendicularity from equal lengths instead of a zero dot product.
- Checking collinearity by adding instead of comparing ratios.
## memorize
- AB = end − start.
- ‖a‖ = √(x² + y² + z²).
- a·b = x₁x₂ + y₁y₂ + z₁z₂.
- a ⊥ b ⇔ a·b = 0.
- Collinear ⇔ proportional coordinates.
## connections
This lesson builds on **Coordinate plane**, **Perpendicularity in space**, **Law of cosines** and **Parallel lines and planes in space**.
## advanced
**The cross product.** In space there is also a vector product a × b, a vector perpendicular to both a and b with length ‖a‖‖b‖sin φ — the area of the parallelogram built on them. It is used to find normals to planes and torques in physics.

**Decomposition of a vector.** Any vector in space can be written uniquely as a combination of three non-coplanar vectors; this is why exactly three numbers describe a position in space.
## summary
In a rectangular coordinate system in space every point has three coordinates (x; y; z), and the distance between points is the square root of the sum of the squared differences of coordinates. A vector AB has coordinates “end minus start” and length √(x² + y² + z²); vectors are added coordinate by coordinate, multiplied by numbers, and are collinear when their coordinates are proportional. The dot product a·b = x₁x₂ + y₁y₂ + z₁z₂ = ‖a‖‖b‖cos φ gives the angle between vectors and is zero exactly for perpendicular vectors. Vectors describe work, A = F·s, the sphere (x − a)² + (y − b)² + (z − c)² = R² and are the basic language of 3D graphics, navigation and mechanics.
## revision
- Coordinates in space.
- Vectors and their coordinates.
- Operations with vectors.
- The dot product.
- Worked examples.
- Applications.
## practice
Find the distance between A(1; −2; 3) and B(4; 2; 3). :: **√(9 + 16 + 0) = 5.**
Find the midpoint of A(2; 4; −6) and B(0; 8; 2). :: **(1; 6; −2).**
Find a + 2b for a(1; 0; 3) and b(2; −1; 1). :: **(5; −2; 5).**
Are a(3; −1; 2) and b(1; 1; −1) perpendicular? :: **a·b = 3 − 1 − 2 = 0: yes.**
## mcq
The length of a(2; 3; 6) is… | 11 | *7 | 49 | √11 || Length.
The vector from A(1; 1; 1) to B(3; 0; 5) is… | (4; 1; 6) | *(2; −1; 4) | (−2; 1; −4) | (3; 0; 5) || Coordinates.
Vectors are perpendicular if their dot product is… | 1 | *0 | negative | equal to their lengths || Dot product.
(1; 2; 3) and (2; 4; 6) are… | perpendicular | *collinear | equal | unit vectors || Collinearity.
## written
Find the angle between a(1; 0; 1) and b(0; 1; 1). :: **a·b = 0 + 0 + 1 = 1; ‖a‖ = ‖b‖ = √2; cos φ = 1/2, so φ = 60°.**
Write the equation of the sphere with centre (1; −2; 3) passing through the origin. :: **R² = 1 + 4 + 9 = 14, so (x − 1)² + (y + 2)² + (z − 3)² = 14.**
## assessment
A point in space has… | two coordinates | *three coordinates | one coordinate | four coordinates || Coordinates.
The coordinates of vector AB are found as… | start − end | *end − start | start + end | end · start || Vectors.
The dot product of (1; 2; 2) and (2; −1; 2) is… | 9 | *4 | 0 | 5 || Dot product.
If a·b < 0, the angle between a and b is… | acute | *obtuse | right | zero || Angle.
The work of a force perpendicular to the displacement is… | maximal | *zero | negative | equal to the force || Applications.
The distance from the origin to (1; 2; 2) is… | 5 | *3 | 9 | √5 || Distance.
## sources
- Azerbaijan Ministry of Science and Education — Geometry textbook, Grade 11.
- OpenStax — Calculus Volume 3, Sections 2.2–2.3: Vectors in three dimensions; the dot product (openstax.org).
- Khan Academy — Vectors and the dot product (khanacademy.org).
