@title Python: sətirlər və siyahılar
@level 9-cu sinif · İnformatika · Verilənlər və proqramlaşdırma
## intro
Messencer mesajda pis söz olub-olmadığını yoxlayır. Oyun rekordlar siyahısını saxlayır və onu çeşidləyir. Məktəb proqramı şagirdin tam adını alır və yalnız inisialları çap edir. Bunların hamısı Python-un ən vacib iki verilən tipi ilə işləyir: **sətirlər** (mətn) və **siyahılar** (qiymətlər toplusu). Bu dərsdə onların elementlərinə indeks və kəsiklərlə müraciət etməyi, ən çox işlənən metodlardan istifadə etməyi, onları dövrdə gəzməyi və tipik məsələləri həll etməyi öyrənəcəksən.
## objectives
- Sətirlər yaratmaq və simvollara indeks və kəsiklərlə müraciət etmək.
- upper, lower, replace, split və find kimi sətir metodlarından istifadə etmək.
- Siyahılar yaratmaq və onları append, insert, remove və pop ilə dəyişmək.
- Sətirləri və siyahıları dövrdə gəzmək və in, len, sum, min və max-dan istifadə etmək.
- Dəyişən və dəyişməz tiplər arasındakı fərqi başa düşmək.
## explanation
**1. Sətirlər.** **Sətir** dırnaq içində simvollar ardıcıllığıdır: `city = "Baku"` və ya `'Baku'`. Sətirləri `+` ilə birləşdirmək (`"Salam, " + name`) və `*` ilə təkrarlamaq olar (`"ha" * 3` nəticəsi `"hahaha"`). `len(s)` simvolların sayını qaytarır. **f-sətirlər** qiymətləri mətnə yerləşdirir: `print(f"{name} is {age} years old")`. İstifadəçinin daxil etdiyi ədədlər sətir kimi gəlir, buna görə onları çevirmək lazımdır: `int(input())`.

**2. İndekslər və kəsiklər.** Hər simvolun **0**-dan başlayan **indeksi** var. `s = "Azerbaijan"` üçün: `s[0]` — `"A"`, `s[1]` — `"z"`, **mənfi indekslər** isə sondan sayır: `s[-1]` — `"n"`. **Kəsik** `s[start:stop]` simvolları *start*-dan *stop*-a qədər, *stop* **daxil olmadan** götürür: `s[0:4]` — `"Azer"`. Buraxılmış qiymətlər «əvvəldən» və ya «sona qədər» deməkdir: `s[5:]` — `"baijan"`. Addım da əlavə etmək olar: `s[::-1]` sətri tərsinə çevirir.

**3. Sətir metodları.** **Metod** obyektə məxsus olan və nöqtə ilə çağırılan funksiyadır. `s.upper()` və `s.lower()` hərflərin böyüklüyünü dəyişir; `s.strip()` kənarlardakı boşluqları silir; `s.replace("a", "o")` mətni əvəz edir; `s.find("baijan")` alt sətrin indeksini (və ya -1) qaytarır; `s.count("a")` təkrarları sayır; `s.split()` sətri sözlər **siyahısına** bölür: `"Baku Ganja Sheki".split()` nəticəsi `["Baku", "Ganja", "Sheki"]`. `" ".join(words)` siyahını yenidən sətrə birləşdirir. Sətirlər **dəyişməzdir**: metodlar **yeni** sətir qaytarır; `s[0] = "B"` səhvə səbəb olur.

**4. Siyahılar.** **Siyahı** kvadrat mötərizədə nizamlı topludur: `marks = [5, 3, 4]`. Siyahı istənilən tipləri, hətta qarışıq saxlaya bilər: `["Ali", 15, True]`. İndekslər və kəsiklər sətirlərdə olduğu kimi işləyir: `marks[0]` — 5, `marks[-1]` — 4. Siyahılar **dəyişəndir** — elementləri dəyişmək olar: `marks[1] = 4`. Boş siyahı — `[]`.

**5. Siyahı metodları və funksiyaları.** `append(x)` sona əlavə edir; `insert(i, x)` *i* mövqeyinə yerləşdirir; `remove(x)` *x*-in ilk təkrarını silir; `pop()` sonuncu elementi silib qaytarır (və ya `pop(i)` *i* indeksində); `sort()` siyahını çeşidləyir, `sort(reverse=True)` — azalan qaydada; `reverse()` onu tərsinə çevirir; `index(x)` mövqeyi tapır. Daxili funksiyalar: `len()`, `sum()`, `min()`, `max()`, `sorted()` (yeni çeşidlənmiş siyahı qaytarır). **in** operatoru mənsubiyyəti yoxlayır: `"Baku" in cities`.

**6. Sətir və siyahılar üzrə dövrlər.** `for` dövrü hər elementdən keçir: `for m in marks: print(m)`. **range** və indekslərlə: `for i in range(len(marks)): print(i, marks[i])`. Tipik məsələlər: sözdə saitləri saymaq, siyahının orta qiymətini tapmaq (`sum(marks) / len(marks)`), yalnız müsbət qiymətlərdən yeni siyahı qurmaq və ya sözün **palindrom** olub-olmadığını yoxlamaq (`word == word[::-1]`).
## concepts
- Sətir = dırnaqda mətn; dəyişməz.
- İndekslər 0-dan; mənfilər sondan.
- Kəsik s[a:b] a-nı daxil edir, b-ni yox.
- Metodlar: upper, lower, replace, split, find, join.
- Siyahı = [ ] içində nizamlı, dəyişən toplu.
- append, insert, remove, pop, sort; len, sum, min, max, in; for dövrləri.
## terms
Sətir (string) :: dırnaq içində simvollar ardıcıllığı.
Siyahı (list) :: kvadrat mötərizədə nizamlı, dəyişən qiymətlər toplusu.
İndeks (index) :: 0-dan başlayan element mövqeyinin nömrəsi.
Kəsik (slice) :: [start:stop] ilə götürülən sətir və ya siyahı hissəsi.
Metod (method) :: obyektə məxsus olan və nöqtə ilə çağırılan funksiya.
Dəyişməz (immutable) :: yaradıldıqdan sonra qiyməti dəyişdirilə bilməyən tip.
## definitions
Python: sətirlər və siyahılar :: Python-un iki ardıcıllıq verilən tipi — dırnaq içində simvollar ardıcıllığı olan dəyişməz sətir və kvadrat mötərizədə nizamlı qiymətlər toplusu olan dəyişən siyahı; onların elementlərinə 0-dan başlayan indekslərlə və kəsiklərlə müraciət edilir, daxili metodları var (sətirlər üçün upper, split, replace; siyahılar üçün append, remove, sort) və onlar for dövrləri və len, sum, min və max funksiyaları ilə element-element emal edilə bilər.
## steps
1. Sətri və ya siyahını yarat.
2. Bir element, kəsik, yoxsa bütün elementlər lazım olduğunu müəyyən et.
3. İndeks, kəsik və ya for dövründən istifadə et.
4. Metod və ya daxili funksiya tətbiq et.
5. Nəticəni dəyişəndə saxla (sətirlər yeni qiymət qaytarır).
6. Çap et və müxtəlif verilənlərlə yoxla.
## examples
- `name = "Leyla Mammadova"` → `name.split()[0]` nəticəsi `"Leyla"`.
- `"salam".upper()` nəticəsi `"SALAM"`.
- `cities = ["Baku", "Ganja"]`; `cities.append("Shusha")`.
- `marks = [5, 3, 4, 5]` → `sum(marks) / len(marks)` nəticəsi 4.25.
- `"level" == "level"[::-1]` nəticəsi True (palindrom).
## applications
Sətirlər və siyahılar demək olar ki, hər proqramda istifadə olunur: istifadəçi girişinin emalı, mətndə axtarış, parol və e-poçt ünvanlarının yoxlanması, rekordların, alış-veriş səbətlərinin və kontakt siyahılarının saxlanması, fayllardakı verilənlərin təhlili, çat-botların və oyunların yaradılması.
## formulas
$$ s[start:stop:step] || stop daxil deyil
$$ orta = sum(lst) / len(lst) || siyahının orta qiyməti
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Sətirlər: dırnaq içində mətn; "Baku"; dəyişdirilə bilməz. İndekslər: s[0] birinci; s[-1] sonuncu; len(s). Kəsiklər: s[0:3]; s[2:]; s[::-1] tərsinə çevirir. Sətir metodları: upper, lower; replace; split. Siyahılar: [5, 4, 5]; dəyişdirilə bilər; istənilən tiplər. Siyahı metodları: append, remove; sort; in və for." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Python: sətirlər və siyahılar</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Sətirlər</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">dırnaqda mətn</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">"Baku"</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">dəyişməz</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">İndekslər</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">s[0]: birinci</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">s[-1]: sonuncu</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">len(s)</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Kəsiklər</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">s[0:3]</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">s[2:]</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">s[::-1] tərsinə</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Sətir metodları</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">upper(), lower()</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">replace()</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">split()</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Siyahılar</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">[5, 4, 5]</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">dəyişən</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">istənilən tip</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Siyahı metodları</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">append(), remove()</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sort()</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">in, for</text></svg><figcaption>Sətirlər mətni, siyahılar isə qiymətlər toplusunu saxlayır; hər ikisində indekslər 0-dan başlayır, kəsiklər və metodlar var, lakin yalnız siyahılar dəyişdirilə bilər.</figcaption></figure>
## mistakes
- Birinci indeksin 1 olduğunu düşünmək — o, 0-dır.
- `s[0:3]`-ün 3 indeksini daxil edəcəyini gözləmək.
- Nəticəni saxlamadan `s.upper()` çağırmaq: `s = s.upper()`.
- Sətri dəyişməyə çalışmaq: `s[0] = "B"` → səhv.
- `len(lst)`-ə bərabər indeksdən istifadə etmək → IndexError.
## memorize
- İndeks 0-dan; -1 sonuncu.
- Kəsiyin sonu daxil deyil.
- Sətirlər dəyişməz, siyahılar dəyişən.
- split() → siyahı; join() → sətir.
- for x in lst: …
## connections
Dərs **Python: ilk proqramlar**, **Siyahılar və dövrlər**, **Funksiyalar** və **Dəyişənlər və verilənlərin tipləri** mövzularına əsaslanır.
## advanced
**Siyahı generatorları.** Siyahı yaratmağın qısa yolu: `squares = [x * x for x in range(1, 6)]` nəticəsi [1, 4, 9, 16, 25]; `passed = [m for m in marks if m >= 3]` yalnız müsbət qiymətləri saxlayır.

**Surət, yoxsa istinad?** `b = a` hər iki adın eyni siyahıya istinad etməsinə səbəb olur — `b`-ni dəyişmək `a`-nı dəyişir. Müstəqil surət üçün `b = a.copy()` və ya `b = a[:]` işlət.
## summary
Sətirlər və siyahılar Python-da ardıcıllıqlardır. Sətir dırnaq içində mətndir; onu + ilə birləşdirmək, len ilə ölçmək və f-sətirlərlə formatlamaq olar, lakin o, dəyişməzdir, buna görə upper, lower, replace, strip və split kimi metodlar yeni qiymətlər qaytarır. Siyahı istənilən tipləri saxlaya bilən və append, insert, remove, pop və sort ilə dəyişdirilə bilən kvadrat mötərizədə nizamlı, dəyişən topludur. Hər ikisində indekslər 0-dan başlayır, mənfi indekslər sondan sayır, kəsiklər isə [start:stop:step] şəklindədir və stop daxil edilmir. in operatoru mənsubiyyəti yoxlayır, for dövrləri isə hər elementi emal edir və bu, saymağı, axtarmağı, filtrləməyi və orta qiymətləri hesablamağı asanlaşdırır.
## revision
- Sətirlər.
- İndekslər və kəsiklər.
- Sətir metodları.
- Siyahılar.
- Siyahı metodları və funksiyaları.
- Sətir və siyahılar üzrə dövrlər.
## practice
`s = "Python"` üçün `s[1:4]` nəyə bərabərdir? :: **"yth"**
`"Baku Ganja".split()` nə qaytarır? :: **["Baku", "Ganja"]**
`lst = [3, 1, 2]`; `lst.sort()`-dan sonra `lst` nəyə bərabərdir? :: **[1, 2, 3]**
`word` sözünün hər hərfini ayrı sətirdə çap edən kod yaz. :: **for ch in word: print(ch)**
## mcq
`len("Salam")` … qaytarır | 4 | *5 | 6 | 0 || len.
`s = "Shusha"` üçün `s[-1]` … | "S" | *"a" | "h" | səhv || Mənfi indeks.
Hansı metod siyahının sonuna element əlavə edir? | add() | *append() | insert() | push() || append.
Hansı tip dəyişməzdir? | siyahı | *sətir | hər ikisi | heç biri || Dəyişməz.
## written
Tam adı oxuyub inisialları çap edən proqram yaz, məsələn "Nigar Aliyeva" → "N.A.". :: **parts = input().split(); print(parts[0][0] + "." + parts[1][0] + ".")**
`marks` siyahısında neçə qiymətin 5 olduğunu sayan proqram yaz. İki üsul göstər. :: **marks.count(5); və ya c = 0; for m in marks: if m == 5: c += 1 — sonra print(c).**
## assessment
Python siyahısında birinci indeks … | 1 | *0 | -1 | asılıdır || İndeks.
`"ana"[::-1]` … verir | "an" | *"ana" | "naa" | səhv || Kəsiklər.
`"Baku".lower()` … qaytarır | "BAKU" | *"baku" | "Baku" | "bAKU" || Metodlar.
`[1, 2, 3] + [4]` … verir | [5, 6, 7] | *[1, 2, 3, 4] | [1, 2, 3] | səhv || Siyahılar.
`lst = [5, 8, 2]`; `max(lst)` … qaytarır | 2 | *8 | 5 | 15 || Funksiyalar.
`"x" in "box"` … verir | False | *True | 1 | səhv || in.
## sources
- Python Software Foundation — The Python Tutorial: strings and lists (docs.python.org).
- W3Schools — Python Strings; Python Lists (w3schools.com).
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 9-cu sinif.
