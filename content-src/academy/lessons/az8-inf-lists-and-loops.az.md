@title Siyahılar və dövrlər
@level 8-ci sinif · İnformatika · Alqoritmlər və proqramlaşdırma
## intro
Sinfində 25 şagird var və sən orta balı tapan proqram yazmaq istəyirsən. 25 ayrı dəyişən — `mark1`, `mark2`, … yaratmaq həm uzun, həm də əlverişsizdir. Bunun əvəzinə Python bütün qiymətləri **bir siyahıda** saxlamağa və **bir dövrlə** emal etməyə imkan verir. Siyahılar və dövrlər birlikdə proqramlaşdırmanın ən güclü alətlərindəndir: onlar 5 element üçün də, 5 milyon element üçün də eyni işləyir. Bu dərsdə siyahıları yaratmağı və dəyişməyi, onları for dövrü və range ilə emal etməyi öyrənəcəksən.
## objectives
- Siyahılar yaratmaq və elementlərə indekslə müraciət etmək.
- append, remove, insert və sort ilə siyahıları dəyişmək.
- for dövrü ilə siyahını keçmək.
- Əməlləri təkrarlamaq və indekslərlə işləmək üçün range-dən istifadə etmək.
- sum, max, min, len və in operatorundan istifadə etmək.
## explanation
**1. Siyahı nədir?** **Siyahı** **kvadrat mötərizələr** içində vergüllə ayrılan qiymətlərin nizamlı toplusudur: `marks = [5, 4, 5, 3]`, `cities = ["Baku", "Ganja", "Shaki"]`. Siyahı boş ola bilər: `items = []`.

**2. İndekslər.** Hər elementin **0**-dan başlayan nömrəsi — **indeksi** var. `cities[0]` `"Baku"`, `cities[2]` `"Shaki"`-dir. Mənfi indekslər sondan sayır: `cities[-1]` sonuncu elementdir. `len(cities)` elementlərin sayını (3) verir. Mövcud olmayan indeksə müraciət **IndexError** yaradır.

**3. Siyahının dəyişdirilməsi.** Siyahıları dəyişmək olar: `cities[1] = "Sumgait"` elementi əvəz edir. `append(x)` sona əlavə edir: `cities.append("Quba")`. `insert(i, x)` i mövqeyinə əlavə edir. `remove(x)` x-ə bərabər olan ilk elementi silir. `sort()` artan sıra ilə çeşidləyir.

**4. Siyahı üzrə for dövrü.** `for c in cities:` — sonra girinti ilə `print(c)`. Dövr dəyişəni `c` növbə ilə **hər elementi** qəbul edir. Cəmi tapmaq üçün **yığıcı dəyişəndən** istifadə olunur: əvvəlcə `total = 0`, sonra dövrün içində `total = total + m`.

**5. range.** `range(n)` 0, 1, …, n − 1 ədədlərini verir. `range(a, b)` a, …, b − 1 verir; `range(a, b, step)` addımdan istifadə edir. `for i in range(len(marks)):` indekslərlə işləməyə imkan verir, məsələn, `print(i, marks[i])`.

**6. Faydalı funksiyalar.** `sum(marks)`, `max(marks)`, `min(marks)` ədəd siyahıları ilə işləyir. **in** operatoru mövcudluğu yoxlayır: `"Baku" in cities` True-dur. Orta qiymət: `sum(marks) / len(marks)`.
## concepts
- Siyahı: kvadrat mötərizədə qiymətlər.
- İndekslər 0-dan başlayır; −1 sonuncudur.
- append, insert, remove, sort siyahını dəyişir.
- for element in siyahı: hər elementi keçir.
- range(n): 0-dan n − 1-ə qədər.
- sum, max, min, len, in.
## terms
Siyahı (list) :: qiymətlərin nizamlı, dəyişdirilə bilən toplusu.
Element (element) :: siyahıdakı bir qiymət.
İndeks (index) :: elementin 0-dan başlayan mövqe nömrəsi.
Metod (method) :: obyektə aid olan və nöqtə ilə çağırılan funksiya, məsələn, list.append().
İterasiya (iteration) :: dövrün bir təkrarı.
Yığıcı dəyişən (accumulator) :: dövr zamanı cəmi toplayan dəyişən.
## definitions
Siyahılar və dövrlər :: siyahı kvadrat mötərizədə yazılan, 0-dan indekslənən, append, insert, remove və sort kimi metodlarla dəyişdirilə bilən qiymətlərin nizamlı toplusudur, for dövrü isə hər elementi və ya range ilə alınan ədədləri növbə ilə keçir və sum, max, min və len kimi funksiyalarla cəm, maksimum, axtarış və digər emal əməliyyatlarını aparmağa imkan verir.
## steps
1. Siyahını yarat.
2. Hər elementlə nə edəcəyini müəyyənləşdir.
3. Lazım olarsa, yığıcı dəyişən hazırla.
4. for dövrünü yaz.
5. Girintili blokda hər elementi emal et.
6. Dövrdən sonra nəticəni çıxar.
## examples
- `for c in ["Baku", "Ganja"]: print(c)` hər iki şəhəri çıxarır.
- `total = 0`, `for m in marks: total = total + m`, sonra `print(total / len(marks))` — orta qiymət.
- `for i in range(1, 11): print(i * 7)` — 7-yə vurma cədvəli.
- `evens = []`, `for n in range(20): if n % 2 == 0: evens.append(n)`.
- `if "Quba" in cities: print("Found")`.
## applications
Siyahılar və dövrlər sinif jurnallarında, alış-veriş siyahılarında, oyun xallarında, sensor göstəricilərində, pleylistlərdə, axtarış və çeşidləmədə — çoxlu qiyməti emal edən istənilən proqramda istifadə olunur.
## formulas
$$ orta qiymət = sum(list) / len(list) || siyahının orta qiyməti
$$ range(a, b) → a, a + 1, …, b − 1 || range
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Yaratma: marks = [5, 4, 5, 3]; kvadrat mötərizələr; elementlər vergüllə. İndeks: birinci element marks[0]; sonuncu marks[-1]; len uzunluğu verir. Dəyişmə: append sona əlavə edir; remove qiyməti silir; insert mövqeyə əlavə edir; sort çeşidləyir. for dövrü: for m in marks hər elementi keçir. range: range(5) 0-dan 4-ə qədər ədədlər verir; for i in range(len(marks)). Daxili funksiyalar: sum, max, min; in operatoru mövcudluğu yoxlayır." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Siyahılar və dövrlər</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Yaratma</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">[5, 4, 5, 3]</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">kvadrat mötərizə</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">vergüllər</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">İndeks</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">birinci: [0]</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sonuncu: [−1]</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">len(list)</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Dəyişmə</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">append()</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">remove(), insert()</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">sort()</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">for dövrü</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">for m in marks:</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">hər element</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">girinti</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">range</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">range(5)</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">0, 1, 2, 3, 4</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">range(len(a))</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Daxili</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sum(), max()</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">min()</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">x in list</text></svg><figcaption>Siyahı çoxlu qiyməti ardıcıllıqla saxlayır; elementlər 0-dan nömrələnir, siyahı metodları onu dəyişir, range ilə və ya onsuz for dövrü isə hər elementi emal edir.</figcaption></figure>
## mistakes
- Birinci indeksin 1 olduğunu düşünmək; o, 0-dır.
- `list[len(list)]` işlətmək — sonuncu indeks len − 1-dir.
- Dövr gövdəsinin iki nöqtəsini və ya girintisini unutmaq.
- `total = 0`-ı dövrün içinə qoymaq, bu zaman cəm hər dəfə sıfırlanır.
- `range(5)`-in 5-i daxil etdiyini gözləmək.
## memorize
- Siyahı: [a, b, c].
- Birinci indeks 0, sonuncu −1.
- list.append(x).
- for x in list:
- range(n) → 0 … n − 1.
## connections
Dərs **Python: ilk proqramlar** mövzusuna və 7-ci sinfin **Dövrlər** və **Dəyişənlər və verilənlərin tipləri** mövzularına əsaslanır. Növbəti: **Funksiyalar**.
## advanced
**Kəsiklər.** `marks[1:3]` 1 və 2 indeksli elementləri, `marks[:2]` isə ilk ikisini verir.

**Siyahı generatoru.** `squares = [n ** 2 for n in range(10)]` siyahını bir sətirdə qurur.
## summary
Siyahı çoxlu qiyməti kvadrat mötərizələr içində ardıcıllıqla saxlayır. Elementlər 0-dan nömrələnir, −1 isə sonuncu element deməkdir; len uzunluğu verir. Siyahıları dəyişmək olar: indeks üzrə mənimsətmək, append və ya insert ilə əlavə etmək, remove ilə silmək və sort ilə çeşidləmək. for dövrü növbə ilə hər elementi götürür; total = 0 kimi yığıcı dəyişən cəmi toplayır. range(n) 0-dan n − 1-ə qədər ədədlər verir və əməlləri təkrarlamaq və ya indekslərlə işləmək üçün istifadə olunur. sum, max və min funksiyaları və in operatoru tipik məsələləri qısaldır, məsələn, orta qiymət cəmin len-ə bölünməsidir.
## revision
- Siyahı nədir?
- İndekslər.
- Siyahının dəyişdirilməsi.
- Siyahı üzrə for dövrü.
- range.
- Faydalı funksiyalar.
## practice
`a = [10, 20, 30, 40]`. `a[1]` və `a[-1]` nəyə bərabərdir? :: **20 və 40.**
`range(2, 6)` hansı ədədləri verir? :: **2, 3, 4, 5.**
`a.append(50)` nə edir? :: **50-ni siyahının sonuna əlavə edir.**
`names` siyahısının hər elementini çıxaran dövr yaz. :: **for n in names:**, sonra girinti ilə **print(n)**
## mcq
Siyahının birinci indeksi … | 1 | *0 | −1 | 10 || İndeks.
`len([3, 7, 9])` bərabərdir… | 2 | *3 | 9 | 19 || Uzunluq.
Sona element əlavə etmək üçün … işlədilir. | insert | *append | remove | sort || Metodlar.
`for i in range(3)` i-yə … qiymətlərini verir. | 1, 2, 3 | *0, 1, 2 | 0, 1, 2, 3 | yalnız 3 || Range.
## written
Dövrdən istifadə edərək `t = [12, 15, 9, 20]` siyahısının orta qiymətini tapan proqram yaz. :: **total = 0**, **for x in t: total = total + x**, **print(total / len(t))** — nəticə 14.0.
`for x in a:` ilə `for i in range(len(a)):` arasındakı fərqi izah et. :: **Birinci dövr elementlərin qiymətlərini birbaşa verir; ikincisi onların indekslərini verir, ona görə qiyməti a[i] ilə alırıq — bu, mövqelər lazım olanda və ya elementləri dəyişmək istəyəndə əlverişlidir.**
## assessment
`[1, 2, 3][-1]` bərabərdir… | 1 | *3 | −1 | xətaya || Mənfi indeks.
`sum([4, 5, 6])` bərabərdir… | 456 | *15 | 6 | 3 || Cəm.
`"x" in ["a", "x"]` … | False | *True | "x" | 1 || Mövcudluq.
Mövcud olmayan indeksə müraciət … yaradır. | NameError | *IndexError | TypeError | SyntaxError || Xətalar.
`range(0, 10, 2)` verir… | 0-dan 10-a qədər | *0, 2, 4, 6, 8 | 2, 4, 6, 8, 10 | 1, 3, 5, 7, 9 || Addım.
`sort()` ədədləri … düzür. | təsadüfi | *artan sıra ilə | yalnız azalan sıra ilə | uzunluğa görə || Çeşidləmə.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 8-ci sinif.
- Python Software Foundation — The Python Tutorial: Lists; for Statements.
- W3Schools — Python Lists.
