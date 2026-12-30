@title İbtidai funksiya
@level 11-ci sinif · Riyaziyyat · İnteqral
## intro
Spidometr maşının hər an nə qədər sürətlə getdiyini göstərir. Ona görə maşının **harada** olduğunu bilmək olarmı? Həkim dərmanın qana nə qədər sürətlə daxil olduğunu bilir; o, dərmanın ümumi miqdarını tapa bilərmi? Bunlar diferensiallamaya **tərs məsələlərdir**: dəyişmə sürətini bilirik və funksiyanın özünü tapmaq istəyirik. Cavab **ibtidai funksiyadır** — törəməsi verilmiş funksiyaya bərabər olan funksiya. İbtidai funksiyaların tapılmasına **inteqrallama** deyilir və bu, analizin ikinci böyük əməliyyatıdır. Bu dərsdə ibtidai funksiyanın tərifini, onların nə üçün sonsuz sayda olduğunu, əsas cədvəli, inteqrallama qaydalarını və verilmiş nöqtədən keçən ibtidai funksiyanı necə tapmağı öyrənəcəksən.
## objectives
- İbtidai funksiyanı təyin etmək və onu diferensiallama ilə yoxlamaq.
- İbtidai funksiyaların nə üçün F(x) + C ailəsini təşkil etdiyini izah etmək.
- Əsas funksiyaların ibtidai funksiyalar cədvəlindən istifadə etmək.
- Cəm, sabit vuruq və xətti əvəzetmə qaydalarını tətbiq etmək.
- Verilmiş nöqtədən keçən ibtidai funksiyanı tapmaq və hərəkət məsələlərini həll etmək.
## explanation
**1. Tərif.** Əgər aralığın bütün x-ləri üçün **F′(x) = f(x)** olarsa, F funksiyasına həmin aralıqda f üçün **ibtidai funksiya** deyilir. Məsələn, F(x) = x² funksiyası f(x) = 2x üçün ibtidai funksiyadır, çünki (x²)′ = 2x; F(x) = sin x funksiyası cos x üçün ibtidai funksiyadır. İbtidai funksiyanı yoxlamaq üçün onu sadəcə **diferensiallamaq** kifayətdir: f alınırsa, cavab doğrudur. Diferensiallama və ibtidai funksiyanın tapılması vurma və bölmə kimi **qarşılıqlı tərs** əməllərdir.

**2. F(x) + C ailəsi.** F f üçün ibtidai funksiyadırsa, istənilən C sabiti üçün **F(x) + C** də ibtidai funksiyadır, çünki sabitin törəməsi 0-dır. Əksinə, f-in aralıqdakı istənilən iki ibtidai funksiyası sabit qədər fərqlənir. Buna görə 2x funksiyasının sonsuz sayda ibtidai funksiyası var: x², x² + 5, x² − 3 və s. Bu, **ibtidai funksiyaların əsas xassəsidir**. Həndəsi olaraq bütün ibtidai funksiyaların qrafikləri onlardan birinin **yuxarı və ya aşağı sürüşdürülməsi** ilə alınır; hər x üçün onlara çəkilmiş toxunanlar paraleldir.

**3. Cədvəl: qüvvətlər.** Törəmələr cədvəlini tərsinə oxusaq, ibtidai funksiyalar cədvəli alınar. Qüvvətlər üçün: n ≠ −1 olduqda **xⁿ → xⁿ⁺¹/(n + 1)** — üstü bir vahid artır və yeni üstə böl. Nümunələr: x³ → x⁴/4; 1 → x; √x = x^(1/2) → (2/3)x^(3/2); 1/x² = x⁻² → −1/x. İstisna hal n = −1: **1/x** üçün ibtidai funksiya **ln |x|**-dir (x > 0 olduqda sadəcə ln x), çünki (ln x)′ = 1/x.

**4. Cədvəl: triqonometrik və üstlü funksiyalar.** (cos x)′ = −sin x olduğu üçün **sin x** funksiyasının ibtidai funksiyası **−cos x**-dir; (sin x)′ = cos x olduğu üçün **cos x** funksiyasının ibtidai funksiyası **sin x**-dir. Həmçinin **1/cos²x → tg x**, **1/sin²x → −ctg x**, **eˣ → eˣ** və **aˣ → aˣ/ln a**. İşarələrə diqqət et: ən çox rast gəlinən səhv sin x üçün ibtidai funksiya kimi cos x yazmaqdır. Həmişə diferensiallama ilə yoxla.

**5. İbtidai funksiyaların tapılması qaydaları.** **1)** **Cəmin** ibtidai funksiyası ibtidai funksiyaların cəminə bərabərdir. **2)** **Sabit vuruq** xaricə çıxarılır: k·f üçün ibtidai funksiya k·F-dir. **3)** F f üçün ibtidai funksiyadırsa, **f(kx + b)** üçün ibtidai funksiya **(1/k)·F(kx + b)**-dir, k ≠ 0. Nümunələr: 3x² − 4x + 5 → x³ − 2x² + 5x; cos 3x → (1/3) sin 3x; e^(2x) → (1/2)e^(2x); (2x + 1)⁴ → (2x + 1)⁵/10. Hasil və qismət üçün sadə qayda yoxdur — buna görə inteqrallama diferensiallamadan çətindir.

**6. Verilmiş nöqtə; fizika.** Bütün F(x) + C ibtidai funksiyaları arasında **F(x₀) = y₀** şərti dəqiq birini seçir. Nümunə: qrafiki (1; 5) nöqtəsindən keçən f(x) = 2x üçün ibtidai funksiyanı tapaq. F(x) = x² + C və 1 + C = 5 bərabərliyindən C = 4, buna görə **F(x) = x² + 4**. Fizikada koordinat sürətin, sürət isə təcilin ibtidai funksiyasıdır. Cisim sükunət halından a = 10 m/s² təcillə düşürsə, v(t) = 10t, başlanğıc nöqtədən ölçülən düşmə yolu isə s(t) = **5t²**-dir.
## concepts
- F′ = f olarsa, F f üçün ibtidai funksiyadır.
- Bütün ibtidai funksiyalar: F(x) + C (əsas xassə).
- Qüvvətlər: xⁿ → xⁿ⁺¹/(n + 1), n ≠ −1; 1/x → ln x.
- sin x → −cos x; cos x → sin x; eˣ → eˣ.
- Qaydalar: cəm, sabit vuruq, f(kx + b) → F(kx + b)/k.
- (x₀; y₀) nöqtəsi C-ni təyin edir; s v-nin ibtidai funksiyasıdır.
## terms
İbtidai funksiya (antiderivative) :: törəməsi verilmiş f funksiyasına bərabər olan F funksiyası.
İnteqrallama (integration) :: ibtidai funksiyaların tapılması prosesi.
İnteqrallama sabiti (constant of integration) :: F(x) + C-dəki ixtiyari C sabiti.
Əsas xassə (main property) :: funksiyanın istənilən iki ibtidai funksiyası sabit qədər fərqlənir.
Tərs əməl (inverse operation) :: başqa əməli ləğv edən əməl.
Başlanğıc şərt (initial condition) :: C-ni təyin edən verilmiş F(x₀) = y₀ qiyməti.
## definitions
İbtidai funksiya :: verilmiş aralığın bütün x-ləri üçün F′(x) = f(x) olan F funksiyası; f-in aralıqdakı bütün ibtidai funksiyaları F(x) + C şəklindədir, burada C ixtiyari sabitdir, F(x₀) = y₀ şərti isə onlardan dəqiq birini seçir.
## steps
1. Mümkünsə, kökləri və kəsrləri qüvvət şəklində yaz.
2. Cəmi ayrı-ayrı toplananlara ayır.
3. Sabit vuruqları xaricə çıxar.
4. Hər toplanan üçün cədvəldən istifadə et.
5. C sabitini əlavə et.
6. Diferensiallama ilə yoxla və verilmiş nöqtəyə görə C-ni tap.
## examples
- 2x → **x² + C**.
- 3x² − 4x + 5 → **x³ − 2x² + 5x + C**.
- sin x → **−cos x + C**.
- e^(2x) → **e^(2x)/2 + C**.
- (1; 5)-dən keçən 2x üçün ibtidai funksiya: **x² + 4**.
## applications
İbtidai funksiyalardan sürətə görə koordinatı və təcilə görə sürəti, daxilolma sürətinə görə maddənin ümumi miqdarını, son xərcə görə ümumi xərci, artım sürətinə görə əhalinin sayını və cərəyan şiddətinə görə kondensatorun yükünü tapmaq üçün istifadə olunur.
## formulas
$$ F′(x) = f(x) || tərif
$$ xⁿ → xⁿ⁺¹/(n + 1) + C (n ≠ −1) || qüvvətlər
$$ 1/x → ln x + C (x > 0) || tərs kəmiyyət
$$ sin x → −cos x + C ;  cos x → sin x + C ;  eˣ → eˣ + C || əsas funksiyalar
$$ f(kx + b) → (1/k)·F(kx + b) + C || xətti əvəzetmə
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Tərif: F ştrix f-ə bərabərdir; diferensiallamanın tərsi; F f üçün ibtidai funksiyadır. Ailə: F üstəgəl C; C istənilən sabitdir; qrafiklər yuxarı və aşağı sürüşdürülüb. Qüvvətlər: x üstü n, x üstü n üstəgəl 1 bölü n üstəgəl 1 verir; n mənfi 1 deyil; 1 bölü x ln x verir. Triqonometrik və üstlü: sin x mənfi cos x verir; cos x sin x verir; e üstü x e üstü x verir. Qaydalar: cəm cəm verir; sabit vuruq xaricə çıxır; f kx üstəgəl b, 1 bölü k vurulsun F verir. Verilmiş nöqtə: F x0 y0-a bərabərdir; C-ni tap; bir əyri. Fizika: təcildən sürətə; sürətdən koordinata." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">İbtidai funksiya</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Tərif</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">F′(x) = f(x)</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f′-in tərsi</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">f üçün F</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Ailə</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">F(x) + C</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">C istənilən ədəd</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">sürüşmüş qrafiklər</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Qüvvətlər</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">xⁿ → xⁿ⁺¹/(n + 1)</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">n ≠ −1</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">1/x → ln x</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">sin, cos, eˣ</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sin x → −cos x</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cos x → sin x</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">eˣ → eˣ</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Qaydalar</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cəm → cəm</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">k·f → k·F</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">f(kx + b) → F/k</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Nöqtə</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">F(x₀) = y₀</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">C-ni tap</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">bir əyri</text></svg><figcaption>f funksiyasının ibtidai funksiyası F, F′ = f şərtini ödəyir; bütün ibtidai funksiyalar F + C ailəsini təşkil edir, verilmiş nöqtə isə onlardan birini seçir.</figcaption></figure>
## mistakes
- C sabitini unutmaq.
- sin x üçün ibtidai funksiya kimi cos x yazmaq (işarə səhvdir).
- n = −1 üçün xⁿ⁺¹/(n + 1) düsturunu tətbiq etmək.
- f(kx + b)-də k-ya bölməyi unutmaq.
- Hasilin ibtidai funksiyasının ibtidai funksiyaların hasili olduğunu düşünmək.
## memorize
- F′ = f.
- F(x) + C.
- xⁿ → xⁿ⁺¹/(n + 1).
- sin → −cos; cos → sin.
- Diferensiallama ilə yoxla.
## connections
Bu dərs **Elementar funksiyaların törəmələri**, **Diferensiallama qaydaları**, **Törəmənin tərifi** və **Rasional üstlü qüvvət** mövzularına əsaslanır.
## advanced
**İbtidai funksiyalar nə üçün sabit qədər fərqlənir.** Aralıqda F′ = G′ olarsa, (F − G)′ = 0, Laqranj teoreminə görə isə aralıqda törəməsi sıfır olan funksiya sabitdir. Aralıq olmayan çoxluqda (məsələn, x ≠ 0) “sabit” hər hissədə fərqli ola bilər.

**Elementar ibtidai funksiyası olmayan funksiyalar.** e^(−x²) və ya sin x / x kimi bəzi sadə funksiyaların ibtidai funksiyalarını elementar funksiyalarla yazmaq olmur; onlar sıralar və ya ədədi üsullarla öyrənilir və ehtimal nəzəriyyəsində və fizikada mühümdür.
## summary
F′ = f olarsa, F funksiyası f üçün ibtidai funksiyadır; ibtidai funksiyaların tapılması diferensiallamanın tərsidir və inteqrallama adlanır. F bir ibtidai funksiyadırsa, qalanlarının hamısı F(x) + C şəklindədir və onların qrafikləri bir-birindən şaquli sürüşdürmə ilə alınır. Əsas cədvəl törəmələr cədvəlindən çıxır: n ≠ −1 üçün xⁿ → xⁿ⁺¹/(n + 1), 1/x → ln x, sin x → −cos x, cos x → sin x, eˣ → eˣ. Cəmlərin ibtidai funksiyaları hədbəhəd tapılır, sabit vuruqlar xaricə çıxarılır, f(kx + b) üçün isə ibtidai funksiya F(kx + b)/k-dır. Verilmiş (x₀; y₀) nöqtəsi C sabitini təyin edir, fizikada isə koordinat, sürət və təcil ibtidai funksiyalarla əlaqəlidir.
## revision
- Tərif.
- F(x) + C ailəsi.
- Cədvəl: qüvvətlər.
- Cədvəl: triqonometrik və üstlü funksiyalar.
- İbtidai funksiyaların tapılması qaydaları.
- Verilmiş nöqtə; fizika.
## practice
f(x) = 4x³ − 6x üçün ibtidai funksiya tap. :: **x⁴ − 3x² + C.**
f(x) = 1/√x üçün ibtidai funksiya tap. :: **x^(−1/2) → 2√x + C.**
f(x) = cos 2x üçün ibtidai funksiya tap. :: **(1/2) sin 2x + C.**
Qrafiki (2; 10) nöqtəsindən keçən f(x) = 3x² üçün ibtidai funksiyanı tap. :: **F = x³ + C, 8 + C = 10, C = 2: F(x) = x³ + 2.**
## mcq
F nə vaxt f üçün ibtidai funksiyadır? | f′ = F | *F′ = f | F = f′′ | F·f = 1 || Tərif.
x⁴ üçün ibtidai funksiya… | 4x³ | *x⁵/5 | x⁵ | 5x⁴ || Qüvvətlər.
sin x üçün ibtidai funksiya… | cos x | *−cos x | −sin x | sin x || Triqonometrik.
e^(3x) üçün ibtidai funksiya… | 3e^(3x) | *e^(3x)/3 | e^(3x) | e^x/3 || Xətti qayda.
## written
F(x) = x·ln x − x funksiyasının f(x) = ln x üçün ibtidai funksiya olduğunu diferensiallama ilə yoxla. :: **F′(x) = (x·ln x)′ − 1 = ln x + x·(1/x) − 1 = ln x + 1 − 1 = ln x = f(x), deməli, F ln x üçün ibtidai funksiyadır.**
Cisim v(t) = 6t − 2 (m/s) sürəti ilə hərəkət edir və t = 0 anında onun koordinatı s = 3 m-dir. s(t)-ni tap. :: **s(t) v üçün ibtidai funksiyadır: s(t) = 3t² − 2t + C. s(0) = 3 şərtindən C = 3, buna görə s(t) = 3t² − 2t + 3.**
## assessment
İbtidai funksiyaların tapılması prosesi necə adlanır? | diferensiallama | *inteqrallama | yaxınlaşma | vuruqlara ayırma || Terminlər.
Eyni funksiyanın iki ibtidai funksiyası nə qədər fərqlənir? | vuruq qədər | *sabit qədər | x qədər | funksiyanın özü qədər || Əsas xassə.
x > 0 üçün 1/x funksiyasının ibtidai funksiyası… | −1/x² | *ln x | x⁰ | 1/x² || Cədvəl.
5 üçün ibtidai funksiya… | 0 | *5x | 5x² | 1 || Qüvvətlər.
(2x + 1)³ üçün ibtidai funksiya… | (2x + 1)⁴ | *(2x + 1)⁴/8 | (2x + 1)⁴/4 | 3(2x + 1)² || Xətti qayda.
Koordinat nəyin ibtidai funksiyasıdır? | təcilin | *sürətin | kütlənin | qüvvənin || Fizika.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr və analizin başlanğıcı dərsliyi, 11-ci sinif.
- OpenStax — Calculus Volume 1, Section 4.10: Antiderivatives (openstax.org).
- Khan Academy — Antiderivatives and indefinite integrals (khanacademy.org).
