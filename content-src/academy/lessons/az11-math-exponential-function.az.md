@title Üstlü funksiya
@level 11-ci sinif · Riyaziyyat · Üstlü və loqarifmik funksiyalar
## intro
Bir vərəqi ortadan qatla, sonra yenə və yenə: 10 qatlamadan sonra onun qalınlığı 1024 qat olur, 42 qatlamadan sonra isə (mümkün olsaydı) Aya çatardı. Hər 20 dəqiqədən bir bölünən bir bakteriya bir sutkada milyonlarla hüceyrə verir. Kəmiyyətin bərabər addımlarda eyni ədədə vurulduğu belə artım **üstlü funksiya** y = aˣ ilə təsvir olunur. Bu, mürəkkəb faizlərin, əhali artımının, radioaktiv parçalanmanın və virusların yayılmasının riyaziyyatıdır. Bu dərsdə üstlü funksiyanın tərifini, xassələrini və qrafiklərini, xüsusi e ədədini, qüvvətləri necə müqayisə etməyi və sadə üstlü bərabərsizlikləri necə həll etməyi öyrənəcəksən.
## objectives
- Üstlü funksiyanı təyin etmək və əsasa qoyulan şərtləri izah etmək.
- y = aˣ funksiyasının təyin oblastını, qiymətlər çoxluğunu və monotonluğunu təsvir etmək.
- a > 1 və 0 < a < 1 üçün y = aˣ qrafiklərini qurmaq.
- e ədədinin rolunu izah etmək.
- Qüvvətləri müqayisə etmək və sadə üstlü bərabərsizlikləri həll etmək.
## explanation
**1. Tərif.** **a > 0** və **a ≠ 1** olmaqla **y = aˣ** şəklində funksiyaya a əsaslı **üstlü funksiya** deyilir. Dəyişən **üstdədir** — y = x² kimi qüvvət funksiyalarından fərq budur. a-ya qoyulan şərtlər aˣ-in bütün həqiqi x üçün təyin olunması üçün lazımdır: a < 0 olduqda (−4)^(1/2) kimi ifadələrin həqiqi qiyməti yoxdur; a = 1 olduqda 1ˣ = 1 sadəcə sabitdir. Rasional x üçün aˣ köklər vasitəsilə (a^(m/n) = ⁿ√(aᵐ)), irrasional x üçün isə x-ə yaxınlaşan rasional r-lər üçün a^r-in limiti kimi təyin olunur.

**2. Xassələr.** İstənilən yolverilən əsas üçün: **təyin oblastı** bütün həqiqi ədədlər ℝ-dir; **qiymətlər çoxluğu** (0; +∞)-dur — **aˣ həmişə müsbətdir**; qrafik **(0; 1)** nöqtəsindən keçir, çünki a⁰ = 1; Ox oxu, **y = 0**, **üfüqi asimptotdur**. Funksiya nə cüt, nə də təkdir, sıfırları yoxdur və kəsilməzdir. Qüvvətlərin əsas qaydaları ödənir: aˣ·aʸ = aˣ⁺ʸ, aˣ/aʸ = aˣ⁻ʸ, (aˣ)ʸ = aˣʸ.

**3. İki növ qrafik.** **a > 1** olarsa, funksiya **artandır**: x → +∞ olduqda aˣ → +∞ çox sürətlə, x → −∞ olduqda isə aˣ → 0. Nümunə: 2ˣ …, 1/4, 1/2, 1, 2, 4, 8, … verir. **0 < a < 1** olarsa, funksiya **azalandır**: (1/2)ˣ …, 4, 2, 1, 1/2, 1/4, … verir. y = aˣ və y = (1/a)ˣ qrafikləri **Oy oxuna nəzərən simmetrikdir**, çünki (1/a)ˣ = a⁻ˣ. Üstlü artım nəticədə istənilən qüvvəti ötür: kifayət qədər böyük x üçün 2ˣ x¹⁰⁰-dən böyükdür.

**4. e ədədi.** Bütün əsaslar arasında ən təbiisi **e ≈ 2,718** ədədidir. Bu, qrafikə (0; 1) nöqtəsində çəkilmiş toxunanın meylinin dəqiq 1 olduğu əsasdır və **(eˣ)′ = eˣ**: artım sürəti qiymətə bərabərdir. O, həmçinin n → ∞ olduqda (1 + 1/n)ⁿ-in limiti kimi alınır və bu, onun fasiləsiz mürəkkəb faizlərdəki rolunu izah edir. İstənilən əsas üçün **(aˣ)′ = aˣ·ln a**, buna görə hər üstlü funksiya öz qiymətinə mütənasib sürətlə artır.

**5. Qüvvətlərin müqayisəsi və bərabərsizliklər.** Monotonluq eyni əsaslı qüvvətləri müqayisə etməyə imkan verir. **a > 1** üçün: aˣ¹ < aˣ² **yalnız və yalnız** x₁ < x₂ olduqda; məsələn, 3^0,7 > 3^0,5. **0 < a < 1** üçün bərabərsizlik işarəsi **dəyişir**: 0,5³ < 0,5². Bərabərsizliyi həll etmək üçün hər iki tərəfi eyni əsaslı qüvvət kimi yaz: **2ˣ > 8** 2ˣ > 2³ deməkdir, buna görə **x > 3**; **(1/3)ˣ ≤ 9** (1/3)ˣ ≤ (1/3)⁻² deməkdir və əsas 1-dən kiçik olduğu üçün **x ≥ −2**.

**6. Çevirmələr və tətbiqlər.** y = aˣ⁻ᵐ + n qrafiki aˣ qrafikinin **m vahid sağa** və **n vahid yuxarı** sürüşdürülməsidir; onun asimptotu y = n olur. Üstlü modellər: illik r % ilə P əmanəti n ildən sonra **P(1 + r/100)ⁿ** olur — məsələn, 10 % ilə 1000 manat 5 ildə 1000·1,1⁵ ≈ 1611 manata çatır. Hər saat ikiqat artan bakteriya koloniyası **N = N₀·2ᵗ** qanunu ilə artır. Belə artım əvvəlcə yavaş görünür, sonra isə partlayışa çevrilir.
## concepts
- y = aˣ, a > 0, a ≠ 1.
- D = ℝ, E = (0; +∞), (0; 1) nöqtəsi, y = 0 asimptotu.
- a > 1 artan; 0 < a < 1 azalan.
- y = aˣ və y = (1/a)ˣ: Oy-a nəzərən simmetriya.
- e ≈ 2,718: (eˣ)′ = eˣ.
- Bərabərsizliklər: a > 1 olduqda işarə qalır, 0 < a < 1 olduqda dəyişir.
## terms
Üstlü funksiya (exponential function) :: a > 0, a ≠ 1 əsaslı y = aˣ funksiyası.
Əsas (base) :: aˣ-də a ədədi.
Üst (exponent) :: aˣ-də x ədədi.
Üfüqi asimptot (horizontal asymptote) :: burada qrafikin yaxınlaşdığı y = 0 düz xətti.
e ədədi (the number e) :: üstlü funksiyaların təbii əsası olan e ≈ 2,718 sabiti.
Eksponensial artım (exponential growth) :: bərabər aralıqlarda eyni dəfə artım.
## definitions
Üstlü funksiya :: a > 0 və a ≠ 1 olmaqla bütün həqiqi x üçün təyin olunan, yalnız müsbət qiymətlər alan, (0; 1) nöqtəsindən keçən və y = 0 üfüqi asimptotuna malik y = aˣ funksiyası; o, a > 1 olduqda artan, 0 < a < 1 olduqda azalandır.
## steps
1. Əsasın a > 0, a ≠ 1 şərtlərini ödədiyini yoxla.
2. (0; 1) nöqtəsini və y = 0 asimptotunu qeyd et.
3. Qərar ver: a > 1 artan, 0 < a < 1 azalan.
4. Bir neçə nöqtə qeyd et, məsələn, x = −2, −1, 1, 2.
5. Müqayisə və bərabərsizlik üçün eyni əsasa gətir.
6. Əsasdan asılı olaraq bərabərsizlik işarəsini saxla və ya dəyiş.
## examples
- 2ˣ: (−1; 1/2), (0; 1), (1; 2), (3; 8).
- (1/2)ˣ 2ˣ-in Oy oxuna nəzərən güzgü əksidir.
- 3^0,7 > 3^0,5, lakin 0,5^0,7 < 0,5^0,5.
- 2ˣ > 8 ⇔ **x > 3**.
- 1000·1,1⁵ ≈ **1611** manat.
## applications
Üstlü funksiyalar mürəkkəb faizləri və kreditləri, bakteriya və insanların sayının artımını, radioaktiv parçalanmanı, cisimlərin soyumasını, epidemiyaların yayılmasını, suda işığın zəifləməsini və hesablama gücünün artımını (Mur qanunu) modelləşdirir.
## formulas
$$ y = aˣ (a > 0, a ≠ 1) || tərif
$$ a⁰ = 1 ;  aˣ > 0 || əsas xassələr
$$ aˣ·aʸ = aˣ⁺ʸ ;  (aˣ)ʸ = aˣʸ || qüvvətlərin xassələri
$$ a > 1: aˣ¹ < aˣ² ⇔ x₁ < x₂ || monotonluq
$$ A = P(1 + r/100)ⁿ || mürəkkəb faizlər
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Tərif: y bərabərdir a üstü x; a 0-dan böyük; a 1-ə bərabər deyil. Xassələr: təyin oblastı bütün həqiqi ədədlər; qiymətlər 0-dan böyük; 0 və 1 nöqtəsindən keçir. a 1-dən böyük: artır; çox sürətlə artır; məsələn 2 üstü x. a 0 ilə 1 arasında: azalır; 0-a yaxınlaşır; məsələn yarım üstü x. e ədədi: təxminən 2,718; e üstü x öz törəməsinə bərabərdir; təbii artım. Bərabərsizliklər: 2 üstü x 8-dən böyükdürsə, x 3-dən böyükdür; a 1-dən böyük olduqda işarə saxlanılır; a 1-dən kiçik olduqda dəyişir." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Üstlü funksiya</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Tərif</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">y = aˣ</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">a > 0</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">a ≠ 1</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Xassələr</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">D = ℝ</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">E = (0; +∞)</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">(0; 1) nöqtəsi</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">a > 1</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">artan</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">çox sürətli artım</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">y = 2ˣ</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">0 < a < 1</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">azalan</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">→ 0</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">y = (1/2)ˣ</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">e ədədi</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">e ≈ 2,718</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(eˣ)′ = eˣ</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">təbii artım</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Bərabərsizliklər</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">2ˣ > 8 ⇒ x > 3</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">a > 1: işarə qalır</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">a < 1: dəyişir</text></svg><figcaption>y = aˣ üstlü funksiyası müsbətdir, (0; 1) nöqtəsindən keçir və y = 0 asimptotuna malikdir; a > 1 olduqda artır, 0 < a < 1 olduqda azalır.</figcaption></figure>
## mistakes
- aˣ-in mənfi və ya sıfır ola biləcəyini düşünmək.
- 0 ilə 1 arasındakı əsasda işarəni dəyişməyi unutmaq.
- y = 2ˣ (üstlü) ilə y = x²-ni (qüvvət) qarışdırmaq.
- Mənfi əsasdan istifadə etmək.
- Hər qrafikin (0; 1)-dən keçdiyini unutmaq.
## memorize
- y = aˣ: a > 0, a ≠ 1.
- Həmişə müsbətdir; asimptot y = 0.
- (0; 1)-dən keçir.
- a > 1 ↑; 0 < a < 1 ↓.
- e ≈ 2,718.
## connections
Bu dərs **Rasional üstlü qüvvət**, **n-ci dərəcədən kök**, **Qrafiklərin çevrilməsi**, **Elementar funksiyaların törəmələri** və **Həndəsi silsilə** mövzularına əsaslanır.
## advanced
**Üstlü artım nə üçün belə sürətlidir.** x = 0, 1, 2, … üçün 2ˣ-in qiymətləri həndəsi silsilə təşkil edir, x² isə eyni nöqtələrdə yalnız fərqlərin ədədi qanunauyğunluğu ilə artır; buna görə a > 1 olan istənilən üstlü funksiya nəticədə istənilən çoxhədlini ötür.

**Fasiləsiz faiz hesablanması.** İllik r faiz ildə n dəfə əlavə olunarsa, bir ildən sonra məbləğ P(1 + r/n)ⁿ olur; n → ∞ olduqda bu, fasiləsiz artım düsturu P·eʳ-ə yaxınlaşır.
## summary
a > 0 və a ≠ 1 olduqda y = aˣ üstlü funksiyası bütün həqiqi x üçün təyin olunub, yalnız müsbət qiymətlər alır, (0; 1)-dən keçir və Ox oxu onun üfüqi asimptotudur. a > 1 olduqda o, artır və çox sürətlə böyüyür; 0 < a < 1 olduqda azalır və sıfıra yaxınlaşır; aˣ və (1/a)ˣ qrafikləri Oy oxuna nəzərən simmetrikdir. e ≈ 2,718 ədədi təbii əsasdır, (eˣ)′ = eˣ. Monotonluq sayəsində eyni əsaslı qüvvətlər üstlərinə görə müqayisə olunur, 2ˣ > 8 kimi bərabərsizliklər isə hər iki tərəfi eyni əsasla yazmaqla həll edilir — a > 1 olduqda işarə saxlanılır, 0 < a < 1 olduqda dəyişir. Üstlü funksiyalar mürəkkəb faizləri, əhali artımını və bir çox başqa prosesləri modelləşdirir.
## revision
- Tərif.
- Xassələr.
- İki növ qrafik.
- e ədədi.
- Qüvvətlərin müqayisəsi və bərabərsizliklər.
- Çevirmələr və tətbiqlər.
## practice
Hansı böyükdür: 5^1,2 yoxsa 5^1,3? :: **5^1,3, çünki əsas 5 > 1 və 1,3 > 1,2.**
3ˣ < 27 bərabərsizliyini həll et. :: **3ˣ < 3³, x < 3.**
(1/2)ˣ > 4 bərabərsizliyini həll et. :: **(1/2)ˣ > (1/2)⁻², əsas 1-dən kiçikdir, buna görə x < −2.**
y = 2ˣ + 3 funksiyasının qiymətlər çoxluğunu tap. :: **(3; +∞).**
## mcq
y = aˣ funksiyasının qiymətlər çoxluğu… | ℝ | *(0; +∞) | [0; +∞) | (1; +∞) || Xassələr.
İstənilən y = aˣ qrafiki hansı nöqtədən keçir? | (1; 0) | *(0; 1) | (1; 1) | (0; 0) || Xassələr.
y = (0,3)ˣ… | artandır | *azalandır | sabitdir | cütdür || Monotonluq.
2ˣ ≥ 16 nə verir? | x ≤ 4 | *x ≥ 4 | x ≥ 8 | x ≤ 8 || Bərabərsizliklər.
## written
y = 2ˣ və y = (1/2)ˣ qrafiklərini bir koordinat sistemində qur və onların əlaqəsini təsvir et. :: **Hər ikisi (0; 1)-dən keçir və y = 0 asimptotuna malikdir. y = 2ˣ artır ((1; 2), (2; 4), (−1; 1/2) nöqtələri), y = (1/2)ˣ azalır ((−1; 2), (−2; 4), (1; 1/2) nöqtələri). Qrafiklər Oy oxuna nəzərən simmetrikdir, çünki (1/2)ˣ = 2⁻ˣ.**
Şəhərdə 50 000 sakin var və əhali ildə 2 % artır. 10 ildən sonra əhalinin sayını qiymətləndir. :: **P = 50 000·1,02¹⁰ ≈ 50 000·1,219 ≈ 60 950 sakin.**
## assessment
y = aˣ-də əsas hansı şərti ödəməlidir? | a ≥ 0 | *a > 0, a ≠ 1 | a ≠ 0 | a > 1 || Tərif.
y = 3ˣ-in üfüqi asimptotu… | x = 0 | *y = 0 | y = 1 | y = 3 || Asimptot.
5ˣ və (1/5)ˣ qrafikləri nəyə nəzərən simmetrikdir? | Ox oxuna | *Oy oxuna | koordinat başlanğıcına | y = x-ə || Qrafiklər.
(eˣ)′ nəyə bərabərdir? | x·eˣ⁻¹ | *eˣ | e | 1 || e ədədi.
0,2ˣ < 0,2³ nə verir? | x < 3 | *x > 3 | x = 3 | həlli yoxdur || Bərabərsizliklər.
İllik 10 % ilə 1000 manat 2 ildən sonra nə qədər olur? | 1200 | *1210 | 1100 | 1020 || Tətbiqlər.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr və analizin başlanğıcı dərsliyi, 11-ci sinif.
- OpenStax — Precalculus, Section 4.1: Exponential functions (openstax.org).
- Khan Academy — Exponential growth and decay (khanacademy.org).
