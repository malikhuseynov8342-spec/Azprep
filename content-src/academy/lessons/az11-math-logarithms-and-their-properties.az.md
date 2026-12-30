@title Loqarifmlər və xassələri
@level 11-ci sinif · Riyaziyyat · Üstlü və loqarifmik funksiyalar
## intro
1024 almaq üçün 2-ni hansı qüvvətə yüksəltmək lazımdır? 1 000 000 almaq üçün 10-u hansı qüvvətə yüksəltmək lazımdır? Belə suallara **loqarifmlər** cavab verir. 1614-cü ildə şotland riyaziyyatçısı Con Neper loqarifm cədvəllərini nəşr etdi və üç əsrdən çox astronomlar, dənizçilər və mühəndislər çətin vurmaları sadə toplamalara çevirmək üçün onlardan — və loqarifmik xətkeşdən — istifadə etdilər. Bu gün loqarifmlər səsin ucalığını desibellərlə, məhlulların turşuluğunu pH kimi və zəlzələlərin gücünü Rixter şkalası ilə ölçür. Bu dərsdə loqarifmin tərifini, əsas eynilikləri, hasil, qismət və qüvvət qaydalarını, yeni əsasa keçid düsturunu və loqarifmik funksiyanı öyrənəcəksən.
## objectives
- Loqarifmi təyin etmək və sadə loqarifmləri hesablamaq.
- Əsas loqarifmik eynilikdən və xüsusi qiymətlərdən istifadə etmək.
- Hasil, qismət və qüvvət qaydalarını tətbiq etmək.
- Yeni əsasa keçid düsturundan istifadə etmək.
- Loqarifmik funksiyanı və onun qrafikini təsvir etmək.
## explanation
**1. Tərif.** Müsbət b ədədinin a əsasına görə (a > 0, a ≠ 1) **loqarifmi** b-ni almaq üçün a-nın yüksəldilməli olduğu **c üstüdür**: **logₐb = c ⇔ aᶜ = b**. Nümunələr: log₂8 = 3, çünki 2³ = 8; log₃(1/9) = −2, çünki 3⁻² = 1/9; log₅√5 = 1/2. **Mənfi ədədin və ya sıfırın** loqarifmi yoxdur, çünki aᶜ həmişə müsbətdir. Loqarifmin tapılması qüvvətə yüksəltmənin tərs əməlidir.

**2. Xüsusi loqarifmlər və eyniliklər.** 10 əsaslı loqarifm **onluq loqarifmdir**, **lg b** kimi yazılır: lg 1000 = 3, lg 0,01 = −2. e əsaslı loqarifm **natural loqarifmdir**, **ln b** kimi yazılır: ln e = 1. İstənilən yolverilən əsas üçün **logₐ1 = 0** (çünki a⁰ = 1) və **logₐa = 1**. **Əsas loqarifmik eynilik**: **a^(logₐb) = b**; məsələn, 2^(log₂7) = 7 və e^(ln 5) = 5.

**3. Hasil və qismət qaydaları.** b, c > 0 üçün: **logₐ(bc) = logₐb + logₐc** — **hasilin** loqarifmi loqarifmlərin **cəminə** bərabərdir; **logₐ(b/c) = logₐb − logₐc** — **qismətin** loqarifmi **fərqə** bərabərdir. Bu qaydalar aˣ·aʸ = aˣ⁺ʸ-dən çıxır. Nümunələr: log₆4 + log₆9 = log₆36 = 2; log₂40 − log₂5 = log₂8 = 3. Qaydalar yalnız **eyni əsaslı** loqarifmlər üçün işləyir.

**4. Qüvvət qaydası.** b > 0 və istənilən həqiqi k üçün **logₐ(bᵏ) = k·logₐb**. Köklər də qüvvətdir: logₐ√b = (1/2)·logₐb, logₐ(1/b) = −logₐb. Nümunə: log₃81 = log₃(3⁴) = 4; lg √1000 = (1/2)·3 = 1,5. Əsas üçün oxşar qayda: b-nin aᵐ əsasına görə loqarifmi (1/m)·logₐb-yə bərabərdir; məsələn, log₄8 = log₂8 / 2 = 3/2. Bu qaydalarla ifadələr sadələşdirilir və tənliklər həll edilir.

**5. Yeni əsasa keçid.** Kalkulyatorlarda adətən yalnız lg və ln düymələri olur. İstənilən əsasa görə loqarifmi tapmaq üçün **keçid düsturundan** istifadə olunur: **logₐb = ln b / ln a = lg b / lg a**. Nümunə: log₂10 = lg 10 / lg 2 ≈ 1 / 0,301 ≈ 3,32. Faydalı nəticə: logₐb a-nın b əsasına görə loqarifminin tərsidir, buna görə log₂8 = 3, log₈2 isə 1/3-dür. Düstur həmçinin göstərir ki, müxtəlif əsaslı loqarifmlər yalnız sabit vuruq qədər fərqlənir.

**6. Loqarifmik funksiya.** **y = logₐx** funksiyası y = aˣ-in **tərsidir**, buna görə onun qrafiki aˣ qrafikinin **y = x** düz xəttinə nəzərən əksidir. Onun **təyin oblastı** (0; +∞), **qiymətlər çoxluğu** ℝ-dir, o, **(1; 0)** nöqtəsindən keçir, Oy oxu, x = 0, isə **şaquli asimptotdur**. a > 1 olduqda o, (yavaş) **artır**, 0 < a < 1 olduqda **azalır**. Tətbiqlər: səs səviyyəsi **L = 10·lg(I/I₀)** desibel; turşuluq **pH = −lg[H⁺]**, buna görə [H⁺] = 10⁻⁷ olan təmiz suyun pH-ı 7-dir; Rixter şkalasının hər pilləsi təxminən 10 dəfə böyük dalğa amplitudu deməkdir.
## concepts
- logₐb = c ⇔ aᶜ = b; a > 0, a ≠ 1, b > 0.
- lg = log₁₀, ln = logₑ; logₐ1 = 0, logₐa = 1.
- a^(logₐb) = b.
- log(bc) = log b + log c; log(b/c) = log b − log c.
- log bᵏ = k·log b; keçid: ln b / ln a.
- y = logₐx: aˣ-in tərsi, D = (0; +∞), (1; 0) nöqtəsi.
## terms
Loqarifm (logarithm) :: verilmiş ədədi almaq üçün əsasın yüksəldilməli olduğu üst.
Loqarifmin əsası (base of a logarithm) :: logₐb-də a > 0, a ≠ 1 ədədi.
Onluq loqarifm (common logarithm) :: 10 əsaslı loqarifm, lg kimi yazılır.
Natural loqarifm (natural logarithm) :: e əsaslı loqarifm, ln kimi yazılır.
Yeni əsasa keçid düsturu (change-of-base formula) :: logₐb = ln b / ln a.
Loqarifmik funksiya (logarithmic function) :: y = aˣ-in tərsi olan y = logₐx funksiyası.
## definitions
Loqarifm :: müsbət b ədədinin a əsasına görə (a > 0, a ≠ 1) loqarifmi aᶜ = b olan c üstüdür, logₐb = c kimi yazılır; loqarifmlər logₐ(bc) = logₐb + logₐc, logₐ(b/c) = logₐb − logₐc və logₐ(bᵏ) = k·logₐb bərabərliklərini ödəyir.
## steps
1. Şərtləri yoxla: əsas a > 0, a ≠ 1, arqument b > 0.
2. b-ni a-nın qüvvəti kimi yazmağa çalış.
3. Tərifdən istifadə et: logₐ(aᶜ) = c.
4. Eyni əsaslı loqarifmlərin cəm və fərqlərini birləşdir.
5. Qüvvət qaydası ilə üstləri önə çıxar.
6. Kalkulyator qiymətləri üçün yeni əsasa keçiddən istifadə et.
## examples
- log₂32 = **5**.
- lg 0,001 = **−3**.
- log₆4 + log₆9 = log₆36 = **2**.
- log₃81 = **4**.
- log₂10 ≈ **3,32**.
## applications
Loqarifmlərdən səs üçün desibel şkalasında, kimyada pH şkalasında, zəlzələlər üçün Rixter və moment maqnitudası şkalalarında, astronomiyada ulduzların parlaqlığında, informatikada (ikili axtarış təxminən log₂n addım tələb edir), maliyyədə (əmanətin ikiqat artma vaxtı) və üstlü tənlikləri həll etmək üçün istifadə olunur.
## formulas
$$ logₐb = c ⇔ aᶜ = b || tərif
$$ a^(logₐb) = b ;  logₐ1 = 0 ;  logₐa = 1 || əsas eyniliklər
$$ logₐ(bc) = logₐb + logₐc ;  logₐ(b/c) = logₐb − logₐc || hasil və qismət
$$ logₐ(bᵏ) = k·logₐb || qüvvət qaydası
$$ logₐb = ln b / ln a || yeni əsasa keçid
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Tərif: b-nin a əsasına görə loqarifmi c-dir, deməli a üstü c b-yə bərabərdir; a 0-dan böyük, 1 deyil; b 0-dan böyük. Xüsusi: 10 əsaslı loqarifm lg-dir; e əsaslı ln-dir; 1-in loqarifmi 0, a-nın loqarifmi 1-dir. Hasil və qismət: hasilin loqarifmi cəmdir; qismətin loqarifmi fərqdir; eyni əsas. Qüvvət: b üstü k-nın loqarifmi k vurulsun b-nin loqarifmidir; köklər qüvvət kimi; a üstü b-nin loqarifmi b-yə bərabərdir. Yeni əsasa keçid: b-nin a əsasına görə loqarifmi ln b bölü ln a-dır; və ya lg b bölü lg a; kalkulyatorlar. Funksiya: y bərabərdir x-in a əsasına görə loqarifmi; a üstü x-in tərsi; 1 və 0 nöqtəsindən keçir." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Loqarifmlər və xassələri</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Tərif</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">logₐb = c ⇔ aᶜ = b</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">a > 0, a ≠ 1</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">b > 0</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Xüsusi</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">log₁₀ = lg</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">logₑ = ln</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">logₐ1 = 0, logₐa = 1</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Hasil, qismət</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">log(bc) = log b + log c</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">log(b/c) = log b − log c</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">eyni əsas</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Qüvvət</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">log bᵏ = k·log b</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">köklər qüvvət kimi</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">a^(logₐb) = b</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Yeni əsas</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">logₐb = ln b / ln a</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">= lg b / lg a</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">kalkulyatorlar</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Funksiya</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">y = logₐx</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">aˣ-in tərsi</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">(1; 0) nöqtəsi</text></svg><figcaption>logₐb loqarifmi b-ni almaq üçün a-nın yüksəldilməli olduğu üstdür; loqarifmlər hasilləri cəmlərə, qüvvətləri isə hasillərə çevirir.</figcaption></figure>
## mistakes
- logₐ(b + c) = logₐb + logₐc yazmaq.
- Mənfi ədədin və ya sıfırın loqarifmini almaq.
- Qüvvət qaydasında k·logₐb əvəzinə (logₐb)ᵏ yazmaq.
- Müxtəlif əsaslı loqarifmləri toplamaq.
- lg (10 əsaslı) ilə ln-i (e əsaslı) qarışdırmaq.
## memorize
- logₐb = c ⇔ aᶜ = b.
- logₐ1 = 0; logₐa = 1.
- log(bc) = log b + log c.
- log bᵏ = k log b.
- logₐb = ln b / ln a.
## connections
Bu dərs **Üstlü funksiya**, **Tərs funksiyalar**, **Rasional üstlü qüvvət** və **n-ci dərəcədən kök** mövzularına əsaslanır.
## advanced
**Loqarifmik şkalalar.** Loqarifmik şkalada bərabər məsafələr bərabər nisbətlər deməkdir: 1-dən 10-a qədər addım 10-dan 100-ə qədər addımla eynidir. Buna görə loqarifmik şkalalar səs intensivliyi və ya zəlzələ enerjisi kimi çoxlu tərtib dəyişən kəmiyyətlər üçün istifadə olunur.

**Loqarifmik xətkeş nə üçün işləyirdi.** log(bc) = log b + log c olduğu üçün loqarifmik bölgülü iki xətkeşin sürüşdürülməsi uzunluqları toplayır, yəni ədədləri vurur; mühəndislər 1970-ci illərdə cib kalkulyatorları yaranana qədər loqarifmik xətkeşlərdən istifadə edirdilər.
## summary
a > 0, a ≠ 1 və b > 0 olduqda logₐb loqarifmi aᶜ = b olan c üstüdür; məsələn, log₂8 = 3 və lg 1000 = 3. Xüsusi hallar onluq loqarifm lg (10 əsaslı) və natural loqarifm ln-dir (e əsaslı), istənilən əsas üçün isə logₐ1 = 0, logₐa = 1 və a^(logₐb) = b. Loqarifmlər hasilləri cəmlərə, qismətləri fərqlərə, qüvvətləri hasillərə çevirir: logₐ(bc) = logₐb + logₐc, logₐ(b/c) = logₐb − logₐc, logₐ(bᵏ) = k·logₐb. logₐb = ln b / ln a keçid düsturu istənilən loqarifmi kalkulyatorla hesablamağa imkan verir. y = logₐx loqarifmik funksiyası aˣ-in tərsidir, x > 0 üçün təyin olunub, (1; 0)-dan keçir və desibel, pH və Rixter şkalalarının əsasını təşkil edir.
## revision
- Tərif.
- Xüsusi loqarifmlər və eyniliklər.
- Hasil və qismət qaydaları.
- Qüvvət qaydası.
- Yeni əsasa keçid.
- Loqarifmik funksiya.
## practice
log₃27-ni hesabla. :: **3, çünki 3³ = 27.**
log₂(1/16)-nı hesabla. :: **−4.**
lg 25 + lg 4-ü sadələşdir. :: **lg 100 = 2.**
5^(log₅9)-u hesabla. :: **9.**
## mcq
log₂16 nəyə bərabərdir? | 8 | *4 | 2 | 32 || Tərif.
lg 1 nəyə bərabərdir? | 1 | *0 | 10 | təyin olunmayıb || Eyniliklər.
logₐ(bc) nəyə bərabərdir? | logₐb · logₐc | *logₐb + logₐc | logₐb − logₐc | logₐ(b + c) || Hasil.
log₃9² nəyə bərabərdir? | 9 | *4 | 2 | 81 || Qüvvət.
## written
log₂24 − log₂3 + log₂4-ü hesabla. :: **log₂(24/3) + log₂4 = log₂8 + log₂4 = 3 + 2 = 5 (və ya log₂(24·4/3) = log₂32 = 5).**
Mənfi ədədin loqarifminin nə üçün olmadığını izah et. :: **logₐb = c aᶜ = b deməkdir. a > 0 olduğu üçün istənilən aᶜ qüvvəti müsbətdir, buna görə aᶜ-nin mənfi ədədə (və ya sıfra) bərabər olduğu həqiqi c yoxdur. Deməli, logₐb yalnız b > 0 üçün təyin olunub.**
## assessment
logₐb nə vaxt təyin olunub? | b istənilən ədəddirsə | *a > 0, a ≠ 1, b > 0 | yalnız a > 1 | b < 0 || Tərif.
ln e nəyə bərabərdir? | 0 | *1 | e | 10 || Natural loqarifm.
log₇49 − log₇7 nəyə bərabərdir? | 42 | *1 | 7 | 2 || Qismət.
y = logₐx qrafiki hansı nöqtədən keçir? | (0; 1) | *(1; 0) | (1; 1) | (0; 0) || Funksiya.
logₐb = ln b / ln a necə adlanır? | qüvvət qaydası | *yeni əsasa keçid düsturu | hasil qaydası | tərif || Keçid.
[H⁺] = 10⁻³ olan məhlulun pH-ı… | −3 | *3 | 7 | 10 || Tətbiqlər.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr və analizin başlanğıcı dərsliyi, 11-ci sinif.
- OpenStax — Precalculus, Sections 4.3–4.5: Logarithmic functions and properties (openstax.org).
- Encyclopaedia Britannica — Logarithm; John Napier (britannica.com).
