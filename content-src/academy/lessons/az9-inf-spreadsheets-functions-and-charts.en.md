@title Spreadsheets: functions and charts
@level Grade 9 · Informatics · Data and programming
## intro
Your class teacher has a table with 25 students and their marks in six subjects. She needs each student’s average, the best result in each subject, a note “passed” or “retake” next to every name, and a picture of how the class did over the year. Doing this by hand would take hours. In a spreadsheet it takes minutes — thanks to **functions** and **charts**. In this lesson you will learn to use relative and absolute references, the main functions including IF, sorting and filtering, and how to choose and build the right chart.
## objectives
- Use relative and absolute cell references and ranges.
- Apply SUM, AVERAGE, MIN, MAX, COUNT and ROUND.
- Write conditional formulas with IF and COUNTIF.
- Sort and filter data.
- Choose a suitable chart type and make it clear and honest.
## explanation
**1. References and ranges.** Every formula starts with **=**. A **range** is a block of cells written with a colon: **B2:B26**. When you copy a formula, a **relative reference** such as **B2** changes automatically (B2 → B3 → B4). An **absolute reference** with dollar signs, such as **$E$1**, does not change — use it for a fixed value like a tax rate or a pass mark. **Mixed references** ($B2, B$2) fix only the column or only the row.

**2. Basic functions.** A **function** is a ready-made formula with a name and arguments in brackets. **=SUM(B2:B26)** adds a range; **=AVERAGE(B2:B26)** finds the mean; **=MIN(…)** and **=MAX(…)** find the smallest and largest values; **=COUNT(…)** counts cells with numbers, and **=COUNTA(…)** counts non-empty cells. **=ROUND(AVERAGE(B2:G2),1)** rounds the average to one decimal place. In some language versions the names and separators differ (for example, a semicolon instead of a comma).

**3. The IF function.** **IF** chooses between two results depending on a **condition**: **=IF(H2>=50,"passed","retake")** — if the value in H2 is 50 or more, the cell shows *passed*, otherwise *retake*. Conditions use the operators **= < > <= >= <>** (not equal). **=COUNTIF(H2:H26,">=50")** counts how many cells meet a condition, and **=SUMIF** adds only matching cells. IF functions can be **nested** for three or more outcomes.

**4. Sorting and filtering.** **Sorting** arranges rows by a column — **ascending** (A → Z, smallest first) or **descending** (Z → A, largest first). Always select the **whole table**, so each row stays together. **Filtering** hides rows that do not meet a condition — for example, show only students with an average above 80 or only one class. Filtered data is still there, just hidden.

**5. Charts.** A **chart** shows numbers as a picture. A **column or bar chart** compares categories (marks in different subjects). A **line chart** shows **change over time** (temperature by month, marks by term). A **pie chart** shows **parts of a whole** that add up to 100 % (how students travel to school) — use it only for a few categories. A **scatter chart** shows the relationship between two numeric variables (hours of study and mark).

**6. Making a clear chart.** Select the data with its headings, insert the chart and add a **title**, **axis labels with units** and a **legend** if there are several series. Start the value axis at **zero** for column charts — otherwise small differences look huge and the chart becomes misleading. Avoid unnecessary 3D effects, and choose colours that are easy to tell apart. When the data changes, the chart updates automatically.
## concepts
- = starts a formula; ranges like B2:B26.
- Relative B2 changes when copied; absolute $E$1 does not.
- SUM, AVERAGE, MIN, MAX, COUNT, ROUND.
- IF(condition, value if true, value if false); COUNTIF.
- Sort keeps rows together; filter hides rows.
- Column — compare; line — time; pie — parts; scatter — relationship.
## terms
Function (funksiya) :: a ready-made formula with a name and arguments, such as SUM.
Argument (arqument) :: the value or range inside the brackets of a function.
Relative reference (nisbi istinad) :: a cell address that changes when the formula is copied.
Absolute reference (mütləq istinad) :: a cell address fixed with $ signs, such as $E$1.
Condition (şərt) :: a comparison that is either true or false.
Chart (diaqram) :: a graphical picture of data.
## definitions
Spreadsheets: functions and charts :: the use of ready-made spreadsheet functions — such as SUM, AVERAGE, MIN, MAX, COUNT, ROUND and the conditional IF and COUNTIF — with relative and absolute references and ranges to calculate results automatically, together with sorting and filtering to organise data and charts (column, line, pie and scatter) to present it visually with a title, labelled axes and a legend.
## steps
1. Enter the data with clear headings.
2. Write a formula in the first row using a function.
3. Use $ for any fixed cell, then copy the formula down.
4. Add IF formulas for conditions.
5. Sort or filter the table if needed.
6. Select the data and insert a suitable chart with a title and labels.
## examples
- =SUM(B2:G2) — total marks of one student.
- =AVERAGE(B2:B26) — class average in one subject.
- =B2*$E$1 — price times a fixed tax rate in E1.
- =IF(C2>=18,"adult","minor").
- =COUNTIF(D2:D26,"A") — how many students got A.
## applications
Spreadsheets with functions and charts are used for school marks, family budgets, shop sales, sports statistics, science experiments and business reports; in Azerbaijan, statistics such as population or oil production are published as tables that you can analyse yourself.
## formulas
$$ =IF(condition, value if true, value if false) || =IF(H2>=50,"passed","retake")
$$ =COUNTIF(range, criterion) || =COUNTIF(H2:H26,">=50")
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. References: A1 relative; dollar A dollar 1 absolute; range A1 to A10. Basic functions: SUM; AVERAGE; MIN, MAX, COUNT. IF function: test a condition; value if true; value if false. Sort and filter: A to Z; largest first; show only some rows. Charts: column to compare; line for change over time; pie for parts of a whole. Good charts: title; axis labels; legend." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Spreadsheets: functions and charts</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">References</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">A1: relative</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">$A$1: absolute</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">A1:A10 range</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Functions</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">=SUM(B2:B9)</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">=AVERAGE(...)</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">MIN, MAX, COUNT</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">IF</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">test</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">value if true</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">value if false</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Sort, filter</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">A → Z</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">largest first</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">show some rows</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Charts</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">column: compare</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">line: over time</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">pie: parts</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Good chart</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">title</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">axis labels</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">legend</text></svg><figcaption>Spreadsheet functions calculate totals, averages and conditions from cell ranges, and charts turn the numbers into pictures that are easy to compare.</figcaption></figure>
## mistakes
- Forgetting = at the start of a formula.
- Copying a formula with a fixed value but no $ signs.
- Sorting only one column, so rows get mixed up.
- Using a pie chart for data that changes over time.
- Starting a column chart’s axis far above zero.
## memorize
- $ fixes a reference.
- IF(test, yes, no).
- Line chart for time.
- Pie chart for parts of 100 %.
- Title, axis labels, legend.
## connections
This lesson builds on **Spreadsheets: cells and formulas**, **Conditions: if / else**, **Variables and data types** and **Units of information: bit and byte**.
## advanced
**Lookup functions.** **VLOOKUP** or **XLOOKUP** find a value in a table: =VLOOKUP(A2,Prices!A:B,2,FALSE) returns the price of the product in A2 from another sheet.

**Conditional formatting.** Cells can change colour automatically — for example, marks below 50 in red — making patterns visible without a chart.
## summary
Spreadsheet functions calculate results automatically. Formulas start with =, ranges are written like B2:B26, relative references change when a formula is copied and absolute references with $ signs stay fixed. SUM, AVERAGE, MIN, MAX, COUNT and ROUND give totals, means, extremes, counts and rounded values. IF chooses between two results depending on a true or false condition, and COUNTIF and SUMIF count or add only the cells that meet a criterion. Sorting arranges whole rows in ascending or descending order, while filtering hides rows that do not match. Charts turn data into pictures: column charts compare categories, line charts show change over time, pie charts show parts of a whole and scatter charts show relationships. A good chart has a title, labelled axes and a legend and does not mislead.
## revision
- References and ranges.
- Basic functions.
- The IF function.
- Sorting and filtering.
- Charts.
- Making a clear chart.
## practice
Write a formula for the average of C2 to C30. :: **=AVERAGE(C2:C30)**
What does =IF(B2>100,"high","normal") show if B2 = 80? :: **normal**
Why write $E$1 instead of E1 in =B2*$E$1? :: **So E1 stays fixed when the formula is copied to other rows.**
Which chart shows the temperature in Baku each month? :: **A line chart (change over time).**
## mcq
Which reference stays the same when copied? | B2 | *$B$2 | B$ | 2B || Absolute.
=MAX(A1:A5) finds the… | total | *largest value | average | number of cells || MAX.
Which chart is best for parts of a whole? | line | *pie | scatter | column || Charts.
=COUNTIF(A1:A10,"yes") counts… | all cells | *cells equal to yes | empty cells | numbers || COUNTIF.
## written
A table has prices in B2:B20 and quantities in C2:C20. Write formulas for the cost in D2 and the total cost. :: **D2: =B2*C2 (copy down to D20); total: =SUM(D2:D20).**
Explain how a column chart can be misleading and how to avoid it. :: **If the value axis does not start at zero, small differences look large; start at zero, label axes, add a title and use a fair scale.**
## assessment
Every formula begins with… | # | *= | $ | : || Formulas.
B2:B10 is called a… | function | *range | chart | filter || Ranges.
=ROUND(3.456,1) gives… | 3.4 | *3.5 | 3.46 | 4 || ROUND.
Sorting from largest to smallest is… | ascending | *descending | filtering | random || Sorting.
Filtering… | deletes rows | *hides rows that do not match | sorts columns | makes a chart || Filtering.
The relationship between study hours and marks is best shown by a… | pie chart | *scatter chart | table of colours | title || Charts.
## sources
- Microsoft Support — Overview of formulas and functions in Excel (support.microsoft.com).
- Google Workspace Learning Center — Google Sheets functions and charts (support.google.com).
- Azerbaijan Ministry of Science and Education — Informatics textbook, Grade 9.
