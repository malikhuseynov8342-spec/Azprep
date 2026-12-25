@title Списки и циклы
@level 8 класс · Информатика · Алгоритмы и программирование
## intro
В твоём классе 25 учеников, и ты хочешь написать программу, которая найдёт средний балл. Создавать 25 отдельных переменных — `mark1`, `mark2`, … — долго и неудобно. Вместо этого Python позволяет хранить все значения в **одном списке** и обрабатывать их **одним циклом**. Списки и циклы вместе — одни из самых мощных инструментов программирования: они одинаково работают для 5 элементов и для 5 миллионов. На уроке ты научишься создавать и изменять списки и обрабатывать их с помощью циклов for и range.
## objectives
- Создавать списки и обращаться к элементам по индексу.
- Изменять списки с помощью append, remove, insert и sort.
- Перебирать список циклом for.
- Использовать range для повторения действий и работы с индексами.
- Использовать sum, max, min, len и оператор in.
## explanation
**1. Что такое список?** **Список** — упорядоченный набор значений в **квадратных скобках** через запятую: `marks = [5, 4, 5, 3]`, `cities = ["Baku", "Ganja", "Shaki"]`. Список может быть пустым: `items = []`.

**2. Индексы.** У каждого элемента есть номер — **индекс**, начиная с **0**. `cities[0]` — это `"Baku"`, `cities[2]` — `"Shaki"`. Отрицательные индексы считают с конца: `cities[-1]` — последний элемент. `len(cities)` даёт количество элементов (3). Обращение к несуществующему индексу вызывает **IndexError**.

**3. Изменение списка.** Списки можно изменять: `cities[1] = "Sumgait"` заменяет элемент. `append(x)` добавляет в конец: `cities.append("Quba")`. `insert(i, x)` вставляет на позицию i. `remove(x)` удаляет первый элемент, равный x. `sort()` сортирует по возрастанию.

**4. Цикл for по списку.** `for c in cities:` — затем с отступом `print(c)`. Переменная цикла `c` по очереди принимает **каждый элемент**. Чтобы найти сумму, используют **накопитель**: сначала `total = 0`, затем внутри цикла `total = total + m`.

**5. range.** `range(n)` даёт числа 0, 1, …, n − 1. `range(a, b)` даёт a, …, b − 1; `range(a, b, step)` использует шаг. `for i in range(len(marks)):` позволяет работать с индексами, например `print(i, marks[i])`.

**6. Полезные функции.** `sum(marks)`, `max(marks)`, `min(marks)` работают со списками чисел. Оператор **in** проверяет наличие: `"Baku" in cities` — True. Среднее: `sum(marks) / len(marks)`.
## concepts
- Список: значения в квадратных скобках.
- Индексы начинаются с 0; −1 — последний.
- append, insert, remove, sort изменяют список.
- for элемент in список: перебирает каждый элемент.
- range(n): от 0 до n − 1.
- sum, max, min, len, in.
## terms
Список (siyahı) :: упорядоченный изменяемый набор значений.
Элемент (element) :: одно значение в списке.
Индекс (indeks) :: номер позиции элемента, начиная с 0.
Метод (metod) :: функция, принадлежащая объекту и вызываемая через точку, например list.append().
Итерация (iterasiya) :: одно повторение цикла.
Накопитель (yığıcı dəyişən) :: переменная, в которой во время цикла собирается сумма.
## definitions
Списки и циклы :: список — упорядоченный изменяемый набор значений в квадратных скобках с индексами от 0, который можно изменять методами append, insert, remove и sort, а цикл for по очереди перебирает каждый элемент или числа, полученные через range, что позволяет находить суммы, максимумы, выполнять поиск и другую обработку с помощью функций sum, max, min и len.
## steps
1. Создай список.
2. Реши, что делать с каждым элементом.
3. При необходимости подготовь накопитель.
4. Напиши цикл for.
5. Обработай каждый элемент в блоке с отступом.
6. Выведи результат после цикла.
## examples
- `for c in ["Baku", "Ganja"]: print(c)` выводит оба города.
- `total = 0`, `for m in marks: total = total + m`, затем `print(total / len(marks))` — среднее.
- `for i in range(1, 11): print(i * 7)` — таблица умножения на 7.
- `evens = []`, `for n in range(20): if n % 2 == 0: evens.append(n)`.
- `if "Quba" in cities: print("Found")`.
## applications
Списки и циклы используют в классных журналах, списках покупок, таблицах очков в играх, показаниях датчиков, плейлистах, поиске и сортировке — в любой программе, обрабатывающей много значений.
## formulas
$$ среднее = sum(list) / len(list) || среднее значение списка
$$ range(a, b) → a, a + 1, …, b − 1 || range
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Шесть карточек. Создание: marks = [5, 4, 5, 3]; квадратные скобки; элементы через запятую. Индекс: первый элемент marks[0]; последний marks[-1]; len даёт длину. Изменение: append добавляет в конец; remove удаляет значение; insert вставляет на позицию; sort сортирует. Цикл for: for m in marks перебирает каждый элемент. range: range(5) даёт числа от 0 до 4; for i in range(len(marks)). Встроенные: sum, max, min; оператор in проверяет наличие." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Списки и циклы</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Создание</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">[5, 4, 5, 3]</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">квадратные скобки</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">запятые</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Индекс</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">первый: [0]</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">последний: [−1]</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">len(list)</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Изменение</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">append()</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">remove(), insert()</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">sort()</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Цикл for</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">for m in marks:</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">каждый элемент</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">отступ</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">range</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">range(5)</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">0, 1, 2, 3, 4</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">range(len(a))</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Встроенные</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sum(), max()</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">min()</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">x in list</text></svg><figcaption>Список хранит много значений по порядку; элементы нумеруются с 0, методы списка изменяют его, а цикл for с range или без него обрабатывает каждый элемент.</figcaption></figure>
## mistakes
- Думать, что первый индекс — 1; он равен 0.
- Использовать `list[len(list)]` — последний индекс равен len − 1.
- Забывать двоеточие или отступ тела цикла.
- Ставить `total = 0` внутри цикла, из-за чего сумма каждый раз обнуляется.
- Ожидать, что `range(5)` включает 5.
## memorize
- Список: [a, b, c].
- Первый индекс 0, последний −1.
- list.append(x).
- for x in list:
- range(n) → 0 … n − 1.
## connections
Урок опирается на тему **Python: первые программы** и темы 7 класса **Циклы** и **Переменные и типы данных**. Далее: **Функции**.
## advanced
**Срезы.** `marks[1:3]` даёт элементы с индексами 1 и 2; `marks[:2]` — первые два.

**Генератор списка.** `squares = [n ** 2 for n in range(10)]` строит список в одну строку.
## summary
Список хранит много значений по порядку в квадратных скобках. Элементы нумеруются с 0, а −1 означает последний элемент; len даёт длину. Списки можно изменять: присваивать по индексу, добавлять через append или insert, удалять через remove и сортировать через sort. Цикл for по очереди берёт каждый элемент; накопитель, например total = 0, собирает сумму. range(n) даёт числа от 0 до n − 1 и используется для повторения действий или работы с индексами. Функции sum, max и min и оператор in сокращают типичные задачи, например среднее — это сумма, делённая на len.
## revision
- Что такое список?
- Индексы.
- Изменение списка.
- Цикл for по списку.
- range.
- Полезные функции.
## practice
`a = [10, 20, 30, 40]`. Чему равны `a[1]` и `a[-1]`? :: **20 и 40.**
Какие числа даёт `range(2, 6)`? :: **2, 3, 4, 5.**
Что делает `a.append(50)`? :: **Добавляет 50 в конец списка.**
Напиши цикл, выводящий каждый элемент списка `names`. :: **for n in names:**, затем с отступом **print(n)**
## mcq
Первый индекс списка — … | 1 | *0 | −1 | 10 || Индекс.
`len([3, 7, 9])` равно… | 2 | *3 | 9 | 19 || Длина.
Чтобы добавить элемент в конец, используют… | insert | *append | remove | sort || Методы.
`for i in range(3)` даёт значения i… | 1, 2, 3 | *0, 1, 2 | 0, 1, 2, 3 | только 3 || Range.
## written
Напиши программу, которая находит среднее значение списка `t = [12, 15, 9, 20]` с помощью цикла. :: **total = 0**, **for x in t: total = total + x**, **print(total / len(t))** — результат 14.0.
Объясни разницу между `for x in a:` и `for i in range(len(a)):`. :: **Первый цикл сразу даёт значения элементов; второй даёт их индексы, поэтому значение получают через a[i] — это удобно, когда нужны позиции или нужно изменять элементы.**
## assessment
`[1, 2, 3][-1]` равно… | 1 | *3 | −1 | ошибке || Отрицательный индекс.
`sum([4, 5, 6])` равно… | 456 | *15 | 6 | 3 || Сумма.
`"x" in ["a", "x"]` — это… | False | *True | "x" | 1 || Наличие.
Обращение к несуществующему индексу вызывает… | NameError | *IndexError | TypeError | SyntaxError || Ошибки.
`range(0, 10, 2)` даёт… | от 0 до 10 | *0, 2, 4, 6, 8 | 2, 4, 6, 8, 10 | 1, 3, 5, 7, 9 || Шаг.
`sort()` упорядочивает числа… | случайно | *по возрастанию | только по убыванию | по длине || Сортировка.
## sources
- Министерство науки и образования Азербайджана — учебник информатики, 8 класс.
- Python Software Foundation — The Python Tutorial: Lists; for Statements.
- W3Schools — Python Lists.
