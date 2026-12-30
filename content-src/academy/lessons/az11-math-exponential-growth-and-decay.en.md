@title Exponential growth and decay
@level Grade 11 · Mathematics · Exponential and logarithmic functions
## intro
Why does a forgotten cup of tea cool quickly at first and then more and more slowly? How do scientists know that a wooden tool from an ancient settlement is 3,000 years old? Why do savings grow faster every year? In all these situations the **rate of change of a quantity is proportional to the quantity itself**: the more there is, the faster it grows or shrinks. Such processes are described by **exponential models**. In this lesson you will learn the general exponential model, growth by a percentage and doubling time, radioactive decay and half-life, Newton’s law of cooling, how to find the parameters of a model from data and why real growth cannot stay exponential forever.
## objectives
- Write and interpret the model N(t) = N₀·eᵏᵗ.
- Solve problems about percentage growth and doubling time.
- Use half-life to solve decay and dating problems.
- Apply Newton’s law of cooling.
- Find model parameters from data and discuss the limits of exponential models.
## explanation
**1. The general model.** If the rate of change of a quantity N is proportional to N, that is **N′(t) = k·N(t)**, then **N(t) = N₀·eᵏᵗ**, where N₀ = N(0) is the initial amount and k is a constant. If **k > 0**, the quantity **grows** exponentially; if **k < 0**, it **decays**. Check: (N₀eᵏᵗ)′ = k·N₀eᵏᵗ. The same model can be written with any base: N(t) = N₀·aᵗ, where a = eᵏ is the factor by which N changes per unit of time.

**2. Growth by a percentage; doubling time.** If a quantity grows by r % per period, then **N = N₀(1 + r/100)ᵗ**. A population of 10 million growing by 1.5 % per year will be 10·1.015²⁰ ≈ 13.5 million in 20 years. The **doubling time** is the time in which N becomes 2N₀: from eᵏᵀ = 2 we get **T₂ = ln 2 / k**, or for percentage growth T₂ = ln 2 / ln(1 + r/100). A handy approximation, the **rule of 70**: doubling time ≈ 70 / r; at 5 % a year, about 14 years.

**3. Radioactive decay and half-life.** Radioactive nuclei decay at random, but a large number of them always loses **half** in the same time, the **half-life T**. Therefore **N(t) = N₀·(1/2)^(t/T)**. The isotope **carbon-14** has a half-life of about **5,730 years**; living organisms keep a constant level of it, and after death it decays. If a sample contains 25 % of the original carbon-14, two half-lives have passed: its age is about **11,460 years**. This method, **radiocarbon dating**, is used in archaeology for ages up to about 50,000 years.

**4. Newton’s law of cooling.** A hot object cools at a rate proportional to the **difference** between its temperature and the surroundings: **T(t) = Tₑ + (T₀ − Tₑ)·e^(−kt)**, where Tₑ is the temperature of the environment. Example: tea at 90 °C in a room at 20 °C cools to 60 °C in 10 minutes. Then 40 = 70e^(−10k), so k = ln(7/4)/10 ≈ 0.056 per minute. The tea reaches 40 °C when 20 = 70e^(−kt), t = ln 3.5 / k ≈ **22 minutes**. The same law is used in forensic medicine to estimate the time of death.

**5. Finding the parameters from data.** Two measurements are enough to build an exponential model. A bacterial culture grows from 1,000 to 4,000 cells in 3 hours: 4,000 = 1,000·e^(3k), so e^(3k) = 4 and **k = ln 4 / 3 ≈ 0.46** per hour; the doubling time is ln 2 / k = **1.5 hours**. The model predicts 1,000·e^(0.46·6) ≈ 16,000 cells after 6 hours. Medicines are described the same way: if a drug has a half-life of 4 hours, after 12 hours only (1/2)³ = 1/8 of the dose remains in the blood.

**6. The limits of exponential models.** Exponential growth cannot last forever: food, space and other **resources** are limited. Real populations often follow **logistic growth**: almost exponential at first, then slowing down and approaching a maximum level, the **carrying capacity**; the graph is an **S-shaped curve**. Exponential models are excellent for short periods and for decay processes, but every model must be checked against data, and predictions far into the future should be treated with caution.
## concepts
- N′ = kN ⇒ N = N₀eᵏᵗ; k > 0 growth, k < 0 decay.
- Percentage growth: N₀(1 + r/100)ᵗ.
- Doubling time: T₂ = ln 2 / k; rule of 70.
- Half-life: N = N₀(1/2)^(t/T); carbon-14 ≈ 5,730 years.
- Cooling: T = Tₑ + (T₀ − Tₑ)e^(−kt).
- Two measurements give k; logistic growth has limits.
## terms
Exponential growth (eksponensial artım) :: growth in which a quantity is multiplied by the same factor over equal times.
Exponential decay (eksponensial azalma) :: decrease in which a quantity is multiplied by the same factor less than 1 over equal times.
Growth constant (artım sabiti) :: the number k in N = N₀eᵏᵗ.
Doubling time (ikiqat artma müddəti) :: the time in which a growing quantity doubles.
Half-life (yarımparçalanma dövrü) :: the time in which a decaying quantity halves.
Logistic growth (logistik artım) :: growth that slows down and approaches a maximum level.
## definitions
Exponential growth and decay :: processes in which the rate of change of a quantity is proportional to the quantity itself, N′ = kN, so that N(t) = N₀·eᵏᵗ; for k > 0 the quantity grows with a constant doubling time ln 2 / k, and for k < 0 it decays with a constant half-life.
## steps
1. Identify the initial value N₀ and the time unit.
2. Decide: growth or decay; percentage or half-life given?
3. Write the model: N₀(1 + r)ᵗ, N₀(1/2)^(t/T) or N₀eᵏᵗ.
4. If k is unknown, find it from a second measurement.
5. Solve for the unknown, taking logarithms if needed.
6. Interpret the answer and check if it is realistic.
## examples
- 10 million at 1.5 % for 20 years ≈ **13.5 million**.
- Deposit at 5 %: doubles in ≈ **14 years**.
- 25 % of carbon-14 left: age ≈ **11,460 years**.
- Tea 90 °C → 40 °C in a 20 °C room: ≈ **22 minutes**.
- Bacteria 1,000 → 4,000 in 3 h: doubling time **1.5 h**.
## applications
Exponential models are used in demography, banking and inflation, archaeology and geology (radiometric dating), medicine (drug doses and elimination), epidemiology (early spread of infections), physics (radioactivity, capacitor discharge, cooling) and ecology (growth and decline of animal populations).
## formulas
$$ N(t) = N₀·eᵏᵗ || general model
$$ N = N₀(1 + r/100)ᵗ || percentage growth
$$ T₂ = ln 2 / k || doubling time
$$ N(t) = N₀·(1/2)^(t/T) || half-life T
$$ T(t) = Tₑ + (T₀ − Tₑ)·e^(−kt) || Newton’s law of cooling
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Six cards. Model: N equals N0 times e to the kt; k greater than 0 is growth; k less than 0 is decay. Percent growth: N0 times 1 plus r to the t; populations and deposits; doubling time is ln 2 over k. Half-life: N0 times one half to the t over T; carbon-14 about 5730 years; radiocarbon dating. Cooling: room temperature plus a difference times e to the minus kt; hot tea cools quickly at first; then slowly. Finding k: use two measurements; take logarithms; predict. Limits: resources run out; logistic growth; an S-shaped curve." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Exponential growth and decay</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Model</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">N = N₀·eᵏᵗ</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">k > 0: growth</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">k < 0: decay</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Percent growth</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">N₀(1 + r)ᵗ</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">people, deposits</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">T₂ = ln 2 / k</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Half-life</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">N₀·(1/2)^(t/T)</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">¹⁴C: ≈ 5730 years</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">dating</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Cooling</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">T = Tₑ + ΔT·e^(−kt)</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">fast at first</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">then slowly</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Finding k</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">two measurements</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">take logarithms</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">predict</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Limits</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">resources end</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">logistic growth</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">S-shaped curve</text></svg><figcaption>Exponential models N = N₀eᵏᵗ describe quantities whose rate of change is proportional to their size: populations and deposits grow, radioactive substances decay with a constant half-life.</figcaption></figure>
## mistakes
- Adding the same amount each year instead of multiplying (linear vs exponential).
- Using r = 5 instead of 0.05 in (1 + r)ᵗ.
- Confusing half-life with the time for complete decay.
- Forgetting the room temperature in the cooling law.
- Extrapolating exponential growth far into the future without limits.
## memorize
- N = N₀eᵏᵗ.
- Doubling time ln 2 / k.
- Half-life: × 1/2 every T.
- Carbon-14: ≈ 5,730 years.
- Cooling: T = Tₑ + ΔT·e^(−kt).
## connections
This lesson builds on **Exponential function**, **Logarithms and their properties**, **Exponential and logarithmic equations** and **Geometric progression**.
## advanced
**The logistic model.** Logistic growth is described by N(t) = K / (1 + C·e^(−rt)), where K is the carrying capacity; for small N it behaves like exponential growth, and as N approaches K the growth slows down.

**Continuous and discrete models.** The discrete model N₀(1 + r)ᵗ and the continuous model N₀eᵏᵗ describe the same growth if eᵏ = 1 + r; for small r, k ≈ r, which is why the two models give almost the same results for low interest rates.
## summary
When the rate of change of a quantity is proportional to its size, N′ = kN, the quantity follows the exponential model N(t) = N₀eᵏᵗ: it grows for k > 0 and decays for k < 0. Growth by r % per period gives N₀(1 + r/100)ᵗ with doubling time ln 2 / k, roughly 70 / r. Radioactive decay is described by the half-life T: N = N₀(1/2)^(t/T), and carbon-14 with T ≈ 5,730 years is used to date ancient remains. Newton’s law of cooling T = Tₑ + (T₀ − Tₑ)e^(−kt) describes how hot objects approach room temperature. Two measurements are enough to find k and make predictions, but real growth is limited by resources and often becomes logistic.
## revision
- The general model.
- Growth by a percentage; doubling time.
- Radioactive decay and half-life.
- Newton’s law of cooling.
- Finding the parameters from data.
- The limits of exponential models.
## practice
A deposit of 2,000 manat grows by 8 % a year. How much is it after 3 years? :: **2,000·1.08³ ≈ 2,519 manat.**
An isotope has a half-life of 6 days. What fraction remains after 18 days? :: **(1/2)³ = 1/8.**
A population doubles every 25 years. How many times larger will it be after 100 years? :: **2⁴ = 16 times.**
Find the doubling time if k = 0.07 per year. :: **ln 2 / 0.07 ≈ 9.9 years.**
## mcq
In N = N₀eᵏᵗ, decay means… | k > 0 | *k < 0 | k = 0 | k = 1 || Model.
The doubling time equals… | 2 / k | *ln 2 / k | k / 2 | k·ln 2 || Doubling.
After 3 half-lives, the remaining part is… | 1/3 | *1/8 | 1/6 | 1/9 || Half-life.
The half-life of carbon-14 is about… | 57 years | *5,730 years | 1 million years | 573 days || Dating.
## written
A sample contains 12.5 % of its original carbon-14. Estimate its age. :: **12.5 % = 1/8 = (1/2)³, so three half-lives have passed: 3·5,730 ≈ 17,190 years.**
Coffee at 80 °C is left in a room at 20 °C and cools to 50 °C in 15 minutes. Find k and the temperature after 30 minutes. :: **30 = 60e^(−15k), e^(−15k) = 1/2, k = ln 2 / 15 ≈ 0.046 per minute. After 30 minutes: T = 20 + 60·(1/2)² = 20 + 15 = 35 °C.**
## assessment
Exponential growth occurs when the rate of change is… | constant | *proportional to the quantity | zero | decreasing linearly || Model.
A population of 1,000 grows 10 % a year; after 2 years it is… | 1,200 | *1,210 | 1,100 | 1,020 || Percent growth.
The rule of 70 gives the doubling time at 7 % a year as about… | 7 years | *10 years | 70 years | 49 years || Doubling.
In Newton’s law of cooling, the temperature approaches… | 0 °C | *the temperature of the surroundings | 100 °C | the initial temperature || Cooling.
A curve that grows quickly and then levels off is… | linear | *logistic | exponential | quadratic || Limits.
A drug with a half-life of 4 h after 8 h remains at… | 1/2 | *1/4 | 1/8 | 1/16 || Medicine.
## sources
- Azerbaijan Ministry of Science and Education — Algebra and elements of analysis textbook, Grade 11.
- OpenStax — Precalculus, Section 4.7: Exponential and logarithmic models (openstax.org).
- Encyclopaedia Britannica — Carbon-14 dating; half-life (britannica.com).
