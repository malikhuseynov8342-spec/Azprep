@title Transformatorlar
@level 11-ci sinif · Fizika · Elektromaqnit rəqsləri və dalğaları
## intro
Elektrik stansiyası elektrik enerjisini təxminən 10–20 kV gərginlikdə hasil edir, yüksək gərginlikli xətlər onu bütün ölkə boyu yüzlərlə kilovoltda ötürür, otağındakı rozetka 220 V verir, telefonun isə cəmi 5 V-la dolur. Bütün bu dəyişiklikləri **transformatorlar** — dəyişən cərəyanın gərginliyini dəyişən, heç bir hərəkətli hissəsi olmayan qurğular həyata keçirir. Qapalı dəmir içlikli ilk praktik transformatorları 1885-ci ildə Budapeştdə mühəndislər Sipernovski, Blati və Deri qurdular və onlar müasir enerji şəbəkəsini mümkün etdi. Bu dərsdə transformatorun quruluşunu, niyə yalnız dəyişən cərəyanla işlədiyini, transformasiya əmsalını, cərəyanlar arasındakı əlaqəni, FİƏ-ni və itkiləri, həmçinin elektrik enerjisinin niyə yüksək gərginlikdə ötürüldüyünü öyrənəcəksən.
## objectives
- Transformatorun quruluşunu təsvir etmək.
- Onun iş prinsipini qarşılıqlı induksiya ilə izah etmək.
- U₁/U₂ = N₁/N₂-ni tətbiq etmək, artırıcı və azaldıcı transformatorları fərqləndirmək.
- Dolaqlardakı cərəyanları əlaqələndirmək və FİƏ-ni hesablamaq.
- Elektrik enerjisinin niyə yüksək gərginlikdə ötürüldüyünü izah etmək.
## explanation
**1. Quruluş.** Transformator nazik izolyasiya olunmuş polad lövhələrdən yığılmış **qapalı içlikdən** və iki (və ya daha çox) **dolaqdan** ibarətdir. N₁ sarğılı **birinci dolaq** dəyişən cərəyan mənbəyinə, N₂ sarğılı **ikinci dolaq** isə yükə qoşulur. Dolaqlar elektrik baxımından birləşdirilməyib — enerji birindən digərinə yalnız içlikdəki **maqnit sahəsi** vasitəsilə keçir. Transformatorlar enerji doldurucularındakı kiçik qurğulardan elektrik stansiyalarındakı yüzlərlə meqavolt-amperlik nəhəng aqreqatlara qədər olur.

**2. İş prinsipi.** Birinci dolaqdakı dəyişən cərəyan içlikdə **dəyişən maqnit seli** yaradır. İçlik bu seli ikinci dolaqdan keçirir və Faradey qanununa görə hər iki dolağın hər sarğısında EHQ yaranır — bu, **qarşılıqlı induksiyadır**. Hər sarğıda EHQ eyni olduğundan dolağın gərginliyi onun sarğılarının sayı ilə mütənasibdir. Transformator **sabit cərəyanla işləmir**: sabit cərəyan sabit sel verir, sabit sel isə heç nə yaratmır.

**3. Transformasiya əmsalı.** İtkiləri az olan transformator üçün **U₁/U₂ = N₁/N₂ = k**, burada k **transformasiya əmsalıdır**. **N₂ > N₁** (k < 1) olarsa, transformator **artırıcıdır**: gərginliyi artırır. **N₂ < N₁** (k > 1) olarsa, **azaldıcıdır**. Nümunə: N₁ = 1 000, N₂ = 50, U₁ = 220 V olduqda U₂ = 220·50/1 000 = **11 V**. İkinci dolaq açıq olduqda (boş gediş) birinci dolaq çox kiçik cərəyan sərf edir, çünki birinci dolağın öz-özünə induksiyası cərəyana əks təsir göstərir.

**4. Cərəyanlar və FİƏ.** **İdeal** transformatorda daxil olan güc çıxan gücə bərabərdir: **U₁I₁ = U₂I₂**, buna görə **I₁/I₂ = N₂/N₁**. Gərginliyi artıran transformator **cərəyanı** bir o qədər **azaldır**, və əksinə. Yuxarıdakı nümunədə yük I₂ = 2 A sərf edirsə, birinci dolağın cərəyanı I₁ = 2·11/220 = **0,1 A**-dir. Real transformatorların **FİƏ**-si η = P₂/P₁ **95–99 %**-dir. İtkilər dolaqların qızmasından (I²R), içlikdəki **burulğanlı cərəyanlardan** (nazik izolyasiya olunmuş lövhələrdən istifadə etməklə azaldılır) və poladın təkrar-təkrar maqnitlənməsindən yaranır.

**5. Elektrik enerjisinin ötürülməsi.** R müqavimətli xətdə itirilən güc **ΔP = I²R**-dir, verilmiş P = UI gücündə isə cərəyan I = P/U-dur. Nümunə: 10 MVt-ı 10 kV-da 5 Om müqavimətli xətt boyu ötürmək üçün I = 1 000 A lazımdır və itkilər 1 000²·5 = **5 MVt** — gücün yarısı olur. 500 kV-da I = 20 A, itkilər isə cəmi 20²·5 = **2 kVt**-dır, yəni **2 500 dəfə az**. Buna görə elektrik stansiyalarındakı artırıcı transformatorlar gərginliyi **110–500 kV**-luq xətlər üçün artırır, yarımstansiyalardakı azaldıcı transformatorlar isə onu istehlakçılar üçün pillə-pillə 10 kV, 380 V və 220 V-a qədər azaldır.

**6. Digər tətbiqlər.** Transformatorlardan telefon və noutbuk enerji doldurucularında (çox vaxt impuls qida bloklarında kiçik yüksəktezlikli transformatorlar kimi), qaynaq aparatlarında (aşağı gərginlik, çox böyük cərəyan), mikrodalğalı sobalarda və köhnə televizorlarda (yüksək gərginlik), adi cihazlara nəhəng cərəyan və gərginlikləri ölçməyə imkan verən ölçü transformatorlarında və səs avadanlığında səsgücləndiriciləri gücləndiricilərlə uzlaşdırmaq üçün istifadə olunur. Ayırıcı transformatorlar həmçinin **təhlükəsizliyi** artırır, çünki ikinci dövrə şəbəkə ilə elektrik baxımından əlaqəli deyil.
## concepts
- Nazik izolyasiya olunmuş polad lövhələrdən içlik; N₁ birinci və N₂ ikinci dolaq.
- Qarşılıqlı induksiya; yalnız dəyişən cərəyanla işləyir.
- U₁/U₂ = N₁/N₂ = k; N₂ > N₁ olduqda artırıcı, N₂ < N₁ olduqda azaldıcı.
- İdeal: U₁I₁ = U₂I₂, buna görə I₁/I₂ = N₂/N₁.
- FİƏ 95–99 %; itkilər: dolaqlar, burulğanlı cərəyanlar, maqnitlənmə.
- Xətdəki ΔP = I²R itkiləri yüksək gərginliklə azaldılır.
## terms
Transformator (transformer) :: qarşılıqlı induksiya hesabına dəyişən cərəyanın gərginliyini dəyişən qurğu.
Birinci dolaq (primary winding) :: dəyişən cərəyan mənbəyinə qoşulmuş dolaq.
İkinci dolaq (secondary winding) :: yükə qoşulmuş dolaq.
Transformasiya əmsalı (transformation ratio) :: k = N₁/N₂ = U₁/U₂.
Qarşılıqlı induksiya (mutual induction) :: bir dövrədə cərəyanın dəyişməsi zamanı digərində EHQ-nin yaranması.
Yarımstansiya (substation) :: transformatorların şəbəkənin gərginliyini dəyişdiyi obyekt.
## definitions
Transformator :: qapalı polad içlikdən və iki dolaqdan ibarət olan, qarşılıqlı induksiya hesabına dəyişən cərəyanın gərginliyini U₁/U₂ = N₁/N₂ nisbətində dəyişən qurğu; bu zaman cərəyanlar əks nisbətdə, I₁/I₂ = N₂/N₁ dəyişir, FİƏ isə 95–99 %-dir.
## steps
1. N₁, N₂ və məlum gərginliyi və ya cərəyanı yaz.
2. k = N₁/N₂-ni tap və müəyyən et: artırıcı, yoxsa azaldıcı.
3. Digər gərginliyi U₁/U₂ = N₁/N₂-dən tap.
4. Cərəyanları U₁I₁ = U₂I₂-dən tap (ideal transformator).
5. Güclər verilibsə, η = P₂/P₁-i tap.
6. Ötürmə üçün müxtəlif gərginliklərdə I²R itkilərini müqayisə et.
## examples
- N₁ = 1 000, N₂ = 50, 220 V: **U₂ = 11 V**, azaldıcı.
- Bu halda I₂ = 2 A: **I₁ = 0,1 A**.
- N₁ = 200, N₂ = 4 000, 10 kV: **U₂ = 200 kV**, artırıcı.
- 10 kV-da 5 Om-dan 10 MVt: **itki 5 MVt**.
- Eyni şey 500 kV-da: **itki 2 kVt**.
## applications
Transformatorlardan vahid enerji sisteminin elektrik stansiyalarında və yarımstansiyalarında, enerji doldurucularında və qida bloklarında, qaynaq aparatlarında, mikrodalğalı sobalarda, dəmir yollarının elektrikləşdirilməsində, sayğaclar üçün ölçü transformatorlarında, səs gücləndiricilərində, vanna otaqlarında və laboratoriyalarda təhlükəsizlik üçün ayırıcı transformatorlarda istifadə olunur.
## formulas
$$ U₁/U₂ = N₁/N₂ = k || transformasiya əmsalı
$$ U₁I₁ = U₂I₂ || ideal transformator
$$ I₁/I₂ = N₂/N₁ || cərəyanlar
$$ η = P₂/P₁ || FİƏ
$$ ΔP = I²R = (P/U)²·R || xətdə itkilər
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Quruluş: qapalı dəmir içlik üzərində iki sarğac; N1 sarğılı birinci sarğac; N2 sarğılı ikinci sarğac. Prinsip: qarşılıqlı induksiya; içlikdə dəyişən sel; yalnız dəyişən cərəyanla işləyir. Nisbət: U1 bölü U2 bərabərdir N1 bölü N2; k transformasiya əmsalıdır; N2 N1-dən böyükdürsə, artırıcı. Cərəyanlar: ideal transformator üçün U1 I1 bərabərdir U2 I2; I1 bölü I2 bərabərdir N2 bölü N1; daha çox gərginlik — daha az cərəyan. Nümunə: 1000 və 50 sarğı; 220 voltdan 11 volta; 2 amperə 0,1 amper uyğundur. Ötürmə: itkilər I kvadrat R-dir; yüksək gərginlik kiçik cərəyan verir; 110–500 kilovoltluq xətlər." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Transformatorlar</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Quruluş</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">iki sarğac</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">qapalı dəmir içlik</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">N₁ və N₂ sarğı</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Prinsip</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">qarşılıqlı induksiya</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">dəyişən sel</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">yalnız dəyişən cərəyan</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Nisbət</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">U₁/U₂ = N₁/N₂ = k</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">artırıcı: N₂ > N₁</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">azaldıcı: N₂ < N₁</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Cərəyanlar</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">U₁I₁ ≈ U₂I₂</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">I₁/I₂ = N₂/N₁</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">çox U → az I</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Nümunə</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1000 → 50 sarğı</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">220 V → 11 V</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">2 A ↔ 0,1 A</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Ötürmə</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">itkilər I²R</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">yüksək U → kiçik I</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">110–500 kV xətlər</text></svg><figcaption>Transformator dəyişən gərginliyi sarğıların sayı ilə mütənasib dəyişir, U₁/U₂ = N₁/N₂; gərginliyin artırılması cərəyanı azaldır, bu da elektrik ötürmə xətlərində I²R itkilərini azaldır.</figcaption></figure>
## mistakes
- Transformatorun sabit cərəyanla işlədiyini düşünmək.
- Artırıcı transformatorun gücü artırdığını düşünmək.
- N₂/N₁ əvəzinə I₁/I₂ = N₁/N₂ yazmaq.
- k = N₁/N₂ transformasiya əmsalını N₂/N₁ ilə qarışdırmaq.
- İtkilərin cərəyanın kvadratından asılı olduğunu unutmaq.
## memorize
- U₁/U₂ = N₁/N₂.
- Çox gərginlik → az cərəyan.
- Yalnız dəyişən cərəyan.
- η = 95–99 %.
- ΔP = I²R.
## connections
Bu dərs **Dəyişən cərəyan**, **Elektromaqnit induksiyası**, **Öz-özünə induksiya**, **Cərəyanın işi və gücü** və **İstilik mühərrikləri və FİƏ** mövzularına əsaslanır.
## advanced
**Dəmir içlik nə üçündür.** Poladın maqnit nüfuzluğu çox böyükdür, buna görə birinci dolağın yaratdığı selin demək olar ki, hamısı ikinci dolaqdan keçir; içlik olmasaydı, selin böyük hissəsi itərdi. Lövhələr bir-birindən izolyasiya olunur ki, burulğanlı cərəyanlar bütün içlik boyunca axa bilməsin.

**Yüksək gərginlikli sabit cərəyanla ötürmə.** Çox uzun xətlər və sualtı kabellər üçün enerji bəzən yüksək gərginlikli sabit cərəyanla ötürülür: çeviricilər bir ucda dəyişən cərəyanı sabit cərəyana, digər ucda isə yenidən dəyişən cərəyana çevirir, çünki sabit cərəyan xətlərində uzun məsafələrdə reaktiv itkilər olmur.
## summary
Transformator nazik izolyasiya olunmuş polad lövhələrdən ibarət qapalı içlikdən, dəyişən cərəyan mənbəyinə qoşulmuş N₁ sarğılı birinci dolaqdan və yükə qoşulmuş N₂ sarğılı ikinci dolaqdan ibarətdir. Birinci dolağın yaratdığı dəyişən sel qarşılıqlı induksiya hesabına ikinci dolaqda EHQ yaradır, buna görə transformator yalnız dəyişən cərəyanla işləyir. Gərginliklər U₁/U₂ = N₁/N₂ = k nisbətindədir: artırıcı transformatorda N₂ > N₁, azaldıcıda N₂ < N₁. İdeal transformatorda U₁I₁ = U₂I₂-dir, buna görə gərginliyin artırılması cərəyanı azaldır, real transformatorların FİƏ-si isə 95–99 %-ə çatır. Xətdəki itkilər ΔP = I²R olduğundan elektrik enerjisi 110–500 kV-da ötürülür və yarımstansiyalarda 220 V-a qədər azaldılır.
## revision
- Quruluş.
- İş prinsipi.
- Transformasiya əmsalı.
- Cərəyanlar və FİƏ.
- Elektrik enerjisinin ötürülməsi.
- Digər tətbiqlər.
## practice
Transformatorun N₁ = 500 və N₂ = 2 500 sarğısı var. U₁ = 220 V olarsa, U₂-ni tap. :: **U₂ = 220·2 500/500 = 1 100 V; o, artırıcıdır.**
Azaldıcı transformator 220 V-u 22 V-a çevirir. Transformasiya əmsalını tap. :: **k = 220/22 = 10.**
İdeal transformator 12 V və 5 A verir. 220 V-da birinci dolağın cərəyanını tap. :: **I₁ = 12·5/220 ≈ 0,27 A.**
Daxil olan güc 1 000 Vt, çıxan güc 960 Vt-dır. FİƏ-ni tap. :: **η = 960/1 000 = 0,96 = 96 %.**
## mcq
Transformator nə ilə işləyir? | yalnız sabit cərəyanla | *yalnız dəyişən cərəyanla | istənilən cərəyanla | cərəyansız || Prinsip.
N₂ > N₁ olarsa, transformator… | azaldıcıdır | *artırıcıdır | idealdır | nasazdır || Nisbət.
İdeal transformatorda gərginliyin 10 dəfə artırılması… | cərəyanı 10 dəfə artırır | *cərəyanı 10 dəfə azaldır | cərəyanı dəyişmir | gücü 10 dəfə artırır || Cərəyanlar.
İçlik nəyi azaltmaq üçün nazik izolyasiya olunmuş lövhələrdən hazırlanır? | gərginliyi | *burulğanlı cərəyanları | sarğıların sayını | tezliyi || İtkilər.
## written
Elektrik enerjisinin uzaq məsafələrə niyə yüksək gərginlikdə ötürüldüyünü izah et. :: **Məftillərdə itirilən güc ΔP = I²R-dir. Verilmiş P = UI ötürülən gücündə daha yüksək gərginlik daha kiçik cərəyan deməkdir. Gərginliyin 50 dəfə artırılması cərəyanı 50 dəfə, itkiləri isə 2 500 dəfə azaldır. Buna görə artırıcı transformatorlar elektrik stansiyalarında gərginliyi artırır, azaldıcılar isə istehlakçıların yanında onu azaldır.**
Transformator 10 kV-u 400 V-a qədər azaldır. İkinci dolağın 80 sarğısı var və 50 A cərəyan verir. N₁-i və I₁-i tap (ideal transformator). :: **N₁ = 80·10 000/400 = 2 000 sarğı; I₁ = 400·50/10 000 = 2 A.**
## assessment
Enerji birinci dolaqdan ikinci dolağa nə vasitəsilə keçir? | onları birləşdirən məftillər | *içlikdəki maqnit sahəsi | hava | batareya || Quruluş.
U₁ = 220 V, N₁ = 1 000, N₂ = 50 olduqda U₂ = … | 4 400 V | *11 V | 22 V | 110 V || Hesablama.
Transformasiya əmsalı k bərabərdir… | N₂/N₁ | *N₁/N₂ | N₁·N₂ | N₁ − N₂ || Nisbət.
Real transformatorun FİƏ-si təxminən… | 50 % | *95–99 % | 30 % | dəqiq 100 % || FİƏ.
Xətdə cərəyan iki dəfə azaldılarsa, itkilər… | iki dəfə azalar | *4 dəfə azalar | iki dəfə artar | dəyişməz || Ötürmə.
Qapalı içlikli ilk praktik transformatorlar 1885-ci ildə harada qurulub? | Londonda | *Budapeştdə | Bakıda | Nyu-Yorkda || Tarix.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Fizika dərsliyi, 11-ci sinif.
- OpenStax — College Physics 2e, Section 23.7: Transformers (openstax.org).
- HyperPhysics — Transformers (hyperphysics.phy-astr.gsu.edu).
