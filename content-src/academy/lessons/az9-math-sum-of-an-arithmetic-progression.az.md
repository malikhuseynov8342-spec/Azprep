@title Ədədi silsilənin cəmi
@level 9-cu sinif · Riyaziyyat · Ardıcıllıqlar
## intro
Məşhur bir əhvalata görə, gənc Karl Fridrix Qaussdan 1-dən 100-ə qədər bütün ədədləri toplamağı xahiş ediblər — o, bir dəqiqəyə cavab verib: 5050. O fikir verib ki, 1 + 100, 2 + 99, 3 + 98 … hamısı 101-ə bərabərdir və belə cütlərin sayı 50-dir. Bu üsul **istənilən ədədi silsilə** üçün işləyir. Bu dərsdə Qaussun ideyasını **ilk n həddin cəmi** düsturuna çevirəcək, onun ikinci variantını öyrənəcək və hər ikisini praktik məsələlərə tətbiq edəcəksən: teatrda neçə yer var, bir ildə nə qədər pul yığılır.
## objectives
- Cəm düsturunun əsasındakı cütləşdirmə ideyasını izah etmək.
- Sₙ = (a₁ + aₙ)/2 · n düsturunu tətbiq etmək.
- Sₙ = (2a₁ + (n − 1)d)/2 · n düsturunu tətbiq etmək.
- Verilmiş cəmə görə n, a₁ və ya d-ni tapmaq.
- Cəmə aid mətnli məsələləri həll etmək.
## explanation
**1. Qauss cütləri.** Cəmi iki dəfə — düz və tərs sıra ilə yaz: S = 1 + 2 + … + 100 və S = 100 + 99 + … + 1. Sətirləri hədbəhəd toplasaq, hər biri 101-ə bərabər olan 100 cəm alınır: 2S = 100 · 101, deməli, **S = 5050**.

**2. Cütlər niyə bərabərdir.** Ədədi silsilədə sağa bir addım d əlavə edir, sola bir addım isə d çıxır, ona görə **a₁ + aₙ = a₂ + aₙ₋₁ = a₃ + aₙ₋₂ = …** Uclardan eyni məsafədə olan istənilən həddlər cütünün cəmi eynidir.

**3. Birinci düstur.** İstənilən silsilə üçün eyni əməli təkrarlasaq: 2Sₙ = n(a₁ + aₙ), deməli, **Sₙ = (a₁ + aₙ)/2 · n**. Sözlə: cəm **birinci və sonuncu həddlərin ortasının** **həddlərin sayına** hasilinə bərabərdir. Nümunə: 5 + 8 + … + 62, burada a₁ = 5, aₙ = 62, d = 3: n = (62 − 5)/3 + 1 = 20, S₂₀ = 67/2 · 20 = **670**.

**4. İkinci düstur.** aₙ məlum deyilsə, aₙ = a₁ + (n − 1)d-ni yerinə qoy: **Sₙ = (2a₁ + (n − 1)d)/2 · n**. Nümunə: 3, 7, 11, …, 20 hədd: S₂₀ = (6 + 19 · 4)/2 · 20 = 82/2 · 20 = **820**. Yoxlama: a₂₀ = 79, (3 + 79)/2 · 20 = 820.

**5. n-in tapılması.** Cəm verilərsə, ikinci düstur **n-ə görə kvadrat tənlik** verir. 2, 4, 6, … silsiləsinin neçə həddinin cəmi 110-dur? (4 + 2(n − 1))/2 · n = 110 → n(n + 1) = 110 → n² + n − 110 = 0 → n = 10 (n = −11 atılır: n natural olmalıdır).

**6. Mətnli məsələlər.** Teatrda 25 sıra var: birincidə 20 yer, hər növbəti sırada 2 yer çox. Cəmi: a₂₅ = 68, S₂₅ = (20 + 68)/2 · 25 = **1100** yer. Şagird birinci həftə 5 manat, hər həftə 1 manat çox yığır: 10 həftədə S₁₀ = (10 + 9)/2 · 10 = **95** manat.
## concepts
- Uclardan eyni məsafədəki həddlərin cəmi bərabərdir.
- Sₙ = (a₁ + aₙ)/2 · n.
- Sₙ = (2a₁ + (n − 1)d)/2 · n.
- Həddlərin sayı n = (aₙ − a₁)/d + 1.
- Sₙ verildikdə n kvadrat tənlikdən tapılır.
- n natural olmalıdır.
## terms
İlk n həddin cəmi (sum of the first n terms) :: Sₙ = a₁ + a₂ + … + aₙ.
Həddlərin sayı (number of terms) :: n — toplananların sayı.
Sonuncu hədd (last term) :: aₙ — nömrəsi n olan hədd.
Cütləşdirmə üsulu (pairing method) :: uclardan eyni məsafədə olan həddlərin toplanması.
Natural ədəd (natural number) :: 1, 2, 3, …
Natural ədədlərin cəmi (sum of natural numbers) :: 1 + 2 + … + n = n(n + 1)/2.
## definitions
Ədədi silsilənin cəmi :: silsilənin ilk n həddinin Sₙ cəmi; birinci və n-ci həddlərin ədədi ortasının n-ə hasilinə bərabərdir: Sₙ = (a₁ + aₙ)/2 · n, və ya fərq vasitəsilə Sₙ = (2a₁ + (n − 1)d)/2 · n; bu, uclardan eyni məsafədə olan həddlərin cəminin bərabər olmasından çıxır.
## steps
1. a₁ və d-ni müəyyən et.
2. n-i tap (həddləri say).
3. Lazım olsa aₙ-i tap.
4. Uyğun düsturu seç.
5. Yerinə qoy və hesabla.
6. Digər düsturla yoxla.
## examples
- 1 + 2 + … + 50 = 51/2 · 50 = 1275.
- 2 + 4 + … + 40: n = 20, S = 42/2 · 20 = 420.
- 1 + 3 + 5 + … (n hədd) = n².
- 10, 7, 4, …, 8 hədd: S₈ = (20 − 21)/2 · 8 = −4.
- S₅ = 40, a₁ = 2 → a₅ = 14, d = 3.
## applications
Cəm düsturları müntəzəm artımla ümumi əmanəti və ya ödənişləri, sıralarda yerlərin və ya kərpiclərin sayını, saniyəbəsaniyə ölçülən bərabərtəcilli hərəkətdə yolu və turnirdə əl sıxmaların və ya oyunların sayını hesablayır.
## formulas
$$ Sₙ = (a₁ + aₙ)/2 · n || birinci düstur
$$ Sₙ = (2a₁ + (n − 1)d)/2 · n || ikinci düstur
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Qauss ideyası: 1 üstəgəl 2 üstəgəl 100-ə qədər; birinci və sonuncu həddləri cütləşdirmək: 101-lik 50 cüt 5050 verir. Cütlər: a1 üstəgəl an bərabərdir a2 üstəgəl a n çıx 1; bütün cütlər bərabərdir. Düstur 1: Sn bərabərdir a1 üstəgəl an bölünsün 2 vurulsun n. Düstur 2: Sn bərabərdir 2a1 üstəgəl n çıx 1 vurulsun d bölünsün 2 vurulsun n. Nümunə: 3, 7, 11, 20 hədd: a20 bərabərdir 79, S20 bərabərdir 820. n-in tapılması: Sn-ə görə kvadrat tənlik həll etmək; n natural olmalıdır." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Ədədi silsilənin cəmi</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Qauss</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1 + 2 + … + 100</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">101-lik 50 cüt</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">= 5050</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Cütlər</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">a₁ + aₙ</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">= a₂ + aₙ₋₁</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">bütün cütlər bərabər</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Düstur 1</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Sₙ = (a₁ + aₙ)/2 · n</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">orta × say</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">a₁, aₙ məlum</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Düstur 2</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Sₙ = (2a₁ + (n−1)d)/2 · n</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">a₁, d məlum</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">aₙ lazım deyil</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Nümunə</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">3, 7, 11, …</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">a₂₀ = 79</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">S₂₀ = 41 · 20 = 820</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">n-in tapılması</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Sₙ verilib</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">n-ə görə kvadrat</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">n natural</text></svg><figcaption>Ədədi silsilənin ilk n həddinin cəmi Sₙ = (a₁ + aₙ)/2 · n — birinci və sonuncu həddlərin ortasının həddlərin sayına hasilidir.</figcaption></figure>
## mistakes
- Həddlərin sayını + 1 olmadan (aₙ − a₁)/d kimi hesablamaq.
- İkinci düsturda n − 1 əvəzinə n yazmaq.
- Mənfi və ya kəsr n-i saxlamaq.
- 2-yə bölməyi unutmaq.
- Lazım olan n-ci hədd əvəzinə sonuncu həddi götürmək.
## memorize
- Uclardan cütlər bərabərdir.
- Sₙ = (a₁ + aₙ)/2 · n.
- Sₙ = (2a₁ + (n − 1)d)/2 · n.
- n = (aₙ − a₁)/d + 1.
- 1 + 2 + … + n = n(n + 1)/2.
## connections
Dərs **Ədədi silsilə** və **Kvadrat tənliyin köklər düsturu və diskriminant** mövzularına əsaslanır və **Silsilələrin təkrarı** dərsində təkrarlanır.
## advanced
**Cəmlər vasitəsilə hədd.** aₙ = Sₙ − Sₙ₋₁. Sₙ = n² + 2n olarsa, aₙ = 2n + 1 — d = 2 olan silsilə.

**Tək ədədlərin cəmi.** 1 + 3 + … + (2n − 1) = n²: ilk n tək ədəd nöqtələrlə çəkilə bilən kvadrat əmələ gətirir.
## summary
Ədədi silsilənin ilk n həddinin cəmi Qaussun cütləşdirmə ideyası ilə tapılır: uclardan eyni məsafədə olan həddlərin cəmi eynidir və a₁ + aₙ-ə bərabərdir, ona görə Sₙ = (a₁ + aₙ)/2 · n — birinci və sonuncu həddlərin ortasının həddlərin sayına hasili. aₙ = a₁ + (n − 1)d-ni yerinə qoymaq aₙ məlum olmadıqda rahat olan Sₙ = (2a₁ + (n − 1)d)/2 · n düsturunu verir. Həddlərin sayı n = (aₙ − a₁)/d + 1. Cəm verilərsə, n kvadrat tənlikdən tapılır və yalnız natural kök saxlanılır.
## revision
- Qauss cütləri.
- Cütlər niyə bərabərdir.
- Birinci düstur.
- İkinci düstur.
- n-in tapılması.
- Mətnli məsələlər.
## practice
1 + 2 + … + 200 cəmini tap. :: **201/2 · 200 = 20 100.**
4, 7, 10, … silsiləsinin ilk 15 həddinin cəmini tap. :: **(8 + 14 · 3)/2 · 15 = 50/2 · 15 = 375.**
3 + 8 + 13 + … + 98 cəmini tap. :: **n = 95/5 + 1 = 20, S = 101/2 · 20 = 1010.**
1, 3, 5, … silsiləsinin neçə həddi 144 verir? :: **n² = 144 → n = 12.**
## mcq
1 + 2 + … + 10 = … | 45 | *55 | 50 | 100 || 11/2 · 10.
a₁ = 2, a₁₀ = 20; S₁₀ = … | 220 | *110 | 100 | 200 || 22/2 · 10.
7, 10, …, 37 silsiləsində həddlərin sayı … | 10 | *11 | 12 | 30 || 30/3 + 1.
a₁ = 1, d = 2, n = 6; S₆ = … | 30 | *36 | 12 | 42 || n².
## written
Teatrda 20 sıra var; birinci sırada 16 yer, hər növbəti sırada 2 yer çoxdur. Cəmi neçə yer var? :: **a₂₀ = 16 + 38 = 54, S₂₀ = 70/2 · 20 = 700 yer.**
Sₙ = 3n² + n. a₁, a₂ və d-ni tap. :: **a₁ = S₁ = 4, S₂ = 14 → a₂ = 10, d = 6.**
## assessment
Cəm düsturu … əsaslanır | həddlərin hasilinə | *uclardan cütlərin cəminin bərabərliyinə | kvadrata yüksəltməyə | d-yə bölməyə || İdeya.
Sₙ = (a₁ + aₙ)/2 · n … deməkdir | həddlərin hasili | *birinci və sonuncunun ortası × həddlərin sayı | sonuncu hədd × n | birinci hədd × d || Məna.
2 + 5 + 8 + … (10 hədd) = … | 145 | *155 | 160 | 150 || (4 + 27)/2 · 10.
1 + 3 + 5 + … + 19 = … | 90 | *100 | 81 | 110 || 10 hədd, n².
Cəmə görə n = 8 və ya n = −9 alınarsa, cavab … | −9 | *8 | hər ikisi | heç biri || Natural.
aₙ cəmlər vasitəsilə … kimi tapılır | Sₙ + Sₙ₋₁ | *Sₙ − Sₙ₋₁ | Sₙ/n | Sₙ · n || Cəmlər vasitəsilə hədd.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr dərsliyi, 9-cu sinif.
- DİM — Riyaziyyat üzrə 9 illik buraxılış imtahanının proqramı (dim.gov.az).
- Khan Academy — Arithmetic series (khanacademy.org).
