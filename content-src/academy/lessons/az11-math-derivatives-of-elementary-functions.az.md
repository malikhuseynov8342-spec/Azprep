@title Elementar funksiyaların törəmələri
@level 11-ci sinif · Riyaziyyat · Törəmə
## intro
Yelləncək irəli-geri yellənir, soyuyan çayın temperaturu düşür, bank hesabındakı pul artır, səsin ucalığı isə loqarifmik şkala ilə ölçülür. Bu proseslər **triqonometrik**, **üstlü** və **loqarifmik** funksiyalarla təsvir olunur. Onların nə qədər sürətlə dəyişdiyini bilmək üçün törəmələri lazımdır. Qüvvətlərlə birlikdə bunlar **elementar funksiyalardır**, onların törəmələri isə analizi öyrənən hər kəsin əzbər bildiyi qısa **cədvəl** təşkil edir. Bu dərsdə sin x, cos x, tg x və ctg x, eˣ və aˣ, ln x və loqarifmlərin törəmələrini, onları mürəkkəb funksiya qaydası ilə necə birləşdirməyi və ikinci tərtib törəmənin nə olduğunu öyrənəcəksən.
## objectives
- Qüvvət funksiyalarının və köklərin törəmələrini xatırlamaq.
- sin x, cos x, tg x və ctg x funksiyalarının törəmələrindən istifadə etmək.
- eˣ, aˣ, ln x və logₐx funksiyalarının törəmələrindən istifadə etmək.
- Mürəkkəb elementar funksiyaları diferensiallamaq.
- İkinci tərtib törəmələri tapmaq və mənasını izah etmək.
## explanation
**1. Qüvvətlər və köklər.** (xⁿ)′ = n·xⁿ⁻¹ qaydası bütün qüvvətləri, kökləri və tərs kəmiyyətləri əhatə edir: (x¹⁰)′ = 10x⁹, (√x)′ = 1/(2√x), (∛x)′ = (x^(1/3))′ = 1/(3∛(x²)), (1/x)′ = −1/x². Bunlar **törəmələr cədvəlinin** ilk sətirləridir. Əvvəlki dərsdəki cəm, hasil, qismət və mürəkkəb funksiya qaydaları ilə birlikdə cədvəl istənilən elementar funksiyanı diferensiallamaq üçün lazım olan hər şeydir.

**2. Sinus və kosinus.** Tərifdən və sin h / h → 1 görkəmli limitindən istifadə etməklə isbat olunur ki, x **radianla** olmaqla **(sin x)′ = cos x** və **(cos x)′ = −sin x**. Qrafikdə y = sin x-in meyli cos 0 = 1 olan x = 0 nöqtəsində ən böyükdür (1), cos(π/2) = 0 olan x = π/2 zirvəsində isə 0-dır. Kosinusdakı mənfi işarəsi göstərir ki, sin x > 0 olan (0; π) aralığında cos x azalır.

**3. Tangens və kotangens.** tg x = sin x / cos x üçün qismət qaydası ilə: (tg x)′ = [cos x·cos x − sin x·(−sin x)]/cos²x = (cos²x + sin²x)/cos²x = **1/cos²x**. Analoji olaraq **(ctg x)′ = −1/sin²x**. Bu düsturlar funksiyaların təyin olunduğu yerdə doğrudur: tangens üçün cos x ≠ 0, kotangens üçün sin x ≠ 0. 1/cos²x > 0 olduğu üçün tangens təyin oblastının hər aralığında artır.

**4. Üstlü funksiyalar.** **e ≈ 2,718** ədədi xüsusidir: **eˣ funksiyası öz törəməsinə bərabərdir**, **(eˣ)′ = eˣ**. Bu o deməkdir ki, eˣ-in artım sürəti həmişə onun qiymətinə bərabərdir — əhali və ya mürəkkəb faizlərdə olduğu kimi “ölçüyə mütənasib artımın” riyazi modeli. İstənilən a > 0, a ≠ 1 əsası üçün **(aˣ)′ = aˣ·ln a**, burada ln a — a-nın natural loqarifmidir; məsələn, (2ˣ)′ = 2ˣ·ln 2 ≈ 0,693·2ˣ.

**5. Loqarifmik funksiyalar.** Natural loqarifm ln x (e əsasına görə loqarifm) x > 0 üçün sadə **(ln x)′ = 1/x** törəməsinə malikdir. İstənilən əsas üçün **(logₐx)′ = 1/(x·ln a)**; məsələn, (lg x)′ = 1/(x·ln 10). Loqarifmlər artır, lakin getdikcə yavaş: böyük x üçün 1/x meyli kiçik olur. Üstlü və loqarifmik funksiyalar növbəti fəsildə ətraflı öyrəniləcək; burada bizə yalnız onların törəmələri lazımdır.

**6. Mürəkkəb funksiya ilə; ikinci tərtib törəmələr.** Mürəkkəb funksiyalar üçün daxili törəməyə vur: **(sin kx)′ = k·cos kx**, **(e^(kx))′ = k·e^(kx)**, **(ln u)′ = u′/u**. Nümunələr: (sin 3x)′ = 3cos 3x; (e^(−2x))′ = −2e^(−2x); [ln(x² + 1)]′ = 2x/(x² + 1); (cos²x)′ = 2cos x·(−sin x) = −sin 2x. Törəmənin törəməsi **ikinci tərtib törəmədir**: **f″(x) = (f′(x))′**. s(t) vəziyyətdirsə, s′(t) sürət, **s″(t) isə təcildir**. s = sin t üçün: s′ = cos t, s″ = −sin t.
## concepts
- Cədvəl: (xⁿ)′ = n·xⁿ⁻¹; (√x)′ = 1/(2√x); (1/x)′ = −1/x².
- (sin x)′ = cos x; (cos x)′ = −sin x (x radianla).
- (tg x)′ = 1/cos²x; (ctg x)′ = −1/sin²x.
- (eˣ)′ = eˣ; (aˣ)′ = aˣ·ln a.
- (ln x)′ = 1/x; (logₐx)′ = 1/(x·ln a).
- Cədvəllə mürəkkəb funksiya; f″ = (f′)′, təcil.
## terms
Elementar funksiya (elementary function) :: qüvvətlərdən, köklərdən, triqonometrik, üstlü və loqarifmik funksiyalardan hesab əməlləri və kompozisiya ilə qurulmuş funksiya.
Törəmələr cədvəli (table of derivatives) :: əsas elementar funksiyaların törəmələrinin siyahısı.
e ədədi (the number e) :: (eˣ)′ = eˣ olan e ≈ 2,718 sabiti.
Natural loqarifm (natural logarithm) :: e əsasına görə loqarifm, ln x kimi yazılır.
İkinci tərtib törəmə (second derivative) :: birinci törəmənin törəməsi, f″(x).
Təcil (acceleration) :: vəziyyətin zamana görə ikinci tərtib törəməsi.
## definitions
Elementar funksiyaların törəmələri :: diferensiallama qaydaları ilə birlikdə istənilən elementar funksiyanın törəməsini verən (xⁿ)′ = n·xⁿ⁻¹, (sin x)′ = cos x, (cos x)′ = −sin x, (tg x)′ = 1/cos²x, (ctg x)′ = −1/sin²x, (eˣ)′ = eˣ, (aˣ)′ = aˣ·ln a, (ln x)′ = 1/x və (logₐx)′ = 1/(x·ln a) əsas düsturları.
## steps
1. Düsturdakı əsas funksiyaları müəyyən et.
2. Hər kompozisiyanın xarici və daxili funksiyalarını tap.
3. Xarici funksiyanın törəməsini cədvəldən götür.
4. Daxili funksiyanın törəməsinə vur.
5. Lazım olarsa, cəm, hasil və ya qismət qaydalarını tətbiq et.
6. Triqonometrik və ya cəbri eyniliklərlə sadələşdir.
## examples
- (3sin x − 2cos x)′ = **3cos x + 2sin x**.
- (x·eˣ)′ = **eˣ + x·eˣ = eˣ(x + 1)**.
- (sin 3x)′ = **3cos 3x**.
- [ln(x² + 1)]′ = **2x/(x² + 1)**.
- s = sin t üçün: s″ = **−sin t**.
## applications
Bu törəmələr rəqs edən yayların və rəqqasların sürətini, elektrik dövrələrində dəyişən cərəyanı, radioaktiv parçalanmanın və soyumanın sürətini, əhalinin və əmanətlərin artımını, həmçinin desibel və Rixter şkalası kimi loqarifmik şkalaların həssaslığını təsvir edir.
## formulas
$$ (sin x)′ = cos x ;  (cos x)′ = −sin x || triqonometrik
$$ (tg x)′ = 1/cos²x ;  (ctg x)′ = −1/sin²x || tangens və kotangens
$$ (eˣ)′ = eˣ ;  (aˣ)′ = aˣ·ln a || üstlü
$$ (ln x)′ = 1/x ;  (logₐx)′ = 1/(x·ln a) || loqarifmik
$$ f″(x) = (f′(x))′ || ikinci tərtib törəmə
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Qüvvətlər: x üstü n, n x üstü n çıx 1 verir; kök x 1 bölü 2 kök x verir; 1 bölü x mənfi 1 bölü x kvadrat verir. Sinus və kosinus: sin x cos x verir; cos x mənfi sin x verir; sin x bölü x 1-ə yaxınlaşır limitindən. Tangens: tg x 1 bölü kosinus kvadrat verir; ctg x mənfi 1 bölü sinus kvadrat verir; təyin olunduğu yerdə. Üstlü: e üstü x e üstü x verir; a üstü x a üstü x vurulsun ln a verir; e təxminən 2,718. Loqarifm: ln x 1 bölü x verir; a əsasına görə loqarifm 1 bölü x ln a verir; x 0-dan böyük. Mürəkkəb funksiya ilə: sin 3x 3 cos 3x verir; e üstü 2x 2 e üstü 2x verir; ikinci tərtib törəmə." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Elementar funksiyaların törəmələri</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Qüvvətlər</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(xⁿ)′ = n·xⁿ⁻¹</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(√x)′ = 1/(2√x)</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">(1/x)′ = −1/x²</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">sin, cos</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(sin x)′ = cos x</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(cos x)′ = −sin x</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">sin x / x → 1-dən</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">tg, ctg</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(tg x)′ = 1/cos²x</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(ctg x)′ = −1/sin²x</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">təyin olunduğu yerdə</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Üstlü</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(eˣ)′ = eˣ</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(aˣ)′ = aˣ·ln a</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">e ≈ 2,718</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Loqarifm</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(ln x)′ = 1/x</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(logₐx)′ = 1/(x·ln a)</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">x > 0</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Mürəkkəb</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(sin 3x)′ = 3cos 3x</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(e²ˣ)′ = 2e²ˣ</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">f″ = (f′)′</text></svg><figcaption>Qüvvət, triqonometrik, üstlü və loqarifmik funksiyaların törəmələr cədvəli mürəkkəb funksiya qaydası ilə birlikdə istənilən elementar funksiyanı diferensiallamağa imkan verir.</figcaption></figure>
## mistakes
- (cos x)′ = sin x yazmaq — işarə mənfidir.
- Daxili törəməni unutmaq: (sin 3x)′ ≠ cos 3x.
- Qüvvət qaydası ilə (eˣ)′ = x·eˣ⁻¹ yazmaq.
- 2ˣ üçün qüvvət qaydasını tətbiq etmək: (2ˣ)′ ≠ x·2ˣ⁻¹.
- ln x-in yalnız x > 0 üçün təyin olunduğunu unutmaq.
## memorize
- (sin x)′ = cos x; (cos x)′ = −sin x.
- (tg x)′ = 1/cos²x.
- (eˣ)′ = eˣ.
- (ln x)′ = 1/x.
- s″(t) = təcil.
## connections
Bu dərs **Diferensiallama qaydaları**, **Törəmənin tərifi**, **Vahid çevrə və triqonometrik funksiyalar**, **Bucağın radian ölçüsü** və **Triqonometrik eyniliklər** mövzularına əsaslanır.
## advanced
**Niyə (eˣ)′ = eˣ.** Tərifə görə (eˣ)′ = eˣ · lim (h→0) (eʰ − 1)/h, e isə məhz bu limitin 1-ə bərabər olduğu əsasdır. Başqa a əsası üçün limit ln a-ya bərabərdir və bu, (aˣ)′ = aˣ·ln a düsturunu izah edir.

**Loqarifmik diferensiallama.** y = xˣ funksiyasını diferensiallamaq üçün loqarifmləyirik: ln y = x ln x. Hər iki tərəfi diferensiallasaq: y′/y = ln x + 1, buna görə y′ = xˣ(ln x + 1).
## summary
Elementar funksiyaların törəmələr cədvəli kökləri və tərs kəmiyyətləri əhatə edən (xⁿ)′ = n·xⁿ⁻¹ qaydası ilə başlayır. Triqonometrik funksiyalar üçün (x radianla) (sin x)′ = cos x, (cos x)′ = −sin x, (tg x)′ = 1/cos²x və (ctg x)′ = −1/sin²x. eˣ üstlü funksiyası öz törəməsinə bərabərdir, (aˣ)′ = aˣ·ln a; loqarifmlər üçün (ln x)′ = 1/x və (logₐx)′ = 1/(x·ln a). Mürəkkəb funksiya qaydası ilə (sin kx)′ = k cos kx, (e^(kx))′ = k e^(kx) və (ln u)′ = u′/u. İkinci tərtib törəmə f″ f′-in törəməsidir; hərəkət üçün o, təcili verir.
## revision
- Qüvvətlər və köklər.
- Sinus və kosinus.
- Tangens və kotangens.
- Üstlü funksiyalar.
- Loqarifmik funksiyalar.
- Mürəkkəb funksiya ilə; ikinci tərtib törəmələr.
## practice
(5sin x + x³)′ tap. :: **5cos x + 3x².**
(e^(4x))′ tap. :: **4e^(4x).**
(x·ln x)′ tap. :: **ln x + x·(1/x) = ln x + 1.**
f(x) = x⁴ − cos x üçün f″(x) tap. :: **f′ = 4x³ + sin x, f″ = 12x² + cos x.**
## mcq
(cos x)′ nəyə bərabərdir? | sin x | *−sin x | cos x | −cos x || Triqonometrik.
(eˣ)′ nəyə bərabərdir? | x·eˣ⁻¹ | *eˣ | eˣ·ln x | 1/x || Üstlü.
(ln x)′ nəyə bərabərdir? | ln x / x | *1/x | x | eˣ || Loqarifmik.
(sin 2x)′ nəyə bərabərdir? | cos 2x | *2cos 2x | −2cos 2x | 2sin 2x || Mürəkkəb funksiya.
## written
y = eˣ·sin x funksiyasının törəməsini tap və sadələşdir. :: **Hasil qaydasına görə: y′ = eˣ·sin x + eˣ·cos x = eˣ(sin x + cos x).**
Cisim s(t) = 3sin 2t qanunu ilə hərəkət edir (metr, saniyə). t = 0 anında onun sürətini və təcilini tap. :: **v = s′ = 6cos 2t, buna görə v(0) = 6 m/s. a = s″ = −12sin 2t, buna görə a(0) = 0 m/s².**
## assessment
(tg x)′ nəyə bərabərdir? | −1/cos²x | *1/cos²x | 1/sin²x | ctg x || Tangens.
(aˣ)′ nəyə bərabərdir? | x·aˣ⁻¹ | *aˣ·ln a | aˣ | aˣ/ln a || Üstlü.
(log₂x)′ nəyə bərabərdir? | 1/x | *1/(x·ln 2) | ln 2 / x | 2/x || Loqarifmik.
[ln(3x)]′ nəyə bərabərdir? | 3/x | *1/x | ln 3 / x | 3 ln x || Mürəkkəb funksiya.
Vəziyyətin ikinci tərtib törəməsi… | sürətdir | *təcildir | yoldur | zamandır || İkinci tərtib törəmə.
(cos²x)′ nəyə bərabərdir? | 2cos x | *−sin 2x | sin 2x | −2cos x || Mürəkkəb funksiya.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr və analizin başlanğıcı dərsliyi, 11-ci sinif.
- OpenStax — Calculus Volume 1, Sections 3.5, 3.9: Derivatives of trigonometric, exponential and logarithmic functions (openstax.org).
- Khan Academy — Derivatives of common functions (khanacademy.org).
