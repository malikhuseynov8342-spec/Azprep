@title Dəyişənlər və verilənlərin tipləri
@level 7-ci sinif · İnformatika · Proqramlaşdırmanın əsasları
## intro
Oyun sənin xalını, mağaza tətbiqi hər malın qiymətini, çat isə adını yadda saxlayır. Bütün proqramlar işləyərkən **məlumatı saxlamalıdır**. Bunun üçün **dəyişənlər** — kompüter yaddaşındakı adlı yerlər xidmət edir. Hər qiymətin bir **verilən tipi** var: ədəd, mətn və ya «hə/yox» cavabı. Bu dərsdə **Python** dilində dəyişənlər yaratmağı, düzgün verilən tipini seçməyi və tipləri çevirməyi öyrənəcəksən.
## objectives
- Dəyişənin nə olduğunu izah etmək.
- Mənimsətmə operatoru ilə dəyişənlər yaratmaq və dəyişmək.
- Əsas verilən tiplərini adlandırmaq: int, float, str, bool.
- İstifadəçinin daxil etdiyini oxumaq və onu ədədə çevirmək.
- Dəyişənlər üçün yaxşı adlar seçmək.
## explanation
**1. Dəyişən nədir?** **Dəyişən** yaddaşda qiymət saxlayan adlı xanadır. Qiymət proqram işləyərkən **dəyişə** bilər. Python-da dəyişən **mənimsətmə** ilə yaradılır: `age = 13`. Burada `=` işarəsi «bərabərdir» deyil, «qiyməti xanaya qoy» deməkdir.

**2. Qiyməti dəyişmək.** `score = 0`, sonra `score = score + 1` — indi score 1-ə bərabərdir. Köhnə qiymət yenisi ilə əvəz olunur. `print(score)` qiyməti ekrana çıxarır.

**3. Ədədlər: int və float.** **int** (tam) tam ədədləri saxlayır: `apples = 5`, `t = -3`. **float** kəsr ədədləri saxlayır: `price = 2.5`, `pi = 3.14`. Diqqət: Python-da vergül deyil, **nöqtə** yazılır: `2.5`. Hesab: `+ - * /`; `/` həmişə float verir (`7 / 2` — `3.5`), `//` tam hissəni (`7 // 2` — `3`), `%` isə qalığı (`7 % 2` — `1`) verir.

**4. Mətn: str.** **Sətir** (str) dırnaq içində mətndir: `name = "Aysel"`. Sətirləri `+` ilə birləşdirmək olar: `"Hello, " + name`. Ehtiyatlı ol: `"13"` ədəd deyil, mətndir, `"2" + "3"` isə `"23"` verir!

**5. Məntiq: bool.** **Məntiqi tipin** (bool) yalnız iki qiyməti var: `True` və ya `False`. Müqayisələr məntiqi qiymət verir: `5 > 3` — `True`, age 13 olduqda `age == 10` — `False`. (`==` bərabərliyi yoxlayır.)

**6. Daxiletmə və çevirmə.** `input()` həmişə **sətir** qaytarır. Hesablama üçün çevir: `age = int(input("Your age: "))`. Başqa çevirmələr: `float("2.5")`, `str(13)`. `type(x)` funksiyası x-in tipini göstərir.
## concepts
- Dəyişən: yaddaşda adlı xana.
- Mənimsətmə: ad = qiymət.
- int — tam; float — kəsr.
- str — dırnaqda mətn.
- bool — True və ya False.
- input() sətir verir; int() ilə çevir.
## terms
Dəyişən (variable) :: yaddaşda qiymət saxlayan adlı yer.
Mənimsətmə (assignment) :: = ilə dəyişənə qiymət vermək.
Verilən tipi (data type) :: qiymətin növü: ədəd, mətn, məntiqi.
Tam ədəd (integer) :: kəsr hissəsi olmayan ədəd.
Sətir (string) :: dırnaq içində simvollar ardıcıllığı.
Məntiqi tip (Boolean) :: yalnız iki qiyməti — True və False olan tip.
## definitions
Dəyişənlər və verilənlərin tipləri :: dəyişən qiyməti mənimsətmə operatoru (=) ilə verilən və proqram işləyərkən dəyişə bilən, yaddaşda adlı yerdir; hər qiymətin verilən tipi var — tam ədədlər üçün int, kəsr ədədlər üçün float, dırnaqda mətn üçün str və True və ya False üçün bool — qiymətləri isə int(), float() və str() ilə bir tipdən digərinə çevirmək olar; bu, input() həmişə sətir qaytardığı üçün lazımdır.
## steps
1. Proqramın hansı məlumatı yadda saxlamalı olduğunu müəyyən et.
2. Aydın ad seç (score, price, name).
3. Verilən tipini seç.
4. = ilə başlanğıc qiymət ver.
5. Lazım olsa, daxil edilən verilənləri ədədə çevir.
6. Qiyməti print() ilə yoxla.
## examples
- `name = "Leyla"`
- `age = 13`
- `height = 1.58`
- `student = True`
- `age = age + 1` 14 verir.
## applications
Dəyişənlər hər tətbiqdə var: bəyənmələrin sayı, oyundakı səviyyə, hava proqnozunda temperatur, alış-veriş səbətində məbləğ. Düzgün tip, məsələn, ədədlər əvəzinə mətnləri toplamaq kimi səhvlərdən qaçmağa kömək edir.
## formulas
$$ ad = qiymət || mənimsətmə
$$ int(input()) → ədəd || ədədin daxil edilməsi
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Dəyişənlər və verilənlərin tipləri haqqında altı kart. Dəyişən: yaddaşda adlı xana, qiyməti dəyişə bilər. Tam int: tam ədədlər, age = 13. Float: kəsr ədədlər, price = 2.5. Sətir str: dırnaq içində mətn, name = "Aysel". Məntiqi bool: True və ya False. Daxiletmə və çevirmə: int(input()), type() tipi göstərir." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Dəyişənlər və verilənlərin tipləri</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Dəyişən</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">yaddaşda</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">adlı xana</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">qiyməti dəyişir</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">int</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">tam ədədlər</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">age = 13</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">−5, 0, 100</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">float</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">kəsr ədədlər</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">price = 2.5</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">3.14</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">str</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">dırnaqda mətn</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">name = "Aysel"</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">"13" mətndir</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">bool</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">True</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">və ya False</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">ok = True</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Çevirmə</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">int("13") → 13</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">str(13) → "13"</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">type(x)</text></svg><figcaption>Dəyişən qiyməti ad altında saxlayır; verilənin tipi — int, float, str və ya bool — qiymətlə nə etmək olacağını müəyyən edir.</figcaption></figure>
## mistakes
- Mətnin ətrafında dırnağı unutmaq: `name = Aysel` → `name = "Aysel"`.
- int() olmadan input() ilə hesablamaq: `"5" + "3"` → `"53"`.
- Kəsrdə vergül yazmaq: `2,5` → `2.5`.
- `=` (mənimsətmə) ilə `==` (müqayisə) qarışdırmaq.
- Adı rəqəmlə başlamaq və ya boşluq qoymaq: `2score`, `my score`.
## memorize
- Dəyişən — adlı xana.
- int, float, str, bool.
- = qiyməti qoyur.
- == müqayisə edir.
- input() həmişə sətirdir.
## connections
Dərs 6-cı sinfin **Scratch-da dəyişənlər və şərtlər** və **Elektron cədvəllər: xanalar və düsturlar** mövzularına əsaslanır. Növbəti mövzular: **Şərtlər: if / else**, **Dövrlər** və **Say sistemləri: ikilik**.
## advanced
**Adlandırma qaydaları.** Adlarda hərflər, rəqəmlər və alt xətt ola bilər, adlar rəqəmlə başlaya bilməz və böyük-kiçik hərfə həssasdır: `Age` və `age` fərqli dəyişənlərdir.

**Yaddaş.** Hər qiymət yaddaşda ikilik kod — sıfırlar və birlər kimi saxlanılır; bu barədə **Say sistemləri: ikilik** mövzusunda öyrənəcəksən.
## summary
Dəyişən qiymət saxlayan yaddaşda adlı xanadır; Python-da o, məsələn, `age = 13` kimi mənimsətmə ilə yaradılır və qiyməti `score = score + 1` kimi dəyişə bilər. Hər qiymətin verilən tipi var: tam ədədlər üçün int, nöqtə ilə yazılan kəsr ədədlər üçün float, dırnaqda mətn üçün str və True və ya False üçün bool. `=` operatoru mənimsədir, `==` isə müqayisə edir. `input()` həmişə sətir qaytardığı üçün hesablamadan əvvəl onu `int()` və ya `float()` ilə çevir, tipi yoxlamaq üçün `type()` işlət.
## revision
- Dəyişən nədir.
- Qiyməti dəyişmək.
- int və float.
- str.
- bool.
- Daxiletmə və çevirmə.
## practice
`3.0` hansı tipdir? :: **float.**
`"4" + "4"` nə verir? :: **"44" — birləşmiş mətn.**
`17 % 5` neçədir? :: **2 — qalıq.**
Düzəlt: `age = input("Age: ") + 1` :: **age = int(input("Age: ")) + 1**
## mcq
Hansı qiymət sətirdir? | 13 | *"13" | 13.0 | True || Dırnaq.
`True` qiymətinin tipi… | int | *bool | str | float || Məntiq.
`x = 5` və `x = x * 2`-dən sonra x… | 5 | *10 | 52 | 7 || Mənimsətmə.
`7 // 2` … verir. | 3.5 | *3 | 1 | 4 || Tam hissə.
## written
Python-da = və == arasındakı fərqi izah et. :: **= dəyişənə qiymət mənimsədir (qiyməti xanaya qoyur); == iki qiyməti müqayisə edir və True və ya False verir.**
İstifadəçidən adını və yaşını soruşan və gələn il neçə yaşı olacağını çıxaran qısa proqram yaz. :: **Məsələn: name = input("Name: ") ; age = int(input("Age: ")) ; print(name, "will be", age + 1)**
## assessment
Dəyişən… | sabit ədəddir | *yaddaşda adlı yerdir | dövr növüdür | ekrandır || Xana.
Hansı ada icazə VERİLMİR? | score | *2score | total | x1 || Əvvəldə rəqəm.
`input()` həmişə … qaytarır. | int | *sətir | float | bool || Çevirmə.
`2.5` qiymətinin tipi… | int | *float | str | bool || Kəsr.
`5 > 8`… | True | *False | 3 | səhv || Müqayisə.
`str(25)` … verir. | 25 | *"25" | 2.5 | True || Mətn.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 7-ci sinif.
- Python Software Foundation — The Python Tutorial: An informal introduction.
- Python Software Foundation — Built-in types.
