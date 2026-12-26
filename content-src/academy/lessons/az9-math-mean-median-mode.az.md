@title Orta qiymət, median, moda
@level 9-cu sinif · Riyaziyyat · Statistika və ehtimal
## intro
Xəbərlərdə deyilir: «Şirkətdə orta maaş 2000 manatdır». Lakin doqquz işçi 800 manat, direktor isə 12 800 manat alır. «2000» vəziyyəti ədalətli təsvir edirmi? Statistika tipik qiyməti təsvir etmək üçün bir neçə üsul verir — **orta qiymət**, **median** və **moda** — və hər biri öz hekayəsini danışır. Lazım olanı seçməyi bacarmaq və bir ifrat qiymətin nəticəni necə təhrif etdiyini başa düşmək səni xəbərlərdə, reklamda və imtahan hesabatlarında yanıldıcı rəqəmlərdən qoruyur. Bu dərsdə bu göstəriciləri hesablayacaq, **variasiya genişliyini** əlavə edəcək və uyğun olanı seçməyi öyrənəcəksən.
## objectives
- Verilənlər sırasının, o cümlədən tezlik cədvəlinə görə orta qiymətini hesablamaq.
- Qiymətlərin tək və cüt sayında medianı tapmaq.
- Modanı (və ya modaları) tapmaq.
- Səpələnmə ölçüsü kimi variasiya genişliyini hesablamaq.
- Kənar qiymətlərin hər göstəriciyə təsirini izah etmək və uyğun olanı seçmək.
## explanation
**1. Orta qiymət.** **Ədədi orta** bütün qiymətlərin cəminin onların sayına nisbətidir: **x̄ = (x₁ + x₂ + … + xₙ)/n**. Qiymətlər 4, 5, 3, 5, 4, 5: cəm 26, n = 6, orta ≈ 4,33. x qiyməti f dəfə təkrarlanırsa, **çəkili** formadan istifadə et: x̄ = Σ(x · f)/Σf.

**2. Median.** Verilənləri **sıra ilə** düz. **Median** **ortadakı** qiymətdir. n tək olduqda bu, (n + 1)/2-ci yerdəki qiymətdir: 2, 3, 3, 5, 7 üçün median **3**-dür. n cüt olduqda bu, **ortadakı iki qiymətin ortasıdır**: 1, 4, 6, 9 üçün median (4 + 6)/2 = **5**. Verilənlərin yarısı mediandan böyük deyil, yarısı kiçik deyil.

**3. Moda.** **Moda** **ən çox** təkrarlanan qiymətdir. Ayaqqabı ölçüləri 37, 38, 38, 39, 40, 38: moda **38**. Sıranın **iki modası** ola bilər və ya bütün qiymətlər eyni sayda təkrarlanırsa, **heç bir modası** olmaya bilər. Moda qeyri-ədədi verilənlər, məsələn ən populyar rəng üçün yararlı olan yeganə göstəricidir.

**4. Variasiya genişliyi.** **Genişlik** = ən böyük qiymət − ən kiçik qiymət. O, verilənlərin nə qədər **səpələndiyini** göstərir: 12, 15, 18, 21 temperaturlarının genişliyi 9-dur; iki sinfin orta qiyməti eyni, genişliyi isə çox fərqli ola bilər.

**5. Kənar qiymətlər.** **Kənar qiymət** digərlərindən uzaq olan qiymətdir. Verilənlər 1, 2, 3, 4, 90: orta = 100/5 = **20**, median **3**. Orta qiymət kənar qiymətə doğru «çəkilir»; median demək olar ki, dəyişmir. Maaş hekayəsi: orta 2000, median **800** — median tipik işçini daha yaxşı təsvir edir.

**6. Göstəricinin seçilməsi.** Kənar qiymətləri olmayan simmetrik verilənlər (temperatur, boy) üçün **orta qiymətdən**; ifrat qiymətli verilənlər (maaşlar, mənzil qiymətləri) üçün **mediandan**; ən çox rast gəlinən kateqoriya (ölçülər, sevimli fənlər) üçün **modadan** istifadə et. Hər qiyməti c qədər artırsaq, orta qiymət, median və moda c qədər artır, genişlik isə dəyişmir.
## concepts
- Orta qiymət = cəm / say.
- Median = nizamlanmış sıranın ortası.
- Moda = ən çox təkrarlanan qiymət.
- Genişlik = max − min.
- Kənar qiymətlər ortanı təhrif edir, medianı yox.
- Göstəricinin seçimi verilənlərdən asılıdır.
## terms
Verilənlər sırası (data set) :: qiymətlər toplusu.
Ədədi orta (arithmetic mean) :: qiymətlərin cəminin onların sayına nisbəti.
Median (median) :: nizamlanmış sıranın ortadakı qiyməti.
Moda (mode) :: ən çox təkrarlanan qiymət.
Variasiya genişliyi (range) :: ən böyük və ən kiçik qiymətlərin fərqi.
Kənar qiymət (outlier) :: digər verilənlərdən uzaq olan qiymət.
## definitions
Mərkəzi meyil ölçüləri :: ədədi orta (qiymətlərin cəminin onların sayına nisbəti), median (nizamlanmış sıranın ortadakı qiyməti və ya ortadakı iki qiymətin ortası) və moda (ən çox təkrarlanan qiymət) verilənlər sırasının tipik qiymətini təsvir edir; variasiya genişliyi (ən böyük çıx ən kiçik qiymət) ilə birlikdə onlar sıranın mərkəzini və səpələnməsini xarakterizə edir, median isə kənar qiymətlərə davamlıdır.
## steps
1. Verilənləri artan sıra ilə yaz.
2. n-i say.
3. Orta qiymət: topla və n-ə böl.
4. Median: ortanı götür (və ya iki ortanın ortasını).
5. Moda: ən çox təkrarlanan qiyməti tap.
6. Genişlik: max-dan min-i çıx.
## examples
- 6, 8, 10: orta 8, median 8, moda yoxdur, genişlik 4.
- 5, 5, 6, 9, 10: orta 7, median 6, moda 5.
- 3, 7, 8, 12: median 7,5.
- Tezlikləri 1, 3, 1 olan 2, 3, 4 qiymətləri: orta 3.
- 4 ədədin ortası 10-dur → cəm 40.
## applications
Bu göstəricilər məktəb qiymətlərində və imtahan hesabatlarında, hava statistikasında, iqtisadiyyatda (maaşlar, qiymətlər), idmanda (orta xallar), keyfiyyətə nəzarətdə, rəy sorğularında və tibbdə istifadə olunur.
## formulas
$$ x̄ = (x₁ + x₂ + … + xₙ) / n || orta qiymət
$$ genişlik = max − min || səpələnmə
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Orta qiymət: qiymətlərin cəminin onların sayına nisbəti. Median: nizamlanmış sıranın ortadakı qiyməti; say cüt olduqda iki orta qiymətin ortası. Moda: ən çox təkrarlanan qiymət; bir neçə ola bilər və ya heç olmaya bilər. Variasiya genişliyi: ən böyük çıx ən kiçik qiymət. Nümunə: 2, 3, 3, 5, 7: orta qiymət 4, median 3, moda 3, genişlik 5. Kənar qiymətlər: bir ifrat qiymət orta qiyməti çox, medianı az dəyişir." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Orta qiymət, median, moda</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Orta qiymət</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cəm / say</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">x̄ = Σx / n</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">tarazlıq nöqtəsi</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Median</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ortadakı qiymət</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">nizamlanmış sıranın</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">cüt n: ikisinin ortası</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Moda</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ən çox təkrarlanan</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">bir neçə ola bilər</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">və ya heç biri</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Genişlik</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">max − min</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">səpələnmə</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">verilənlərin</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Nümunə</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">2, 3, 3, 5, 7</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">orta 4, median 3</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">moda 3, genişlik 5</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Kənar qiymət</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1, 2, 3, 4, 90</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">orta 20</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">median 3</text></svg><figcaption>Orta qiymət, median və moda verilənlər sırasının mərkəzini üç müxtəlif üsulla təsvir edir; variasiya genişliyi isə onun səpələnməsini göstərir.</figcaption></figure>
## mistakes
- Verilənləri nizamlamadan medianı axtarmaq.
- n cüt olduqda bir orta qiyməti götürmək.
- Modanı (ən çox təkrarlanan) ən böyük qiymətlə qarışdırmaq.
- Kənar qiymətlərin ortaya təsirini nəzərə almamaq.
- Tezlik cədvəlində səhv saya bölmək.
## memorize
- Orta: Σx / n.
- Median: nizamlamadan sonra orta.
- Moda: ən çox.
- Genişlik: max − min.
- Kənar qiymətlər → mediandan istifadə et.
## connections
Dərs **Sadə diaqram və cədvəllərin oxunması** mövzusuna əsaslanır və **Statistika və ehtimalın təkrarı** dərsində təkrarlanır.
## advanced
**Çatışmayan qiymətin tapılması.** 5 qiymətin ortası 4,4 olmalıdır; dörd qiymət 4, 5, 3, 5-dir. Beşincisi: 5 · 4,4 − 17 = 5.

**Genişlikdən o yana səpələnmə.** Standart meyil ortadan tipik məsafəni ölçür və bir kənar qiymətə genişlikdən az həssasdır.
## summary
Orta qiymət qiymətlərin cəminin onların sayına nisbətidir; tezlik cədvəlinə görə Σ(x · f)/Σf. Median nizamlanmış sıranın ortadakı qiyməti, sayı cüt olduqda isə ortadakı iki qiymətin ortasıdır. Moda ən çox təkrarlanan qiymətdir; sıranın bir neçə modası ola bilər və ya heç olmaya bilər. Genişlik — ən böyük çıx ən kiçik qiymət — səpələnməni göstərir. Kənar qiymətlər ortanı özünə tərəf çəkir, lakin medianı demək olar ki, dəyişmir, ona görə maaşlar kimi verilənlər üçün median, simmetrik verilənlər üçün orta qiymət, ən çox rast gəlinən kateqoriya üçün isə moda daha yaxşıdır.
## revision
- Orta qiymət.
- Median.
- Moda.
- Genişlik.
- Kənar qiymətlər.
- Göstəricinin seçilməsi.
## practice
4, 7, 7, 8, 9 sırasının orta qiymətini, medianını, modasını və genişliyini tap. :: **Orta 7, median 7, moda 7, genişlik 5.**
10, 2, 8, 6 sırasının medianını tap. :: **Sıra ilə 2, 6, 8, 10 → (6 + 8)/2 = 7.**
6 ədədin ortası 5-dir. Onların cəmi nədir? :: **30.**
Aralarında bir çox bahalı villa olan ev qiymətləri üçün hansı göstərici daha yaxşıdır? :: **Median.**
## mcq
3, 9, 1, 7, 5 sırasının medianı … | 9 | *5 | 3 | 25 || Əvvəlcə nizamla.
2, 4, 4, 6, 6, 6 sırasının modası … | 4 | *6 | 2 | 4,67 || Ən çox.
15, 22, 9, 30 sırasının genişliyi … | 15 | *21 | 30 | 19 || 30 − 9.
Kənar qiymət ən çox … təsir edir | mediana | *orta qiymətə | modaya | saya || Kənar qiymətlər.
## written
Qrupun qiymətləri: 3, 4, 4, 5, 5, 5, 2, 4. Orta qiyməti, medianı, modanı və genişliyi tap. :: **Cəm 32, orta 4; sıra ilə 2, 3, 4, 4, 4, 5, 5, 5 → median 4; modalar 4 və 5 (hər biri 3 dəfə); genişlik 3.**
Maaşlar: 700, 750, 800, 800, 850 və 6000 manat. Orta qiyməti və medianı hesabla və hansının daha tipik olduğunu de. :: **Orta 9900/6 = 1650, median 800; median daha tipikdir.**
## assessment
Orta qiymət … | ən çox təkrarlanan qiymətdir | *cəmin saya nisbətidir | ortadakı qiymətdir | max − min-dir || Tərif.
Nizamlanmış qiymətlərin sayı cüt olduqda median … | ortadakı böyük qiymətdir | *ortadakı iki qiymətin ortasıdır | birinci qiymətdir | modadır || Cüt n.
Sıranın … ola bilər | yalnız bir modası | *bir, bir neçə və ya heç bir modası | həmişə iki modası | medianı olmaya || Moda.
Hər qiymətə 10 əlavə etsək, genişlik … dəyişir | 10 | *0 | 20 | asılıdır || Genişlik.
Qeyri-ədədi verilənlər üçün yeganə göstərici … | orta qiymətdir | *modadır | mediandır | genişlikdir || Kateqoriyalar.
2, 4, 6, 8, x ədədlərinin ortası 6-dır; x = … | 6 | *10 | 8 | 12 || 30 − 20.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr dərsliyi, 9-cu sinif.
- DİM — Riyaziyyat üzrə 9 illik buraxılış imtahanının proqramı (dim.gov.az).
- Khan Academy — Mean, median and mode (khanacademy.org).
