@title Funksiyanın tədqiqi və qrafikin qurulması
@level 11-ci sinif · Riyaziyyat · Törəmənin tətbiqləri
## intro
Kompüter istənilən qrafiki bir saniyəyə qurar — lakin yalnız sənin seçdiyin pəncərədə və asimptotu, kiçik çuxuru və ya əyrinin əyilməsini dəyişdiyi nöqtəni gizlədə bilər. Funksiyanı **tədqiq edən** riyaziyyatçı bir nöqtə də çəkmədən onun formasını bilir: harada təyin olunub, oxları harada kəsir, harada artıb-azalır, harada dönür və necə əyilir. Bu tam tədqiqat fəsildəki hər şeyi — limitləri, törəmələri, ekstremumları birləşdirir. Bu dərsdə funksiyanın tədqiqinin ümumi planını, şaquli, üfüqi və maili asimptotların necə tapıldığını, ikinci törəmənin qabarıqlığı və əyilmə nöqtələrini necə göstərdiyini öyrənəcək və addım-addım iki qrafik quracaqsan.
## objectives
- Funksiyanın tədqiqinin ümumi planına əməl etmək.
- Təyin oblastını, simmetriyanı və qrafikin oxlarla kəsişmə nöqtələrini tapmaq.
- Şaquli, üfüqi və maili asimptotları tapmaq.
- Monotonluq və ekstremumlar üçün f′-dən, qabarıqlıq və əyilmə nöqtələri üçün f″-dən istifadə etmək.
- Nəticələri cədvəldə toplamaq və qrafiki qurmaq.
## explanation
**1. Plan.** y = f(x) funksiyasının tam tədqiqi adətən bu addımlardan ibarətdir: **1)** təyin oblastı; **2)** cüt, tək və ya dövri olması; **3)** oxlarla kəsişmə nöqtələri; **4)** asimptotlar və təyin oblastının uclarında davranış; **5)** birinci törəmə: artma və azalma aralıqları, ekstremumlar; **6)** ikinci törəmə: qabarıqlıq və əyilmə nöqtələri; **7)** **ümumi cədvəl** və qrafikin **eskizi**. Hər funksiya üçün hər addım lazım deyil, lakin plan mühüm xüsusiyyətləri buraxmamağa kömək edir.

**2. Təyin oblastı, simmetriya və oxlarla kəsişmə.** **Təyin oblastı** qrafikin harada mövcud olduğunu göstərir; xaric edilmiş nöqtələr çox vaxt asimptot verir. f(−x) = f(x) olarsa, funksiya **cütdür** və qrafiki Oy oxuna nəzərən simmetrikdir; f(−x) = −f(x) olarsa, **təkdir** və koordinat başlanğıcına nəzərən simmetrikdir — onda x ≥ 0-ı tədqiq etmək kifayətdir. **Dövri** funksiya təkrarlanır. **Oy ilə kəsişmə nöqtəsi** 0 təyin oblastına daxildirsə, f(0)-dır; **Ox ilə kəsişmə nöqtələri** f(x) = 0 tənliyinin kökləridir. Bu nöqtələr və onların arasında f-in işarələri qrafikin Ox oxundan yuxarıda və ya aşağıda olduğunu artıq göstərir.

**3. Asimptotlar.** **Şaquli asimptot** x = a, x → a olduqda f(x) → ±∞ olan yerdə, adətən məxrəcin 0 olduğu nöqtələrdə yaranır. lim (x→±∞) f(x) = b olarsa, **üfüqi asimptot** y = b mövcuddur. **k = lim (x→∞) f(x)/x** və **b = lim (x→∞) (f(x) − kx)** sonludursa və k ≠ 0 olarsa, **maili asimptot** y = kx + b mövcuddur. Məsələn, f(x) = x + 1/x funksiyasının şaquli asimptotu x = 0, maili asimptotu isə **y = x**-dir, çünki f(x) − x = 1/x → 0. Çoxhədlilərin asimptotu yoxdur.

**4. Birinci və ikinci törəmələr.** **Birinci törəmə** f-in artdığı (f′ > 0) və ya azaldığı (f′ < 0) aralıqları və maksimum və minimum nöqtələrini verir. **İkinci törəmə** qrafikin **əyilməsini** təsvir edir: **f″ > 0** olarsa, qrafik **aşağı qabarıqdır** (y = x² kimi “kasa”); **f″ < 0** olarsa, **yuxarı qabarıqdır** (y = −x² kimi “papaq”). Qrafikin bir qabarıqlıq növündən digərinə keçdiyi nöqtəyə **əyilmə nöqtəsi** deyilir; orada f″ = 0 olur və ya mövcud olmur və f″ işarəsini dəyişir.

**5. Nümunə: f(x) = x³ − 3x².** Təyin oblastı ℝ; nə cüt, nə də təkdir. Oxlarla kəsişmə: f(0) = 0; x²(x − 3) = 0 tənliyindən x = 0 və x = 3. Asimptot yoxdur; x → −∞ olduqda f → −∞, x → +∞ olduqda f → +∞. f′(x) = 3x² − 6x = 3x(x − 2): **x = 0-da maksimum, f(0) = 0**, **x = 2-də minimum, f(2) = −4**; f (−∞; 0] və [2; +∞) aralıqlarında artır, [0; 2]-də azalır. f″(x) = 6x − 6: x < 1 üçün yuxarı qabarıq, x > 1 üçün aşağı qabarıq, **əyilmə nöqtəsi (1; −2)**. Bu nöqtələri qeyd et və onları hamar xətlə birləşdir.

**6. Nümunə: f(x) = x + 1/x.** Təyin oblastı x ≠ 0; funksiya **təkdir** (koordinat başlanğıcına nəzərən simmetrikdir); oxlarla kəsişmə nöqtəsi yoxdur, çünki x + 1/x ≠ 0. Asimptotlar: **x = 0** (şaquli) və **y = x** (maili). f′(x) = 1 − 1/x² = (x² − 1)/x²: **x = −1-də maksimum, f = −2**, **x = 1-də minimum, f = 2**; f (−∞; −1] və [1; +∞) aralıqlarında artır, [−1; 0) və (0; 1]-də azalır. f″(x) = 2/x³: x < 0 üçün yuxarı qabarıq, x > 0 üçün aşağı qabarıq, əyilmə nöqtəsi yoxdur (x = 0 təyin oblastına daxil deyil). Qrafik asimptotlara yaxınlaşan iki qoldan ibarətdir.
## concepts
- Plan: təyin oblastı, simmetriya, oxlarla kəsişmə, asimptotlar, f′, f″, cədvəl, eskiz.
- Cüt: Oy-a nəzərən simmetriya; tək: koordinat başlanğıcına nəzərən.
- Şaquli asimptot: x → a olduqda f → ±∞.
- Üfüqi: ∞-da f-in limiti; maili: k = lim f/x, b = lim (f − kx).
- f″ > 0 aşağı qabarıq; f″ < 0 yuxarı qabarıq; f″ işarəsini dəyişən yerdə əyilmə.
- Nümunələr: x³ − 3x² və x + 1/x.
## terms
Funksiyanın tədqiqi (investigation of a function) :: qrafiki qurmazdan əvvəl funksiyanın bütün əsas xassələrinin sistemli öyrənilməsi.
Şaquli asimptot (vertical asymptote) :: yaxınlığında funksiyanın hüdudsuz artdığı x = a düz xətti.
Maili asimptot (oblique asymptote) :: qrafikin sonsuzluqda yaxınlaşdığı y = kx + b, k ≠ 0 düz xətti.
Aşağı qabarıq (concave up) :: kasa şəklində əyilmə; f″ > 0.
Yuxarı qabarıq (concave down) :: papaq şəklində əyilmə; f″ < 0.
Əyilmə nöqtəsi (inflection point) :: qrafikin qabarıqlıq istiqamətinin dəyişdiyi nöqtə.
## definitions
Funksiyanın tədqiqi və qrafikin qurulması :: funksiyanın standart plan üzrə — təyin oblastı, simmetriya, oxlarla kəsişmə nöqtələri, asimptotlar, birinci törəmə ilə monotonluq aralıqları və ekstremumlar, ikinci törəmə ilə qabarıqlıq və əyilmə nöqtələri — öyrənilməsi və sonra nəticələrin ümumi cədvəli əsasında qrafikin qurulması.
## steps
1. Təyin oblastını tap və simmetriyanı yoxla.
2. Oxlarla kəsişmə nöqtələrini tap.
3. Asimptotları və uclardakı limitləri tap.
4. f′ ilə: monotonluq aralıqları və ekstremumlar.
5. f″ ilə: qabarıqlıq və əyilmə nöqtələri.
6. Əsas nöqtələrin cədvəlini qur və eskizi çək.
## examples
- f(x) = x³ − 3x²: maks (0; 0), min (2; −4), əyilmə (1; −2).
- f(x) = x + 1/x: asimptotlar x = 0 və y = x; min (1; 2), maks (−1; −2).
- f(x) = 1/(x − 2): şaquli x = 2, üfüqi y = 0.
- f(x) = x⁴ − 2x²: cüt; ±1-də min, 0-da maks.
- f(x) = x³: əyilmə nöqtəsi (0; 0), ekstremum yoxdur.
## applications
Funksiyaların tədqiqindən fizika, iqtisadiyyat və biologiyada modelləri kompütersiz anlamaq, kompüter qrafiklərini buraxılmış xüsusiyyətlərə görə yoxlamaq, tibbdə “doza — təsir” əyrilərini təhlil etmək, tələb və təklif əyrilərini öyrənmək və texnikada və kompüter qrafikasında hamar formalar layihələndirmək üçün istifadə olunur.
## formulas
$$ f(−x) = f(x) cüt ;  f(−x) = −f(x) tək || simmetriya
$$ lim (x→a) f(x) = ∞ ⇒ x = a şaquli asimptot || şaquli
$$ k = lim (x→∞) f(x)/x ;  b = lim (x→∞) (f(x) − kx) || maili asimptot
$$ f″ > 0 kasa ;  f″ < 0 papaq || qabarıqlıq
$$ f″ x₀-da işarəsini dəyişir ⇒ əyilmə nöqtəsi || əyilmə
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Əsaslar: təyin oblastı; cüt, tək və ya dövri; oxlarla kəsişmə nöqtələri. Asimptotlar: şaquli, x bərabərdir a; üfüqi, sonsuzluqda limit; maili, y bərabərdir kx üstəgəl b. Birinci törəmə: artma və azalma; maksimumlar və minimumlar; işarələr cədvəli. İkinci törəmə: f iki ştrix 0-dan böyükdürsə, kasa; kiçikdirsə, papaq; əyilmə nöqtələri. Nümunə 1: x kub çıx 3x kvadrat; 0-da maksimum, 2-də minimum; 1-də əyilmə. Nümunə 2: x üstəgəl 1 bölü x; tək, x bərabərdir 0 asimptotu; maili y bərabərdir x." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Funksiyanın tədqiqi və qrafikin qurulması</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Əsaslar</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">təyin oblastı</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cüt, tək, dövri</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">oxlarla kəsişmə</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Asimptotlar</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">şaquli x = a</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">üfüqi: ∞-da lim</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">maili y = kx + b</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">f′</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">↑ və ↓</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">maks və min</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">işarələr cədvəli</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">f″</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f″ > 0: kasa ∪</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f″ < 0: papaq ∩</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">əyilmə nöqtələri</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Nümunə 1</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f = x³ − 3x²</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">maks 0, min 2</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">əyilmə x = 1</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Nümunə 2</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f = x + 1/x</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">tək, x = 0</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">maili y = x</text></svg><figcaption>Qrafiki qurmaq üçün təyin oblastı, simmetriya, kəsişmə nöqtələri və asimptotlar öyrənilir, sonra f′ ilə monotonluq və ekstremumlar, f″ ilə qabarıqlıq tapılır, nəticələr cədvəldə toplanır və qrafik çəkilir.</figcaption></figure>
## mistakes
- Təyin oblastını buraxıb qrafiki xaric edilmiş nöqtələrdən keçirmək.
- Xaric edilmiş nöqtəni əyilmə nöqtəsi və ya ekstremum adlandırmaq.
- Qabarıqlığı (f″) monotonluqla (f′) qarışdırmaq.
- Rasional funksiyalarda maili asimptotu yoxlamağı unutmaq.
- İki qolu şaquli asimptot üzərindən birləşdirmək.
## memorize
- Plan: D, simmetriya, oxlarla kəsişmə, asimptotlar, f′, f″.
- Maili: k = lim f/x, b = lim (f − kx).
- f″ > 0: ∪; f″ < 0: ∩.
- Əyilmə: f″ işarəsini dəyişir.
- Tək funksiya: x ≥ 0-ı tədqiq et və əks etdir.
## connections
Bu dərs **Funksiyanın ekstremumları**, **Funksiyanın artması və azalması**, **Funksiyanın limiti**, **Cüt, tək və dövri funksiyalar** və **Qrafiklərin çevrilməsi** mövzularına əsaslanır.
## advanced
**Rasional funksiyaların üfüqi asimptotları.** P(x)/Q(x) üçün: deg P < deg Q olarsa, asimptot y = 0-dır; dərəcələr bərabərdirsə, y böyük əmsalların nisbətinə bərabərdir; deg P = deg Q + 1 olarsa, çoxhədlilərin bölünməsi ilə tapılan maili asimptot var.

**f′-in qrafiki və f-in qrafiki.** f′-in qrafiki Ox oxundan yuxarıda olan yerdə f artır; f′-in maksimumu və ya minimumu olan yerdə f-in əyilmə nöqtəsi var. Bir qrafiki digərinə görə oxumaq tez-tez rast gəlinən imtahan tapşırığıdır.
## summary
Funksiyanı tədqiq edib qrafikini qurmaq üçün plana əməl edilir: təyin oblastı tapılır, funksiyanın cüt, tək və ya dövri olması yoxlanılır, oxlarla kəsişmə nöqtələri tapılır və asimptotlar müəyyən edilir — funksiyanın sonsuzluğa yaxınlaşdığı yerdə şaquli, sonsuzluqdakı limitlərə görə üfüqi, k = lim f/x və b = lim (f − kx) ilə maili y = kx + b. Sonra birinci törəmə ilə artma və azalma aralıqları və ekstremumlar, ikinci törəmə ilə qabarıqlıq (f″ > 0 kasa, f″ < 0 papaq) və f″-in işarəsini dəyişdiyi əyilmə nöqtələri tapılır. f(x) = x³ − 3x² üçün bu, (0; 0) maksimumunu, (2; −4) minimumunu və (1; −2) əyilməsini; f(x) = x + 1/x üçün isə x = 0 və y = x asimptotlarını, (1; 2) minimumunu və (−1; −2) maksimumunu verir.
## revision
- Plan.
- Təyin oblastı, simmetriya və oxlarla kəsişmə.
- Asimptotlar.
- Birinci və ikinci törəmələr.
- Nümunə: f(x) = x³ − 3x².
- Nümunə: f(x) = x + 1/x.
## practice
f(x) = (2x + 1)/(x − 3) funksiyasının asimptotlarını tap. :: **Şaquli x = 3; üfüqi y = 2.**
f(x) = x³ + 3x² funksiyasının əyilmə nöqtəsini tap. :: **f″ = 6x + 6 = 0, x = −1; f(−1) = 2; əyilmə nöqtəsi (−1; 2).**
f(x) = x⁴ − x² cütdür, yoxsa tək? :: **Cütdür: f(−x) = x⁴ − x² = f(x); qrafik Oy oxuna nəzərən simmetrikdir.**
f(x) = (x² + 1)/x funksiyasının maili asimptotunu tap. :: **f(x) = x + 1/x, buna görə y = x.**
## mcq
Aralıqda f″(x) > 0 olarsa, qrafik… | yuxarı qabarıqdır | *aşağı qabarıqdır | azalır | üfüqidir || Qabarıqlıq.
Tək funksiyanın qrafiki nəyə nəzərən simmetrikdir? | Oy oxuna | *koordinat başlanğıcına | Ox oxuna | y = x düz xəttinə || Simmetriya.
f(x) = 1/(x − 2) funksiyasının şaquli asimptotu… | x = 0 | *x = 2 | y = 2 | y = 0 || Asimptotlar.
Əyilmə nöqtəsində… | həmişə f′ = 0 | *qabarıqlıq dəyişir | funksiyanın maksimumu var | funksiya təyin olunmayıb || Əyilmə.
## written
f(x) = x³ − 3x funksiyasını tədqiq et və qrafikini təsvir et. :: **Təyin oblastı ℝ; təkdir. Oxlarla kəsişmə: x = 0 və x = ±√3. Asimptot yoxdur. f′ = 3(x − 1)(x + 1): maks (−1; 2), min (1; −2). f″ = 6x: x < 0 üçün yuxarı qabarıq, x > 0 üçün aşağı qabarıq, əyilmə nöqtəsi (0; 0). Qrafik (−1; 2)-yə qədər qalxır, koordinat başlanğıcından keçib (1; −2)-yə enir və yenidən qalxır.**
f(x) = (x² − 4)/(x − 1) funksiyasının bütün asimptotlarını tap. :: **Şaquli: x = 1 (məxrəc 0, surət −3 ≠ 0). k = lim f/x = 1, b = lim (f − x) = lim (x − 4)/(x − 1) = 1, buna görə maili asimptot y = x + 1-dir. Üfüqi asimptot yoxdur.**
## assessment
Funksiyanın tədqiqinin ilk addımı… | f″-i tapmaq | *təyin oblastını tapmaq | qrafiki çəkmək | asimptotları tapmaq || Plan.
Qrafikin Oy oxu ilə kəsişmə nöqtəsi… | f-in köküdür | *f(0)-dır | f′(0)-dır | ∞-da limitdir || Kəsişmə.
lim (x→∞) f(x) = 3 olarsa, y = 3 düz xətti… | şaquli asimptotdur | *üfüqi asimptotdur | maili asimptotdur | toxunandır || Asimptotlar.
Maili asimptot üçün k bərabərdir… | lim f(x) | *lim f(x)/x | lim (f(x) − x) | f′(0) || Asimptotlar.
f(x) = x³ funksiyasının x = 0-da… | maksimumu var | *əyilmə nöqtəsi var | minimumu var | şaquli asimptotu var || Əyilmə.
f(x) = x + 1/x funksiyasının minimumu harada var? | x = −1 | *x = 1 | x = 0 | x = 2 || Nümunə.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr və analizin başlanğıcı dərsliyi, 11-ci sinif.
- OpenStax — Calculus Volume 1, Sections 4.5, 4.6: The shape of a graph; limits at infinity and asymptotes (openstax.org).
- Khan Academy — Analysing functions and sketching curves (khanacademy.org).
