@title Area of a circle
@level Grade 6 · Mathematics · Geometry
## intro
How much dough is needed for a round pizza? How much grass seed for a round lawn? How much paint for a round table top? All these questions ask for the **area of a disc**. A disc has no straight sides, so we cannot simply multiply length by width. But a clever trick — cutting the disc into thin slices and rearranging them — turns it into an almost-rectangle and gives the beautiful formula **S = πr²**.
## objectives
- Explain where the formula S = πr² comes from.
- Calculate the area of a disc from its radius or diameter.
- Find the radius from a given area.
- Calculate areas of half and quarter discs and rings.
- Distinguish circumference (length) from area.
## explanation
**1. The slicing idea.** Cut a disc into many equal **sectors** (like pizza slices) and lay them alternately point-up and point-down. Together they form a shape close to a **rectangle**:
- its height is the **radius r**;
- its length is **half the circumference**: C : 2 = 2πr : 2 = **πr**.
The more slices, the closer the shape is to a rectangle. So the area is πr · r:

**S = πr²** (read "pi r squared").

**2. Using the formula.**
- r = 3 cm: S = 3,14 · 3² = 3,14 · 9 = 28,26 cm².
- If d is given, first find r = d : 2. d = 10 m → r = 5 m → S = 3,14 · 25 = 78,5 m².

**3. Square first, then multiply.** r² means r · r. First square the radius, then multiply by π: πr² ≠ (πr)².

**4. Reverse problems.** r² = S : π. S = 314 cm² → r² = 100 → r = 10 cm.

**5. Parts of a disc.**
- Half disc: S = πr² : 2.
- Quarter disc: S = πr² : 4.
- **Ring** between radii R and r: S = πR² − πr².

**6. Length vs area.** Circumference C = 2πr is measured in cm, m; area S = πr² in cm², m². If r doubles, C doubles but S becomes **4 times** larger.
## concepts
- Slices rearranged ≈ rectangle r × πr.
- S = πr².
- r² = r · r; square before multiplying by π.
- r = d : 2 first.
- Double r → area × 4.
## terms
Disc (dairə) :: the part of the plane bounded by a circle.
Sector (sektor) :: a part of a disc between two radii.
Ring (halqa) :: the region between two circles with the same centre.
Square unit (kvadrat vahid) :: a unit of area: cm², m², km².
## definitions
Area of a circle :: the area of a disc of radius r equals S = πr², which follows from cutting the disc into thin sectors and rearranging them into an almost-rectangle of height r and length πr (half the circumference); it is measured in square units, and the radius can be found back from r² = S : π.
## steps
1. Find the radius (if d is given, r = d : 2).
2. Square the radius: r².
3. Multiply by π ≈ 3,14.
4. Write the answer in square units.
5. For parts of a disc, divide or subtract.
6. Estimate: S is a little more than 3r².
## examples
- r = 1 m → S ≈ 3,14 m².
- r = 4 cm → S = 3,14 · 16 = 50,24 cm².
- d = 14 m, π ≈ 22/7 → r = 7 → S = 22/7 · 49 = 154 m².
- A ring with R = 5 cm, r = 3 cm: 3,14 · (25 − 9) = 50,24 cm².
- A pizza with d = 30 cm has area ≈ 706,5 cm²; two pizzas with d = 20 cm ≈ 628 cm² — less!
## applications
The area of a disc is used to calculate material for round tables, carpets and covers, the area irrigated by a rotating sprinkler, the cross-section of pipes and wires (how much water or current they carry), the size of round parks and fountains, and to compare pizza and cake sizes fairly.
## formulas
$$ S = πr² || area of a disc
$$ S = πd² : 4 || through the diameter
$$ r² = S : π || reverse
$$ S = π(R² − r²) || ring
## diagram
<figure><svg viewBox="0 0 540 280" role="img" aria-label="A disc cut into 12 equal sectors, half blue and half orange, is rearranged by alternating the sectors into a shape close to a rectangle whose height is the radius r and whose length is half the circumference, πr; so the area is S = πr · r = πr²" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="20" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Area of a circle</text><path d="M105 125 L180.0 125.0 A75 75 0 0 1 170.0 162.5 Z" fill="#5dade2" stroke="#0f1720" stroke-width="1.5"/><path d="M105 125 L170.0 162.5 A75 75 0 0 1 142.5 190.0 Z" fill="#5dade2" stroke="#0f1720" stroke-width="1.5"/><path d="M105 125 L142.5 190.0 A75 75 0 0 1 105.0 200.0 Z" fill="#5dade2" stroke="#0f1720" stroke-width="1.5"/><path d="M105 125 L105.0 200.0 A75 75 0 0 1 67.5 190.0 Z" fill="#5dade2" stroke="#0f1720" stroke-width="1.5"/><path d="M105 125 L67.5 190.0 A75 75 0 0 1 40.0 162.5 Z" fill="#5dade2" stroke="#0f1720" stroke-width="1.5"/><path d="M105 125 L40.0 162.5 A75 75 0 0 1 30.0 125.0 Z" fill="#5dade2" stroke="#0f1720" stroke-width="1.5"/><path d="M105 125 L30.0 125.0 A75 75 0 0 1 40.0 87.5 Z" fill="#f4a81d" stroke="#0f1720" stroke-width="1.5"/><path d="M105 125 L40.0 87.5 A75 75 0 0 1 67.5 60.0 Z" fill="#f4a81d" stroke="#0f1720" stroke-width="1.5"/><path d="M105 125 L67.5 60.0 A75 75 0 0 1 105.0 50.0 Z" fill="#f4a81d" stroke="#0f1720" stroke-width="1.5"/><path d="M105 125 L105.0 50.0 A75 75 0 0 1 142.5 60.0 Z" fill="#f4a81d" stroke="#0f1720" stroke-width="1.5"/><path d="M105 125 L142.5 60.0 A75 75 0 0 1 170.0 87.5 Z" fill="#f4a81d" stroke="#0f1720" stroke-width="1.5"/><path d="M105 125 L170.0 87.5 A75 75 0 0 1 180.0 125.0 Z" fill="#f4a81d" stroke="#0f1720" stroke-width="1.5"/><text x="105" y="222" text-anchor="middle" fill="#a9a294" font-size="11">disc cut into 12 sectors</text><path d="M196 125 h40" stroke="#e8e2d4" stroke-width="2"/><path d="M236 125 l-8 -5 v10 z" fill="#e8e2d4"/><path d="M258.0 170 Q275.7 176 293.3 170 L275.7 102.5 Z" fill="#f4a81d" stroke="#0f1720" stroke-width="1.5"/><path d="M275.7 102.5 Q293.3 96.5 311.0 102.5 L293.3 170 Z" fill="#5dade2" stroke="#0f1720" stroke-width="1.5"/><path d="M293.3 170 Q311.0 176 328.7 170 L311.0 102.5 Z" fill="#f4a81d" stroke="#0f1720" stroke-width="1.5"/><path d="M311.0 102.5 Q328.7 96.5 346.4 102.5 L328.7 170 Z" fill="#5dade2" stroke="#0f1720" stroke-width="1.5"/><path d="M328.7 170 Q346.4 176 364.0 170 L346.4 102.5 Z" fill="#f4a81d" stroke="#0f1720" stroke-width="1.5"/><path d="M346.4 102.5 Q364.0 96.5 381.7 102.5 L364.0 170 Z" fill="#5dade2" stroke="#0f1720" stroke-width="1.5"/><path d="M364.0 170 Q381.7 176 399.4 170 L381.7 102.5 Z" fill="#f4a81d" stroke="#0f1720" stroke-width="1.5"/><path d="M381.7 102.5 Q399.4 96.5 417.0 102.5 L399.4 170 Z" fill="#5dade2" stroke="#0f1720" stroke-width="1.5"/><path d="M399.4 170 Q417.0 176 434.7 170 L417.0 102.5 Z" fill="#f4a81d" stroke="#0f1720" stroke-width="1.5"/><path d="M417.0 102.5 Q434.7 96.5 452.4 102.5 L434.7 170 Z" fill="#5dade2" stroke="#0f1720" stroke-width="1.5"/><path d="M434.7 170 Q452.4 176 470.1 170 L452.4 102.5 Z" fill="#f4a81d" stroke="#0f1720" stroke-width="1.5"/><path d="M452.4 102.5 Q470.1 96.5 487.7 102.5 L470.1 170 Z" fill="#5dade2" stroke="#0f1720" stroke-width="1.5"/><line x1="250" y1="102.5" x2="250" y2="170" stroke="#7bbf6a" stroke-width="2"/><text x="244" y="140.2" text-anchor="end" fill="#7bbf6a" font-weight="bold">r</text><line x1="258" y1="186" x2="470.1" y2="186" stroke="#f4a81d" stroke-width="2"/><text x="364.0" y="202" text-anchor="middle" fill="#f4a81d" font-weight="bold">½ C = πr</text><rect x="258" y="222" width="262" height="40" rx="8" fill="#1a2430" stroke="#7bbf6a"/><text x="389" y="247" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="14">S = πr · r = πr²</text><text x="372.9" y="52" text-anchor="middle" fill="#a9a294" font-size="11">sectors rearranged ≈ rectangle</text></svg><figcaption>Cut a disc into thin sectors and rearrange them: an almost-rectangle r high and πr long, so S = πr².</figcaption></figure>
## mistakes
- Using the diameter instead of the radius: π · 10² for d = 10.
- Multiplying π · r before squaring: (πr)².
- Confusing area with circumference: 2πr.
- Writing cm instead of cm².
- Thinking that doubling r doubles the area.
## memorize
- S = πr².
- Radius, not diameter.
- r² first, then · π.
- Answer in square units.
- r × 2 → S × 4.
## connections
This lesson builds on **Circle and circumference** and Grade 5 **Operations with decimals**. The idea of squaring links to **Order of operations with powers**. Next: **Symmetry** and **Coordinate plane**.
## advanced
**Why does the square grow faster?** Area is two-dimensional: when all lengths are multiplied by k, area is multiplied by k². This is why a pizza with a 1,5 times larger diameter has 2,25 times more pizza.

**Sector area.** A sector of n° is n/360 of the disc: S = πr²n/360.
## summary
The area of a disc is found by S = πr². The formula comes from cutting the disc into thin sectors and rearranging them into an almost-rectangle whose height is r and whose length is half the circumference, πr. To use it, find the radius (r = d : 2), square it and multiply by π ≈ 3,14; the answer is in square units. The radius can be found back from r² = S : π. Half and quarter discs and rings are found by dividing or subtracting. When the radius doubles, the area grows four times.
## revision
- The slicing idea.
- S = πr².
- Diameter given.
- Reverse problems.
- Parts of a disc and rings.
## practice
Find S for r = 5 cm. :: **3,14 · 25 = 78,5 cm².**
Find S for d = 2 m. :: **r = 1 m, S ≈ 3,14 m².**
S = 12,56 m². Find r. :: **r² = 4 → r = 2 m.**
Area of a half disc with r = 10 cm? :: **3,14 · 100 : 2 = 157 cm².**
## mcq
The area of a disc is… | 2πr | *πr² | πd | 2r² || Formula.
S for r = 2 cm: | 6,28 cm² | *12,56 cm² | 12,56 cm | 39,44 cm² || 3,14 · 4.
If r is tripled, the area becomes… | 3 times larger | *9 times larger | 6 times larger | the same || k².
Area is measured in… | cm | *cm² | cm³ | degrees || Units.
## written
Explain how slicing a disc helps to find its area. :: **The sectors laid alternately form an almost-rectangle of height r and length πr (half the circumference), so the area is πr · r = πr².**
A sprinkler waters a disc of radius 6 m. What area does it water? :: **3,14 · 36 = 113,04 m².**
## assessment
r = 10 m → S = | 31,4 m² | *314 m² | 62,8 m² | 100 m² || 3,14 · 100.
d = 6 cm → S = | 113,04 cm² | *28,26 cm² | 18,84 cm² | 9,42 cm² || r = 3.
S = 78,5 cm² → r = | 25 cm | *5 cm | 10 cm | 2,5 cm || r² = 25.
A quarter disc with r = 2 m: | 12,56 m² | *3,14 m² | 6,28 m² | 1,57 m² || ÷ 4.
Ring R = 3, r = 1 (in m): | 6,28 m² | *25,12 m² | 28,26 m² | 3,14 m² || 3,14 · 8.
Which is NOT measured in cm²? | disc area | *circumference | ring area | sector area || Length.
## sources
- Azerbaijan Ministry of Science and Education — Mathematics textbook, Grade 6.
- N. Vilenkin et al., «Mathematics 6».
- Khan Academy — «Area of a circle».
