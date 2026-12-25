@title Funksiyalar
@level 8-ci sinif · İnformatika · Alqoritmlər və proqramlaşdırma
## intro
Sən artıq özün yazmadan bir çox funksiyadan istifadə etmisən: `print()`, `input()`, `len()`, `max()`. Onların hər biri işin bir hissəsini sadə ad arxasında gizlədir — sadəcə çağırırsan və nəticəni alırsan. Proqramçılar **öz funksiyalarını** da yaradırlar. Təsəvvür et ki, oyunda iki nöqtə arasındakı məsafəni əlli müxtəlif yerdə hesablamaq lazımdır: düsturu əlli dəfə yazmaq əvəzinə onu funksiyada **bir dəfə** yazır və lazım olanda çağırırsan. Bu dərsdə funksiyaları elan etməyi, parametrlər ötürməyi, nəticə qaytarmağı öyrənəcək və lokal dəyişənlərin nə olduğunu başa düşəcəksən.
## objectives
- Funksiyaların faydasını izah etmək.
- def ilə funksiya elan etmək.
- Parametrlərdən və arqumentlərdən istifadə etmək.
- return ilə qiymət qaytarmaq və ondan istifadə etmək.
- Lokal dəyişənləri və daxili funksiyaları başa düşmək.
## explanation
**1. Funksiyalar nəyə lazımdır?** **Funksiya** bir tapşırığı yerinə yetirən adlı kod blokudur. Funksiyalar kodu təkrarlamaq əvəzinə **təkrar istifadə etməyə**, proqramları **qısa və aydın** etməyə, böyük məsələni kiçik hissələrə bölməyə və hər hissəni ayrıca yoxlamağa imkan verir. Xəta olarsa, onu bir yerdə düzəldirik.

**2. Funksiyanın elan edilməsi.** **def** açar sözü, funksiyanın adı, mötərizələr və iki nöqtə yazılır; gövdə **girinti** ilə yazılır: `def greet():`, sonra `print("Salam!")`. Funksiyanın elan edilməsi onu işə **salmır**.

**3. Funksiyanın çağırılması.** Funksiyanı işə salmaq üçün onun adını mötərizə ilə yazırıq: `greet()`. Funksiyanı dəfələrlə çağırmaq olar. O, çağırılmazdan **əvvəl** elan edilməlidir.

**4. Parametrlər və arqumentlər.** **Parametrlər** elanda qiymət qəbul edən dəyişənlərdir: `def greet(name):` → `print("Salam,", name)`. **Arqumentlər** çağırış zamanı ötürülən konkret qiymətlərdir: `greet("Aysel")`. Funksiyanın bir neçə parametri ola bilər: `def area(a, b):`.

**5. return.** `return` nəticəni funksiyanın çağırıldığı yerə qaytarır və funksiyanı **bitirir**: `def area(a, b):` → `return a * b`. Onda `s = area(3, 4)` 12-ni saxlayır. return olmayan funksiya `None` qaytarır. Nəticə sonrakı hesablamalar üçün lazımdırsa, **return**, yalnız göstərmək üçün isə **print** işlət.

**6. Lokal dəyişənlər.** Funksiyanın içində yaradılan dəyişənlər **lokaldır**: onlar yalnız funksiya işləyərkən mövcuddur və kənardan görünmür. Daxili funksiyalar (`len`, `abs`, `round`, `max`) istifadəyə hazırdır; **modullardakı** funksiyalar isə qoşulur: `import math`, sonra `math.sqrt(16)`.
## concepts
- Funksiya: bir tapşırıq üçün adlı kod bloku.
- def ad(parametrlər): + girintili gövdə.
- Çağırış: ad(arqumentlər).
- return nəticəni qaytarır və funksiyanı bitirir.
- Lokal dəyişənlər yalnız funksiyanın içində yaşayır.
- Daxili funksiyalar və modullar (import math).
## terms
Funksiya (function) :: tapşırığı yerinə yetirən və dəfələrlə çağırıla bilən adlı kod bloku.
Parametr (parameter) :: funksiyanın elanında qiymət qəbul edən dəyişən.
Arqument (argument) :: çağırış zamanı funksiyaya ötürülən qiymət.
Qaytarılan qiymət (return value) :: funksiyanın return ilə geri göndərdiyi nəticə.
Lokal dəyişən (local variable) :: yalnız funksiyanın içində mövcud olan dəyişən.
Modul (module) :: qoşula bilən hazır funksiyalar faylı, məsələn, math.
## definitions
Funksiya :: def ilə elan edilən, parametrlər vasitəsilə giriş qiymətlərini alan, bir tapşırığı yerinə yetirən, return ilə nəticə qaytara bilən və yalnız arqumentlərlə çağırılanda işləyən adlı, təkrar istifadə olunan kod bloku; onun içində yaradılan dəyişənlər lokaldır, istifadəçinin funksiyalarından başqa Python-da daxili funksiyalar və math kimi modullar da var.
## steps
1. Funksiyanın hansı bir tapşırığı yerinə yetirdiyini müəyyənləşdir.
2. Aydın ad seç.
3. Hansı parametrlərin lazım olduğunu müəyyənləşdir.
4. def, ad, parametrlər və iki nöqtə yaz.
5. Girintili gövdəni yaz və nəticəni qaytar.
6. Funksiyanı çağır və müxtəlif arqumentlərlə yoxla.
## examples
- `def square(n): return n * n` — `square(5)` 25 verir.
- `def isEven(n): return n % 2 == 0` — `isEven(7)` False verir.
- `def average(lst): return sum(lst) / len(lst)`.
- `def maxOfTwo(a, b):` `if a > b: return a` `else: return b`.
- `import math` → `math.sqrt(81)` 9.0 verir.
## applications
Funksiyalar hər real proqramda istifadə olunur: oyunlarda (hərəkət, tullanma, xal), tətbiqlərdə (giriş, mesaj göndərmə), elmdə (düsturlar) və milyonlarla proqramçının istifadə etdiyi kitabxanalarda.
## formulas
$$ def ad(parametrlər): → gövdə → return nəticə || funksiyanın elanı
$$ nəticə = ad(arqumentlər) || funksiyanın çağırılması
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Niyə: kodun təkrar istifadəsi; daha qısa proqramlar; yoxlamaq asandır. def: def greet(name): funksiyanı elan edir; iki nöqtə və girintili gövdə. Parametrlər: funksiyanın aldığı qiymətlər; def area(a, b). return: nəticəni geri qaytarır; return a * b. Çağırış: area(3, 4) 12 verir; funksiya yalnız çağırılanda işləyir. Görünmə sahəsi: içəridəki dəyişənlər lokaldır; len, print, max kimi daxili funksiyalar." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Funksiyalar</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Niyə</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">təkrar istifadə</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">qısa proqramlar</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">asan yoxlama</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">def</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">def greet(name):</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">iki nöqtə</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">girintili gövdə</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Parametrlər</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">giriş qiymətləri</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">def area(a, b):</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">çağırışda arqumentlər</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">return</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">nəticəni qaytarır</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">return a * b</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">funksiyanı bitirir</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Çağırış</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">area(3, 4)</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">12 verir</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">çağırılanda işləyir</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Görünmə</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">lokal dəyişənlər</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">yalnız içəridə</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">daxili: len, max</text></svg><figcaption>Funksiya def ilə elan edilən adlı kod blokudur; o, parametrlər alır, return ilə nəticə qaytara bilər, yalnız çağırılanda işləyir və öz lokal dəyişənlərinə malikdir.</figcaption></figure>
## mistakes
- Funksiyanı elan edib çağırmağı unutmaq.
- Funksiyanı elan etməzdən əvvəl çağırmaq.
- Çağırışda mötərizəni unutmaq: `greet()` əvəzinə `greet`.
- Nəticə sonra lazım olanda return əvəzinə print işlətmək.
- Lokal dəyişəndən funksiyadan kənarda istifadə etməyə çalışmaq.
## memorize
- def ad(parametrlər):
- return nəticəni qaytarır.
- Çağırış: ad(arqumentlər).
- Lokal dəyişənlər içəridə qalır.
- import math → math.sqrt().
## connections
Dərs **Siyahılar və dövrlər** və **Python: ilk proqramlar** mövzularına, həmçinin 7-ci sinfin **Şərtlər: if / else** mövzusuna əsaslanır. Növbəti: **Kompüter şəbəkələrinin əsasları**.
## advanced
**Susmaya görə parametrlər.** `def greet(name="friend"):` — arqument verilməzsə, susmaya görə qiymət işlədilir.

**Rekursiya.** Funksiya özünü çağıra bilər, məsələn, faktorialı hesablamaq üçün: n! = n × (n − 1)!.
## summary
Funksiya bir tapşırığı yerinə yetirən adlı kod blokudur; o, kodu təkrar istifadə etməyə, proqramları qısaltmağa və hissələri ayrıca yoxlamağa imkan verir. Onu def, ad, mötərizədə parametrlər və iki nöqtə ilə elan edirik, ardınca girintili gövdə gəlir. Elan funksiyanı işə salmır; o, arqumentlərlə çağırılanda işləyir, məsələn, area(3, 4). return nəticəni qaytarır və funksiyanı bitirir, beləliklə nəticəni saxlamaq və ya hesablamalarda istifadə etmək olar; print isə onu yalnız göstərir. Funksiyanın içindəki dəyişənlər lokaldır. Python-da həmçinin len və max kimi daxili funksiyalar və import ilə qoşulan math kimi modullar var.
## revision
- Funksiyalar nəyə lazımdır?
- Funksiyanın elan edilməsi.
- Funksiyanın çağırılması.
- Parametrlər və arqumentlər.
- return.
- Lokal dəyişənlər.
## practice
`def f(x): return x + 10` → `f(5)` nə qaytarır? :: **15**
Parametr arqumentdən nə ilə fərqlənir? :: **Parametr elandakı dəyişəndir, arqument isə çağırış zamanı ötürülən konkret qiymətdir.**
n-in kubunu qaytaran `cube(n)` funksiyasını yaz. :: **def cube(n):**, sonra girinti ilə **return n * n * n**
return olmayan funksiya nə qaytarır? :: **None.**
## mcq
Funksiya … açar sözü ilə elan edilir. | function | *def | return | call || Elan.
Funksiyada `return` … | qiyməti çıxarır | *nəticəni qaytarır | kodu təkrarlayır | modul qoşur || Return.
`def area(a, b):` ifadəsində a və b … | arqumentlərdir | *parametrlərdir | modullardır | siyahılardır || Parametrlər.
Funksiyanın içində yaradılan dəyişən … | qlobaldır | *lokaldır | sabitdir | moduldur || Görünmə.
## written
max işlətmədən qiymətlər siyahısını alıb ən yüksək qiyməti qaytaran funksiya yaz. :: **def highest(marks):**, **best = marks[0]**, **for m in marks: if m > best: best = m**, **return best**.
Funksiyaların proqramları düzəltməyi niyə asanlaşdırdığını izah et. :: **Tapşırığın kodu bir yerdə yazılıb; xəta olarsa, onu funksiyada bir dəfə düzəldirik və bütün çağırışlar düzgün olur, təkrarlanan nüsxələri axtarmağa ehtiyac qalmır.**
## assessment
`def double(x): return x * 2` → `double(7)` bərabərdir… | 9 | *14 | 72 | 49 || Çağırış.
Funksiyanın elan edilməsi… | onu dərhal işə salır | *çağırılana qədər onu işə salmır | onu silir | onu çap edir || Elan.
`math.sqrt` işlətmək üçün əvvəlcə … yazılır. | include math | *import math | def math | return math || Modullar.
Mötərizəsiz `greet` … | funksiyanı çağırır | *funksiyanı çağırmır | həmişə SyntaxError verir | None qaytarır || Çağırış.
Hansı sətir a ilə b-nin cəmini qaytarır? | print(a + b) | *return a + b | def a + b | yalnız sum = a + b || Return.
Funksiyaların əsas üstünlüyü … | daha yavaş proqramlar | *kodun təkrar istifadəsi | daha çox dəyişən | daha uzun kod || Məqsəd.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 8-ci sinif.
- Python Software Foundation — The Python Tutorial: Defining Functions.
- W3Schools — Python Functions.
