@title Silsilələrin təkrarı
@level 9-cu sinif · DİM imtahanına hazırlıq · Riyaziyyat imtahanı
## intro
İmtahan tapşırığı: *Ədədi silsilədə a₃ = 7 və a₇ = 19-dur. İlk 10 həddin cəmini tap.* a₇ − a₃ = 4d = 12-dən d = 3 alırıq, sonra a₁ = a₃ − 2d = 1 və a₁₀ = 1 + 9 · 3 = 28. Cəm S₁₀ = (1 + 28) · 10 / 2 = **145**-dir. Silsilələr imtahanın sevimli mövzusudur, çünki bir neçə düstur bütün tapşırıqları əhatə edir: n-ci hədd, cəm və orta hədd xassəsi — ədədi və həndəsi silsilələr üçün. Bacarıq lazımi düsturu seçməkdə və şərtləri a₁ və d (və ya b₁ və q) üçün kiçik sistemə çevirməkdədir.
## objectives
- Ədədi və həndəsi silsilələri tanımaq.
- n-ci hədd düsturları ilə istənilən həddi tapmaq.
- Cəm düsturları ilə cəmləri tapmaq.
- Orta hədd xassələrindən istifadə etmək.
- Mətnli məsələləri həll etmək və sonsuz həndəsi silsilənin cəmini tapmaq.
## explanation
**1. Ədədi silsilə (ƏS).** Hər hədd əvvəlkinin **üstəgəl d**-dir (silsilənin fərqi): 3, 7, 11, 15, … üçün d = 4. **aₙ = a₁ + (n − 1)d**. İstənilən iki hədd d-ni verir: aₘ − aₖ = (m − k)d. d > 0 — artan, d < 0 — azalan.

**2. ƏS-in cəmi.** **Sₙ = (a₁ + aₙ) · n / 2** və ya Sₙ = (2a₁ + (n − 1)d) · n / 2. Gənc Qauss 1 + 2 + … + 100 cəmini kənar ədədləri cüt-cüt birləşdirərək tapmışdı: 101-lik 50 cüt 5 050 verir.

**3. Həndəsi silsilə (HS).** Hər hədd əvvəlkinin **q-ya hasilidir** (silsilənin vuruğu), b₁ ≠ 0, q ≠ 0: 2, 6, 18, 54, … üçün q = 3. **bₙ = b₁ · qⁿ⁻¹**. İki hədd q-nu verir: bₘ / bₖ = qᵐ⁻ᵏ. b₂ = 6 və b₄ = 54 olarsa, q² = 9 və q = ±3 — hər ikisi uyğun ola bilər!

**4. HS-in cəmi.** q ≠ 1 olduqda **Sₙ = b₁(qⁿ − 1)/(q − 1)** (q = 1 olarsa, Sₙ = n · b₁). 1 + 2 + 4 + … + 2⁹ = (2¹⁰ − 1)/(2 − 1) = 1 023.

**5. Orta hədd xassələri.** ƏS-də hər hədd (birincidən başqa) qonşularının **ədədi ortasıdır**: aₙ = (aₙ₋₁ + aₙ₊₁)/2. Hədləri müsbət olan HS-də hər hədd **həndəsi ortadır**: bₙ² = bₙ₋₁ · bₙ₊₁. Tez yoxlama: x − 1, 5, x + 3 ədədləri 2 · 5 = 2x + 2, yəni x = 4 olduqda ƏS əmələ gətirir.

**6. Sonsuz HS və mətnli məsələlər.** **|q| < 1** olarsa, bütün hədlərin cəmi **S = b₁/(1 − q)**-dur: 1 + 1/2 + 1/4 + … = 1/(1 − 1/2) = 2. Dövri kəsrlər də belə çevrilir: 0,(3) = 0,3 + 0,03 + … = 0,3/(1 − 0,1) = 1/3. Mətnli məsələlər: 20, 22, 24, … yerlik sıralar (ƏS); hər il eyni faiz artan əhali (HS).
## concepts
- ƏS: d əlavə et; aₙ = a₁ + (n − 1)d.
- Sₙ = (a₁ + aₙ)n/2.
- HS: q-ya vur; bₙ = b₁qⁿ⁻¹.
- Sₙ = b₁(qⁿ − 1)/(q − 1).
- Orta hədd: qonşuların ədədi və ya həndəsi ortası.
- |q| < 1: S = b₁/(1 − q).
## terms
Ədədi silsilə (arithmetic progression) :: hər həddi əvvəlkindən eyni d ədədi qədər fərqlənən ardıcıllıq.
Silsilənin fərqi (common difference) :: ƏS-in hər addımında əlavə olunan d ədədi.
Həndəsi silsilə (geometric progression) :: hər həddi əvvəlkinin eyni q ədədinə hasili olan ardıcıllıq.
Silsilənin vuruğu (common ratio) :: HS-in hər həddinin vurulduğu q ədədi.
n-ci hədd (n-th term) :: n nömrəli yerdə duran hədd.
Sonsuz həndəsi silsilə (infinite geometric progression) :: sonsuz sayda həddi olan HS; |q| < 1 olduqda cəmi sonludur.
## definitions
İmtahanda silsilələr :: riyaziyyat imtahanının ədədi silsilələrin (aₙ = a₁ + (n − 1)d, Sₙ = (a₁ + aₙ)n/2) və həndəsi silsilələrin (bₙ = b₁qⁿ⁻¹, Sₙ = b₁(qⁿ − 1)/(q − 1)) orta hədd xassələri və |q| < 1 olan sonsuz həndəsi silsilənin b₁/(1 − q) cəmi ilə birlikdə tanındığı və istifadə olunduğu, çox vaxt birinci hədd və d və ya q üçün sistem qurulduğu hissəsi.
## steps
1. Ardıcıllığın toplandığını (ƏS) və ya vurulduğunu (HS) müəyyən et.
2. Verilən hədləri a₁ və d (və ya b₁ və q) ilə yaz.
3. Bu iki ədəd üçün sistemi həll et.
4. n-ci hədd və ya cəm düsturunu seç.
5. Diqqətlə hesabla, xüsusən q-nun qüvvətlərini.
6. q-nun bir neçə qiymətinin uyğun olub-olmadığını yoxla.
## examples
- 5, 9, 13, …: a₂₀ = 5 + 19 · 4 = 81.
- a₁ = 2, d = 3: S₁₀ = (2 · 2 + 9 · 3) · 10/2 = 155.
- 3, 6, 12, …: b₆ = 3 · 2⁵ = 96; S₅ = 3(2⁵ − 1) = 93.
- 81, 27, 9, …: q = 1/3, S = 81/(1 − 1/3) = 121,5.
- 15 sıra: 20, 22, 24, … yer → a₁₅ = 48, S = (20 + 48) · 15/2 = 510.
## applications
Silsilələr bərabər addımları və bərabər artımı təsvir edir: sabit əlavə ilə yığım, bank faizləri, əhalinin artımı, radioaktiv parçalanma, pilləkənlər və teatrlarda sıralar.
## formulas
$$ aₙ = a₁ + (n − 1)d ;  Sₙ = (a₁ + aₙ)·n/2 || ədədi silsilə
$$ bₙ = b₁·qⁿ⁻¹ ;  Sₙ = b₁(qⁿ − 1)/(q − 1) ;  S = b₁/(1 − q), ∣q∣ < 1 || həndəsi silsilə
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Ədədi silsilə: hər hədd əvvəlkinin üstəgəl d-dir; a n bərabərdir a1 üstəgəl (n çıx 1) d; 3, 7, 11 üçün d bərabərdir 4. Ədədi silsilənin cəmi: S n bərabərdir (a1 üstəgəl a n) vurulsun n bölü 2; 1 üstəgəl 2 və s. 100-ə qədər 5050-dir. Həndəsi silsilə: hər hədd əvvəlkinin q-ya hasilidir; b n bərabərdir b1 vurulsun q üstü n çıx 1; 2, 6, 18 üçün q bərabərdir 3. Həndəsi silsilənin cəmi: S n bərabərdir b1 vurulsun (q üstü n çıx 1) bölü (q çıx 1), q 1 deyil. Orta hədd: ədədi silsilədə hədd qonşularının ədədi ortasıdır; həndəsi silsilədə onun kvadratı qonşularının hasilinə bərabərdir. Sonsuz həndəsi silsilə: q-nun modulu 1-dən kiçikdirsə, S bərabərdir b1 bölü (1 çıx q)." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Silsilələrin təkrarı</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Ədədi</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">aₙ₊₁ = aₙ + d</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">aₙ = a₁ + (n − 1)d</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">3, 7, 11: d = 4</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Cəm (ƏS)</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Sₙ = (a₁ + aₙ)·n/2</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1 + 2 + … + 100</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">= 5 050</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Həndəsi</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">bₙ₊₁ = bₙ·q</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">bₙ = b₁·qⁿ⁻¹</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">2, 6, 18: q = 3</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Cəm (HS)</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Sₙ = b₁(qⁿ − 1)/(q − 1)</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">q ≠ 1</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">1 + 2 + … + 2⁹ = 1 023</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Orta hədd</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ƏS: aₙ = (aₙ₋₁ + aₙ₊₁)/2</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">HS: bₙ² = bₙ₋₁·bₙ₊₁</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">qonşuların ortası</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Sonsuz HS</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">∣q∣ < 1</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">S = b₁/(1 − q)</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">1 + 1/2 + 1/4 + … = 2</text></svg><figcaption>Silsilələrə aid məsələlərdə dörd düstur — hər növ üçün n-ci hədd və cəm — və orta hədd xassəsi istifadə olunur.</figcaption></figure>
## mistakes
- n-ci hədd düsturunda n − 1 əvəzinə n yazmaq.
- d ilə q-nu qarışdırmaq.
- q² = 9 olanda q = −3-ü də unudub yalnız q = 3 götürmək.
- |q| ≥ 1 olduqda S = b₁/(1 − q) düsturunu tətbiq etmək.
- Hədləri səhv saymaq: a₅-dən a₁₂-yə qədər 8 hədd var.
## memorize
- aₙ = a₁ + (n − 1)d.
- Sₙ = (a₁ + aₙ)n/2.
- bₙ = b₁qⁿ⁻¹.
- Sₙ = b₁(qⁿ − 1)/(q − 1).
- |q| < 1 olduqda S = b₁/(1 − q).
## connections
Dərs **Natural üstlü qüvvət** və **Xətti tənliklərin həlli** mövzularına əsaslanır. Əvvəlki dərs: **Funksiyalar və qrafiklərin təkrarı**.
## advanced
**Simmetrik hədlər.** ƏS-də a₁ + aₙ = a₂ + aₙ₋₁ = …; ona görə a₃ + a₈ = 20 olarsa, a₁ və d tapılmadan S₁₀ = (a₁ + a₁₀) · 5 = 100.

**Naməlumların seçilməsi.** ƏS-dəki üç ədədi a − d, a, a + d; HS-dəkiləri a/q, a, aq kimi işarə etmək rahatdır.
## summary
Ədədi silsilə hər addımda eyni d-ni əlavə edir: aₙ = a₁ + (n − 1)d və Sₙ = (a₁ + aₙ)n/2. Həndəsi silsilə eyni q-ya vurur: bₙ = b₁qⁿ⁻¹ və q ≠ 1 olduqda Sₙ = b₁(qⁿ − 1)/(q − 1). ƏS-də hər hədd qonşularının ədədi ortasıdır, hədləri müsbət olan HS-də onun kvadratı qonşularının hasilinə bərabərdir. |q| < 1 olduqda sonsuz HS-in cəmi b₁/(1 − q)-dur. Tipik məsələlərdə iki hədd verilir; onları a₁ və d (və ya b₁ və q) ilə yaz, kiçik sistemi həll et və yadda saxla ki, q² = 9 q = ±3 deməkdir.
## revision
- Ədədi silsilə.
- ƏS-in cəmi.
- Həndəsi silsilə.
- HS-in cəmi.
- Orta hədd xassələri.
- Sonsuz HS və mətnli məsələlər.
## practice
2, 5, 8, … üçün a₁₅-i tap. :: **d = 3, a₁₅ = 2 + 14 · 3 = 44.**
1 + 3 + 5 + … + 99 cəmini tap. :: **50 hədd: (1 + 99) · 50/2 = 2 500.**
5, 10, 20, … üçün b₅-i tap. :: **5 · 2⁴ = 80.**
12 + 6 + 3 + … cəmini tap. :: **q = 1/2, S = 12/(1 − 1/2) = 24.**
## mcq
10, 7, 4, … silsiləsinin fərqi … | 3 | *−3 | 7 | −7 || 7 − 10.
b₁ = 2, q = 3; b₄ bərabərdir… | 18 | *54 | 162 | 24 || 2 · 3³.
2, x, 18 hədləri müsbət olan HS-dir; x … | 10 | *6 | 9 | 12 || x² = 36.
1, 4, 7, … ƏS-in S₅-i … | 25 | *35 | 40 | 13 || (1 + 13) · 5/2.
## written
Həndəsi silsilədə b₂ = 6 və b₅ = 162-dir. b₁ və S₄-ü tap. :: **q³ = 162/6 = 27 → q = 3, b₁ = 2. S₄ = 2(3⁴ − 1)/(3 − 1) = 80.**
Fəhlə birinci gün 30 detal hazırladı, hər növbəti gün isə əvvəlki gündən 4 detal çox. O, 12 gündə neçə detal hazırladı? :: **ƏS: a₁ = 30, d = 4, a₁₂ = 30 + 44 = 74. S₁₂ = (30 + 74) · 12/2 = 624 detal.**
## assessment
aₙ = a₁ + (n − 1)d … düsturudur | HS cəminin | *ƏS həddinin | HS həddinin | ƏS cəminin || n-ci hədd.
1 + 2 + … + 50 bərabərdir… | 2 500 | *1 275 | 1 250 | 2 550 || 51 · 25.
4, −8, 16, … silsiləsinin vuruğu … | 2 | *−2 | −4 | 4 || −8/4.
ƏS-də a₄ = 10, a₆ = 16; a₅ … | 12 | *13 | 14 | 26 || Qonşuların ortası.
Sonsuz HS-in cəmi yalnız … olduqda var | q > 1 | *∣q∣ < 1 | q = 1 | q < 0 || Yığılma.
3, 9, 27, … — S₄ bərabərdir… | 81 | *120 | 117 | 108 || 3(81 − 1)/2.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr dərsliyi, 9-cu sinif.
- DİM — Riyaziyyat üzrə 9 illik buraxılış imtahanının proqramı (dim.gov.az).
- DİM — 9-cu sinif buraxılış imtahanı üçün nümunə tapşırıqlar (dim.gov.az).
