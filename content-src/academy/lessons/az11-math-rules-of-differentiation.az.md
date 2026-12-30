@title Diferensiallama qaydaları
@level 11-ci sinif · Riyaziyyat · Törəmə
## intro
x²-nin törəməsini tərifə görə tapmaq bir neçə sətir tələb edir. İndi təsəvvür et ki, bunu (3x + 1)⁵ · √x və ya (x² + 1)/(x − 3) üçün etmək lazımdır — bir səhifə çəkər və tələlərlə dolu olardı. Xoşbəxtlikdən riyaziyyatçılar kiçik bir **diferensiallama qaydaları** toplusunu birdəfəlik isbat ediblər və onlarla demək olar ki, istənilən törəmə bir-iki sətir tutur. Bu dərsdə sabitin və qüvvətlərin törəmələrini, cəm və sabit vuruq qaydalarını, **hasil** və **qismət** qaydalarını və **mürəkkəb funksiyanın** törəməsi qaydasını öyrənəcəksən.
## objectives
- Sabitin və xⁿ-in, o cümlədən köklərin və tərs kəmiyyətlərin törəmələrindən istifadə etmək.
- Cəm, fərq və sabit vuruq qaydalarını tətbiq etmək.
- Funksiyaların hasilini və qismətini diferensiallamaq.
- Mürəkkəb funksiyaları tanımaq və onların törəməsi qaydasını tətbiq etmək.
- Bir hesablamada bir neçə qaydanı birləşdirmək və nəticəni sadələşdirmək.
## explanation
**1. Əsas törəmələr.** Bütün qaydalar f′(x) = lim (Δx→0) Δy/Δx tərifindən çıxır. **Sabit** dəyişmir, buna görə **(c)′ = 0**. y = x üçün Δy = Δx, buna görə **(x)′ = 1**. y = kx + b xətti funksiyasının törəməsi **k**-dır — onun bucaq əmsalı. İşarələr: f′(x), y′ və ya dy/dx. Törəmənin tapılmasına **diferensiallama**, törəməsi olan funksiyaya isə **diferensiallanan** funksiya deyilir.

**2. Qüvvət qaydası.** İstənilən həqiqi n üstü üçün **(xⁿ)′ = n·xⁿ⁻¹**: üst vuruq kimi önə çıxır və bir vahid azalır. Nümunələr: (x⁵)′ = 5x⁴; (x²)′ = 2x. Qayda mənfi və kəsr üstlər üçün də işləyir: **(1/x)′ = (x⁻¹)′ = −x⁻² = −1/x²** və **(√x)′ = (x^(1/2))′ = (1/2)·x^(−1/2) = 1/(2√x)**. Diferensiallamadan əvvəl kökləri və kəsrləri qüvvət şəklində yaz: ∛x = x^(1/3), 1/x³ = x⁻³.

**3. Cəm və sabit vuruq.** **Cəmin** (və ya fərqin) törəməsi törəmələrin cəminə (və ya fərqinə) bərabərdir: **(f ± g)′ = f′ ± g′**. **Sabit vuruq** törəmə işarəsi xaricinə çıxarılır: **(c·f)′ = c·f′**. Bu qaydalar birlikdə istənilən çoxhədlini **hədbəhəd** diferensiallamağa imkan verir: (4x³ − 5x² + 7x − 2)′ = 12x² − 10x + 7. −2 sabiti yox olur, çünki onun törəməsi 0-dır.

**4. Hasilin törəməsi.** İki funksiyanın hasili üçün **(u·v)′ = u′·v + u·v′**. Hasilin törəməsi törəmələrin hasilinə **bərabər deyil**. Nümunə: y = x²(x³ + 1). Burada u = x², u′ = 2x, v = x³ + 1, v′ = 3x², buna görə y′ = 2x(x³ + 1) + x²·3x² = 2x⁴ + 2x + 3x⁴ = **5x⁴ + 2x**. Yoxlama: əvvəlcə mötərizələri açsaq, y = x⁵ + x², y′ = 5x⁴ + 2x — eyni nəticə.

**5. Qismətin törəməsi.** Qismət üçün **(u/v)′ = (u′·v − u·v′)/v²**, burada v ≠ 0. Mənfi işarəsinə görə surətdə sıra vacibdir: əvvəlcə **surətin** törəməsi. Nümunə: y = (x + 1)/(x − 1). u′ = 1, v′ = 1, buna görə y′ = [1·(x − 1) − (x + 1)·1]/(x − 1)² = **−2/(x − 1)²**. Faydalı xüsusi hal: (1/v)′ = −v′/v².

**6. Mürəkkəb funksiyanın törəməsi.** **Mürəkkəb funksiya** funksiyanın funksiyasıdır: y = f(g(x)), burada g **daxili**, f isə **xarici** funksiyadır. Onun törəməsi **[f(g(x))]′ = f′(g(x))·g′(x)**: daxili funksiyanı dəyişmədən xarici funksiyanı diferensialla və daxili funksiyanın törəməsinə vur. Nümunə: y = (3x + 1)⁵: xarici u⁵, daxili 3x + 1, buna görə y′ = 5(3x + 1)⁴ · 3 = **15(3x + 1)⁴**. Başqa nümunə: y = √(x² + 1): y′ = 1/(2√(x² + 1)) · 2x = **x/√(x² + 1)**.
## concepts
- (c)′ = 0, (x)′ = 1, (kx + b)′ = k.
- Qüvvət: istənilən həqiqi n üçün (xⁿ)′ = n·xⁿ⁻¹.
- (f ± g)′ = f′ ± g′; (c·f)′ = c·f′.
- Hasil: (uv)′ = u′v + uv′.
- Qismət: (u/v)′ = (u′v − uv′)/v².
- Mürəkkəb funksiya: (f(g(x)))′ = f′(g(x))·g′(x).
## terms
Diferensiallama (differentiation) :: funksiyanın törəməsinin tapılması prosesi.
Qüvvət qaydası (power rule) :: (xⁿ)′ = n·xⁿ⁻¹ qaydası.
Hasil qaydası (product rule) :: (uv)′ = u′v + uv′ qaydası.
Qismət qaydası (quotient rule) :: (u/v)′ = (u′v − uv′)/v² qaydası.
Mürəkkəb funksiya (composite function) :: f(g(x)) şəklində funksiya.
Mürəkkəb funksiyanın törəməsi qaydası (chain rule) :: [f(g(x))]′ = f′(g(x))·g′(x) qaydası.
## definitions
Diferensiallama qaydaları :: törəmənin tərifindən çıxarılan, sabitlərin və qüvvətlərin törəmələrini verən və funksiyaların cəminin, ədədə hasilinin, hasilinin, qismətinin və kompozisiyasının törəməsini hissələrin törəmələri ilə ifadə edən düsturlar toplusu.
## steps
1. Mümkünsə, kökləri və kəsrləri qüvvət şəklində yaz.
2. Quruluşu müəyyən et: cəm, hasil, qismət və ya kompozisiya.
3. Uyğun qaydanı seç.
4. Hər hissəni ayrıca diferensialla.
5. Hissələri qaydaya uyğun birləşdir.
6. Sadələşdir və mümkünsə başqa üsulla yoxla.
## examples
- (4x³ − 5x² + 7x − 2)′ = **12x² − 10x + 7**.
- (6√x)′ = **3/√x**.
- [x²(x³ + 1)]′ = **5x⁴ + 2x**.
- [(x + 1)/(x − 1)]′ = **−2/(x − 1)²**.
- [(3x + 1)⁵]′ = **15(3x + 1)⁴**.
## applications
Diferensiallama qaydalarından vəziyyət düsturuna görə sürəti və təcili, iqtisadiyyatda son xərcləri və gəliri, kimyəvi reaksiyaların sürətlərini, mühəndis konstruksiyalarının parametrlərin dəyişməsinə həssaslığını və neyron şəbəkələrinin öyrədilməsi üçün qradiyentləri tapmaq üçün istifadə olunur.
## formulas
$$ (xⁿ)′ = n·xⁿ⁻¹ || qüvvət qaydası
$$ (f ± g)′ = f′ ± g′ ;  (c·f)′ = c·f′ || cəm və sabit vuruq
$$ (u·v)′ = u′·v + u·v′ || hasil qaydası
$$ (u/v)′ = (u′·v − u·v′)/v² || qismət qaydası
$$ [f(g(x))]′ = f′(g(x))·g′(x) || mürəkkəb funksiya
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Əsaslar: sabitin törəməsi 0-dır; x-in törəməsi 1-dir; qaydalar tərifdən çıxır. Qüvvət qaydası: x üstü n, n vurulsun x üstü n çıx 1 olur; kök x 1 bölü 2 kök x verir; 1 bölü x mənfi 1 bölü x kvadrat verir. Cəm və vuruq: f üstəgəl g-nin törəməsi f ştrix üstəgəl g ştrixdir; sabit xaricə çıxır; hədbəhəd. Hasil: u ştrix v üstəgəl u v ştrix; u ştrix vurulsun v ştrix deyil. Qismət: u ştrix v çıx u v ştrix; v kvadrata bölünür; v sıfır deyil. Mürəkkəb funksiya: xarici törəmə vurulsun daxili törəmə; məsələn 3x üstəgəl 1 beşinci dərəcədən." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Diferensiallama qaydaları</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Əsaslar</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(c)′ = 0</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(x)′ = 1</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">tərifdən</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Qüvvət</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(xⁿ)′ = n·xⁿ⁻¹</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(√x)′ = 1/(2√x)</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">(1/x)′ = −1/x²</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Cəm, vuruq</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(f + g)′ = f′ + g′</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(c·f)′ = c·f′</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">hədbəhəd</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Hasil</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(uv)′ = u′v + uv′</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">u′·v′ deyil</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">iki toplanan</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Qismət</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(u′v − uv′)/v²</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">v ≠ 0</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">çıxmada sıra</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Mürəkkəb</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">xarici′ · daxili′</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">((3x+1)⁵)′</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">= 15(3x+1)⁴</text></svg><figcaption>Sabit, qüvvət, cəm, hasil, qismət və mürəkkəb funksiya qaydaları ilə demək olar ki, istənilən düsturun törəməsini tərifdən istifadə etmədən tapmaq olar.</figcaption></figure>
## mistakes
- (uv)′ = u′·v′ yazmaq.
- Qismət qaydasının surətində sıranı dəyişmək.
- Daxili funksiyanın törəməsinə vurmağı unutmaq.
- −1/x² əvəzinə (1/x)′ = 1/x² yazmaq.
- Sabit toplananın törəməsinin 0 olduğunu unutmaq.
## memorize
- (xⁿ)′ = n·xⁿ⁻¹.
- (√x)′ = 1/(2√x); (1/x)′ = −1/x².
- (uv)′ = u′v + uv′.
- (u/v)′ = (u′v − uv′)/v².
- Mürəkkəb: xarici′ × daxili′.
## connections
Bu dərs **Törəmənin tərifi**, **Funksiyanın limiti**, **Rasional üstlü qüvvət** və **n-ci dərəcədən kök** mövzularına əsaslanır.
## advanced
**Hasil qaydasının isbatı.** Δ(uv) = (u + Δu)(v + Δv) − uv = Δu·v + u·Δv + Δu·Δv. Δx-ə bölüb Δx → 0 etsək, sonuncu toplanan 0-a yaxınlaşır (çünki Δu → 0) və u′v + uv′ alınır.

**Leybnis işarələri.** Əgər y = f(u) və u = g(x) olarsa, dy/dx = (dy/du)·(du/dx); bu yazılış qaydanı kəsrlərin vurulmasına bənzədir və yadda saxlamağa kömək edir.
## summary
Bütün diferensiallama qaydaları törəmənin tərifindən çıxır. Sabitin törəməsi 0, x-in törəməsi 1-dir, (xⁿ)′ = n·xⁿ⁻¹ qaydası isə köklər və tərs kəmiyyətlər daxil olmaqla istənilən həqiqi üst üçün işləyir. Cəmlər və fərqlər hədbəhəd diferensiallanır, sabit vuruqlar isə xaricə çıxarılır. Hasil üçün (uv)′ = u′v + uv′, qismət üçün v ≠ 0 olmaqla (u/v)′ = (u′v − uv′)/v². f(g(x)) mürəkkəb funksiyası üçün daxili funksiyadan hesablanmış xarici funksiyanın törəməsi daxili funksiyanın törəməsinə vurulur. Bu qaydaları birləşdirərək demək olar ki, istənilən düsturu tez diferensiallamaq olar.
## revision
- Əsas törəmələr.
- Qüvvət qaydası.
- Cəm və sabit vuruq.
- Hasilin törəməsi.
- Qismətin törəməsi.
- Mürəkkəb funksiyanın törəməsi.
## practice
(2x⁴ − 3x + 8)′ tap. :: **8x³ − 3.**
(1/x²)′ tap. :: **(x⁻²)′ = −2x⁻³ = −2/x³.**
[(x² + 3)(2x − 1)]′ tap. :: **2x(2x − 1) + (x² + 3)·2 = 6x² − 2x + 6.**
[(2x − 5)⁴]′ tap. :: **4(2x − 5)³ · 2 = 8(2x − 5)³.**
## mcq
(x⁷)′ nəyə bərabərdir? | 7x⁷ | *7x⁶ | x⁶ | 6x⁷ || Qüvvət.
(√x)′ nəyə bərabərdir? | 2√x | *1/(2√x) | √x/2 | 1/√x || Qüvvət.
(uv)′ nəyə bərabərdir? | u′v′ | *u′v + uv′ | u′v − uv′ | (u′v − uv′)/v² || Hasil.
[(5x + 2)³]′ nəyə bərabərdir? | 3(5x + 2)² | *15(5x + 2)² | 5(5x + 2)³ | 15(5x + 2)³ || Mürəkkəb funksiya.
## written
y = x/(x² + 1) funksiyasının törəməsini tap və sadələşdir. :: **u = x, u′ = 1, v = x² + 1, v′ = 2x. y′ = [1·(x² + 1) − x·2x]/(x² + 1)² = (1 − x²)/(x² + 1)².**
y = √(4 − x²) funksiyasının törəməsini tap və hansı qaydadan istifadə etdiyini izah et. :: **Bu, mürəkkəb funksiyadır: xarici √u, daxili 4 − x². Mürəkkəb funksiyanın törəməsi qaydasına görə y′ = 1/(2√(4 − x²)) · (−2x) = −x/√(4 − x²).**
## assessment
Sabitin törəməsi… | 1-dir | *0-dır | sabitin özüdür | təyin olunmayıb || Əsaslar.
(1/x)′ nəyə bərabərdir? | 1/x² | *−1/x² | ln x | −1/x || Qüvvət.
(3x⁵)′ nəyə bərabərdir? | 5x⁴ | *15x⁴ | 3x⁴ | 15x⁵ || Sabit vuruq.
Qismət qaydasının surəti… | uv′ − u′v | *u′v − uv′ | u′v + uv′ | u′v′ || Qismət.
Mürəkkəb funksiya qaydasında xarici törəmə nəyə vurulur? | xarici funksiyaya | *daxili funksiyanın törəməsinə | daxili funksiyaya | 2-yə || Mürəkkəb funksiya.
[(x² + 1)²]′ nəyə bərabərdir? | 2(x² + 1) | *4x(x² + 1) | 2x(x² + 1) | 4x || Mürəkkəb funksiya.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr və analizin başlanğıcı dərsliyi, 11-ci sinif.
- OpenStax — Calculus Volume 1, Chapter 3: Derivatives (openstax.org).
- Khan Academy — Differentiation: definition and basic rules (khanacademy.org).
