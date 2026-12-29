@title Tərs funksiyalar
@level 10-cu sinif · Riyaziyyat · Funksiyalar və xassələri
## intro
Selsi dərəcəsini Farenheyt dərəcəsinə çevirmək üçün F = 1,8C + 32 düsturundan istifadə olunur. Farenheytdən Selsiyə qayıtmaq üçün əks qayda lazımdır: C = (F − 32)/1,8. İkinci funksiya birincinin etdiyini **geri qaytarır** — bu, onun **tərs** funksiyasıdır. Tərs funksiyalar hər yerdə rast gəlinir: kvadrat kök kvadrata yüksəltməni, arcsin sinusu, deşifrləmə isə şifrləməni geri qaytarır. Bu dərsdə funksiyanın nə vaxt tərsi olduğunu, onu necə tapmağı və funksiya ilə tərsinin qrafiklərinin necə əlaqəli olduğunu öyrənəcəksən.
## objectives
- Tərs funksiya ideyasını izah etmək.
- Üfüqi düz xətt testi ilə qarşılıqlı birqiymətli funksiyaları tanımaq.
- Tərs funksiyanın düsturunu tapmaq.
- Tərs funksiya üçün təyin oblastının, qiymətlər çoxluğunun və qrafikin necə dəyişdiyini təsvir etmək.
- Tərs funksiyanın mövcud olması üçün təyin oblastını daraltmaq.
## explanation
**1. İdeya.** f funksiyası təyin oblastındakı hər x-i y = f(x) qiymətinə aparır. **Tərs funksiya** f⁻¹ əks istiqamətdə hərəkət edir: hər belə y-i onun alındığı x-ə geri aparır. Buna görə D(f)-dən bütün x-lər üçün **f⁻¹(f(x)) = x** və E(f)-dən bütün y-lər üçün **f(f⁻¹(y)) = y**. Məsələn, f(x) = 2x + 3 olarsa, f(1) = 5 və f⁻¹(5) = 1. Diqqət: f⁻¹ 1/f demək **deyil**.

**2. Tərs funksiya nə vaxt mövcuddur?** Geri qayıtmaq yalnız hər y qiyməti **yalnız bir** x-dən alındıqda mümkündür — funksiya **qarşılıqlı birqiymətli** (inyektiv) olmalıdır. Qrafik olaraq: hər **üfüqi düz xətt** qrafiki ən çoxu bir dəfə kəsir (**üfüqi düz xətt testi**). **Ciddi artan** və ya **ciddi azalan** funksiya həmişə qarşılıqlı birqiymətlidir, buna görə tərsi var. R-də y = x² funksiyası qarşılıqlı birqiymətli deyil: f(2) = f(−2) = 4, buna görə bütün R-də onun tərsi yoxdur.

**3. Düsturun tapılması.** 1-ci addım: **y = f(x)** yaz. 2-ci addım: **x-i** y ilə **ifadə et**. 3-cü addım: tərs funksiyanı adi y = f⁻¹(x) şəklində yazmaq üçün x və y **hərflərinin yerini dəyiş**. Nümunə: y = 2x + 3 → x = (y − 3)/2 → **f⁻¹(x) = (x − 3)/2**. Nümunə: y = (x + 1)/(x − 2) → xy − 2y = x + 1 → x(y − 1) = 2y + 1 → x = (2y + 1)/(y − 1), deməli, **f⁻¹(x) = (2x + 1)/(x − 1)**.

**4. Təyin oblastı və qiymətlər çoxluğu.** Onlar **yer dəyişir**: **D(f⁻¹) = E(f)** və **E(f⁻¹) = D(f)**. D = [1; +∞) və E = [0; +∞) olan f(x) = √(x − 1) üçün tərs funksiya f⁻¹(x) = x² + 1-dir, lakin yalnız **[0; +∞)** aralığında və qiymətlər çoxluğu [1; +∞). Tərs funksiyanın təyin oblastını həmişə göstər, xüsusən düstur özü daha çox qiymətə icazə verdikdə.

**5. Qrafiklər.** (a; b) nöqtəsi f-in qrafiki üzərindədirsə, (b; a) f⁻¹-in qrafiki üzərindədir. Koordinatların yerini dəyişmək **y = x düz xəttinə nəzərən əks etdirmədir**. Buna görə funksiya və onun tərsinin qrafikləri **y = x düz xəttinə nəzərən simmetrikdir**. y = 2x + 3 və y = (x − 3)/2 qrafikləri y = x-ə nəzərən güzgü əksləridir; y = x³ və y = ∛x də belədir.

**6. Təyin oblastının daraldılması.** Funksiya qarşılıqlı birqiymətli deyilsə, onun **təyin oblastını** monoton olduğu hissəyə **daraltmaq** olar. **x ≥ 0** üçün y = x² artandır və onun tərsi **y = √x**-dir. **[−π/2; π/2]**-də y = sin x artandır və onun tərsi **y = arcsin x**-dir; eynilə [0; π]-də cos x arccos x-i, (−π/2; π/2)-də tg x isə arctg x-i verir. Bəzi funksiyalar özlərinin tərsidir: y = 1/x və y = −x + c.
## concepts
- f⁻¹ f-in etdiyini geri qaytarır: f⁻¹(f(x)) = x.
- Tərs funksiya yalnız qarşılıqlı birqiymətli funksiya üçün mövcuddur.
- Üfüqi düz xətt testi; monoton funksiyaların tərsi var.
- Tapma: y = f(x), x-i ifadə et, x və y-in yerini dəyiş.
- D(f⁻¹) = E(f), E(f⁻¹) = D(f).
- Qrafiklər y = x-ə nəzərən simmetrikdir; oblastın daraldılması.
## terms
Tərs funksiya (inverse function) :: f-in hər qiymətini onun alındığı arqumentə geri aparan funksiya.
Qarşılıqlı birqiymətli funksiya (one-to-one function) :: müxtəlif arqumentlərə müxtəlif qiymətlər uyğun gələn funksiya.
Üfüqi düz xətt testi (horizontal line test) :: qrafik üzrə yoxlama: hər üfüqi düz xətt onu ən çoxu bir dəfə kəsir.
Monoton funksiya (monotonic function) :: həmişə artan və ya həmişə azalan funksiya.
Daraltma (restriction) :: funksiyadan yalnız təyin oblastının bir hissəsində istifadə.
Kompozisiya (composition) :: bir funksiyanın digərinin nəticəsinə tətbiqi.
## definitions
Tərs funksiya :: təyin oblastı D(f) və qiymətlər çoxluğu E(f) olan qarşılıqlı birqiymətli f funksiyası üçün təyin oblastı E(f), qiymətlər çoxluğu D(f) olan və hər y = f(x) qiymətinə yeganə x arqumentini qarşı qoyan f⁻¹ funksiyası; belə ki, f⁻¹(f(x)) = x və f(f⁻¹(y)) = y; onun qrafiki f-in qrafikinə y = x düz xəttinə nəzərən simmetrikdir.
## steps
1. Funksiyanın qarşılıqlı birqiymətli (monoton) olduğunu yoxla.
2. y = f(x) yaz.
3. Tənliyi x-ə nəzərən həll et.
4. x və y-in yerini dəyiş.
5. Tərs funksiyanın təyin oblastını göstər: D(f⁻¹) = E(f).
6. Yoxla: f(f⁻¹(x)) = x.
## examples
- y = 3x − 6: f⁻¹(x) = x/3 + 2.
- y = x³ + 1: f⁻¹(x) = ∛(x − 1).
- y = 1/x: f⁻¹(x) = 1/x.
- y = √x (x ≥ 0): f⁻¹(x) = x², x ≥ 0.
- x ≥ 1 üçün y = (x − 1)²: f⁻¹(x) = 1 + √x.
## applications
Tərs funksiyalar vahidləri geri çevirir (°F-dən °C-yə), məlumatları deşifrləyir, məsafə düsturundan zamanı tapır, naviqasiya və texnikada sinusa görə bucaqları hesablayır və üstlü funksiyaların tərsi kimi loqarifmlərin əsasını təşkil edir.
## formulas
$$ f⁻¹(f(x)) = x ; f(f⁻¹(x)) = x || tərif
$$ D(f⁻¹) = E(f) ; E(f⁻¹) = D(f) || oblastlar yer dəyişir
$$ f üzərində (a; b) ↔ f⁻¹ üzərində (b; a) || y = x-ə nəzərən simmetriya
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. İdeya: f x-i y-ə aparır; tərs funksiya y-i yenidən x-ə aparır; f tərsi f x-dən x-ə bərabərdir. Şərt: qarşılıqlı birqiymətli; üfüqi düz xətt testi; monotonluq kifayətdir. Tapma: y bərabərdir f x yaz; x-i ifadə et; x və y-in yerini dəyiş. Nümunə: y bərabərdir 2x üstəgəl 3; tərsi x çıx 3 bölü 2; yoxlama. Qrafiklər: y bərabərdir x-ə nəzərən əks; a b və b a nöqtələri; oblastlar yer dəyişir. Daraltma: x kvadrat x 0-dan kiçik olmadıqda; tərsi kök x; sin arcsin verir." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Tərs funksiyalar</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">İdeya</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f: x → y</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f⁻¹: y → x</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">f⁻¹(f(x)) = x</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Şərt</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">qarşılıqlı birqiymətli</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">üfüqi xətt testi</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">monotonluq</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Tapma</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">y = f(x)</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">x-i ifadə et</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">x və y-i dəyiş</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Nümunə</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">y = 2x + 3</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f⁻¹ = (x − 3)/2</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">yoxlama</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Qrafiklər</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">y = x-ə nəzərən</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(a; b) ↔ (b; a)</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">D və E dəyişir</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Daraltma</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">x², x ≥ 0</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f⁻¹ = √x</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">sin → arcsin</text></svg><figcaption>Tərs funksiya f-in etdiyini «geri qaytarır»; o, f qarşılıqlı birqiymətli olduqda mövcuddur və qrafiki f-in qrafikinə y = x düz xəttinə nəzərən simmetrikdir.</figcaption></figure>
## mistakes
- f⁻¹(x) = 1/f(x) olduğunu düşünmək.
- Qarşılıqlı birqiymətli olmayan funksiyanın tərsini axtarmaq.
- Sonda x və y-in yerini dəyişməyi unutmaq.
- Tərs funksiyanın təyin oblastını daraltmağı unutmaq.
- y = x düz xətti əvəzinə x oxuna nəzərən əks etdirmək.
## memorize
- Tərs funksiya var ⇔ qarşılıqlı birqiymətli.
- y = f(x) → x-i ifadə et → yerini dəyiş.
- D və E yer dəyişir.
- Qrafiklər y = x-ə nəzərən simmetrikdir.
- x² (x ≥ 0) ↔ √x; sin ↔ arcsin.
## connections
Dərs **Təyin oblastı və qiymətlər çoxluğu**, **Funksiya anlayışı**, **y = kx + b funksiyasının qrafiki**, **Kvadrat kök** və **Triqonometrik tənliklər** mövzularına əsaslanır.
## advanced
**Artma qorunur.** f artandırsa, f⁻¹ də artandır; f azalandırsa, f⁻¹ də azalandır.

**y = x ilə kəsişmə.** Artan funksiya üçün f və f⁻¹ qrafikləri yalnız y = x düz xətti üzərində kəsişə bilər, buna görə f(x) = f⁻¹(x) tənliyi f(x) = x-ə gətirilir.
## summary
Tərs funksiya f⁻¹ f-in etdiyini geri qaytarır: f⁻¹(f(x)) = x. O, yalnız f qarşılıqlı birqiymətli olduqda mövcuddur; bu, üfüqi düz xətt testi ilə yoxlanılır; hər ciddi monoton funksiyanın tərsi var. f⁻¹-i tapmaq üçün y = f(x) yazılır, x ifadə olunur və x ilə y-in yeri dəyişdirilir. Təyin oblastı və qiymətlər çoxluğu yer dəyişir: D(f⁻¹) = E(f) və E(f⁻¹) = D(f). f və f⁻¹-in qrafikləri y = x düz xəttinə nəzərən simmetrikdir. Funksiya qarşılıqlı birqiymətli olmadıqda onun təyin oblastını daraltmaq olar: x ≥ 0 üçün x²-nin tərsi √x, [−π/2; π/2]-də sin x-in tərsi isə arcsin x-dir.
## revision
- İdeya.
- Tərs funksiya nə vaxt mövcuddur?
- Düsturun tapılması.
- Təyin oblastı və qiymətlər çoxluğu.
- Qrafiklər.
- Təyin oblastının daraldılması.
## practice
y = 5x − 2-nin tərsini tap. :: **f⁻¹(x) = (x + 2)/5.**
y = x³-un tərsini tap. :: **f⁻¹(x) = ∛x.**
f(3) = 7. f⁻¹(7) nəyə bərabərdir? :: **3.**
R-də y = x² + 1-in tərsi varmı? :: **Xeyr: o, qarşılıqlı birqiymətli deyil, çünki f(1) = f(−1).**
## mcq
f və f⁻¹-in qrafikləri … nəzərən simmetrikdir | x oxuna | *y = x düz xəttinə | y oxuna | koordinat başlanğıcına || Qrafiklər.
D(f⁻¹) … bərabərdir | D(f)-ə | *E(f)-ə | R-ə | E(f⁻¹)-ə || Oblast.
y = x − 4-ün tərsi … | y = x − 4 | *y = x + 4 | y = 4 − x | y = 1/(x − 4) || Düstur.
f … olarsa, tərs funksiya var | cüt | *qarşılıqlı birqiymətli | dövri | məhdud || Şərt.
## written
f(x) = (3x − 1)/(x + 2)-nin tərsini tap və təyin oblastını göstər. :: **y(x + 2) = 3x − 1 → x(y − 3) = −2y − 1 → x = (2y + 1)/(3 − y); f⁻¹(x) = (2x + 1)/(3 − x), x ≠ 3.**
y = sin x-in tərsinin olması üçün niyə təyin oblastının daraldılmalı olduğunu və hansı daraltmanın arcsin verdiyini izah et. :: **R-də sinus qarşılıqlı birqiymətli deyil (sin 0 = sin π), üfüqi düz xətlər qrafiki dəfələrlə kəsir; [−π/2; π/2]-də isə o, artandır və [−1; 1]-dən hər qiyməti bir dəfə alır, bu da arcsin x-i verir.**
## assessment
f⁻¹(x) … deməkdir | 1/f(x) | *tərs funksiya | f(x)⁻¹ | −f(x) || İşarə.
y = 2x-in tərsi … | y = 2x | *y = x/2 | y = 2/x | y = x − 2 || Düstur.
(2; 9) f üzərindədirsə, f⁻¹ üzərində … var | (2; 9) | *(9; 2) | (−2; −9) | (9; −2) || Qrafiklər.
x ≥ 0 üçün y = x²-nin tərsi … | y = −√x | *y = √x | y = x²/2 | y = 1/x² || Daraltma.
Özünün tərsi olan funksiya … | y = x² | *y = 1/x | y = x + 1 | y = 2x || Özünə tərs.
Ciddi artan funksiyanın … | tərsi yoxdur | *tərsi var | cütdür | dövridir || Monotonluq.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr və analizin başlanğıcı dərsliyi, 10-cu sinif.
- OpenStax — Precalculus 2e, Inverse Functions (openstax.org).
- Khan Academy — Introduction to inverse functions (khanacademy.org).
