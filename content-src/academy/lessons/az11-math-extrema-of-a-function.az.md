@title Funksiyanın ekstremumları
@level 11-ci sinif · Riyaziyyat · Törəmənin tətbiqləri
## intro
Yuxarı atılan top ən hündür nöqtəyə çatır və düşür; su anbarında suyun səviyyəsi yayın sonunda ən aşağı olur; səhmin qiymətinin zirvələri və çökəklikləri var. Funksiyanın artmağı dayandırıb azalmağa başladığı və ya əksinə olan belə “dönüş nöqtələrinə” **ekstremumlar** deyilir. Onlar ən praktik suallara cavab verir: mənfəət nə vaxt ən böyükdür, xərc nə vaxt ən kiçikdir, top nə qədər yüksəyə qalxacaq? Bu dərsdə lokal maksimum və minimum nöqtələrinin nə olduğunu, Ferma teoremini, ekstremumun birinci və ikinci əlamətlərini və funksiyanın parçada ən böyük və ən kiçik qiymətlərini necə tapmağı öyrənəcəksən.
## objectives
- Lokal maksimum və minimum nöqtələrini və onlardakı qiymətləri təyin etmək.
- Ferma teoremini ekstremumun zəruri şərti kimi ifadə etmək.
- Birinci əlamətlə böhran nöqtələrini təsnif etmək.
- Ekstremumun ikinci əlamətini tətbiq etmək.
- Funksiyanın parçada ən böyük və ən kiçik qiymətlərini tapmaq.
## explanation
**1. Maksimum və minimum nöqtələri.** x₀-a kifayət qədər yaxın olan bütün x üçün **f(x) ≤ f(x₀)** olarsa, x₀ f funksiyasının **lokal maksimum nöqtəsidir**, **f(x) ≥ f(x₀)** olarsa, **lokal minimum nöqtəsidir**. Belə nöqtələrə **ekstremum nöqtələri**, f(x₀) qiymətlərinə isə funksiyanın **maksimumu** və ya **minimumu** deyilir. “Lokal” sözü vacibdir: qiymət yalnız x₀ **yaxınlığında** ən böyük və ya ən kiçikdir, bütün təyin oblastında olmaya bilər. Funksiyanın bir neçə lokal maksimumu ola bilər, lokal minimum isə hətta lokal maksimumdan böyük ola bilər.

**2. Ferma teoremi.** **Əgər x₀ f funksiyasının ekstremum nöqtəsidirsə və f x₀-da diferensiallanandırsa, onda f′(x₀) = 0**: hamar qrafikin zirvəsində və ya çuxurunda toxunan üfüqidir. Buna görə ekstremumlar yalnız **böhran nöqtələrində** — f′ = 0 olan və ya f′ mövcud olmayan yerlərdə ola bilər (məsələn, y = |x|-in x = 0 sınıq nöqtəsində minimumu var). Lakin şərt yalnız **zəruridir, kafi deyil**: y = x³ üçün f′(0) = 0, amma x = 0 ekstremum nöqtəsi deyil — funksiya artmağa davam edir.

**3. Ekstremumun birinci əlaməti.** Tutaq ki, x₀ böhran nöqtəsidir və f orada kəsilməzdir. **x₀-dan keçərkən f′ işarəsini + -dan − -yə dəyişirsə, x₀ maksimum nöqtəsidir; − -dən + -ya dəyişirsə, minimum nöqtəsidir; işarə dəyişmirsə, ekstremum yoxdur.** İdeya sadədir: maksimumdan əvvəl funksiya artır, sonra azalır, minimumda isə əksinə. Əlamət monotonluqda olduğu kimi işarələr cədvəli ilə tətbiq olunur.

**4. Həll olunmuş nümunələr.** **f(x) = x³ − 3x** üçün: f′(x) = 3(x − 1)(x + 1), işarələr +, −, +. x = −1 nöqtəsində işarə + -dan − -yə dəyişir, buna görə **x = −1 maksimum nöqtəsidir**, f(−1) = −1 + 3 = **2**; x = 1-də − -dən + -ya dəyişir, buna görə **x = 1 minimum nöqtəsidir**, f(1) = **−2**. **f(x) = x⁴ − 2x²** üçün: f′ = 4x(x − 1)(x + 1), işarələr −, +, −, +; x = ±1-də −1 qiyməti ilə minimumlar, x = 0-da 0 qiyməti ilə maksimum.

**5. Ekstremumun ikinci əlaməti.** **f′(x₀) = 0** olarsa və ikinci törəmə mövcuddursa: **f″(x₀) < 0 ⇒ maksimum** (qrafik yuxarı qabarıqdır, “papaq” kimi), **f″(x₀) > 0 ⇒ minimum** (qrafik “kasa” kimidir). f″(x₀) = 0 olarsa, əlamət cavab vermir və birincidən istifadə etmək lazımdır. Nümunə: f(x) = x³ − 3x üçün f″(x) = 6x; f″(−1) = −6 < 0 maksimumu, f″(1) = 6 > 0 isə minimumu təsdiq edir. f″ asan hesablananda bu əlamət çox vaxt daha sürətlidir.

**6. [a; b] parçasında ən böyük və ən kiçik qiymətlər.** Veyerştrass teoreminə görə **[a; b] parçasında kəsilməz** funksiya orada **ən böyük və ən kiçik qiymətlərini** alır. Onlar parçanın daxilindəki böhran nöqtələrində **və ya uclarında** ola bilər. Alqoritm: **1)** (a; b)-də böhran nöqtələrini tap; **2)** f-i bu nöqtələrdə və a, b-də hesabla; **3)** ən böyük və ən kiçik ədədi seç. Nümunə: [0; 2] parçasında f(x) = x³ − 3x: böhran nöqtəsi x = 1 (x = −1 parçadan kənardadır); f(0) = 0, f(1) = −2, f(2) = 2. Deməli, **ən böyük qiymət 2** (x = 2-də), **ən kiçik −2** (x = 1-də).
## concepts
- Lokal maksimum: x₀ yaxınlığında f(x) ≤ f(x₀); minimum: f(x) ≥ f(x₀).
- Ferma: diferensiallanan f-in ekstremumunda f′(x₀) = 0.
- f′ = 0 zəruridir, lakin kafi deyil (y = x³).
- Birinci əlamət: + → − maks; − → + min; dəyişmirsə — ekstremum yoxdur.
- İkinci əlamət: f″ < 0 maks; f″ > 0 min.
- [a; b]-də: böhran nöqtələrində və uclarda f-i müqayisə et.
## terms
Lokal maksimum nöqtəsi (point of local maximum) :: funksiyanın qiymətinin bütün yaxın nöqtələrdəkindən kiçik olmadığı nöqtə.
Lokal minimum nöqtəsi (point of local minimum) :: funksiyanın qiymətinin bütün yaxın nöqtələrdəkindən böyük olmadığı nöqtə.
Ekstremum (extremum) :: maksimum və minimumun ümumi adı.
Zəruri şərt (necessary condition) :: ödənməli olan, lakin nəticəni təmin etməyən şərt.
İkinci törəmə əlaməti (second derivative test) :: böhran nöqtəsinin f″-in işarəsinə görə təsnifatı.
Ən böyük qiymət (largest value) :: funksiyanın verilmiş çoxluqdakı ən böyük qiyməti.
## definitions
Funksiyanın ekstremumları :: funksiyanın qiymətinin yaxın nöqtələrlə müqayisədə uyğun olaraq ən böyük və ya ən kiçik olduğu lokal maksimum və minimum nöqtələri; diferensiallanan funksiyada onlar yalnız f′(x₀) = 0 olan yerlərdə olur (Ferma teoremi) və f′-in işarə dəyişməsinə və ya f″-in işarəsinə görə müəyyən edilir.
## steps
1. Təyin oblastını və f′(x) törəməsini tap.
2. Böhran nöqtələrini tap.
3. f′-in işarələr cədvəlini qur.
4. Hər böhran nöqtəsini təsnif et: maks, min və ya heç biri.
5. Ekstremum nöqtələrində funksiyanın qiymətlərini hesabla.
6. [a; b]-də f(a) və f(b)-ni də hesabla və müqayisə et.
## examples
- f(x) = x² − 4x + 7: x = 2-də minimum, f(2) = **3**.
- f(x) = x³ − 3x: maks f(−1) = **2**, min f(1) = **−2**.
- f(x) = x³: 0-da ekstremum yoxdur.
- f(x) = x⁴ − 2x²: ±1-də min (f = −1), 0-da maks (f = 0).
- [0; 2]-də x³ − 3x: ən böyük **2**, ən kiçik **−2**.
## applications
Ekstremumlardan mərminin maksimal uçuş hündürlüyünü, avtomobilin minimal yanacaq sərfini, müəssisənin maksimal mənfəətini, qab üçün minimal materialı, kötükdən kəsilə bilən ən möhkəm tiri və təcrübədə ölçmə üçün ən yaxşı anı tapmaq üçün istifadə olunur.
## formulas
$$ x₀ yaxınlığında f(x) ≤ f(x₀) ⇒ maksimum || tərif
$$ ekstremum və f diferensiallanan ⇒ f′(x₀) = 0 || Ferma teoremi
$$ f′: + → − ⇒ maks ;  f′: − → + ⇒ min || birinci əlamət
$$ f′(x₀) = 0, f″(x₀) < 0 ⇒ maks ;  f″(x₀) > 0 ⇒ min || ikinci əlamət
$$ [a; b]-də ən böyük = f(a), f(b), f(böhran nöqtələri) arasında ən böyüyü || parça
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Ekstremum: lokal maksimum; lokal minimum; yalnız nöqtə yaxınlığında. Ferma: ekstremum nöqtəsində f ştrix 0-a bərabərdir; zəruri şərt; kafi deyil, x kubda olduğu kimi. Birinci əlamət: üstəgəldən çıxa — maksimum; çıxdan üstəgələ — minimum; işarə dəyişmirsə, ekstremum yoxdur. İkinci əlamət: f ştrix 0-a bərabərdir; f iki ştrix 0-dan kiçikdirsə, maksimum; böyükdürsə, minimum. Nümunə: x kub çıx 3x; mənfi 1-də maksimum 2-yə bərabərdir; 1-də minimum mənfi 2-yə bərabərdir. Parçada: daxildəki böhran nöqtələri; uclar; ən böyüyünü və ən kiçiyini seç." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Funksiyanın ekstremumları</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Ekstremum</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">lokal maks</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">lokal min</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">nöqtə yaxınlığında</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Ferma</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f′(x₀) = 0</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">zəruri şərt</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">kafi deyil: x³</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Birinci əlamət</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">+ → − : maks</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">− → + : min</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">dəyişmirsə: yox</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">İkinci əlamət</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f′(x₀) = 0</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f″ < 0 : maks</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">f″ > 0 : min</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Nümunə</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f = x³ − 3x</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">maks f(−1) = 2</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">min f(1) = −2</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">[a; b]-də</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">daxildə böhran</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">uclar</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">qiymətləri müqayisə et</text></svg><figcaption>Ekstremumlar böhran nöqtələri arasında axtarılır: f′ işarəsini üstəgəldən çıxa dəyişirsə, nöqtə maksimum, çıxdan üstəgələ dəyişirsə, minimumdur; parçada ucları da yoxlamaq lazımdır.</figcaption></figure>
## mistakes
- f′ = 0 olan hər nöqtənin ekstremum olduğunu düşünmək.
- f′-in mövcud olmadığı böhran nöqtələrini unutmaq.
- x₀ ekstremum nöqtəsini f(x₀) ekstremum qiyməti ilə qarışdırmaq.
- [a; b]-də ən böyük qiyməti taparkən ucları unutmaq.
- f″(x₀) = 0 olduqda ikinci əlaməti tətbiq etmək.
## memorize
- Ferma: ekstremum ⇒ f′ = 0.
- + → − : maks; − → + : min.
- f″ < 0 : maks; f″ > 0 : min.
- y = x³: f′(0) = 0, ekstremum yoxdur.
- [a; b]-də: ucları da yoxla.
## connections
Bu dərs **Funksiyanın artması və azalması**, **Elementar funksiyaların törəmələri**, **Toxunanın tənliyi** və **Parabolanın təpəsi və çevirmələr** mövzularına əsaslanır.
## advanced
**Qabarıqlıq və əyilmə nöqtələri.** f″ > 0 olan yerdə qrafik aşağı qabarıqdır (“kasa”), f″ < 0 olan yerdə yuxarı qabarıqdır (“papaq”); qabarıqlığın dəyişdiyi nöqtə əyilmə nöqtəsidir, məsələn, y = x³ üçün x = 0.

**Qlobal ekstremumlar.** İntervalda və ya bütün düz xətt üzərində funksiyanın heç ən böyük və ya ən kiçik qiyməti olmaya bilər (y = x³) və ya o, qiymətə çatmadan ona yaxınlaşa bilər; onda uclardakı limitləri də öyrənmək lazımdır.
## summary
Bütün yaxın x üçün f(x) ≤ f(x₀) olarsa, x₀ f-in lokal maksimumu, f(x) ≥ f(x₀) olarsa, lokal minimumudur; belə nöqtələrə ekstremumlar deyilir. Ferma teoreminə görə diferensiallanan funksiyanın ekstremumunda f′(x₀) = 0, buna görə ekstremumlar böhran nöqtələri arasında axtarılır, lakin y = x³ göstərdiyi kimi bu şərt kafi deyil. Birinci əlamətə görə f′-in işarəsinin + -dan − -yə dəyişməsi maksimum, − -dən + -ya dəyişməsi minimum verir; ikinci əlamətə görə f′(x₀) = 0 olduqda f″(x₀) < 0 maksimum, f″(x₀) > 0 minimum verir. Parçada kəsilməz funksiya ən böyük və ən kiçik qiymətlərini alır; onlar parçanın daxilindəki böhran nöqtələrində və uclarında f-in qiymətlərini müqayisə etməklə tapılır.
## revision
- Maksimum və minimum nöqtələri.
- Ferma teoremi.
- Ekstremumun birinci əlaməti.
- Həll olunmuş nümunələr.
- Ekstremumun ikinci əlaməti.
- [a; b] parçasında ən böyük və ən kiçik qiymətlər.
## practice
f(x) = x² − 8x + 3 funksiyasının ekstremumunu tap. :: **f′ = 2x − 8 = 0, x = 4; işarə − → +, minimum f(4) = −13.**
f(x) = 2x³ − 6x funksiyasının ekstremumlarını tap. :: **f′ = 6(x − 1)(x + 1); x = −1-də maks, f = 4; x = 1-də min, f = −4.**
f(x) = x³ − 12x üçün x = 2-də ikinci əlaməti tətbiq et. :: **f′(2) = 0, f″ = 6x, f″(2) = 12 > 0 ⇒ minimum, f(2) = −16.**
[−1; 3] parçasında f(x) = x²-nin ən böyük və ən kiçik qiymətlərini tap. :: **Böhran nöqtəsi 0: f(0) = 0; f(−1) = 1, f(3) = 9. Ən böyük 9, ən kiçik 0.**
## mcq
x₀-da f′ işarəsini + -dan − -yə dəyişirsə, x₀… | minimumdur | *maksimumdur | ekstremum deyil | asimptotdur || Birinci əlamət.
y = x³ üçün x = 0 nöqtəsi… | maksimumdur | *ekstremum deyil | minimumdur | təyin oblastından kənardır || Ferma.
f′(x₀) = 0 və f″(x₀) > 0 olarsa, x₀… | maksimumdur | *minimumdur | əyilmə nöqtəsidir | kökdür || İkinci əlamət.
[a; b]-də ən böyük qiymət harada ola bilər? | yalnız böhran nöqtələrində | *böhran nöqtələrində və ya uclarda | yalnız uclarda | yalnız x = 0-da || Parça.
## written
f(x) = x³ − 6x² + 9x + 1 funksiyasının ekstremumlarını tap. :: **f′(x) = 3x² − 12x + 9 = 3(x − 1)(x − 3). İşarələr: (−∞; 1)-də +, (1; 3)-də −, (3; +∞)-da +. x = 1-də maksimum: f(1) = 1 − 6 + 9 + 1 = 5. x = 3-də minimum: f(3) = 27 − 54 + 27 + 1 = 1.**
[−1; 4] parçasında f(x) = x³ − 3x²-nin ən böyük və ən kiçik qiymətlərini tap. :: **f′ = 3x(x − 2) = 0: x = 0 və x = 2, hər ikisi parçadadır. f(−1) = −4, f(0) = 0, f(2) = −4, f(4) = 16. Ən böyük qiymət 16 (x = 4-də), ən kiçik −4 (x = −1 və x = 2-də).**
## assessment
Ferma teoremi hansı şərti verir? | kafi | *zəruri | zəruri və kafi | heç biri || Ferma.
f′-in mövcud olmadığı nöqtə… | heç vaxt ekstremum olmur | *ekstremum ola bilər | yalnız maksimum olur | yalnız asimptot olur || Böhran nöqtələri.
f(x) = −x² + 4x-in maksimumu harada var? | x = −2 | *x = 2 | x = 4 | x = 0 || Nümunə.
f(x) = −x² + 4x-in maksimum qiyməti… | 2 | *4 | 0 | 8 || Nümunə.
f″(x₀) = 0 olduqda ikinci əlamət… | maksimum verir | *cavab vermir | minimum verir | kök verir || İkinci əlamət.
Veyerştrass teoremi hansı çoxluqda kəsilməz funksiyalar haqqındadır? | intervalda | *parçada | yalnız bütün düz xətdə | nöqtədə || Parça.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr və analizin başlanğıcı dərsliyi, 11-ci sinif.
- OpenStax — Calculus Volume 1, Sections 4.3, 4.5: Maxima and minima; the shape of a graph (openstax.org).
- Khan Academy — Relative extrema and absolute extrema (khanacademy.org).
