@title Üstlü və loqarifmik tənliklər
@level 11-ci sinif · Riyaziyyat · Üstlü və loqarifmik funksiyalar
## intro
Əmanət neçə ildən sonra ikiqat artacaq? Radioaktiv nümunə aktivliyinin 90 %-ni nə vaxt itirəcək? Bakteriya kulturası milyon hüceyrəyə çatmaq üçün nə qədər vaxt lazımdır? Bütün bu suallarda naməlum **üstdə** yerləşir və onu tapmaq üçün çox vaxt **loqarifmlərin** köməyi ilə **üstlü tənliyi** həll etmək lazımdır. Loqarifmik tənliklər isə səs səviyyəsi və ya turşuluq haqqında məsələlərdə olduğu kimi, naməlum loqarifm işarəsi altında olduqda yaranır. Bu dərsdə əsas üsulları öyrənəcəksən: eyni əsasa gətirmə, vuruqlara ayırma, əvəzetmə, loqarifmlərin tərifindən və xassələrindən istifadə, təyin oblastının yoxlanması və sadə bərabərsizliklərin həlli.
## objectives
- Sadə üstlü tənlikləri eyni əsasa gətirməklə həll etmək.
- Üstlü tənliklərdə vuruqlara ayırma və əvəzetmədən istifadə etmək.
- Loqarifmik tənlikləri loqarifmlərin tərifi və xassələri ilə həll etmək.
- Təyin oblastını yoxlamaq və kənar kökləri atmaq.
- Tətbiqi məsələləri və sadə üstlü və loqarifmik bərabərsizlikləri həll etmək.
## explanation
**1. Ən sadə üstlü tənlik.** **aˣ = b** (a > 0, a ≠ 1) tənliyinin həlli yalnız **b > 0** olduqda var və o, yeganədir: **x = logₐb**. Nümunə: 3ˣ = 7 tənliyi x = log₃7 = ln 7 / ln 3 ≈ 1,77 verir. 2ˣ = −4 tənliyinin **həlli yoxdur**, çünki 2-nin qüvvətləri həmişə müsbətdir. Yeganəlik monotonluqdan çıxır: artan və ya azalan funksiya hər qiyməti yalnız bir dəfə alır.

**2. Eyni əsasa gətirmə.** Hər iki tərəfi eyni ədədin qüvvəti kimi yazmaq mümkündürsə, **üstləri bərabərləşdir**: a^(f(x)) = a^(g(x))-dən f(x) = g(x) çıxır. Nümunələr: 2^(x+1) = 32 = 2⁵ x + 1 = 5, **x = 4** verir; 9ˣ = 27 3^(2x) = 3³ deməkdir, buna görə **x = 3/2**; (1/5)^(x−2) = 25 5^(2−x) = 5² deməkdir, buna görə **x = 0**. Üstlər ədəd qədər fərqlənəndə **ortaq vuruğu mötərizə xaricinə çıxarmaq** kömək edir: 3^(x+1) + 3ˣ = 36 3ˣ(3 + 1) = 36, 3ˣ = 9, **x = 2** verir.

**3. Əvəzetmə.** Tənlikdə aˣ və a^(2x) = (aˣ)² varsa, **t = aˣ, t > 0** qəbul et. Nümunə: 4ˣ − 3·2ˣ − 4 = 0. t = 2ˣ olduqda: t² − 3t − 4 = 0, t = 4 və ya t = −1. t = 2ˣ > 0 olduğu üçün t = −1 kökü **atılır**; 2ˣ = 4-dən **x = 2** alırıq. Əsasları eyniləşdirmək mümkün deyilsə, hər iki tərəfi **loqarifmlə**: 5ˣ = 2^(x+1) x·ln 5 = (x + 1)·ln 2 verir, buna görə x = ln 2 / (ln 5 − ln 2) ≈ 0,76.

**4. Ən sadə loqarifmik tənliklər və təyin oblastı.** **logₐx = c** tənliyinin həlli **x = aᶜ**-dir. Arqument mürəkkəb olduqda logₐ f(x) = c f(x) = aᶜ verir. Nümunə: log₂(x − 1) = 3 x − 1 = 8, **x = 9** verir. Loqarifmik tənliklərin **təyin oblastı** şərti var: hər arqument **müsbət** olmalıdır (hər əsas isə müsbət və 1-dən fərqli). Əvvəlcə təyin oblastını yazmaq və ya **hər kökü** ilkin tənlikdə **yoxlamaq** daha etibarlıdır, çünki çevirmələr **kənar köklər** verə bilər.

**5. Loqarifmlərin xassələrindən istifadə.** Eyni əsaslı loqarifmləri birləşdir. Nümunə: log₂x + log₂(x − 2) = 3. Təyin oblastı: x > 2. Onda log₂(x(x − 2)) = 3, x² − 2x = 8, x = 4 və ya x = −2; −2 təyin oblastından kənar olduğu üçün **x = 4**. **Bərabər loqarifmlər:** logₐ f(x) = logₐ g(x) f, g > 0 olmaqla f(x) = g(x) verir, məsələn, log₃(2x + 1) = log₃(x + 4) **x = 3** verir. **Əvəzetmə** də işləyir: lg²x − 3·lg x + 2 = 0 t = lg x olduqda t = 1 və ya t = 2 verir, buna görə **x = 10 və ya x = 100**.

**6. Tətbiqlər və bərabərsizliklər.** **İkiqat artma müddəti:** illik 5 % ilə əmanət 1,05ⁿ = 2 olduqda ikiqat artır, buna görə n = ln 2 / ln 1,05 ≈ **14,2 il**. **Parçalanma:** maddə hər 8 sutkada kütləsinin yarısını itirirsə, t sutkadan sonra kütlə m₀·(1/2)^(t/8)-dir; o, 4 yarımparçalanma dövründən, **32 sutkadan** sonra ilkin kütlənin 1/16-nə enir. **Bərabərsizliklər** təyin oblastını və monotonluğun istiqamətini nəzərə alaraq tənliklər kimi həll olunur: log₂x > 3 **x > 8** verir; x-in 1/2 əsasına görə loqarifmi 1-dən böyükdürsə, **0 < x < 1/2**, çünki bu funksiya azalandır.
## concepts
- aˣ = b ⇒ x = logₐb, yalnız b > 0 olduqda.
- Eyni əsas: üstləri bərabərləşdir; ortaq qüvvətləri xaricə çıxar.
- t = aˣ > 0 əvəzetməsi; müsbət olmayan t-ni at.
- logₐx = c ⇒ x = aᶜ.
- Təyin oblastı: loqarifmlərin arqumentləri müsbətdir; kökləri yoxla.
- Tətbiqlər: ikiqat artma müddəti, yarımparçalanma; bərabərsizliklər monotonluğa görə.
## terms
Üstlü tənlik (exponential equation) :: naməlumun üstdə olduğu tənlik.
Loqarifmik tənlik (logarithmic equation) :: naməlumun loqarifm işarəsi altında olduğu tənlik.
Tənliyin təyin oblastı (domain of an equation) :: tənliyin bütün hissələrinin təyin olunduğu qiymətlər çoxluğu.
Kənar kök (extraneous root) :: həll zamanı alınan, lakin ilkin tənliyi ödəməyən ədəd.
Loqarifmləmə (taking logarithms) :: tənliyin hər iki tərəfinə loqarifm tətbiq edilməsi.
İkiqat artma müddəti (doubling time) :: eksponensial artan kəmiyyətin ikiqat artması üçün lazım olan vaxt.
## definitions
Üstlü və loqarifmik tənliklər :: naməlumun üstdə və ya loqarifm işarəsi altında olduğu tənliklər; onlar qüvvətləri eyni əsasa gətirməklə, vuruqlara ayırmaqla, əvəzetmə, loqarifmləmə və loqarifmlərin xassələri ilə, hər kökün ilkin tənliyin təyin oblastına daxil olduğunu yoxlamaqla həll olunur.
## steps
1. Təyin oblastını yaz (loqarifmlər üçün: arqumentlər > 0).
2. Hər iki tərəfi eyni əsasa gətirməyə çalış.
3. Ortaq vuruq və ya t = aˣ əvəzetməsini axtar.
4. Toplananları birləşdirmək üçün loqarifmlərin xassələrindən istifadə et.
5. Alınan cəbri tənliyi həll et.
6. Kökləri yoxla və kənar kökləri at.
## examples
- 2^(x+1) = 32 ⇒ **x = 4**.
- 3^(x+1) + 3ˣ = 36 ⇒ **x = 2**.
- 4ˣ − 3·2ˣ − 4 = 0 ⇒ **x = 2**.
- log₂(x − 1) = 3 ⇒ **x = 9**.
- log₂x + log₂(x − 2) = 3 ⇒ **x = 4**.
## applications
Bu tənliklərdən əmanət və kreditlərin artma vaxtını, radiokarbon üsulu ilə qazıntıların yaşını, dərmanın orqanizmdən çıxma vaxtını, cisimlərin soyuma vaxtını, texniki məsələlərdə lazım olan pH-ı və ya səs səviyyəsini və informatikada alqoritmlərin addımlarının sayını tapmaq üçün istifadə olunur.
## formulas
$$ aˣ = b ⇒ x = logₐb (b > 0) || ən sadə tənlik
$$ a^(f(x)) = a^(g(x)) ⇒ f(x) = g(x) || eyni əsas
$$ logₐ f(x) = c ⇒ f(x) = aᶜ || ən sadə loqarifmik tənlik
$$ logₐ f(x) = logₐ g(x) ⇒ f(x) = g(x) > 0 || bərabər loqarifmlər
$$ n = ln 2 / ln(1 + r) || ikiqat artma müddəti
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Ən sadə: a üstü x b-yə bərabərdir; x b-nin a əsasına görə loqarifmidir; b 0-dan böyük olmalıdır. Eyni əsas: hər iki tərəfi a-nın qüvvəti kimi yaz; üstləri bərabərləşdir; 2 üstü x üstəgəl 1 bərabərdir 32 x bərabərdir 4 verir. Əvəzetmə: t bərabərdir a üstü x; t-yə nəzərən kvadrat tənlik; 0-dan böyük olmayan t-ni at. Loqarifmik: x-in a əsasına görə loqarifmi c-dir; x bərabərdir a üstü c; təyin oblastını yoxla. Xassələr: loqarifmlərin cəmi hasilin loqarifmidir; həll et; kənar kökləri at. Tətbiqlər: ikiqat artma vaxtı; loqarifmlə; 5 faizdə təxminən 14,2 il." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Üstlü və loqarifmik tənliklər</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Ən sadə</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">aˣ = b</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">x = logₐb</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">b > 0</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Eyni əsas</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">tərəflər qüvvət kimi</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">üstləri bərabərləşdir</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">2ˣ⁺¹ = 32 ⇒ x = 4</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Əvəzetmə</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">t = aˣ</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">t-yə görə kvadrat</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">yalnız t > 0</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Loqarifmik</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">logₐx = c</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">x = aᶜ</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">oblastı yoxla</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Xassələr</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">log b + log c = log bc</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">həll et</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">kənar kökləri at</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Tətbiqlər</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ikiqat artma vaxtı</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">loqarifmlə</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">5 %: ≈ 14,2 il</text></svg><figcaption>Üstlü tənliklər eyni əsasa gətirməklə, vuruqlara ayırmaqla və ya əvəzetmə ilə, loqarifmik tənliklər isə loqarifmin tərifi və xassələri ilə, həmişə təyin oblastını yoxlamaqla həll olunur.</figcaption></figure>
## mistakes
- Loqarifmik tənliklərin təyin oblastını unutmaq.
- t = aˣ əvəzetməsindən sonra t ≤ 0 kökünü saxlamaq.
- Əsaslar fərqli olduqda üstləri bərabərləşdirmək.
- log(b + c) = log b + log c yazmaq.
- 0 ilə 1 arasındakı əsasda bərabərsizlik işarəsini dəyişməmək.
## memorize
- aˣ = b ⇒ x = logₐb.
- Eyni əsas ⇒ bərabər üstlər.
- t = aˣ > 0.
- logₐx = c ⇒ x = aᶜ.
- Təyin oblastını həmişə yoxla.
## connections
Bu dərs **Loqarifmlər və xassələri**, **Üstlü funksiya**, **İrrasional tənliklər** və **Kvadrat bərabərsizliklər** mövzularına əsaslanır.
## advanced
**Qrafik həll.** 2ˣ = 3 − x kimi tənliyi qrafik üsulla həll etmək olar: 2ˣ-in artan qrafiki ilə azalan 3 − x düz xətti dəqiq bir nöqtədə, x = 1-də kəsişir. Monotonluq çox vaxt təxmin edilmiş kökün yeganə olduğunu isbat edir.

**Dəyişən əsaslı tənliklər.** x^(lg x) = 100 kimi tənliklərdə hər iki tərəf loqarifmlənir: lg x · lg x = 2, buna görə lg x = ±√2 və x = 10^(±√2); təyin oblastı x > 0 tələb edir.
## summary
Ən sadə üstlü tənlik aˣ = b b > 0 olduqda yeganə x = logₐb həllinə malikdir, əks halda həlli yoxdur. Daha mürəkkəb üstlü tənliklər hər iki tərəfi eyni əsasa gətirib üstləri bərabərləşdirməklə, ortaq qüvvəti xaricə çıxarmaqla, t > 0 olmaqla t = aˣ əvəzetməsi ilə və ya loqarifmləmə ilə həll olunur. Loqarifmik tənliklər logₐx = c ⇔ x = aᶜ tərifi və loqarifmlərin xassələri ilə həll edilir, sonra hər kök təyin oblastına görə yoxlanılır, çünki loqarifmlərin arqumentləri müsbət olmalıdır. Bu üsullar əmanətin ikiqat artma müddəti kimi praktik suallara cavab verir — 5 %-də təxminən 14,2 il, bərabərsizliklər isə monotonluğun istiqaməti nəzərə alınmaqla analoji həll olunur.
## revision
- Ən sadə üstlü tənlik.
- Eyni əsasa gətirmə.
- Əvəzetmə.
- Ən sadə loqarifmik tənliklər və təyin oblastı.
- Loqarifmlərin xassələrindən istifadə.
- Tətbiqlər və bərabərsizliklər.
## practice
5^(2x−1) = 125 tənliyini həll et. :: **2x − 1 = 3, x = 2.**
2^(x+2) − 2ˣ = 12 tənliyini həll et. :: **2ˣ(4 − 1) = 12, 2ˣ = 4, x = 2.**
log₃(2x + 3) = 2 tənliyini həll et. :: **2x + 3 = 9, x = 3 (və 2·3 + 3 > 0).**
lg(x + 1) + lg(x − 1) = lg 3 tənliyini həll et. :: **Təyin oblastı x > 1; x² − 1 = 3, x = ±2; cavab x = 2.**
## mcq
3ˣ = −9 tənliyinin… | bir həlli var | *həlli yoxdur | iki həlli var | sonsuz sayda həlli var || Ən sadə.
2ˣ = 64 tənliyinin həlli… | 8 | *6 | 32 | 5 || Eyni əsas.
t = aˣ əvəzetməsində nə tələb olunur? | t < 0 | *t > 0 | t = 1 | yalnız t ≠ 0 || Əvəzetmə.
log₅x = 2 nə verir? | x = 10 | *x = 25 | x = 7 | x = 32 || Loqarifmik.
## written
9ˣ − 4·3ˣ + 3 = 0 tənliyini həll et. :: **t = 3ˣ > 0 olsun: t² − 4t + 3 = 0, t = 1 və ya t = 3. 3ˣ = 1 x = 0 verir; 3ˣ = 3 x = 1 verir. Cavab: x = 0 və x = 1.**
log₂(x + 3) + log₂(x − 3) = 4 tənliyini həll et. :: **Təyin oblastı: x > 3. log₂((x + 3)(x − 3)) = 4, x² − 9 = 16, x² = 25, x = ±5. x > 3 şərtini yalnız x = 5 ödəyir, buna görə x = 5.**
## assessment
aˣ = b-nin həlli olması üçün b necə olmalıdır? | mənfi | *müsbət | sıfır | istənilən ədəd || Ən sadə.
5ˣ = 1 nə verir? | x = 1 | *x = 0 | x = 5 | x = −1 || Ən sadə.
3^(x+1) + 3ˣ = 108 nə verir? | x = 2 | *x = 3 | x = 4 | x = 1 || Vuruqlara ayırma.
log₂(x − 4) = 1 tənliyinin təyin oblastı… | x > 0 | *x > 4 | x ≥ 4 | bütün x || Təyin oblastı.
İlkin tənliyi ödəməyən kök… | ikiqat kökdür | *kənar kökdür | kompleks kökdür | böhran nöqtəsidir || Terminlər.
log₂x > 3 nə verir? | x < 8 | *x > 8 | x > 6 | 0 < x < 8 || Bərabərsizliklər.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr və analizin başlanğıcı dərsliyi, 11-ci sinif.
- OpenStax — Precalculus, Section 4.6: Exponential and logarithmic equations (openstax.org).
- Khan Academy — Solving exponential and logarithmic equations (khanacademy.org).
