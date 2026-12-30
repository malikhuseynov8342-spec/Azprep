@title Müəyyən inteqral və Nyuton–Leybnis düsturu
@level 11-ci sinif · Riyaziyyat · İnteqral
## intro
Sərhədi çayın əyri sahili olan tarlanın sahəsini necə ölçmək olar? Arximed 2000 ildən çox əvvəl belə fiqurları nazik zolaqlara bölür və onların sahələrini toplayırdı. Əsrlər sonra İsaak Nyuton və Qotfrid Leybnis heyrətamiz bir şey kəşf etdilər: bu “sonsuz sayda nazik zolağın cəmini” **heç nə toplamadan** — sadəcə ibtidai funksiyanı götürüb onun iki qiymətini çıxmaqla tapmaq olar. Bu kəşf — **Nyuton–Leybnis düsturu** analizin iki yarısını, törəmələri və inteqralları birləşdirir və **analizin əsas teoremi** adlanır. Bu dərsdə müəyyən inteqralın ideyasını, onun işarəsini, Nyuton–Leybnis düsturunu, xassələrini və fizikada tətbiqini öyrənəcəksən.
## objectives
- Müəyyən inteqralı düzbucaqlıların sahələri cəminin limiti kimi izah etmək.
- ∫ₐᵇ f(x) dx yazılışını oxumaq və onun hissələrini adlandırmaq.
- Müəyyən inteqralları Nyuton–Leybnis düsturu ilə hesablamaq.
- Müəyyən inteqralın xassələrindən istifadə etmək.
- Müəyyən inteqralları yerdəyişməyə, işə və orta qiymətlərə tətbiq etmək.
## explanation
**1. İdeya: nazik düzbucaqlıların cəmləri.** Tutaq ki, [a; b]-də f(x) ≥ 0. Qrafik, Ox oxu və x = a, x = b düz xətləri ilə məhdudlaşan fiqura **əyrixətli trapesiya** deyilir. [a; b]-ni eni Δx = (b − a)/n olan n bərabər hissəyə bölək və hər hissənin üzərində hündürlüyü həmin hissənin bir nöqtəsində f-in qiymətinə bərabər olan düzbucaqlı quraq. **f(x₁)Δx + f(x₂)Δx + … + f(xₙ)Δx** cəmi sahəni təqribən verir. Düzbucaqlılar nə qədər nazik olsa, yaxınlaşma bir o qədər yaxşı olur; Δx → 0 olduqda bu cəmlərin **limiti** dəqiq sahədir.

**2. Tərif və işarə.** Δx → 0 olduqda f(xᵢ)Δx cəmlərinin limitinə f-dən a-dan b-yə **müəyyən inteqral** deyilir və **∫ₐᵇ f(x) dx** kimi yazılır. a və b ədədləri **aşağı** və **yuxarı inteqrallama sərhədləri**, f(x) isə inteqralaltı funksiyadır. Funksiyalar ailəsi olan qeyri-müəyyən inteqraldan fərqli olaraq müəyyən inteqral **ədəddir**. ∫ simvolu “cəm” sözündən uzadılmış S-dir, f(x) dx isə hündürlüyü f(x), eni dx olan bir nazik düzbucaqlının sahəsini xatırladır.

**3. Nyuton–Leybnis düsturu.** f [a; b]-də kəsilməzdirsə və F f üçün **istənilən** ibtidai funksiyadırsa, onda **∫ₐᵇ f(x) dx = F(b) − F(a)**. Bu fərq çox vaxt **[F(x)]ₐᵇ** kimi yazılır. C sabiti vacib deyil, çünki (F(b) + C) − (F(a) + C) = F(b) − F(a). Düsturun ideyası: S(x) a-dan x-ə qədər sahədirsə, kiçik Δx artımı sahəsi təxminən f(x)·Δx olan zolaq əlavə edir, buna görə S′(x) = f(x) — sahə funksiyası f üçün ibtidai funksiyadır.

**4. Nümunələr.** **∫₀² x² dx** = [x³/3]₀² = 8/3 − 0 = **8/3**. **0-dan π-yə sin x** inteqralı = [−cos x] = −cos π + cos 0 = 1 + 1 = **2**: sinusoidin bir tağı altındakı sahə dəqiq 2-yə bərabərdir. **∫₁³ (2x + 1) dx** = [x² + x]₁³ = 12 − 2 = **10**. **∫₁ᵉ dx/x** = [ln x]₁ᵉ = 1 − 0 = **1**. Hər halda: ibtidai funksiyanı tap, yuxarı sərhədi yaz, aşağı sərhədi yaz, çıx.

**5. Xassələr.** **1)** ∫ₐᵃ f(x) dx = 0. **2)** Sərhədlərin yerdəyişməsi işarəni dəyişir: **b-dən a-ya** inteqral **−∫ₐᵇ f dx**-ə bərabərdir. **3)** Xəttilik: ∫ₐᵇ (k·f + g) dx = k·∫ₐᵇ f dx + ∫ₐᵇ g dx. **4)** Additivlik: a ilə b arasındakı m nöqtəsi üçün **∫ₐᵇ f dx = ∫ₐᵐ f dx + ∫ₘᵇ f dx**. **5)** [a; b]-də f(x) ≥ 0 olarsa, ∫ₐᵇ f dx ≥ 0; f(x) ≤ 0 olarsa, inteqral mənfidir — o, mənfi işarəli sahəyə bərabərdir. Simmetrik [−a; a] parçasında tək funksiyanın inteqralı 0-dır.

**6. Fizikada tətbiqlər.** v(t) cismin sürətidirsə, onun t₁-dən t₂-yə qədər **yerdəyişməsi** [t₁; t₂]-də **∫ v(t) dt**-yə bərabərdir: 0-dan 2 s-yə qədər v = 3t² m/s üçün yerdəyişmə [t³]₀² = **8 m**. Dəyişən F(x) qüvvəsinin cismi a-dan b-yə hərəkət etdirərkən gördüyü **iş** **A = ∫ₐᵇ F(x) dx**-dir; yay üçün F = kx, buna görə onu l qədər dartmaq üçün kl²/2 iş lazımdır. f-in [a; b]-də **orta qiyməti** **(1/(b − a))·∫ₐᵇ f(x) dx**-dir: [0; 2]-də x²-nin orta qiyməti (1/2)·(8/3) = 4/3-dür.
## concepts
- y = f(x) ≥ 0 altındakı sahə: f(xᵢ)Δx cəmlərinin limiti.
- ∫ₐᵇ f(x) dx ədəddir; a, b sərhədlərdir.
- Nyuton–Leybnis: ∫ₐᵇ f dx = F(b) − F(a).
- Sahə funksiyası f üçün ibtidai funksiyadır.
- Xassələr: ∫ₐᵃ = 0, yerdəyişmə ⇒ işarə, xəttilik, additivlik.
- Fizika: yerdəyişmə ∫ v dt, iş ∫ F dx, orta qiymət.
## terms
Müəyyən inteqral (definite integral) :: [a; b]-də f(xᵢ)Δx cəmlərinin limiti, ∫ₐᵇ f(x) dx kimi yazılır.
İnteqrallama sərhədləri (limits of integration) :: ∫ₐᵇ-də a (aşağı) və b (yuxarı) ədədləri.
Əyrixətli trapesiya (curvilinear trapezoid) :: x = a ilə x = b arasında f ≥ 0 qrafiki altındakı fiqur.
İnteqral cəm (integral sum) :: f(x₁)Δx + … + f(xₙ)Δx şəklində cəm.
Nyuton–Leybnis düsturu (Newton–Leibniz formula) :: ∫ₐᵇ f(x) dx = F(b) − F(a), burada F′ = f.
Orta qiymət (average value) :: (1/(b − a))·∫ₐᵇ f(x) dx ədədi.
## definitions
Müəyyən inteqral :: Δx → 0 olduqda f(x₁)Δx + … + f(xₙ)Δx inteqral cəmlərinin limitinə bərabər olan ∫ₐᵇ f(x) dx ədədi; kəsilməz funksiya üçün o, Nyuton–Leybnis düsturu F(b) − F(a) ilə hesablanır, burada F f üçün istənilən ibtidai funksiyadır, f ≥ 0 olduqda isə əyrixətli trapesiyanın sahəsinə bərabərdir.
## steps
1. İnteqralaltı funksiyanın F ibtidai funksiyasını tap.
2. [F(x)]ₐᵇ yaz.
3. F(b)-ni hesabla.
4. F(a)-nı hesabla.
5. Çıx: F(b) − F(a).
6. İşarəni yoxla və lazım olarsa nəticəni izah et.
## examples
- ∫₀² x² dx = **8/3**.
- 0-dan π-yə sin x inteqralı = **2**.
- ∫₁³ (2x + 1) dx = **10**.
- ∫₁ᵉ dx/x = **1**.
- [0; 2]-də v = 3t² üçün yerdəyişmə = **8 m**.
## applications
Müəyyən inteqrallardan sahə və həcmləri, sürət məlumatlarına görə qət edilən yolu, qüvvələrin işini, dəyişən sıxlıqlı cisimlərin kütləsini, tam elektrik yükünü, borudan axan suyun miqdarını, müəyyən dövrdə ümumi gəliri və statistikada ehtimalları hesablamaq üçün istifadə olunur.
## formulas
$$ ∫ₐᵇ f(x) dx = F(b) − F(a) || Nyuton–Leybnis düsturu
$$ ∫ₐᵃ f dx = 0 ;  (b-dən a-ya inteqral) = −∫ₐᵇ f dx || sərhədlər
$$ ∫ₐᵇ f dx = ∫ₐᵐ f dx + ∫ₘᵇ f dx || additivlik
$$ A = ∫ₐᵇ F(x) dx || dəyişən qüvvənin işi
$$ f(orta) = (1/(b − a))·∫ₐᵇ f(x) dx || orta qiymət
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. İdeya: əyri altındakı sahə; nazik düzbucaqlıların cəmi; cəmlərin limiti. İşarə: a-dan b-yə f x dx inteqralı; a aşağı sərhəddir; b yuxarı sərhəddir. Nyuton–Leybnis: F b çıx F a; F istənilən ibtidai funksiyadır; C ixtisar olunur. Nümunə: 0-dan 2-yə x kvadrat inteqralı 8 bölü 3-ə bərabərdir; 0-dan pi-yə sin x inteqralı 2-yə bərabərdir. Xassələr: bərabər sərhədlər 0 verir; sərhədlərin yerdəyişməsi işarəni dəyişir; m nöqtəsində bölmə. Fizika: yerdəyişmə sürətin inteqralıdır; iş; orta qiymət." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Müəyyən inteqral və Nyuton–Leybnis düsturu</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">İdeya</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">əyri altındakı sahə</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">nazik düzbucaqlılar</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">cəmlərin limiti</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">İşarə</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">∫ₐᵇ f(x) dx</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">a: aşağı sərhəd</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">b: yuxarı sərhəd</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Nyuton–Leybnis</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">F(b) − F(a)</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">istənilən ibtidai</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">C ixtisar olunur</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Nümunə</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">∫₀² x² dx = 8/3</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">[0; π]-də sin x</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">2 verir</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Xassələr</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">∫ₐᵃ = 0</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">yerdəyişmə ⇒ − işarə</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">∫ₐᵇ = ∫ₐᵐ + ∫ₘᵇ</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Fizika</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">s = ∫ v dt</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">iş A = ∫ F dx</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">orta qiymət</text></svg><figcaption>Müəyyən inteqral [a; b]-də f(x)·Δx cəmlərinin limitidir; Nyuton–Leybnis düsturuna görə o, istənilən F ibtidai funksiyası üçün F(b) − F(a)-ya bərabərdir.</figcaption></figure>
## mistakes
- F(b) − F(a) əvəzinə F(a) − F(b) hesablamaq.
- Müəyyən inteqrala “+ C” əlavə etmək.
- −cos x-dəki mənfini unutmaq.
- Mənfi inteqralı mənfi sahə saymaq.
- Sərhədləri F əvəzinə f-də yerinə yazmaq.
## memorize
- ∫ₐᵇ f dx = F(b) − F(a).
- Nəticə ədəddir.
- Sərhədlərin yerdəyişməsi ⇒ işarə dəyişir.
- f ≥ 0 ⇒ inteqral = sahə.
- s = ∫ v dt.
## connections
Bu dərs **Qeyri-müəyyən inteqral**, **İbtidai funksiya**, **Funksiyanın limiti** və **Elementar funksiyaların törəmələri** mövzularına əsaslanır.
## advanced
**Analizin əsas teoremi.** f kəsilməzdirsə, S(x) = ∫ₐˣ f(t) dt funksiyası diferensiallanandır və S′(x) = f(x). Bu təklif inteqrallama ilə diferensiallamanın qarşılıqlı tərs əməllər olduğunu göstərir və ondan Nyuton–Leybnis düsturu çıxır.

**Ədədi inteqrallama.** İbtidai funksiyanı tapmaq mümkün olmadıqda inteqrallar təqribi hesablanır — düzbucaqlılar, trapesiyalar və ya Simpson düsturu ilə; kompüterlər və kalkulyatorlar belə üsullardan istifadə edir.
## summary
Müəyyən inteqral ∫ₐᵇ f(x) dx zolaqların eni sıfra yaxınlaşdıqda f(x₁)Δx + … + f(xₙ)Δx inteqral cəmlərinin limitidir; f ≥ 0 olduqda qrafik altındakı əyrixətli trapesiyanın sahəsinə bərabərdir. O, ədəddir, a və b isə onun aşağı və yuxarı sərhədləridir. Nyuton–Leybnis düsturuna görə istənilən F ibtidai funksiyası üçün ∫ₐᵇ f(x) dx = F(b) − F(a); məsələn, ∫₀² x² dx = 8/3, 0-dan π-yə sin x inteqralı isə 2-yə bərabərdir. Bərabər sərhədlərdə inteqral sıfırdır, sərhədlərin yerdəyişməsində işarəsini dəyişir, xətti və additivdir. Fizikada o, sürətə görə yerdəyişməni, dəyişən qüvvənin işini və funksiyanın orta qiymətini verir.
## revision
- İdeya: nazik düzbucaqlıların cəmləri.
- Tərif və işarə.
- Nyuton–Leybnis düsturu.
- Nümunələr.
- Xassələr.
- Fizikada tətbiqlər.
## practice
∫₀³ 2x dx hesabla. :: **[x²]₀³ = 9.**
∫₁² (3x² − 1) dx hesabla. :: **[x³ − x]₁² = (8 − 2) − (1 − 1) = 6.**
∫₀¹ eˣ dx hesabla. :: **[eˣ]₀¹ = e − 1 ≈ 1,718.**
Cisim v(t) = 2t + 1 m/s sürəti ilə hərəkət edir. t = 0-dan t = 3 s-yə qədər yerdəyişməsini tap. :: **∫₀³ (2t + 1) dt = [t² + t]₀³ = 12 m.**
## mcq
Nyuton–Leybnis düsturuna görə ∫ₐᵇ f dx nəyə bərabərdir? | F(a) − F(b) | *F(b) − F(a) | F(b) + F(a) | f(b) − f(a) || Düstur.
∫₀¹ x dx nəyə bərabərdir? | 1 | *1/2 | 0 | 2 || Nümunə.
∫ₐᵃ f(x) dx nəyə bərabərdir? | f(a) | *0 | F(a) | 1 || Xassələr.
v(t) sürətdirsə, ∫ v dt nəyi verir? | təcili | *yerdəyişməni | qüvvəni | kütləni || Fizika.
## written
∫₋₁² (x² − 2x) dx hesabla. :: **F(x) = x³/3 − x². F(2) = 8/3 − 4 = −4/3; F(−1) = −1/3 − 1 = −4/3. İnteqral F(2) − F(−1) = −4/3 + 4/3 = 0-a bərabərdir.**
Nyuton–Leybnis düsturunda C sabitinin nə üçün lazım olmadığını izah et. :: **İstənilən ibtidai funksiya F(x) + C şəklindədir. Onda [F(b) + C] − [F(a) + C] = F(b) − F(a): sabitlər ixtisar olunur, buna görə nəticə ibtidai funksiyanın seçimindən asılı deyil.**
## assessment
Funksiyanın müəyyən inteqralı… | funksiyalar ailəsidir | *ədəddir | törəmədir | həmişə müsbət kəmiyyətdir || Tərif.
∫ₐᵇ f(x) dx-də b ədədi necə adlanır? | inteqralaltı funksiya | *yuxarı sərhəd | aşağı sərhəd | sabit || İşarə.
∫ₐᵇ-ni b-dən a-ya inteqralla əvəz etmək… | inteqralı ikiqat artırır | *işarəni dəyişir | 0 verir | heç nəyi dəyişmir || Xassələr.
0-dan π/2-yə cos x inteqralı… | 0 | *1 | −1 | π/2 || Nümunə.
f-in [a; b]-də orta qiyməti… | f(b) − f(a) | *(1/(b − a))·∫ₐᵇ f dx | ∫ₐᵇ f dx | (f(a) + f(b))/2 || Orta qiymət.
Dəyişən F(x) qüvvəsinin a-dan b-yə gördüyü iş… | F(b) − F(a) | *∫ₐᵇ F(x) dx | F′(x) | F(b)·(b − a) || İş.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr və analizin başlanğıcı dərsliyi, 11-ci sinif.
- OpenStax — Calculus Volume 1, Sections 5.1–5.3: Approximating areas; the definite integral; the fundamental theorem (openstax.org).
- Khan Academy — Definite integrals and the fundamental theorem of calculus (khanacademy.org).
