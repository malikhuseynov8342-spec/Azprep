@title Toxunanın tənliyi
@level 11-ci sinif · Riyaziyyat · Törəmə
## intro
İpə bağlanmış daşı fırlat və burax: o, çevrə üzrə deyil, buraxılma nöqtəsində çevrəyə yalnız toxunan düz xətt — **toxunan** boyunca uçacaq. Döngədəki avtomobil, təpədəki velosipedçi, linzadakı işıq şüası: hər an onların istiqaməti toxunanla verilir. Analiz **törəmənin** köməyi ilə istənilən hamar qrafikə toxunanın tənliyini yazmağa imkan verir. Bu dərsdə törəmənin həndəsi mənasını, toxunanın tənliyini, verilmiş meylli və ya verilmiş düz xəttə paralel toxunanları necə tapmağı, üfüqi toxunanları, toxunanın meyl bucağını və toxunanların sürətli təqribi qiymətləri necə verdiyini öyrənəcəksən.
## objectives
- Törəmənin həndəsi mənasını izah etmək.
- y = f(x) qrafikinə x₀ nöqtəsində toxunanın tənliyini yazmaq.
- Toxunanın verilmiş meylə malik olduğu və ya düz xəttə paralel olduğu nöqtəni tapmaq.
- Üfüqi toxunanları və toxunan ilə Ox oxu arasındakı bucağı tapmaq.
- Təqribi hesablamalar üçün toxunandan istifadə etmək.
## explanation
**1. Törəmənin həndəsi mənası.** f′(x₀) törəməsi y = f(x) qrafikinə (x₀; f(x₀)) nöqtəsində çəkilmiş toxunanın **bucaq əmsalına k** bərabərdir: **k = f′(x₀) = tg α**, burada α toxunan ilə **Ox oxunun** müsbət istiqaməti arasındakı bucaqdır. f′(x₀) > 0 olarsa, toxunan yuxarı qalxır (α itidir); f′(x₀) < 0 olarsa, aşağı enir (α kordur); f′(x₀) = 0 olarsa, toxunan üfüqidir.

**2. Toxunanın tənliyi.** (x₀; y₀) nöqtəsindən keçən və bucaq əmsalı k olan düz xəttin tənliyi y − y₀ = k(x − x₀)-dır. Toxunan üçün y₀ = f(x₀) və k = f′(x₀), buna görə **y = f(x₀) + f′(x₀)(x − x₀)**. Düstur üçün yalnız iki ədəd lazımdır: x₀ nöqtəsində funksiyanın **qiyməti** və onun **törəməsinin qiyməti**. f x₀ nöqtəsində diferensiallanmırsa (məsələn, qrafikin sınıq nöqtəsində), orada sonlu meylli toxunan yoxdur.

**3. Alqoritm.** x₀ nöqtəsində toxunanı yazmaq üçün: **1)** f(x₀)-ı tap; **2)** f′(x)-i, sonra f′(x₀)-ı tap; **3)** düsturda yerinə yaz və sadələşdir. Nümunə: f(x) = x³ − 2x, x₀ = 1. Onda f(1) = 1 − 2 = −1; f′(x) = 3x² − 2, f′(1) = 1. Toxunan: y = −1 + 1·(x − 1), yəni **y = x − 2**. Yoxlama: x = 1 olduqda düz xətt y = −1 verir — nöqtə qrafikin üzərindədir.

**4. Verilmiş meylli toxunan.** Bəzən nöqtə məlum deyil, lakin meyl verilib — məsələn, toxunan y = kx + b düz xəttinə **paralel** olmalıdır. Paralel düz xətlərin **bucaq əmsalları bərabərdir**, buna görə **f′(x₀) = k** tənliyini həll edirik. Nümunə: y = x² qrafikinə y = 4x + 1 düz xəttinə paralel toxunanı tapaq. f′(x) = 2x = 4 tənliyindən x₀ = 2, f(2) = 4, buna görə toxunan y = 4 + 4(x − 2), yəni **y = 4x − 4**. f′(x₀) = k tənliyinin bir neçə kökü varsa, belə toxunanlar bir neçədir; kökü yoxdursa, toxunan da yoxdur.

**5. Üfüqi toxunanlar və bucaqlar.** **f′(x₀) = 0** olduqda toxunan **üfüqidir**. Belə nöqtələr çox vaxt qrafikin zirvələri və çuxurlarıdır: y = x² − 6x + 5 üçün f′(x) = 2x − 6 = 0 tənliyindən x₀ = 3 alınır və təpədəki toxunan y = f(3) = **−4**-dür. Toxunanın **bucağı** tg α = f′(x₀) bərabərliyindən tapılır: y = sin x üçün x₀ = 0 nöqtəsində tg α = cos 0 = 1, buna görə **α = 45°**. Toxunma nöqtəsində toxunana perpendikulyar düz xəttə **normal** deyilir; onun bucaq əmsalı −1/f′(x₀)-dır.

**6. Xətti yaxınlaşma.** x₀ yaxınlığında toxunan qrafikə çox yaxındır, buna görə kiçik Δx = x − x₀ dəyişmələrində **f(x) ≈ f(x₀) + f′(x₀)(x − x₀)**. Nümunə: √4,1. f(x) = √x, x₀ = 4 götürək: f(4) = 2, f′(x) = 1/(2√x), f′(4) = 1/4. Onda √4,1 ≈ 2 + (1/4)·0,1 = **2,025** (dəqiq qiymət 2,0248…). Mühəndislər və fiziklər belə yaxınlaşmalardan daim istifadə edirlər, məsələn, kiçik bucaqlar üçün sin x ≈ x.
## concepts
- k = f′(x₀) = tg α: toxunanın bucaq əmsalı.
- Toxunan: y = f(x₀) + f′(x₀)(x − x₀).
- Alqoritm: f(x₀), f′(x₀), yerinə yazma.
- Verilmiş meyl: f′(x₀) = k həll et; paralel düz xətlərin k-ları bərabərdir.
- Üfüqi toxunan: f′(x₀) = 0; normalın meyli −1/f′(x₀).
- Yaxınlaşma: f(x) ≈ f(x₀) + f′(x₀)Δx.
## terms
Toxunan (tangent line) :: qrafikə nöqtədə toxunan və orada qrafiklə eyni meylə malik düz xətt.
Bucaq əmsalı (slope) :: y = kx + b-də tg α-ya bərabər olan k ədədi.
Toxunma nöqtəsi (point of contact) :: toxunanın qrafikə toxunduğu (x₀; f(x₀)) nöqtəsi.
Normal (normal) :: toxunma nöqtəsində toxunana perpendikulyar düz xətt.
Üfüqi toxunan (horizontal tangent) :: bucaq əmsalı 0 olan toxunan.
Xətti yaxınlaşma (linear approximation) :: x₀ yaxınlığında funksiyanın toxunanla əvəz edilməsi.
## definitions
Toxunanın tənliyi :: diferensiallanan y = f(x) funksiyasının qrafikinə (x₀; f(x₀)) nöqtəsində toxunan düz xəttin y = f(x₀) + f′(x₀)(x − x₀) tənliyi; onun bucaq əmsalı k = f′(x₀) = tg α törəmənin həndəsi mənasını ifadə edir.
## steps
1. x₀-ı yaz (və ya meyl şərtindən tap).
2. f(x₀)-ı hesabla.
3. f′(x) törəməsini tap.
4. f′(x₀)-ı hesabla.
5. y = f(x₀) + f′(x₀)(x − x₀) düsturunda yerinə yaz.
6. y = kx + b şəklinə sal və nöqtəni yoxla.
## examples
- y = x³ − 2x, x₀ = 1 → **y = x − 2**.
- y = x², y = 4x + 1-ə paralel → **y = 4x − 4**.
- y = x² − 6x + 5: x₀ = 3-də üfüqi toxunan **y = −4**.
- y = sin x, x₀ = 0: bucaq **45°**, toxunan y = x.
- √4,1 ≈ **2,025**.
## applications
Toxunanlar müəyyən andakı hərəkət istiqamətini, çevrəvi hərəkətdən qopan cismin trayektoriyasını, işığın əyri güzgü və linzalardan əks olunmasını, yollar və dəmir yolu döngələri arasında hamar keçidlərin layihələndirilməsini, həmçinin mühəndis və fizika hesablamalarında sürətli təqribi qiymətləri təsvir edir.
## formulas
$$ k = f′(x₀) = tg α || törəmənin həndəsi mənası
$$ y = f(x₀) + f′(x₀)(x − x₀) || toxunanın tənliyi
$$ f′(x₀) = k || verilmiş meylli toxunan
$$ k(normal) = −1/f′(x₀) || normal
$$ f(x₀ + Δx) ≈ f(x₀) + f′(x₀)·Δx || xətti yaxınlaşma
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Məna: bucaq əmsalı k x0-da f ştrixə bərabərdir; k tangens alfaya bərabərdir; alfa Ox oxu ilə bucaqdır. Tənlik: y bərabərdir f x0 üstəgəl f ştrix x0 vurulsun x çıx x0; nöqtə və meyl; düz xətt. Alqoritm: f x0-ı tap; f ştrix x0-ı tap; yerinə yaz. Verilmiş meyl: f ştrix x0 bərabərdir k tənliyini həll et; paralel düz xətlərin k-ları bərabərdir; nöqtəni tap. Üfüqi: f ştrix 0-a bərabərdir; zirvə və ya çuxur; tangens alfa 0-a bərabərdir. Təqribi hesablama: f x təxminən toxunanın qiymətidir; kök 4,1 təxminən 2,025; kiçik dəyişmələrdə." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Toxunanın tənliyi</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Məna</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">k = f′(x₀)</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">k = tg α</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">Ox ilə bucaq</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Tənlik</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">y = f(x₀) + f′(x₀)(x − x₀)</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">nöqtə + meyl</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">düz xətt</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Alqoritm</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1) f(x₀)</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">2) f′(x₀)</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">3) yerinə yaz</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Verilmiş k</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f′(x₀) = k</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">paralel: k bərabər</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">nöqtəni tap</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Üfüqi</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f′(x₀) = 0</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">zirvə, çuxur</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">tg α = 0</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Təqribi</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f(x) ≈ toxunan</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">√4,1 ≈ 2,025</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">kiçik Δx</text></svg><figcaption>x0 nöqtəsində toxunanın bucaq əmsalı f ştrix x0-dır, buna görə onun tənliyi y = f(x0) + f′(x0)(x − x0); x0 yaxınlığında o, əyrini təqribən əvəz edir.</figcaption></figure>
## mistakes
- Tənlikdə f′(x₀) ədədi əvəzinə f′(x) yazmaq.
- Törəmə tapılmamışdan əvvəl x₀-ı f-ə yazmaq.
- Nöqtənin ordinatı f(x₀)-ı unutmaq.
- “Paralel” (bərabər k) ilə “perpendikulyar”ı (hasil −1) qarışdırmaq.
- Triqonometrik törəmələrdə radian əvəzinə dərəcədən istifadə etmək.
## memorize
- k = f′(x₀) = tg α.
- y = f(x₀) + f′(x₀)(x − x₀).
- Paralel ⇒ bərabər k.
- Üfüqi toxunan: f′(x₀) = 0.
- f(x) ≈ f(x₀) + f′(x₀)Δx.
## connections
Bu dərs **Törəmənin tərifi**, **Diferensiallama qaydaları**, **Elementar funksiyaların törəmələri** və **Çevrəyə toxunan** mövzularına əsaslanır.
## advanced
**Xarici nöqtədən keçən toxunanlar.** y = f(x) qrafikinə qrafikdən kənarda olan (p; q) nöqtəsindən keçən toxunanları tapmaq üçün naməlum x₀ nöqtəsində ümumi toxunanı yaz və onun (p; q)-dan keçməsini tələb et: q = f(x₀) + f′(x₀)(p − x₀); sonra x₀-a nəzərən həll et.

**Nyuton üsulu.** f(x) = 0 tənliyini həll etmək üçün x₀-dan başla və qrafiki toxunanla əvəz et: növbəti yaxınlaşma x₁ = x₀ − f(x₀)/f′(x₀). Təkrarlama çox tez yığılır; kalkulyatorlar kökləri hesablamaq üçün oxşar üsullardan istifadə edir.
## summary
f′(x₀) törəməsi qrafikə (x₀; f(x₀)) nöqtəsində toxunanın bucaq əmsalıdır: k = f′(x₀) = tg α, burada α Ox oxu ilə bucaqdır. Toxunanın tənliyi y = f(x₀) + f′(x₀)(x − x₀)-dır; onu yazmaq üçün f(x₀), f′(x₀) hesablanır və yerinə yazılır. Meyl verilərsə — məsələn, toxunan y = kx + b-yə paraleldirsə — f′(x₀) = k həll olunur və nöqtə tapılır. Üfüqi toxunanlar f′(x₀) = 0 olan yerlərdə olur, normalın meyli isə −1/f′(x₀)-dır. x₀ yaxınlığında toxunan funksiyanı təqribən əvəz edir: f(x₀ + Δx) ≈ f(x₀) + f′(x₀)Δx və bu, √4,1 ≈ 2,025 kimi sürətli qiymətləndirmələr verir.
## revision
- Törəmənin həndəsi mənası.
- Toxunanın tənliyi.
- Alqoritm.
- Verilmiş meylli toxunan.
- Üfüqi toxunanlar və bucaqlar.
- Xətti yaxınlaşma.
## practice
y = x² + 1 qrafikinə x₀ = 2 nöqtəsində toxunanı yaz. :: **f(2) = 5, f′(2) = 4: y = 5 + 4(x − 2) = 4x − 3.**
y = 1/x qrafikinə x₀ = −1 nöqtəsində toxunanın bucaq əmsalını tap. :: **f′(x) = −1/x², f′(−1) = −1.**
y = x² − 4x qrafikinə toxunan hansı nöqtədə üfüqidir? :: **f′(x) = 2x − 4 = 0, x₀ = 2, nöqtə (2; −4).**
y = x³ qrafikinə x₀ = 0 nöqtəsində toxunan ilə Ox oxu arasındakı bucağı tap. :: **f′(0) = 0, buna görə α = 0°: toxunan Ox oxunun özüdür.**
## mcq
x₀ nöqtəsində toxunanın bucaq əmsalı… | f(x₀) | *f′(x₀) | x₀ | f″(x₀) || Məna.
y = x² qrafikinə x₀ = 1 nöqtəsində toxunan… | y = x + 1 | *y = 2x − 1 | y = 2x + 1 | y = x² || Tənlik.
y = 3x − 5-ə paralel toxunanın bucaq əmsalı… | −5 | *3 | −1/3 | 5 || Verilmiş meyl.
Toxunan nə vaxt üfüqidir? | f(x₀) = 0 | *f′(x₀) = 0 | x₀ = 0 | f′(x₀) = 1 || Üfüqi.
## written
y = eˣ qrafikinə x₀ = 0 nöqtəsində toxunanın tənliyini yaz və onun köməyi ilə e^0,1-i qiymətləndir. :: **f(0) = 1, f′(x) = eˣ, f′(0) = 1, buna görə toxunan y = 1 + x. Onda e^0,1 ≈ 1 + 0,1 = 1,1 (dəqiq qiymət təxminən 1,105).**
y = x³ − 3x qrafikinə y = 9x + 2 düz xəttinə paralel toxunanı tap. :: **f′(x) = 3x² − 3 = 9 tənliyindən x² = 4, x₀ = 2 və ya x₀ = −2. x₀ = 2 üçün: f(2) = 2, y = 2 + 9(x − 2) = 9x − 16. x₀ = −2 üçün: f(−2) = −2, y = −2 + 9(x + 2) = 9x + 16. İki toxunan var.**
## assessment
f′(x₀)-ın həndəsi mənası… | qrafik altındakı sahədir | *toxunanın bucaq əmsalıdır | funksiyanın qiymətidir | Ox ilə kəsişmə nöqtəsidir || Məna.
y = f(x₀) + f′(x₀)(x − x₀)-da f(x₀) ədədi… | bucaq əmsalıdır | *toxunma nöqtəsinin ordinatıdır | bucaqdır | törəmədir || Tənlik.
y = sin x qrafikinə x₀ = 0 nöqtəsində toxunan Ox oxu ilə hansı bucağı əmələ gətirir? | 30° | *45° | 60° | 90° || Bucaqlar.
f′(x₀) = 2 olduqda normalın bucaq əmsalı… | 2 | *−1/2 | 1/2 | −2 || Normal.
x₀ = 9 nöqtəsində toxunanla √9,2-nin təqribi qiyməti… | 3,1 | *3,033 | 3,2 | 3,01 || Yaxınlaşma.
Paralel düz xətlərin… | perpendikulyar k-ları var | *bərabər k-ları var | əks k-ları var | sıfır k-ları var || Verilmiş meyl.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr və analizin başlanğıcı dərsliyi, 11-ci sinif.
- OpenStax — Calculus Volume 1, Sections 3.1, 4.2: Tangent lines and linear approximation (openstax.org).
- Khan Academy — Tangent lines and linear approximation (khanacademy.org).
