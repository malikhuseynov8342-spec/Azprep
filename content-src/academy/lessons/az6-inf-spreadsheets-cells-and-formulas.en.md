@title Spreadsheets: cells and formulas
@level Grade 6 · Informatics · Working with information
## intro
Imagine you are planning a class trip: you need to count how much food to buy, how much each item costs and the total. With a calculator you would have to redo everything whenever one number changes. A **spreadsheet** — such as Microsoft Excel, Google Sheets or LibreOffice Calc — does it for you: you type numbers and **formulas** once, and the results update automatically. In this lesson you will learn how a spreadsheet is organised and how to write simple formulas.
## objectives
- Describe the structure of a spreadsheet: columns, rows, cells.
- Use cell addresses and ranges.
- Enter text, numbers and formulas.
- Use arithmetic operators and the functions SUM, AVERAGE, MIN and MAX.
- Copy formulas and understand automatic recalculation.
## explanation
**1. Structure.** A spreadsheet file (workbook) contains **sheets**. Each sheet is a grid of **columns** (labelled with letters A, B, C…) and **rows** (numbered 1, 2, 3…). Where a column and a row cross is a **cell**.

**2. Cell address.** Each cell has an address: column letter + row number — **B3** is in column B, row 3. The selected cell is the **active cell**; its address appears in the name box. A **range** is a group of cells: **A1:A5** (A1 to A5), **B2:D4** (a rectangle).

**3. Types of data.** A cell can hold **text** (*Bread*), a **number** (*2.5*) or a **formula**. Numbers are aligned right, text left by default.

**4. Formulas.** A formula always starts with **=**. It can use numbers, cell addresses and operators: plus + (add), minus − (subtract), asterisk * (multiply), slash / (divide) and caret ^ (power). Example: **=B2*C2** multiplies the values in B2 and C2. Brackets work as in maths: **=(A1+A2)/2**. The cell shows the **result**, and the formula appears in the **formula bar**.

**5. Functions.** Ready-made formulas: **=SUM(D2:D4)** adds a range, **=AVERAGE(B2:B10)** finds the mean, **=MIN(…)** and **=MAX(…)** find the smallest and largest values, **=COUNT(…)** counts numbers.

**6. Copying and recalculation.** When you copy a formula down, the addresses change automatically (=B2*C2 becomes =B3*C3) — these are **relative references**. If you change any input number, all formulas that depend on it **recalculate** instantly.
## concepts
- Column (letter) + row (number) = cell address.
- A range: A1:A5.
- Formulas start with =.
- Operators + − * / ^ and functions SUM, AVERAGE, MIN, MAX.
- Copying formulas and automatic recalculation.
## terms
Spreadsheet :: a program or file that organises data in a grid and calculates with formulas.
Cell :: the box where a column and a row meet.
Cell address :: the name of a cell, made of a column letter and row number, e.g. C4.
Range :: a group of cells, e.g. A1:A10.
Formula :: an instruction starting with = that calculates a value.
Function :: a ready-made formula such as SUM or AVERAGE.
## definitions
Spreadsheet :: a program that organises data in a grid of columns (letters) and rows (numbers) whose intersections are cells with addresses such as B3; cells contain text, numbers or formulas that start with =, use operators, cell references and functions like SUM and AVERAGE, and automatically recalculate when input data change.
## steps
1. Type headings in the first row.
2. Enter data in the rows below.
3. Click the cell for the result and type =.
4. Write the formula with addresses (e.g. =B2*C2) and press Enter.
5. Copy the formula down to other rows.
6. Use SUM or AVERAGE for totals and averages.
## examples
- =A1+A2 — adds two cells.
- =B2*C2 — quantity × price.
- =SUM(D2:D20) — total of a column.
- =AVERAGE(B2:B6) — mean of five marks.
- =MAX(C2:C30) — highest temperature in a month.
## applications
Spreadsheets are used for school marks and timetables, family budgets, shopping lists, sports results, science experiments (recording measurements and drawing charts) and in almost every office for accounts, sales and planning.
## formulas
$$ =B2*C2 || multiply two cells
$$ =SUM(A1:A10) || add a range
$$ =AVERAGE(B2:B6) || mean value
## diagram
<figure><svg viewBox="0 0 540 300" role="img" aria-label="A spreadsheet. The formula bar shows cell D2 with the formula =B2*C2. Row 1 has headings: Item, Quantity, Price in manat, Total. Row 2: bread, 2, 1.5, 3. Row 3: milk, 4, 0.8, 3.2. Row 4: cheese, 1, 2.4, 2.4. Row 5: Sum, with D5 equal to 8.6. D2 is highlighted: =B2*C2 multiplies quantity by price. D5 is highlighted: =SUM(D2:D4) adds the totals." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Spreadsheet: cells and formulas</text><rect x="16" y="34" width="508" height="26" rx="4" fill="#1a2430" stroke="#3a4552"/><text x="26" y="51" fill="#a9a294" font-size="11" font-weight="bold">D2</text><text x="60" y="51" fill="#a9a294" font-size="11">fx</text><text x="84" y="51" fill="#f4a81d" font-size="12" font-family="monospace">=B2*C2</text><rect x="16" y="68" width="34" height="30" fill="#24303d" stroke="#3a4552"/><rect x="50" y="68" width="170" height="30" fill="#24303d" stroke="#3a4552"/><text x="135" y="87" text-anchor="middle" fill="#a9a294" font-size="11">A</text><rect x="220" y="68" width="96" height="30" fill="#24303d" stroke="#3a4552"/><text x="268" y="87" text-anchor="middle" fill="#a9a294" font-size="11">B</text><rect x="316" y="68" width="96" height="30" fill="#24303d" stroke="#3a4552"/><text x="364" y="87" text-anchor="middle" fill="#a9a294" font-size="11">C</text><rect x="412" y="68" width="112" height="30" fill="#24303d" stroke="#3a4552"/><text x="468" y="87" text-anchor="middle" fill="#a9a294" font-size="11">D</text><rect x="16" y="98" width="34" height="30" fill="#24303d" stroke="#3a4552"/><text x="33" y="117" text-anchor="middle" fill="#a9a294" font-size="11" font-weight="bold">1</text><rect x="50" y="98" width="170" height="30" fill="#1a2430" stroke="#3a4552"/><text x="58" y="117" text-anchor="start" fill="#c8b07e" font-size="11" font-weight="bold">Item</text><rect x="220" y="98" width="96" height="30" fill="#1a2430" stroke="#3a4552"/><text x="308" y="117" text-anchor="end" fill="#c8b07e" font-size="11" font-weight="bold">Quantity</text><rect x="316" y="98" width="96" height="30" fill="#1a2430" stroke="#3a4552"/><text x="404" y="117" text-anchor="end" fill="#c8b07e" font-size="11" font-weight="bold">Price, ₼</text><rect x="412" y="98" width="112" height="30" fill="#1a2430" stroke="#3a4552"/><text x="516" y="117" text-anchor="end" fill="#c8b07e" font-size="11" font-weight="bold">Total, ₼</text><rect x="16" y="128" width="34" height="30" fill="#24303d" stroke="#3a4552"/><text x="33" y="147" text-anchor="middle" fill="#a9a294" font-size="11">2</text><rect x="50" y="128" width="170" height="30" fill="#1a2430" stroke="#3a4552"/><text x="58" y="147" text-anchor="start" fill="#f4efe4" font-size="11">Bread</text><rect x="220" y="128" width="96" height="30" fill="#1a2430" stroke="#3a4552"/><text x="308" y="147" text-anchor="end" fill="#f4efe4" font-size="11">2</text><rect x="316" y="128" width="96" height="30" fill="#1a2430" stroke="#3a4552"/><text x="404" y="147" text-anchor="end" fill="#f4efe4" font-size="11">1.5</text><rect x="412" y="128" width="112" height="30" fill="#1a2430" stroke="#3a4552"/><text x="516" y="147" text-anchor="end" fill="#f4efe4" font-size="11">3</text><rect x="16" y="158" width="34" height="30" fill="#24303d" stroke="#3a4552"/><text x="33" y="177" text-anchor="middle" fill="#a9a294" font-size="11">3</text><rect x="50" y="158" width="170" height="30" fill="#1a2430" stroke="#3a4552"/><text x="58" y="177" text-anchor="start" fill="#f4efe4" font-size="11">Milk</text><rect x="220" y="158" width="96" height="30" fill="#1a2430" stroke="#3a4552"/><text x="308" y="177" text-anchor="end" fill="#f4efe4" font-size="11">4</text><rect x="316" y="158" width="96" height="30" fill="#1a2430" stroke="#3a4552"/><text x="404" y="177" text-anchor="end" fill="#f4efe4" font-size="11">0.8</text><rect x="412" y="158" width="112" height="30" fill="#1a2430" stroke="#3a4552"/><text x="516" y="177" text-anchor="end" fill="#f4efe4" font-size="11">3.2</text><rect x="16" y="188" width="34" height="30" fill="#24303d" stroke="#3a4552"/><text x="33" y="207" text-anchor="middle" fill="#a9a294" font-size="11">4</text><rect x="50" y="188" width="170" height="30" fill="#1a2430" stroke="#3a4552"/><text x="58" y="207" text-anchor="start" fill="#f4efe4" font-size="11">Cheese</text><rect x="220" y="188" width="96" height="30" fill="#1a2430" stroke="#3a4552"/><text x="308" y="207" text-anchor="end" fill="#f4efe4" font-size="11">1</text><rect x="316" y="188" width="96" height="30" fill="#1a2430" stroke="#3a4552"/><text x="404" y="207" text-anchor="end" fill="#f4efe4" font-size="11">2.4</text><rect x="412" y="188" width="112" height="30" fill="#1a2430" stroke="#3a4552"/><text x="516" y="207" text-anchor="end" fill="#f4efe4" font-size="11">2.4</text><rect x="16" y="218" width="34" height="30" fill="#24303d" stroke="#3a4552"/><text x="33" y="237" text-anchor="middle" fill="#a9a294" font-size="11" font-weight="bold">5</text><rect x="50" y="218" width="170" height="30" fill="#1a2430" stroke="#3a4552"/><text x="58" y="237" text-anchor="start" fill="#f4efe4" font-size="11" font-weight="bold">Sum</text><rect x="220" y="218" width="96" height="30" fill="#1a2430" stroke="#3a4552"/><rect x="316" y="218" width="96" height="30" fill="#1a2430" stroke="#3a4552"/><rect x="412" y="218" width="112" height="30" fill="#1a2430" stroke="#3a4552"/><text x="516" y="237" text-anchor="end" fill="#f4efe4" font-size="11" font-weight="bold">8.6</text><rect x="412" y="128" width="112" height="30" fill="none" stroke="#f4a81d" stroke-width="2.5"/><rect x="412" y="218" width="112" height="30" fill="none" stroke="#7bbf6a" stroke-width="2.5"/><text x="270" y="270" text-anchor="middle" fill="#f4a81d" font-size="10.5">D2: =B2*C2 — quantity × price</text><text x="270" y="288" text-anchor="middle" fill="#7bbf6a" font-size="10.5">D5: =SUM(D2:D4) — adds D2, D3 and D4</text></svg><figcaption>Each cell has an address (column letter + row number); formulas start with = and update automatically.</figcaption></figure>
## mistakes
- Forgetting = at the start — the formula is shown as text.
- Typing numbers instead of addresses (=2*1.5) — it won't update when data change.
- Using x for multiplication — use *.
- Writing the range with a dash (A1-A5) — use a colon (A1:A5).
- Writing the address with the row first (2B) — the column comes first (B2).
## memorize
- Address: letter + number (B3).
- Range: A1:A5.
- Formula starts with =.
- * multiply, / divide.
- SUM, AVERAGE, MIN, MAX.
## connections
This lesson continues Grade 5 **Word processing basics**. Next: **Presentations**, where you can show tables and charts, and **Variables and conditions in Scratch**. In maths, see **Coordinate plane**.
## advanced
**Absolute references.** A dollar sign fixes an address when copying: =B2*$E$1 always uses E1 (for example, a fixed tax rate).

**Conditions.** =IF(B2>=5,"pass","fail") shows different results depending on a condition — the same idea as "if…then" in programming.
## summary
A spreadsheet organises data in a grid of columns labelled with letters and rows labelled with numbers; each cell has an address such as B3, and a group of cells is a range such as A1:A5. Cells contain text, numbers or formulas. Every formula starts with = and can use numbers, cell addresses, the operators + − * / ^ and functions such as SUM, AVERAGE, MIN and MAX. When you copy a formula, its references change automatically, and when you change input data, all results recalculate instantly — this is what makes spreadsheets so powerful.
## revision
- Columns, rows, cells.
- Addresses and ranges.
- Data types.
- Formulas and operators.
- Functions and recalculation.
## practice
What is the address of the cell in column C, row 7? :: **C7**
Write a formula that adds A1, A2 and A3. :: **=A1+A2+A3** (or =SUM(A1:A3))
Which symbol is used for multiplication? :: **The asterisk (*).**
What does =AVERAGE(B1:B4) calculate? :: **The mean of the values in B1, B2, B3 and B4.**
## mcq
A formula always begins with… | + | *= | # | @ || Equals.
Columns are labelled with… | numbers | *letters | colours | symbols || Letters.
The range from A1 to A10 is written… | A1-A10 | *A1:A10 | A1/A10 | A1;A10 only || Colon.
Which function finds the largest value? | MIN | *MAX | SUM | COUNT || MAX.
## written
Explain why it is better to use cell addresses in formulas instead of numbers. :: **If you use addresses, the formula automatically recalculates when the data in those cells change; numbers typed into the formula would stay the same and give wrong results.**
A class has marks in B2:B25. Write formulas for the total, average and highest mark. :: **=SUM(B2:B25), =AVERAGE(B2:B25), =MAX(B2:B25).**
## assessment
The place where a row and a column meet is a… | sheet | *cell | range | chart || Cell.
D4 is in column … and row … | 4, D | *D, 4 | D, D | 4, 4 || Address.
=10/2 gives… | 20 | *5 | 12 | 8 || Divide.
When copied down one row, =B2*C2 becomes… | =B2*C2 | *=B3*C3 | =C2*D2 | =B1*C1 || Relative.
The formula bar shows… | only the result | *the formula of the active cell | the file name | the chart || Bar.
Which is a correct formula? | SUM(A1:A3) | *=SUM(A1:A3) | =SUM A1-A3 | =A1 x A2 || Correct.
## sources
- Microsoft Support — «Overview of formulas in Excel».
- Google Docs Editors Help — «Google Sheets function list».
- Azerbaijan Ministry of Science and Education — Informatics textbook, Grade 6.
