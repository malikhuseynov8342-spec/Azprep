@title Şərtlər: if / else
@level 7-ci sinif · İnformatika · Proqramlaşdırmanın əsasları
## intro
«Yağış yağırsa, çətir götür; əks halda günəş eynəyi tax». Belə qərarları bütün gün veririk. Proqramlar da qərar verir: oyun canlarının bitib-**bitmədiyini**, giriş səhifəsi parolun **düzgün olub-olmadığını**, termostat otağın **çox soyuq olub-olmadığını** yoxlayır. Python-da belə qərarlar **if**, **elif** və **else** ilə yazılır. Bu dərsdə şərtləri yazmağı, qiymətləri müqayisə etməyi və şərtləri məntiqi operatorlarla birləşdirməyi öyrənəcəksən.
## objectives
- Şərtin nə olduğunu izah etmək.
- Python-da if və if–else operatorlarını yazmaq.
- Bir neçə şərti yoxlamaq üçün elif işlətmək.
- Müqayisə operatorlarından istifadə etmək.
- Şərtləri and, or və not ilə birləşdirmək.
## explanation
**1. Şərt.** **Şərt** ya **True** (doğru), ya da **False** (yalan) olan ifadədir: `age >= 18`, `answer == "yes"`. Müqayisə operatorları: `==` bərabərdir, `!=` bərabər deyil, `>` böyükdür, `<` kiçikdir, `>=` böyük və ya bərabərdir, `<=` kiçik və ya bərabərdir.

**2. if.** `if temperature > 30:` — sonra növbəti sətirdə dörd boşluq **abzasla** `print("It is hot!")`. Abzaslı blok **yalnız** şərt doğru olduqda icra olunur. if sətrinin sonunda **iki nöqtəni** `:` unutma.

**3. if–else.** `else:` şərt **yalan** olduqda icra olunan ikinci budağı verir. Nümunə: `if mark >= 5:` → `print("Passed")`, `else:` → `print("Try again")`. İki budaqdan dəqiq biri icra olunur.

**4. elif.** İkidən çox hal üçün **elif** («əks halda əgər») işlədilir. Python şərtləri **yuxarıdan aşağı** yoxlayır və **ilk** doğru budağı icra edir: `if t > 30:` isti, `elif t > 20:` mülayim, `elif t > 10:` sərin, `else:` soyuq.

**5. Məntiqi operatorlar.** **and** — hər iki şərt doğru olmalıdır: `age >= 7 and age <= 17`. **or** — ən azı biri doğru olmalıdır: `day == "Saturday" or day == "Sunday"`. **not** — əksinə çevirir: `not raining`.

**6. Abzas.** Python-da **abzas** (adətən 4 boşluq) hansı sətirlərin budağa aid olduğunu göstərir. Blokdan sonra abzassız sətirlər hər halda icra olunur. Səhv abzas `IndentationError` xətasına və ya səhv nəticəyə səbəb olur.
## concepts
- Şərt: True və ya False.
- if: yalnız True olduqda icra et.
- else: False olduqda icra et.
- elif: növbəti şərti yoxla.
- and, or, not.
- İki nöqtə və abzas.
## terms
Şərt (condition) :: doğru və ya yalan olan ifadə.
Budaq (branch) :: hallardan birində icra olunan kod bloku.
Müqayisə operatoru (comparison operator) :: qiymətləri müqayisə edən ==, !=, >, < kimi işarə.
Məntiqi operator (logical operator) :: and, or, not — şərtləri birləşdirir və ya əksinə çevirir.
Abzas (indentation) :: sətrin əvvəlində bloku göstərən boşluqlar.
İç-içə şərt (nested condition) :: başqa if-in içində olan if.
## definitions
Şərtlər if / else :: proqrama nə edəcəyini seçməyə imkan verən proqramlaşdırma konstruksiyaları: if abzaslı bloku yalnız şərt doğru olduqda, else yalan olduqda başqa bloku icra edir, elif isə sonrakı şərtləri yuxarıdan aşağı yoxlayır; şərtlərdə müqayisə operatorları (==, !=, >, <, >=, <=) işlədilir, onları and, or və not ilə birləşdirmək olar, iki nöqtə və abzas isə hər budağı göstərir.
## steps
1. Proqramın nəyi yoxlamalı olduğunu müəyyən et.
2. Şərti müqayisə ilə yaz.
3. İki nöqtə ilə if şərt: yaz.
4. Budağın sətirlərini abzasla yaz.
5. Başqa hallar üçün elif və ya else əlavə et.
6. Proqramı hər budaq üçün qiymətlərlə yoxla.
## examples
- `if password == "1234":` → `print("Welcome")`.
- `if n % 2 == 0:` cüt, `else:` tək.
- `if score >= 90:` A, `elif score >= 75:` B, `else:` C.
- `if age >= 13 and age <= 19:` yeniyetmə.
- `if not logged:` → `print("Please log in")`.
## applications
Şərtlər svetoforları idarə edir, parolları və PIN kodları yoxlayır, oyunun udulub-udulmadığını müəyyən edir, spamı süzür və otaq soyuq olduqda isitməni işə salır.
## formulas
$$ if şərt: … elif şərt: … else: … || quruluş
$$ True and False = False · True or False = True || məntiq
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Şərtlər haqqında altı kart. if: kodu yalnız şərt doğru olduqda icra edir. else: şərt yalan olduqda icra olunur. elif: başqa şərti yoxlayır. Müqayisələr: bərabər, bərabər deyil, böyük, kiçik. Məntiq: and, or, not. Abzas: dörd boşluq hansı sətirlərin budağa aid olduğunu göstərir." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Şərtlər: if / else</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">if</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">şərt True</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">→ bloku icra et</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">if t > 30:</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">else</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">şərt False</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">→ başqa blok</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">else:</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">elif</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">başqa şərti</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">yoxla</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">elif t > 20:</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Müqayisə</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">==  !=</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">>  <</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">>=  <=</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Məntiq</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">and</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">or</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">not</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Abzas</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">4 boşluq</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">iki nöqtədən sonra</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">blok = budaq</text></svg><figcaption>Şərt True və ya False olur; if, elif və else hansı kod blokunun icra olunacağını seçir, abzas isə hər blokun harada başlayıb bitdiyini göstərir.</figcaption></figure>
## mistakes
- Şərtdə `==` əvəzinə `=` yazmaq.
- if, elif və ya else-dən sonra iki nöqtəni unutmaq.
- Abzas qoymamaq və ya boşluqları qarışdırmaq.
- elif şərtlərini səhv sırada yazmaq (ilk doğru şərt qalib gəlir).
- `if x > 5 and < 10` yazmaq → `if x > 5 and x < 10`.
## memorize
- == bərabər, != bərabər deyil.
- if → elif → else.
- Sonda iki nöqtə.
- 4 boşluq abzas.
- and, or, not.
## connections
Dərs **Dəyişənlər və verilənlərin tipləri** mövzusundan sonra gəlir və 6-cı sinfin **Scratch-da dəyişənlər və şərtlər** mövzusuna əsaslanır. Növbəti mövzu: **Dövrlər**.
## advanced
**Zəncirvari müqayisə.** Python-da `10 < x < 20` yazmaq olar, bu `x > 10 and x < 20` deməkdir.

**Doğruluq cədvəli.** and üçün nəticə yalnız hər ikisi True olduqda True, or üçün isə yalnız hər ikisi False olduqda False olur.
## summary
Şərt doğru və ya yalan olan ifadədir; o, müqayisə operatorları ilə qurulur: == bərabərdir, != bərabər deyil, >, <, >= və <=. Python-da `if şərt:` abzaslı bloku yalnız şərt doğru olduqda icra edir; `else:` yalan olduqda başqa bloku icra edir; `elif` sonrakı şərtləri yuxarıdan aşağı yoxlayır və yalnız ilk doğru budaq icra olunur. Şərtlər and (hər ikisi doğru), or (ən azı biri doğru) ilə birləşdirilir və not ilə əksinə çevrilir. Hər if, elif və else sətri iki nöqtə ilə bitir, abzas isə hansı sətirlərin hər budağa aid olduğunu göstərir.
## revision
- Şərt.
- if.
- if–else.
- elif.
- Məntiqi operatorlar.
- Abzas.
## practice
`7 != 7` nə verir? :: **False.**
Şərti yaz: x 1-dən 10-a qədərdir (daxil olmaqla). :: **x >= 1 and x <= 10**
t = 25 olduqda nə çıxar? `if t > 30:` hot, `elif t > 20:` warm, `else:` cold. :: **warm**
Nə çatışmır: `if age > 12` :: **İki nöqtə: if age > 12:**
## mcq
Şərtdə «bərabərdir» operatoru… | = | *== | => | != || Müqayisə.
`True or False` … verir. | False | *True | xəta | None || Or.
else budağı nə vaxt icra olunur? | həmişə | *şərt yalan olduqda | doğru olduqda | heç vaxt || İkinci budaq.
`if`, `elif`, `elif`, `else` budaqlarından eyni anda neçəsi icra oluna bilər? | hamısı | *biri | ikisi | heç biri || İlk doğru.
## written
Ədədi oxuyan və onun müsbət, mənfi və ya sıfır olduğunu çıxaran proqram yaz. :: **Məsələn: n = int(input()) ; if n > 0: print("positive") ; elif n < 0: print("negative") ; else: print("zero") — hər print ayrı abzaslı sətirdə.**
elif şərtlərinin sırasının niyə vacib olduğunu izah et. :: **Python şərtləri yuxarıdan aşağı yoxlayır və yalnız ilk doğru budağı icra edir, buna görə birinci yazılmış daha geniş şərt (məsələn, score >= 90-dan əvvəl score >= 50) sonrakı budaqlar üçün nəzərdə tutulmuş halları tutacaq.**
## assessment
Şərt həmişə… | ədəddir | *True və ya False-dur | sətirdir | dövrdür || Məntiq.
Python bloku … göstərir. | mötərizə ilə | *abzasla | nöqtəli vergüllə | dırnaqla || Boşluqlar.
`5 >= 5`… | False | *True | xəta | 0 || Böyük və ya bərabər.
`not True`… | True | *False | 1 | None || Əksinə.
Hansı sətir düzgündür? | if x = 3: | *if x == 3: | if x == 3 | if (x == 3) then || İki nöqtə və ==.
`True and False`… | True | *False | xəta | 2 || Hər ikisi lazımdır.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 7-ci sinif.
- Python Software Foundation — The Python Tutorial: if Statements.
- Python Software Foundation — Boolean operations: and, or, not.
