@title Həndəsi silsilə
@level 9-cu sinif · Riyaziyyat · Ardıcıllıqlar
## intro
Bir bakteriya hər 20 dəqiqədən bir ikiyə bölünür. Bir saatdan sonra onların sayı 8, bir sutkadan sonra milyard milyarddan çox olur. Bankda əmanət ildə 10 % artır: 1000, 1100, 1210 manat… Burada hər ədəd addım *əlavə etməklə* deyil, vuruğa *vurmaqla* alınır. Belə ardıcıllıqlar **həndəsi silsilə** adlanır. Onlar hər yerdə artımı və azalmanı təsvir edir — əhali, faizlər, radioaktiv parçalanma, viral videolar. Bu dərsdə tərifi, n-ci hədd düsturunu və ilk n həddin cəmi düsturunu öyrənəcəksən.
## objectives
- Həndəsi silsiləni tanımaq və onun q vuruğunu tapmaq.
- bₙ = b₁qⁿ⁻¹ düsturunu tətbiq etmək.
- Verilənlərə görə b₁, q və ya n-i tapmaq.
- Orta hədd xassəsindən istifadə etmək.
- Sₙ = b₁(qⁿ − 1)/(q − 1) cəmini tapmaq.
## explanation
**1. Tərif.** **Həndəsi silsilə** sıfırdan fərqli ədədlərin elə ardıcıllığıdır ki, onun ikincidən başlayaraq hər həddi əvvəlki həddin **eyni q ədədinə hasilinə** bərabərdir: **bₙ₊₁ = bₙ · q**. q ədədi (q ≠ 0) silsilənin **vuruğudur**. Nümunələr: 2, 6, 18, 54 (q = 3); 80, 40, 20, 10 (q = 1/2); 1, −2, 4, −8 (q = −2).

**2. Vuruq.** q-nu tapmaq üçün istənilən həddi əvvəlkinə böl: **q = b₂/b₁ = b₃/b₂**. q > 1 və b₁ > 0 olarsa, silsilə **artır**, həm də çox sürətlə; 0 < q < 1 olarsa, 0-a doğru **azalır**; q < 0 olarsa, **işarələr növbələşir**; q = 1 olarsa, sabitdir. Yoxlama: 2, 4, 8, 14 həndəsi silsilə deyil (8/4 ≠ 14/8).

**3. n-ci hədd.** b₁-dən bₙ-ə çatmaq üçün q-ya düz **(n − 1)** dəfə vurmaq lazımdır: **bₙ = b₁ · qⁿ⁻¹**. Bakteriyalar: b₁ = 1, q = 2; 3 bölünmədən sonra b₄ = 2³ = 8. Əmanət: b₁ = 1000, q = 1,1; 3 ildən sonra b₄ = 1000 · 1,1³ = **1331** manat.

**4. Məchulların tapılması.** b₂ = 6 və b₄ = 54 olarsa, b₄/b₂ = q² = 9, deməli, **q = 3 və ya q = −3**, b₁ isə 2 və ya −2 — hər iki silsilə uyğundur. 3, 6, 12, … silsiləsinin hansı həddi 384-dür? 3 · 2ⁿ⁻¹ = 384 → 2ⁿ⁻¹ = 128 = 2⁷ → **n = 8**.

**5. Orta hədd xassəsi.** Müsbət həddlər üçün hər hədd (birincidən başqa) qonşularının **həndəsi ortasıdır**: **bₙ² = bₙ₋₁ · bₙ₊₁**. 3, 6, 12 üçün: 6² = 3 · 12. 4, x, 25 ədədləri x² = 100, x = ±10 olduqda silsilə təşkil edir.

**6. İlk n həddin cəmi.** q ≠ 1 olduqda: **Sₙ = b₁(qⁿ − 1)/(q − 1)**. Səbəb: S − qS = b₁ − b₁qⁿ, bütün orta həddlər ixtisar olunur. Nümunə: 3 + 6 + 12 + … (6 hədd) = 3(2⁶ − 1)/(2 − 1) = 3 · 63 = **189**. q = 1 olarsa, sadəcə Sₙ = n · b₁. Şahmat taxtası haqqında rəvayət — 1 + 2 + 4 + … + 2⁶³ = 2⁶⁴ − 1 buğda dənəsi — belə cəmlərin nə qədər nəhəng olduğunu göstərir.
## concepts
- Həndəsi silsilə: bₙ₊₁ = bₙ · q, b₁ ≠ 0, q ≠ 0.
- q = b₂/b₁.
- bₙ = b₁qⁿ⁻¹.
- q < 0: işarələr növbələşir.
- bₙ² = bₙ₋₁ · bₙ₊₁.
- Sₙ = b₁(qⁿ − 1)/(q − 1), q ≠ 1.
## terms
Həndəsi silsilə (geometric progression) :: hər həddi əvvəlkinin q-ya hasili olan ardıcıllıq.
Silsilənin vuruğu (common ratio) :: sabit q = bₙ₊₁/bₙ ədədi.
Həndəsi orta (geometric mean) :: müsbət a və b üçün √(ab).
Eksponensial artım (exponential growth) :: eyni vuruğa vurmaqla artım.
Mürəkkəb faiz (compound interest) :: hər dövr əmanətə əlavə olunan faiz.
Növbələşən ardıcıllıq (alternating sequence) :: işarələri növbələşən ardıcıllıq.
## definitions
Həndəsi silsilə :: ikincidən başlayaraq hər həddi əvvəlki həddin eyni sıfırdan fərqli q ədədinə — silsilənin vuruğuna — hasilinə bərabər olan, sıfırdan fərqli ədədlər ardıcıllığı; onun n-ci həddi bₙ = b₁qⁿ⁻¹-dir, hər orta həddin kvadratı qonşularının hasilinə bərabərdir, ilk n həddin cəmi isə q ≠ 1 olduqda Sₙ = b₁(qⁿ − 1)/(q − 1)-dir.
## steps
1. q = b₂/b₁-i tap və digər nisbətləri yoxla.
2. bₙ = b₁qⁿ⁻¹ düsturunu yaz.
3. Məlum qiymətləri yerinə qoy.
4. Qüvvətlərdən istifadə edərək həll et.
5. Cəm üçün Sₙ = b₁(qⁿ − 1)/(q − 1)-dən istifadə et.
6. q = 1 və q < 0 hallarını yoxla.
## examples
- 5, 15, 45, …: q = 3, b₅ = 5 · 81 = 405.
- 64, 32, 16, …: b₇ = 64 · (1/2)⁶ = 1.
- 2, −6, 18, …: q = −3, b₄ = −54.
- 1 + 2 + 4 + … + 512: n = 10, S = 1023.
- b₁ = 1000, q = 1,05: 2 ildən sonra 1102,5.
## applications
Həndəsi silsilələr mürəkkəb faizləri və kreditləri, əhali artımını, hüceyrə bölünməsini, xəbərlərin və virusların yayılmasını, radioaktiv parçalanmanı, səsin sönməsini və kompüter qrafikasında şəkillərin iki dəfə kiçildilməsini modelləşdirir.
## formulas
$$ bₙ = b₁ · qⁿ⁻¹ || n-ci hədd
$$ Sₙ = b₁(qⁿ − 1)/(q − 1) ,  q ≠ 1 || cəm
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Tərif: hər hədd əvvəlkinin q-ya hasilidir; b1 sıfır deyil, q sıfır deyil. Silsilənin vuruğu: q bərabərdir b2 bölünsün b1. n-ci hədd düsturu: bn bərabərdir b1 vurulsun q üstü n çıx 1. Nümunə: 3, 6, 12 və s.; q bərabərdir 2; b6 bərabərdir 96. Cəm: Sn bərabərdir b1 vurulsun q üstü n çıx 1, bölünsün q çıx 1, q bir olmadıqda. Xassə: bn-in kvadratı qonşularının hasilinə bərabərdir." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Həndəsi silsilə</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Tərif</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">bₙ₊₁ = bₙ · q</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">b₁ ≠ 0</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">q ≠ 0</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Vuruq</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">q = b₂ / b₁</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">q > 1: sürətli artım</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">q < 0: işarələr növbələşir</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">n-ci hədd</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">bₙ = b₁ · qⁿ⁻¹</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">n − 1 dəfə q</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">istənilən hədd</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Nümunə</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">3, 6, 12, …</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">q = 2</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">b₆ = 3 · 32 = 96</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Cəm</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Sₙ = b₁(qⁿ − 1)/(q − 1)</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">q ≠ 1</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">q = 1: Sₙ = nb₁</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Xassə</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">bₙ² = bₙ₋₁ · bₙ₊₁</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">həndəsi orta</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">6² = 3 · 12</text></svg><figcaption>Həndəsi silsilədə hər hədd əvvəlkinin eyni q ədədinə hasilidir; bₙ = b₁qⁿ⁻¹ və Sₙ = b₁(qⁿ − 1)/(q − 1).</figcaption></figure>
## mistakes
- qⁿ⁻¹ əvəzinə bₙ = b₁qⁿ yazmaq.
- q-nu b₁/b₂ kimi hesablamaq.
- q² məlum olduqda mənfi q-nu unutmaq.
- q = 1 olduqda cəm düsturunu tətbiq etmək.
- Ədədi (d əlavə et) və həndəsi (q-ya vur) silsiləni qarışdırmaq.
## memorize
- bₙ₊₁ = bₙ · q.
- q = b₂/b₁.
- bₙ = b₁qⁿ⁻¹.
- bₙ² = bₙ₋₁ · bₙ₊₁.
- Sₙ = b₁(qⁿ − 1)/(q − 1).
## connections
Dərs **Ədədi silsilə**, **Ədədi silsilənin cəmi** və **Natural üstlü qüvvət** mövzularına əsaslanır və **Silsilələrin təkrarı** dərsində təkrarlanır.
## advanced
**Ədədi və həndəsi.** 2, 4, 6, 8 hər dəfə 2 əlavə edir; 2, 4, 8, 16 iki dəfə artır. 30 addımdan sonra birinci 62-yə, ikinci milyarddan çoxa çatır.

**Cəmin başqa forması.** q < 1 olduqda Sₙ = b₁(1 − qⁿ)/(1 − q) yazmaq rahatdır.
## summary
Həndəsi silsilə hər həddi əvvəlkinin eyni q ≠ 0 ədədinə — q = b₂/b₁ vuruğuna — hasili olan, sıfırdan fərqli ədədlər ardıcıllığıdır. Onun n-ci həddi bₙ = b₁qⁿ⁻¹-dir. q > 1 (b₁ > 0) olduqda sürətlə artır, 0 < q < 1 olduqda sıfıra doğru azalır, q < 0 olduqda işarələr növbələşir. Müsbət həddlər üçün hər orta hədd qonşularının həndəsi ortasıdır: bₙ² = bₙ₋₁bₙ₊₁. İlk n həddin cəmi q ≠ 1 olduqda Sₙ = b₁(qⁿ − 1)/(q − 1), q = 1 olduqda Sₙ = nb₁-dir.
## revision
- Tərif.
- Vuruq.
- n-ci hədd.
- Məchulların tapılması.
- Orta hədd xassəsi.
- İlk n həddin cəmi.
## practice
2, 6, 18, … üçün q və b₆-nı tap. :: **q = 3, b₆ = 2 · 243 = 486.**
b₁ = 81, q = 1/3. b₅-i tap. :: **81 · 1/81 = 1.**
2, x, 18 müsbət həddli həndəsi silsilədirsə, x-i tap. :: **x² = 36 → x = 6.**
1 + 3 + 9 + … (5 hədd) cəmini tap. :: **(3⁵ − 1)/2 = 242/2 = 121.**
## mcq
48, 24, 12, … silsiləsinin vuruğu … | 2 | *1/2 | −24 | 24 || q = b₂/b₁.
b₁ = 3, q = 2; b₅ = … | 30 | *48 | 96 | 24 || 3 · 2⁴.
Hansı ardıcıllıq həndəsi silsilədir? | 1, 3, 5, 7 | *1, 3, 9, 27 | 1, 4, 9, 16 | 2, 4, 6, 8 || Bərabər nisbətlər.
1 + 2 + 4 + 8 + 16 = … | 32 | *31 | 30 | 16 || 2⁵ − 1.
## written
Həndəsi silsilədə b₁ = 5 və b₄ = 40-dır. q-nu və ilk 6 həddin cəmini tap. :: **q³ = 8 → q = 2; S₆ = 5(64 − 1) = 315.**
2000 manatlıq əmanət ildə 10 % artır. 3 ildən sonra nə qədər olacaq? :: **2000 · 1,1³ = 2662 manat.**
## assessment
bₙ = b₁qⁿ⁻¹-də q … | birinci hədddir | *silsilənin vuruğudur | fərqdir | həddlərin sayıdır || İşarələr.
q < 0 olarsa, həddlər … | hamısı artır | *işarəcə növbələşir | bərabərdir | sıfırdır || İşarə.
b₂ = 4, b₄ = 36 (həddlər müsbətdir); b₃ = … | 20 | *12 | 18 | 9 || Həndəsi orta.
2, 6, 18, 54 üçün q = … | 4 | *3 | 2 | 12 || Vuruq.
q = 1 olduqda Sₙ cəmi … | 0 | *n · b₁ | b₁ | təyin olunmayıb || Xüsusi hal.
1, 2, 4, … silsiləsinin hansı həddi 64-dür? | 6 | *7 | 8 | 32 || 2ⁿ⁻¹ = 64.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr dərsliyi, 9-cu sinif.
- DİM — Riyaziyyat üzrə 9 illik buraxılış imtahanının proqramı (dim.gov.az).
- Khan Academy — Geometric sequences (khanacademy.org).
