@title Eksponensial artım və azalma
@level 11-ci sinif · Riyaziyyat · Üstlü və loqarifmik funksiyalar
## intro
Unudulmuş çay fincanı nə üçün əvvəlcə tez, sonra isə getdikcə yavaş soyuyur? Alimlər qədim yaşayış yerindən tapılmış taxta alətin 3000 yaşında olduğunu haradan bilirlər? Əmanətlər nə üçün hər il daha sürətlə artır? Bütün bu hallarda **kəmiyyətin dəyişmə sürəti kəmiyyətin özünə mütənasibdir**: nə qədər çoxdursa, o qədər tez artır və ya azalır. Belə proseslər **eksponensial modellərlə** təsvir olunur. Bu dərsdə ümumi eksponensial modeli, faizlə artımı və ikiqat artma müddətini, radioaktiv parçalanmanı və yarımparçalanma dövrünü, Nyutonun soyuma qanununu, modelin parametrlərini məlumatlara görə necə tapmağı və real artımın nə üçün əbədi eksponensial qala bilmədiyini öyrənəcəksən.
## objectives
- N(t) = N₀·eᵏᵗ modelini yazmaq və izah etmək.
- Faizlə artım və ikiqat artma müddəti haqqında məsələləri həll etmək.
- Parçalanma və tarixləndirmə məsələlərində yarımparçalanma dövründən istifadə etmək.
- Nyutonun soyuma qanununu tətbiq etmək.
- Məlumatlara görə modelin parametrlərini tapmaq və eksponensial modellərin hüdudlarını müzakirə etmək.
## explanation
**1. Ümumi model.** N kəmiyyətinin dəyişmə sürəti N-ə mütənasibdirsə, yəni **N′(t) = k·N(t)**, onda **N(t) = N₀·eᵏᵗ**, burada N₀ = N(0) başlanğıc miqdar, k isə sabitdir. **k > 0** olarsa, kəmiyyət eksponensial **artır**; **k < 0** olarsa, **azalır**. Yoxlama: (N₀eᵏᵗ)′ = k·N₀eᵏᵗ. Eyni modeli istənilən əsasla yazmaq olar: N(t) = N₀·aᵗ, burada a = eᵏ N-in vahid zamanda dəyişdiyi vuruqdur.

**2. Faizlə artım; ikiqat artma müddəti.** Kəmiyyət hər dövrdə r % artırsa, **N = N₀(1 + r/100)ᵗ**. İldə 1,5 % artan 10 milyonluq əhali 20 ildən sonra 10·1,015²⁰ ≈ 13,5 milyon olacaq. **İkiqat artma müddəti** N-in 2N₀ olduğu vaxtdır: eᵏᵀ = 2-dən **T₂ = ln 2 / k**, faizlə artım üçün isə T₂ = ln 2 / ln(1 + r/100) alınır. Rahat yaxınlaşma — **70 qaydası**: ikiqat artma müddəti ≈ 70 / r; ildə 5 % olduqda təxminən 14 il.

**3. Radioaktiv parçalanma və yarımparçalanma dövrü.** Radioaktiv nüvələr təsadüfi parçalanır, lakin onların böyük sayı həmişə eyni müddətdə — **yarımparçalanma dövrü T** ərzində **yarısını** itirir. Buna görə **N(t) = N₀·(1/2)^(t/T)**. **Karbon-14** izotopunun yarımparçalanma dövrü təxminən **5730 ildir**; canlı orqanizmlər onun sabit miqdarını saxlayır, ölümdən sonra isə o parçalanır. Nümunədə ilkin karbon-14-ün 25 %-i qalıbsa, iki yarımparçalanma dövrü keçib: yaşı təxminən **11 460 ildir**. Bu üsul — **radiokarbon tarixləndirmə** arxeologiyada təxminən 50 000 ilə qədər yaşlar üçün istifadə olunur.

**4. Nyutonun soyuma qanunu.** İsti cisim temperaturu ilə mühitin temperaturu arasındakı **fərqə** mütənasib sürətlə soyuyur: **T(t) = Tₑ + (T₀ − Tₑ)·e^(−kt)**, burada Tₑ mühitin temperaturudur. Nümunə: 20 °C olan otaqda 90 °C-lik çay 10 dəqiqədə 60 °C-yə qədər soyuyur. Onda 40 = 70e^(−10k), k = ln(7/4)/10 ≈ dəqiqədə 0,056. Çay 20 = 70e^(−kt) olduqda 40 °C-yə çatır, t = ln 3,5 / k ≈ **22 dəqiqə**. Eyni qanun məhkəmə tibbində ölüm vaxtını qiymətləndirmək üçün istifadə olunur.

**5. Parametrlərin məlumatlara görə tapılması.** Eksponensial model qurmaq üçün iki ölçmə kifayətdir. Bakteriya kulturası 3 saatda 1000-dən 4000 hüceyrəyə qədər artır: 4000 = 1000·e^(3k), e^(3k) = 4 və **k = ln 4 / 3 ≈ saatda 0,46**; ikiqat artma müddəti ln 2 / k = **1,5 saatdır**. Model 6 saatdan sonra 1000·e^(0,46·6) ≈ 16 000 hüceyrə proqnozlaşdırır. Dərmanlar da belə təsvir olunur: dərmanın yarımxaricolma dövrü 4 saatdırsa, 12 saatdan sonra qanda dozanın yalnız (1/2)³ = 1/8 hissəsi qalır.

**6. Eksponensial modellərin hüdudları.** Eksponensial artım əbədi davam edə bilməz: qida, yer və digər **ehtiyatlar** məhduddur. Real populyasiyalar çox vaxt **logistik artıma** tabe olur: əvvəlcə demək olar ki, eksponensial, sonra yavaşıyan və maksimal səviyyəyə — **mühitin tutumuna** yaxınlaşan; qrafik **S şəkilli əyridir**. Eksponensial modellər qısa müddətlərdə və parçalanma proseslərində əla işləyir, lakin hər model məlumatlarla yoxlanmalı, uzaq gələcək üçün proqnozlara isə ehtiyatla yanaşılmalıdır.
## concepts
- N′ = kN ⇒ N = N₀eᵏᵗ; k > 0 artım, k < 0 azalma.
- Faizlə artım: N₀(1 + r/100)ᵗ.
- İkiqat artma müddəti: T₂ = ln 2 / k; 70 qaydası.
- Yarımparçalanma: N = N₀(1/2)^(t/T); karbon-14 ≈ 5730 il.
- Soyuma: T = Tₑ + (T₀ − Tₑ)e^(−kt).
- İki ölçmə k-nı verir; logistik artımın həddi var.
## terms
Eksponensial artım (exponential growth) :: kəmiyyətin bərabər müddətlərdə eyni ədədə vurulduğu artım.
Eksponensial azalma (exponential decay) :: kəmiyyətin bərabər müddətlərdə 1-dən kiçik eyni ədədə vurulduğu azalma.
Artım sabiti (growth constant) :: N = N₀eᵏᵗ-də k ədədi.
İkiqat artma müddəti (doubling time) :: artan kəmiyyətin ikiqat artdığı vaxt.
Yarımparçalanma dövrü (half-life) :: azalan kəmiyyətin iki dəfə azaldığı vaxt.
Logistik artım (logistic growth) :: yavaşıyan və maksimal səviyyəyə yaxınlaşan artım.
## definitions
Eksponensial artım və azalma :: kəmiyyətin dəyişmə sürətinin kəmiyyətin özünə mütənasib olduğu, N′ = kN, prosesləri, belə ki, N(t) = N₀·eᵏᵗ; k > 0 olduqda kəmiyyət sabit ikiqat artma müddəti ln 2 / k ilə artır, k < 0 olduqda isə sabit yarımparçalanma dövrü ilə azalır.
## steps
1. N₀ başlanğıc qiymətini və zaman vahidini müəyyən et.
2. Qərar ver: artım, yoxsa azalma; faiz, yoxsa yarımparçalanma dövrü verilib?
3. Modeli yaz: N₀(1 + r)ᵗ, N₀(1/2)^(t/T) və ya N₀eᵏᵗ.
4. k məlum deyilsə, onu ikinci ölçməyə görə tap.
5. Lazım olarsa loqarifmləyərək naməlumu tap.
6. Cavabı izah et və onun real olduğunu yoxla.
## examples
- 1,5 % ilə 20 ildə 10 milyon ≈ **13,5 milyon**.
- 5 % ilə əmanət: təxminən **14 ildə** ikiqat artır.
- Karbon-14-ün 25 %-i qalıb: yaşı ≈ **11 460 il**.
- 20 °C otaqda çay 90 °C → 40 °C: ≈ **22 dəqiqə**.
- Bakteriyalar 3 saatda 1000 → 4000: ikiqat artma müddəti **1,5 saat**.
## applications
Eksponensial modellərdən demoqrafiyada, bank işində və inflyasiyanın hesablanmasında, arxeologiya və geologiyada (radiometrik tarixləndirmə), tibbdə (dərmanların dozası və xaric olunması), epidemiologiyada (infeksiyaların ilkin yayılması), fizikada (radioaktivlik, kondensatorun boşalması, soyuma) və ekologiyada (heyvan populyasiyalarının artımı və azalması) istifadə olunur.
## formulas
$$ N(t) = N₀·eᵏᵗ || ümumi model
$$ N = N₀(1 + r/100)ᵗ || faizlə artım
$$ T₂ = ln 2 / k || ikiqat artma müddəti
$$ N(t) = N₀·(1/2)^(t/T) || yarımparçalanma dövrü T
$$ T(t) = Tₑ + (T₀ − Tₑ)·e^(−kt) || Nyutonun soyuma qanunu
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Model: N bərabərdir N0 vurulsun e üstü kt; k 0-dan böyükdürsə artım; k 0-dan kiçikdirsə azalma. Faizlə artım: N0 vurulsun 1 üstəgəl r üstü t; əhali və əmanətlər; ikiqat artma müddəti ln 2 bölü k-dır. Yarımparçalanma dövrü: N0 vurulsun yarım üstü t bölü T; karbon-14 təxminən 5730 il; radiokarbon tarixləndirmə. Soyuma: otaq temperaturu üstəgəl fərq vurulsun e üstü mənfi kt; isti çay əvvəlcə tez soyuyur; sonra yavaş. k-nın tapılması: iki ölçmə ilə; loqarifmlə; proqnozlaşdır. Məhdudiyyətlər: ehtiyatlar tükənir; logistik artım; S şəkilli əyri." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Eksponensial artım və azalma</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Model</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">N = N₀·eᵏᵗ</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">k > 0: artım</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">k < 0: azalma</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Faizlə artım</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">N₀(1 + r)ᵗ</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">əhali, əmanət</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">T₂ = ln 2 / k</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Yarımparçalanma</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">N₀·(1/2)^(t/T)</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">¹⁴C: ≈ 5730 il</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">tarixləndirmə</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Soyuma</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">T = Tₑ + ΔT·e^(−kt)</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">əvvəlcə tez</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">sonra yavaş</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">k-nın tapılması</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">iki ölçmə</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">loqarifmlə</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">proqnoz</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Məhdudiyyətlər</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ehtiyatlar tükənir</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">logistik artım</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">S şəkilli əyri</text></svg><figcaption>N = N₀eᵏᵗ eksponensial modelləri dəyişmə sürəti öz ölçüsünə mütənasib olan kəmiyyətləri təsvir edir: əhali və əmanətlər artır, radioaktiv maddələr sabit yarımparçalanma dövrü ilə parçalanır.</figcaption></figure>
## mistakes
- Vurmaq əvəzinə hər il eyni miqdar əlavə etmək (xətti və eksponensial artım).
- (1 + r)ᵗ-də 0,05 əvəzinə r = 5 yazmaq.
- Yarımparçalanma dövrünü tam parçalanma vaxtı ilə qarışdırmaq.
- Soyuma qanununda mühitin temperaturunu unutmaq.
- Eksponensial artımı məhdudiyyətsiz uzaq gələcəyə davam etdirmək.
## memorize
- N = N₀eᵏᵗ.
- İkiqat artma müddəti ln 2 / k.
- Yarımparçalanma: hər T-də × 1/2.
- Karbon-14: ≈ 5730 il.
- Soyuma: T = Tₑ + ΔT·e^(−kt).
## connections
Bu dərs **Üstlü funksiya**, **Loqarifmlər və xassələri**, **Üstlü və loqarifmik tənliklər** və **Həndəsi silsilə** mövzularına əsaslanır.
## advanced
**Logistik model.** Logistik artım N(t) = K / (1 + C·e^(−rt)) düsturu ilə təsvir olunur, burada K mühitin tutumudur; kiçik N üçün o, eksponensial artım kimi davranır, N K-ya yaxınlaşdıqda isə artım yavaşıyır.

**Fasiləsiz və diskret modellər.** eᵏ = 1 + r olarsa, N₀(1 + r)ᵗ diskret modeli və N₀eᵏᵗ fasiləsiz modeli eyni artımı təsvir edir; kiçik r üçün k ≈ r, buna görə aşağı faiz dərəcələrində hər iki model demək olar ki, eyni nəticələr verir.
## summary
Kəmiyyətin dəyişmə sürəti onun ölçüsünə mütənasib olduqda, N′ = kN, kəmiyyət N(t) = N₀eᵏᵗ eksponensial modelinə tabe olur: k > 0 olduqda artır, k < 0 olduqda azalır. Hər dövrdə r % artım ikiqat artma müddəti ln 2 / k, təxminən 70 / r olmaqla N₀(1 + r/100)ᵗ verir. Radioaktiv parçalanma T yarımparçalanma dövrü ilə təsvir olunur: N = N₀(1/2)^(t/T), T ≈ 5730 il olan karbon-14 isə qədim qalıqların tarixləndirilməsində istifadə edilir. Nyutonun soyuma qanunu T = Tₑ + (T₀ − Tₑ)e^(−kt) isti cisimlərin mühitin temperaturuna necə yaxınlaşdığını təsvir edir. k-nı tapmaq və proqnoz vermək üçün iki ölçmə kifayətdir, lakin real artım ehtiyatlarla məhdudlaşır və çox vaxt logistik olur.
## revision
- Ümumi model.
- Faizlə artım; ikiqat artma müddəti.
- Radioaktiv parçalanma və yarımparçalanma dövrü.
- Nyutonun soyuma qanunu.
- Parametrlərin məlumatlara görə tapılması.
- Eksponensial modellərin hüdudları.
## practice
2000 manatlıq əmanət ildə 8 % artır. 3 ildən sonra nə qədər olacaq? :: **2000·1,08³ ≈ 2519 manat.**
İzotopun yarımparçalanma dövrü 6 sutkadır. 18 sutkadan sonra hansı hissəsi qalacaq? :: **(1/2)³ = 1/8.**
Əhali hər 25 ildə ikiqat artır. 100 ildə neçə dəfə artacaq? :: **2⁴ = 16 dəfə.**
k = ildə 0,07 olduqda ikiqat artma müddətini tap. :: **ln 2 / 0,07 ≈ 9,9 il.**
## mcq
N = N₀eᵏᵗ-də azalma nə deməkdir? | k > 0 | *k < 0 | k = 0 | k = 1 || Model.
İkiqat artma müddəti… | 2 / k | *ln 2 / k | k / 2 | k·ln 2 || İkiqat artma.
3 yarımparçalanma dövründən sonra qalan hissə… | 1/3 | *1/8 | 1/6 | 1/9 || Yarımparçalanma.
Karbon-14-ün yarımparçalanma dövrü təxminən… | 57 il | *5730 il | 1 milyon il | 573 sutka || Tarixləndirmə.
## written
Nümunədə ilkin karbon-14-ün 12,5 %-i qalıb. Onun yaşını qiymətləndir. :: **12,5 % = 1/8 = (1/2)³, deməli, üç yarımparçalanma dövrü keçib: 3·5730 ≈ 17 190 il.**
80 °C-lik qəhvə 20 °C olan otaqda qoyulub və 15 dəqiqədə 50 °C-yə qədər soyuyub. k-nı və 30 dəqiqədən sonrakı temperaturu tap. :: **30 = 60e^(−15k), e^(−15k) = 1/2, k = ln 2 / 15 ≈ dəqiqədə 0,046. 30 dəqiqədən sonra: T = 20 + 60·(1/2)² = 20 + 15 = 35 °C.**
## assessment
Eksponensial artım dəyişmə sürəti necə olduqda baş verir? | sabit | *kəmiyyətə mütənasib | sıfır | xətti azalan || Model.
İldə 10 % artan 1000-lik əhali 2 ildən sonra… | 1200 | *1210 | 1100 | 1020 || Faizlə artım.
70 qaydasına görə ildə 7 % olduqda ikiqat artma müddəti təxminən… | 7 il | *10 il | 70 il | 49 il || İkiqat artma.
Nyutonun soyuma qanununa görə temperatur nəyə yaxınlaşır? | 0 °C-yə | *mühitin temperaturuna | 100 °C-yə | başlanğıc temperatura || Soyuma.
Tez artıb sonra səviyyəyə çıxan əyri… | xəttidir | *logistikdir | eksponensialdır | kvadratikdir || Hüdudlar.
Yarımxaricolma dövrü 4 saat olan dərmanın 8 saatdan sonra qalan hissəsi… | 1/2 | *1/4 | 1/8 | 1/16 || Tibb.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr və analizin başlanğıcı dərsliyi, 11-ci sinif.
- OpenStax — Precalculus, Section 4.7: Exponential and logarithmic models (openstax.org).
- Encyclopaedia Britannica — Carbon-14 dating; half-life (britannica.com).
