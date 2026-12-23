@title Dövrlər
@level 7-ci sinif · İnformatika · Proqramlaşdırmanın əsasları
## intro
Təsəvvür et ki, `print("Hello")` əmrini min dəfə yazmalısan. Darıxdırıcıdır — halbuki kompüterlər məhz bizim yerimizə darıxdırıcı, təkrarlanan işi görmək üçün yaradılıb! **Dövr** kod blokunu dəfələrlə **təkrarlayan** konstruksiyadır. Bir qısa dövrlə proqram milyona qədər saya, sinifdəki bütün qiymətləri toplaya və ya oyun personajını divara çatana qədər hərəkət etdirə bilər. Bu dərsdə Python-un iki əsas dövrünü — **for** və **while** öyrənəcək və onlardan necə təhlükəsiz istifadə etməyi biləcəksən.
## objectives
- Dövrün nə olduğunu və nə üçün faydalı olduğunu izah etmək.
- range() ilə for dövründən istifadə etmək.
- Şərtli while dövründən istifadə etmək.
- Dövrlə cəmi hesablamaq və ya saymaq.
- Sonsuz dövrlərdən qaçmaq və break işlətmək.
## explanation
**1. Dövr nədir?** Dövr altındakı abzaslı bloku təkrarlayır. Hər təkrar **iterasiya** adlanır. if-də olduğu kimi, dövr sətri **iki nöqtə** ilə bitir, gövdəsi isə **abzasla** yazılır.

**2. for dövrü.** `for i in range(5):` → `print(i)` 0, 1, 2, 3, 4 çıxarır. `i` dəyişəni növbə ilə hər qiyməti alır. **Neçə dəfə** təkrarlamaq lazım olduğunu bildikdə və ya siyahını gəzdikdə for işlət: `for name in ["Aysel", "Murad"]:`.

**3. range().** `range(5)` 0-dan 4-ə qədər ədədlər verir (beş ədəd, son **daxil deyil**). `range(1, 11)` 1-dən 10-a qədər verir. `range(0, 20, 2)` 0, 2, 4, … 18 verir (addım 2).

**4. while dövrü.** `while şərt:` şərt doğru **olduqca** təkrarlayır. Nümunə: `x = 1`, `while x <= 100:` → `print(x)` və `x = x * 2` 1, 2, 4, … 64 çıxarır. Neçə təkrar lazım olduğunu **əvvəlcədən bilmədikdə** while işlət, məsələn, «istifadəçi düzgün parolu yazana qədər təkrarla».

**5. Cəm və sayğac.** Ədədləri toplamaq üçün: `total = 0`, `for i in range(1, 11):` → `total = total + i`; dövrdən sonra `print(total)` 55 verir. **Sayğac** hər dəfə 1 əlavə edir: `count = count + 1`.

**6. Sonsuz dövrlər və break.** while şərti heç vaxt yalan olmasa, dövr dayanmır — bu, **sonsuz dövrdür**. Dəyişəni həmişə dövrün içində dəyiş. **break** dövrü dərhal dayandırır: `if answer == "stop":` → `break`.
## concepts
- Dövr: bloku təkrarlamaq.
- for — məlum sayda.
- range(başlanğıc, son, addım), son daxil deyil.
- while — True olduqca.
- Cəm və sayğac.
- Sonsuz dövr; break.
## terms
Dövr (loop) :: kod blokunu təkrarlayan konstruksiya.
İterasiya (iteration) :: dövrün bir təkrarı.
Dövrün gövdəsi (loop body) :: təkrarlanan abzaslı sətirlər.
Sayğac (counter) :: təkrarları sayan dəyişən.
Sonsuz dövr (infinite loop) :: heç vaxt dayanmayan dövr.
break (break) :: dövrü dərhal dayandıran əmr.
## definitions
Dövrlər :: abzaslı kod blokunu təkrarlayan konstruksiyalar: for dövrü çox vaxt sonu daxil olmayan range(başlanğıc, son, addım) ilə verilən ardıcıllığın hər qiyməti üçün təkrarlanır və təkrarların sayı məlum olduqda işlədilir; while dövrü şərti doğru olduqca təkrarlanır və say məlum olmadıqda işlədilir; dövrlərdən cəm və sayğaclar üçün istifadə olunur, break dövrü dayandırır, şərti heç vaxt yalan olmayan while dövrü isə sonsuz dövrdür.
## steps
1. Nəyin təkrarlanmalı olduğunu müəyyən et.
2. Qərar ver: məlum sayda (for), yoxsa şərtə qədər (while).
3. Dövr sətrini iki nöqtə ilə yaz.
4. Gövdəni abzasla yaz.
5. while-da dəyişəni gövdənin içində dəyiş.
6. İlk və son iterasiyaları yoxla.
## examples
- `for i in range(3):` → `print("Hi")` Hi sözünü üç dəfə çıxarır.
- `for i in range(1, 6):` → `print(i * i)` 1, 4, 9, 16, 25 çıxarır.
- `n = 10`, `while n > 0:` → `n = n - 3`.
- for dövrü ilə 1-dən 100-ə qədər cəm 5050-dir.
- Düzgün cavab yazıldıqda `break` ilə `while True:`.
## applications
Dövrlər oyunları kadr-kadr canlandırır, qovluqdakı hər fotonu emal edir, hər kontakta mesaj göndərir, sensorları hər saniyə yoxlayır və elmdə qiymətlər cədvəllərini hesablayır.
## formulas
$$ for i in range(a, b): → i = a, a+1, … b−1 || for dövrü
$$ total = total + i || dövrdə cəm
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Dövrlər haqqında altı kart. for: hər qiymət üçün təkrarlayır, for i in range(5). range: range(5) 0-dan 4-ə qədər, range(1, 11) 1-dən 10-a qədər verir. while: şərt doğru olduqca təkrarlayır. Cəm: total = total + i dövrdə ədədləri toplayır. break: dövrü vaxtından əvvəl dayandırır. Təhlükə: şərt heç vaxt yalan olmasa, sonsuz dövr dayanmır." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Dövrlər</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">for</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">hər qiymət</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">üçün təkrarla</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">for i in range(5):</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">range</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">range(5) → 0…4</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">range(1, 11)</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">→ 1…10</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">while</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">şərt True</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">olduqca təkrarla</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">while x < 10:</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Cəm</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">total = 0</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">total = total + i</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">dövrdən sonra: print</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">break</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">dövrü</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">vaxtından əvvəl</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">dayandır</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Təhlükə</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sonsuz dövr</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">şərt heç vaxt</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">False olmur</text></svg><figcaption>Dövrlər kodu təkrarlayır: for məlum sayda, while isə şərt doğru olduqca; while dövrünün dayana bilməsi üçün dəyişəni dəyiş.</figcaption></figure>
## mistakes
- `range(5)`-in 5-i daxil etdiyini düşünmək (4-də bitir).
- İki nöqtəni və ya abzası unutmaq.
- while dövründə dəyişəni dəyişməmək → sonsuz dövr.
- `total = 0`-ı dövrün içində yazmaq (hər dəfə sıfırlanır).
- Nəticə dövrdən sonra bir dəfə lazım olduğu halda onu dövrün içində çıxarmaq.
## memorize
- for — məlum sayda.
- while — True olduqca.
- range-in sonu daxil deyil.
- while-da dəyişəni dəyiş.
- break dövrü dayandırır.
## connections
Dərs **Dəyişənlər və verilənlərin tipləri** və **Şərtlər: if / else** mövzularından sonra gəlir. Növbəti mövzu: **Say sistemləri: ikilik**. O, 6-cı sinfin **Scratch-da dəyişənlər və şərtlər** mövzusuna («təkrarla» və «həmişə» blokları) əsaslanır.
## advanced
**İç-içə dövrlər.** Dövrün içində dövr: `for i in range(1, 4):` → `for j in range(1, 4):` → `print(i * j)` kiçik vurma cədvəli yaradır.

**continue.** `continue` cari iterasiyanın qalan hissəsini keçir və növbətisinə keçir.
## summary
Dövr abzaslı kod blokunu təkrarlayır; hər təkrar iterasiyadır. for dövrü təkrarların sayı məlum olduqda işlədilir: `for i in range(5):` i-yə 0-dan 4-ə qədər qiymətlər verir, çünki range-in sonu daxil deyil; range(başlanğıc, son, addım) başqa ədəddən başlaya və addımlarla gedə bilər. while dövrü şərti doğru olduqca təkrarlanır və təkrarların sayı məlum olmadıqda işlədilir. Dövrlərlə cəm (`total = total + i`) və say hesablanır. Sonsuz dövrdən qaçmaq üçün while dövründə dəyişəni həmişə dəyiş, dövrü vaxtından əvvəl dayandırmaq üçün break işlət.
## revision
- Dövr nədir.
- for.
- range().
- while.
- Cəm və sayğac.
- Sonsuz dövrlər və break.
## practice
`range(2, 6)` nə verir? :: **2, 3, 4, 5.**
`for i in range(10):` neçə dəfə təkrarlanır? :: **10 dəfə.**
Nə çıxar? `x = 1`, `while x < 20:` → `x = x * 3`, sonra dövrdən sonra `print(x)`. :: **27**
x dəyişmədikdə `while x > 0:` niyə təhlükəli ola bilər? :: **x dəyişmir, şərt doğru qalır və dövr heç vaxt dayanmır.**
## mcq
`range(4)` … verir. | 1, 2, 3, 4 | *0, 1, 2, 3 | 0, 1, 2, 3, 4 | 4 || Son daxil deyil.
Hansı dövr şərt doğru olduqca təkrarlanır? | for | *while | if | range || Şərt.
Dövrü dərhal dayandıran əmr… | stop | *break | end | exit loop || Vaxtından əvvəl.
`total = 0`, sonra `for i in range(1, 4): total = total + i`. total… | 3 | *6 | 10 | 4 || 1+2+3.
## written
2-dən 20-yə qədər cüt ədədləri çıxaran for dövrü yaz. :: **for i in range(2, 21, 2): print(i) — print abzaslı sətirdə.**
for və while dövrlərindən nə vaxt istifadə edildiyini izah et. :: **for — təkrarların sayı məlum olduqda və ya ardıcıllıq gəzildikdə; while — şərt dəyişənə qədər təkrarladıqda və neçə dəfə olacağını əvvəlcədən bilmədikdə.**
## assessment
Dövrün bir təkrarı … adlanır. | budaq | *iterasiya | dəyişən | diapazon || Təkrar.
`range(1, 10, 3)` … verir. | 1, 3, 9 | *1, 4, 7 | 1, 4, 7, 10 | 3, 6, 9 || Addım.
Heç vaxt dayanmayan dövr… | for dövrüdür | *sonsuz dövrdür | iç-içə dövrdür | break-dir || Təhlükə.
Dövrün gövdəsi … olmalıdır. | dırnaqda | *abzaslı | böyük hərflərlə | bir sətirdə || Blok.
`total = 0` harada yazılmalıdır? | dövrün içində | *dövrdən əvvəl | dövrdən sonra | lazım deyil || Başlanğıc qiymət.
`for c in "abc":` … təkrarlanır. | bir dəfə | *3 dəfə | 0 dəfə | sonsuz || Hərflər.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 7-ci sinif.
- Python Software Foundation — The Python Tutorial: for Statements and range().
- Python Software Foundation — The while statement and break.
