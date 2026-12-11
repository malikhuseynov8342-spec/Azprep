@title Простые и составные числа
@level 5 класс · Математика · Делимость
## intro
Каждое натуральное число больше 1 либо само является «кирпичиком», либо построено из таких кирпичиков. Кирпичики — это **простые числа**: 2, 3, 5, 7, 11, … — их нельзя разложить на меньшие множители. Все остальные числа **составные**: 60 = 2 · 2 · 3 · 5. На этом уроке ты научишься узнавать простые числа, находить их древним «решетом» и раскладывать числа на простые множители.
## objectives
- Давать определение простых и составных чисел.
- Объяснять, почему 1 не является ни простым, ни составным.
- Находить все простые числа до 50 решетом Эратосфена.
- Раскладывать число на простые множители деревом.
- Записывать разложение с помощью степеней.
## explanation
**1. Делители.** Каждое натуральное число *n* > 1 имеет хотя бы два делителя: 1 и само *n*.

**2. Простое число.** **Простое число** (*sadə ədəd*) имеет **ровно два** делителя: 1 и само себя. Примеры: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.

**3. Составное число.** **Составное число** (*mürəkkəb ədəd*) имеет **больше двух** делителей. Пример: у 12 делители 1, 2, 3, 4, 6, 12.

**4. Число 1** имеет только один делитель, поэтому оно **ни простое, ни составное**.

**5. Интересные факты.**
- **2** — единственное **чётное** простое число; все остальные чётные делятся на 2, значит, составные.
- **До 50 — 15 простых чисел**: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.
- Простых чисел **бесконечно много** (доказал Евклид около 2 300 лет назад).

**6. Решето Эратосфена.** Выпиши числа от 2 до 50. Обведи 2 и вычеркни все остальные кратные 2. Обведи следующее невычеркнутое число, 3, и вычеркни его кратные. Повтори с 5 и 7. Все обведённые и невычеркнутые числа — простые.

**7. Разложение на простые множители.** Каждое составное число можно записать как **произведение простых** единственным образом (с точностью до порядка). Используй **дерево множителей**: 60 → 6 · 10 → 2 · 3 · 2 · 5. Со степенями: **60 = 2² · 3 · 5**. Или дели по шагам на наименьшее простое: 60 : 2 = 30, 30 : 2 = 15, 15 : 3 = 5, 5 : 5 = 1.
## concepts
- Простое: ровно два делителя.
- Составное: больше двух делителей.
- 1 — ни то ни другое.
- 2 — единственное чётное простое.
- Каждое составное число = произведение простых.
## terms
Простое число (sadə ədəd) :: натуральное число, имеющее ровно два делителя: 1 и само себя.
Составное число (mürəkkəb ədəd) :: натуральное число, имеющее больше двух делителей.
Простой множитель (sadə vuruq) :: простое число, на которое делится данное число.
Разложение на простые множители (sadə vuruqlara ayırma) :: запись числа в виде произведения простых: 60 = 2² · 3 · 5.
Дерево множителей :: схема, в которой число раскладывают на множители, пока все не станут простыми.
Решето Эратосфена (Eratosfen ələyi) :: способ найти простые числа, вычёркивая кратные.
## definitions
Простые и составные числа :: натуральное число больше 1 называется простым, если у него ровно два делителя (1 и само число), и составным, если делителей больше двух; 1 не является ни тем, ни другим; каждое составное число единственным образом записывается как произведение простых множителей (разложение на простые множители), которое находят деревом множителей или последовательным делением на простые числа.
## steps
1. Проверь делимость на 2, 3, 5 по признакам.
2. Пробуй 7, 11, 13 …, пока квадрат делителя не больше числа.
3. Если делитель не найден, число простое.
4. Чтобы разложить, дели снова и снова на наименьшее простое.
5. Запиши результат как произведение со степенями.
## examples
- 29 — простое (не делится на 2, 3, 5; 7² = 49 > 29).
- 51 = 3 · 17 — составное (сумма цифр 6).
- 91 = 7 · 13 — составное (с подвохом!).
- 72 = 2³ · 3².
- 100 = 2² · 5².
## applications
Простые числа — «атомы» чисел. Разложение помогает находить НОД и НОК, сокращать дроби и складывать дроби с разными знаменателями. Очень большие простые числа используются в **интернет-безопасности**: шифрование банковских карт и сообщений основано на том, что перемножить два огромных простых числа легко, а найти их по произведению чрезвычайно трудно.
## formulas
$$ простое: делители = {1, n}; составное: больше 2 делителей || определения
$$ 60 = 2² · 3 · 5 || разложение на простые множители
$$ проверяй делители p, пока p · p ≤ n || проверка на простоту
## diagram
<figure><svg viewBox="0 0 540 250" role="img" aria-label="Решето чисел от 1 до 50 с выделенными 15 простыми числами и дерево разложения числа 60 = 2² · 3 · 5" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Простые числа и дерево множителей</text><rect x="17" y="41" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#a9a294"/><text x="29.5" y="57.5" text-anchor="middle" fill="#a9a294" font-weight="normal">1</text><rect x="44" y="41" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="56.5" y="57.5" text-anchor="middle" fill="#1a2430" font-weight="bold">2</text><rect x="71" y="41" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="83.5" y="57.5" text-anchor="middle" fill="#1a2430" font-weight="bold">3</text><rect x="98" y="41" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="110.5" y="57.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">4</text><rect x="125" y="41" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="137.5" y="57.5" text-anchor="middle" fill="#1a2430" font-weight="bold">5</text><rect x="152" y="41" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="164.5" y="57.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">6</text><rect x="179" y="41" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="191.5" y="57.5" text-anchor="middle" fill="#1a2430" font-weight="bold">7</text><rect x="206" y="41" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="218.5" y="57.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">8</text><rect x="233" y="41" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="245.5" y="57.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">9</text><rect x="260" y="41" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="272.5" y="57.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">10</text><rect x="17" y="68" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="29.5" y="84.5" text-anchor="middle" fill="#1a2430" font-weight="bold">11</text><rect x="44" y="68" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="56.5" y="84.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">12</text><rect x="71" y="68" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="83.5" y="84.5" text-anchor="middle" fill="#1a2430" font-weight="bold">13</text><rect x="98" y="68" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="110.5" y="84.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">14</text><rect x="125" y="68" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="137.5" y="84.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">15</text><rect x="152" y="68" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="164.5" y="84.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">16</text><rect x="179" y="68" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="191.5" y="84.5" text-anchor="middle" fill="#1a2430" font-weight="bold">17</text><rect x="206" y="68" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="218.5" y="84.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">18</text><rect x="233" y="68" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="245.5" y="84.5" text-anchor="middle" fill="#1a2430" font-weight="bold">19</text><rect x="260" y="68" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="272.5" y="84.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">20</text><rect x="17" y="95" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="29.5" y="111.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">21</text><rect x="44" y="95" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="56.5" y="111.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">22</text><rect x="71" y="95" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="83.5" y="111.5" text-anchor="middle" fill="#1a2430" font-weight="bold">23</text><rect x="98" y="95" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="110.5" y="111.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">24</text><rect x="125" y="95" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="137.5" y="111.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">25</text><rect x="152" y="95" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="164.5" y="111.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">26</text><rect x="179" y="95" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="191.5" y="111.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">27</text><rect x="206" y="95" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="218.5" y="111.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">28</text><rect x="233" y="95" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="245.5" y="111.5" text-anchor="middle" fill="#1a2430" font-weight="bold">29</text><rect x="260" y="95" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="272.5" y="111.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">30</text><rect x="17" y="122" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="29.5" y="138.5" text-anchor="middle" fill="#1a2430" font-weight="bold">31</text><rect x="44" y="122" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="56.5" y="138.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">32</text><rect x="71" y="122" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="83.5" y="138.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">33</text><rect x="98" y="122" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="110.5" y="138.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">34</text><rect x="125" y="122" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="137.5" y="138.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">35</text><rect x="152" y="122" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="164.5" y="138.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">36</text><rect x="179" y="122" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="191.5" y="138.5" text-anchor="middle" fill="#1a2430" font-weight="bold">37</text><rect x="206" y="122" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="218.5" y="138.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">38</text><rect x="233" y="122" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="245.5" y="138.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">39</text><rect x="260" y="122" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="272.5" y="138.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">40</text><rect x="17" y="149" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="29.5" y="165.5" text-anchor="middle" fill="#1a2430" font-weight="bold">41</text><rect x="44" y="149" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="56.5" y="165.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">42</text><rect x="71" y="149" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="83.5" y="165.5" text-anchor="middle" fill="#1a2430" font-weight="bold">43</text><rect x="98" y="149" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="110.5" y="165.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">44</text><rect x="125" y="149" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="137.5" y="165.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">45</text><rect x="152" y="149" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="164.5" y="165.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">46</text><rect x="179" y="149" width="25" height="25" rx="4" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="191.5" y="165.5" text-anchor="middle" fill="#1a2430" font-weight="bold">47</text><rect x="206" y="149" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="218.5" y="165.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">48</text><rect x="233" y="149" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="245.5" y="165.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">49</text><rect x="260" y="149" width="25" height="25" rx="4" fill="#1a2430" fill-opacity="1" stroke="#33414f"/><text x="272.5" y="165.5" text-anchor="middle" fill="#6f7a86" font-weight="normal">50</text><rect x="16" y="186" width="14" height="14" rx="3" fill="#c8b07e"/><text x="36" y="197" fill="#e8e2d4" font-size="11.5">простое</text><rect x="156" y="186" width="14" height="14" rx="3" fill="#1a2430" stroke="#33414f"/><text x="176" y="197" fill="#e8e2d4" font-size="11.5">составное</text><text x="16" y="220" fill="#a9a294" font-size="11">1 — ни простое, ни составное</text><text x="16" y="238" fill="#a9a294" font-size="11">15 простых до 50; 2 — единственное чётное</text><line x1="420" y1="60" x2="372" y2="108" stroke="#a9a294"/><line x1="420" y1="60" x2="468" y2="108" stroke="#a9a294"/><line x1="372" y1="108" x2="340" y2="156" stroke="#a9a294"/><line x1="372" y1="108" x2="400" y2="156" stroke="#a9a294"/><line x1="468" y1="108" x2="440" y2="156" stroke="#a9a294"/><line x1="468" y1="108" x2="500" y2="156" stroke="#a9a294"/><circle cx="420" cy="60" r="16" fill="#5dade2" fill-opacity="0.2" stroke="#5dade2"/><text x="420" y="65" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">60</text><circle cx="372" cy="108" r="16" fill="#5dade2" fill-opacity="0.2" stroke="#5dade2"/><text x="372" y="113" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">6</text><circle cx="468" cy="108" r="16" fill="#5dade2" fill-opacity="0.2" stroke="#5dade2"/><text x="468" y="113" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">10</text><circle cx="340" cy="156" r="16" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="340" y="161" text-anchor="middle" fill="#1a2430" font-weight="bold" font-size="13">2</text><circle cx="400" cy="156" r="16" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="400" y="161" text-anchor="middle" fill="#1a2430" font-weight="bold" font-size="13">3</text><circle cx="440" cy="156" r="16" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="440" y="161" text-anchor="middle" fill="#1a2430" font-weight="bold" font-size="13">2</text><circle cx="500" cy="156" r="16" fill="#c8b07e" fill-opacity="0.9" stroke="#c8b07e"/><text x="500" y="161" text-anchor="middle" fill="#1a2430" font-weight="bold" font-size="13">5</text><text x="420" y="204" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="15">60 = 2² · 3 · 5</text><text x="420" y="224" text-anchor="middle" fill="#a9a294" font-size="11">дели, пока все множители не простые</text></svg><figcaption>Простые числа до 50 (решето Эратосфена) и разложение 60 на простые множители деревом.</figcaption></figure>
## mistakes
- Называть 1 простым числом.
- Думать, что все нечётные числа простые: 9, 15, 21, 91 — составные.
- Считать 2 составным из-за чётности.
- Останавливать дерево, пока не все листья простые: 60 = 4 · 15 — не закончено.
- Забывать повторяющиеся множители: 72 = 2³ · 3², а не 2 · 3.
## memorize
- Простое: ровно 2 делителя.
- 1 — ни простое, ни составное.
- 2 — единственное чётное простое.
- Простые до 50: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.
- Раскладывай, пока все множители не станут простыми.
## connections
Урок использует темы **Признаки делимости на 2, 3, 5, 9, 10** и **Степень с натуральным показателем**. Разложение на простые множители — главный инструмент следующих уроков: **Наибольший общий делитель** и **Наименьшее общее кратное**, а позже — **Равные дроби и сокращение**.
## advanced
**Простые числа-близнецы.** Пары простых, отличающихся на 2: (3, 5), (5, 7), (11, 13), (17, 19), (29, 31), (41, 43). До сих пор неизвестно, бесконечно ли их много, — это нерешённая задача.

**Гипотеза Гольдбаха.** Похоже, каждое чётное число больше 2 — сумма двух простых: 10 = 3 + 7, 28 = 5 + 23. Это проверено для огромных чисел, но не доказано.
## summary
Натуральное число больше 1 простое, если у него ровно два делителя — 1 и само число, и составное, если делителей больше. Число 1 — ни то ни другое. 2 — единственное чётное простое; до 50 — 15 простых, а всего их бесконечно много. Решето Эратосфена находит простые, вычёркивая кратные. Каждое составное число единственным образом раскладывается в произведение простых, которое находят деревом множителей: 60 = 2² · 3 · 5.
## revision
- Простые и составные.
- Число 1.
- Решето Эратосфена.
- Разложение на простые множители.
## practice
37 — простое число? :: **Да — делится только на 1 и 37.**
57 — простое число? :: **Нет: 57 = 3 · 19 (сумма цифр 12).**
Разложи 84 на простые множители. :: **84 = 2² · 3 · 7.**
Сколько простых чисел между 1 и 20? :: **8: 2, 3, 5, 7, 11, 13, 17, 19.**
## mcq
У простого числа… | один делитель | *ровно два делителя | три делителя | нет делителей || Определение.
Какое число простое? | 21 | *23 | 25 | 27 || Простое.
1 — это… | простое | *ни простое, ни составное | составное | чётное простое || Единица.
36 = | 2 · 3² | *2² · 3² | 2³ · 3 | только 6² · 1 || Разложение.
## written
Разложи 90 деревом множителей и запиши результат со степенями. :: **90 → 9 · 10 → 3 · 3 · 2 · 5; 90 = 2 · 3² · 5.**
Объясни, почему каждое чётное число больше 2 составное. :: **Оно делится на 1, на само себя и на 2 — это больше двух делителей.**
## assessment
Единственное чётное простое число — … | 4 | *2 | 0 | 6 || Два.
Какое число составное? | 13 | *91 | 31 | 97 || 7 · 13.
Сколько делителей у 12? | 4 | *6 | 5 | 3 || 1, 2, 3, 4, 6, 12.
2³ · 5 = | 30 | *40 | 15 | 80 || Произведение.
Решето Эратосфена вычёркивает… | простые | *кратные | нечётные | квадраты || Решето.
Кто доказал, что простых чисел бесконечно много? | Пифагор | *Евклид | Ньютон | аль-Хорезми || История.
## sources
- Министерство науки и образования Азербайджана — учебник математики, 5 класс.
- Encyclopaedia Britannica — «Prime number», «Sieve of Eratosthenes».
- MacTutor History of Mathematics — «Euclid of Alexandria».
