@title Funksiyanın limiti
@level 11-ci sinif · Riyaziyyat · Törəmə
## intro
x = 1 olduqda (x² − 1)/(x − 1) ifadəsinə nə olur? 0/0 alınır — ifadənin qiyməti yoxdur. Lakin x = 0,9, 0,99, 0,999 götür: 1,9, 1,99, 1,999 alınır — getdikcə **2**-yə daha çox yaxınlaşır. Riyaziyyatda bu “yaxınlaşmanın” dəqiq adı var: **limit**. Limitlər riyazi analizin təməlidir: törəmə, inteqral və kəsilməzlik anlayışı onların üzərində qurulub. Bu dərsdə funksiyanın limitinin nə olduğunu, birtərəfli limitləri, limitlərin hesablanma qaydalarını, 0/0 qeyri-müəyyənliyinin necə açıldığını, sonsuzluqda limitləri və asimptotları, həmçinin limitlə kəsilməzlik arasındakı əlaqəni öyrənəcəksən.
## objectives
- Funksiyanın nöqtədə limitinin mənasını izah etmək.
- Birtərəfli limitləri tapmaq və limitin varlığını müəyyən etmək.
- Limit qaydalarını və birbaşa yerinə yazmanı tətbiq etmək.
- 0/0 qeyri-müəyyənliyini vuruqlara ayırma və ya qoşma ifadə ilə açmaq.
- Sonsuzluqda limitləri tapmaq və limitləri kəsilməzlik və asimptotlarla əlaqələndirmək.
## explanation
**1. Limit ideyası.** x kifayət qədər a-ya yaxın olduqda (lakin x ≠ a) f(x)-in qiymətləri A-ya **istənilən qədər yaxınlaşırsa**, **lim (x→a) f(x) = A** yazırıq və “x a-ya yaxınlaşdıqda f(x)-in limiti A-ya bərabərdir” deyirik. Funksiyanın **a nöqtəsindəki qiyməti vacib deyil**: o, A-dan fərqli ola və ya ümumiyyətlə olmaya bilər. f(x) = (x² − 1)/(x − 1) üçün f(1) təyin olunmayıb, lakin x ≠ 1 olduqda ifadə x + 1-ə bərabərdir, buna görə **lim (x→1) f(x) = 2**. Qrafikdə bu, (1; 2) nöqtəsində “deşik” olan düz xətdir.

**2. Birtərəfli limitlər.** Bəzən funksiya a-nın iki tərəfində fərqli davranır. **Sol limit** lim (x→a⁻) f(x) yalnız x < a qiymətlərindən, **sağ limit** lim (x→a⁺) f(x) isə yalnız x > a qiymətlərindən istifadə edir. **Limit yalnız və yalnız hər iki birtərəfli limit mövcud və bərabər olduqda mövcuddur.** Məsələn, x < 2 üçün f(x) = x + 1, x ≥ 2 üçün f(x) = 5 olarsa, 2 nöqtəsində sol limit 3, sağ limit 5-dir, buna görə lim (x→2) f(x) **mövcud deyil** — qrafikdə **sıçrayış** var.

**3. Limit qaydaları.** Əgər lim f(x) = A və lim g(x) = B (x → a olduqda), onda **cəmin** limiti A + B, **fərqin** limiti A − B, **hasilin** limiti A·B, **c·f(x)**-in limiti c·A, **qismətin** f/g limiti isə **B ≠ 0 şərti ilə A/B**-dir. Bu qaydalardan çıxır ki, istənilən **çoxhədli** P(x) üçün lim (x→a) P(x) = **P(a)**: sadəcə **yerinə yazmaq** olar. Eyni şey rasional funksiyalar və köklər üçün onların təyin oblastının nöqtələrində doğrudur. Nümunə: lim (x→3) (x² + 2x − 1) = 9 + 6 − 1 = **14**.

**4. 0/0 qeyri-müəyyənliyi.** Yerinə yazma **0/0** verirsə, cavab hələ məlum deyil — bu, **qeyri-müəyyənlikdir**. Əvvəlcə ifadəni sadələşdir. **Vuruqlara ayır və ixtisar et:** lim (x→2) (x² − 4)/(x − 2) = lim (x→2) (x − 2)(x + 2)/(x − 2) = lim (x→2) (x + 2) = **4**. Köklər varsa, **qoşma ifadəyə vur**: lim (x→4) (√x − 2)/(x − 4) = lim (x→4) 1/(√x + 2) = **1/4**, çünki (√x − 2)(√x + 2) = x − 4. Sadələşdirdikdən sonra yenidən yerinə yaz.

**5. Sonsuzluqda limitlər və sonsuz limitlər.** x → ∞ olduqda **1/x → 0**, ümumiyyətlə n > 0 üçün c/xⁿ → 0. Rasional funksiya üçün **surəti və məxrəci x-in ən böyük dərəcəsinə böl**: lim (x→∞) (3x² + 1)/(x² − 5) = lim (3 + 1/x²)/(1 − 5/x²) = **3**. Surətin dərəcəsi kiçikdirsə, limit 0-dır; böyükdürsə, limit sonsuzdur. Sonsuzluqda sonlu limit **üfüqi asimptot** verir (burada y = 3). Əgər x → a olduqda f(x) hüdudsuz artırsa, məsələn, x → 0 olduqda 1/x², lim = ∞ yazılır və x = a düz xətti **şaquli asimptotdur**.

**6. Kəsilməzlik və görkəmli limit.** Üç şərt ödənərsə, funksiya **a nöqtəsində kəsilməzdir**: f(a) mövcuddur, lim (x→a) f(x) mövcuddur və **lim (x→a) f(x) = f(a)**. Onun qrafikini qələmi kağızdan ayırmadan çəkmək olar. Bütün **elementar funksiyalar** (çoxhədlilər, köklər, sin, cos, üstlü və loqarifmik funksiyalar) öz təyin oblastlarında kəsilməzdir, buna görə yerinə yazma işləyir. Kəsilmə **aradan qaldırıla bilən** (deşik), **sıçrayış** və ya **sonsuz** (asimptot) ola bilər. Mühüm nəticə **birinci görkəmli limitdir**: x radianla olmaqla **lim (x→0) sin x / x = 1**; o, sin x-in törəməsinin açarıdır.
## concepts
- lim (x→a) f(x) = A: x a-ya yaxınlaşdıqda f(x) A-ya yaxınlaşır; f(a) lazım deyil.
- Limit yalnız sol və sağ limitlər bərabər olduqda mövcuddur.
- Qaydalar: cəm, hasil, qismət (B ≠ 0); çoxhədlilər — yerinə yaz.
- 0/0: vuruqlara ayır və ixtisar et və ya qoşma ifadəyə vur.
- Sonsuzluqda: ən böyük dərəcəyə böl; asimptotlar.
- Kəsilməzlik: lim f(x) = f(a); sin x / x → 1.
## terms
Limit (limit) :: x verilmiş ədədə və ya sonsuzluğa yaxınlaşdıqda f(x)-in yaxınlaşdığı qiymət.
Birtərəfli limit (one-sided limit) :: yalnız a-nın solundan və ya yalnız sağından götürülən limit.
Qeyri-müəyyənlik (indeterminate form) :: limiti yalnız yerinə yazmaqla tapıla bilməyən 0/0 və ya ∞/∞ şəkilli ifadə.
Qoşma ifadə (conjugate) :: √a − b ilə cüt olan və hasili kökü aradan qaldıran √a + b ifadəsi.
Asimptot (asymptote) :: qrafikin hüdudsuz yaxınlaşdığı düz xətt.
Kəsilməz funksiya (continuous function) :: hər nöqtədə limiti həmin nöqtədəki qiymətinə bərabər olan funksiya.
## definitions
Funksiyanın nöqtədə limiti :: a-ya kifayət qədər yaxın olan bütün x üçün (x ≠ a) f(x)-in qiymətlərinin istənilən qədər yaxınlaşdığı A ədədi; lim (x→a) f(x) = A kimi yazılır və yalnız sol və sağ limitlər bərabər olduqda mövcuddur.
## steps
1. x = a qiymətini birbaşa yerinə yazmağa çalış.
2. Ədəd alınırsa, limit odur.
3. 0/0 alınırsa, vuruqlara ayır və ya qoşma ifadədən istifadə edib ixtisar et.
4. Sadələşmiş ifadədə yenidən yerinə yaz.
5. x → ∞ olduqda x-in ən böyük dərəcəsinə böl.
6. Lazım olarsa, sol və sağ limitləri müqayisə et.
## examples
- lim (x→3) (x² + 2x − 1) = **14** (yerinə yazma).
- lim (x→2) (x² − 4)/(x − 2) = **4** (vuruqlara ayırma).
- lim (x→4) (√x − 2)/(x − 4) = **1/4** (qoşma ifadə).
- lim (x→∞) (3x² + 1)/(x² − 5) = **3** (ən böyük dərəcələr).
- lim (x→0) sin 3x / x = **3** (görkəmli limit).
## applications
Limitlərdən ani sürəti, əyrinin meylini, qrafik altındakı sahəni və sonsuz sıraların cəmini təyin etmək üçün istifadə olunur; mühəndislər onların köməyi ilə sistemlərin uzun müddətdə davranışını öyrənir, iqtisadçılar isə son xərcləri və uzunmüddətli tarazlığı təsvir edirlər.
## formulas
$$ lim (x→a) [f(x) ± g(x)] = A ± B || cəm və fərq
$$ lim (x→a) f(x)·g(x) = A·B ;  lim f/g = A/B (B ≠ 0) || hasil və qismət
$$ lim (x→a) P(x) = P(a) || çoxhədlilər
$$ lim (x→∞) 1/x = 0 || sonsuzluqda
$$ lim (x→0) sin x / x = 1 || birinci görkəmli limit
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. İdeya: f x A-ya yaxınlaşır; x a-ya yaxınlaşdıqda; a nöqtəsindəki qiymət vacib deyil. Birtərəfli: soldan; sağdan; bərabər olmalıdır. Qaydalar: cəm və hasil; məxrəc 0 deyilsə, qismət; çoxhədli: yerinə yaz. Sıfır bölü sıfır: vuruqlara ayır və ixtisar et; qoşmaya vur; sonra yerinə yaz. Sonsuzluqda: 1 bölü x 0-a yaxınlaşır; ən böyük dərəcəyə böl; asimptotlar. Kəsilməzlik: limit f a-ya bərabərdir; qırılma yoxdur; sin x bölü x 1-ə yaxınlaşır." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Funksiyanın limiti</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">İdeya</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">f(x) → A</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">x → a olduqda</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">f(a) lazım deyil</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Birtərəfli</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">soldan</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sağdan</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">bərabər olmalı</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Qaydalar</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cəm, hasil</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">qismət: lim ≠ 0</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">çoxhədli: yerinə yaz</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">0/0</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ayır, ixtisar et</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">qoşma ifadə</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">sonra yerinə yaz</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Sonsuzluq</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1/x → 0</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ən böyük dərəcə</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">asimptotlar</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Kəsilməzlik</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">lim = f(a)</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">qırılma yoxdur</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">sin x / x → 1</text></svg><figcaption>Limit funksiyanın nöqtə yaxınlığında yaxınlaşdığı qiyməti ifadə edir; o, yerinə yazmaqla, 0/0 qeyri-müəyyənliyini sadələşdirməklə və ya sonsuzluqda ən böyük dərəcələri müqayisə etməklə tapılır.</figcaption></figure>
## mistakes
- 0/0 = 0 və ya 0/0 = 1 yazmaq — bu, qeyri-müəyyənlikdir.
- Limitin mütləq f(a)-ya bərabər olduğunu düşünmək.
- Sıçrayışda hər iki birtərəfli limiti yoxlamağı unutmaq.
- Ən böyük dərəcəyə yalnız surəti bölmək.
- sin x / x-də radian əvəzinə dərəcədən istifadə etmək.
## memorize
- lim (x→a) P(x) = P(a).
- 0/0 → sadələşdir, sonra yerinə yaz.
- Limit mövcuddur ⇔ sol = sağ.
- x → ∞ olduqda 1/x → 0.
- x → 0 olduqda sin x / x → 1.
## connections
Bu dərs **Təyin oblastı və qiymətlər çoxluğu**, **Qrafiklərin çevrilməsi**, **n-ci dərəcədən kök** və **Bucağın radian ölçüsü** mövzularına əsaslanır və **Törəmənin tərifi** mövzusuna hazırlayır.
## advanced
**ε–δ dilində tərif.** Dəqiq desək, lim (x→a) f(x) = A o deməkdir ki, istənilən ε > 0 üçün elə δ > 0 var ki, 0 < məsafə(x, a) < δ olduqda məsafə(f(x), A) < ε olur. XIX əsrdə Koşi və Veyerştrass tərəfindən işlənmiş bu tərif analizi ciddi elmə çevirmişdir.

**İkinci görkəmli limit.** n → ∞ olduqda (1 + 1/n)ⁿ ifadəsi natural loqarifmlərin əsası olan e ≈ 2,718 ədədinə yaxınlaşır; o, mürəkkəb faizlərdə və eksponensial artımda rast gəlinir.
## summary
lim (x→a) f(x) = A o deməkdir ki, f(a)-dan asılı olmayaraq, x a-ya yaxınlaşdıqda f(x) A-ya istənilən qədər yaxınlaşır; limit yalnız sol və sağ limitlər bərabər olduqda mövcuddur. Limitlər cəm, hasil və qismət (məxrəcin limiti sıfırdan fərqli olmaqla) qaydalarına tabedir, buna görə çoxhədlilər və digər elementar funksiyalar üçün yerinə yazmaq olar. 0/0 qeyri-müəyyənliyi vuruqlara ayırıb ixtisar etməklə və ya qoşma ifadəyə vurmaqla açılır. Sonsuzluqda 1/x → 0, rasional funksiyalar isə ən böyük dərəcəyə bölünür; sonsuzluqda sonlu limitlər üfüqi, sonsuz limitlər isə şaquli asimptotlar verir. Funksiyanın a nöqtəsində limiti f(a)-ya bərabərdirsə, o, həmin nöqtədə kəsilməzdir, birinci görkəmli limit sin x / x → 1 isə triqonometrik funksiyaların törəmələrinin əsasını təşkil edir.
## revision
- Limit ideyası.
- Birtərəfli limitlər.
- Limit qaydaları.
- 0/0 qeyri-müəyyənliyi.
- Sonsuzluqda limitlər və sonsuz limitlər.
- Kəsilməzlik və görkəmli limit.
## practice
lim (x→−1) (x³ + 4x) limitini tap. :: **−1 − 4 = −5.**
lim (x→3) (x² − 9)/(x − 3) limitini tap. :: **(x − 3)(x + 3)/(x − 3) = x + 3 → 6.**
lim (x→∞) (5x − 2)/(2x + 7) limitini tap. :: **x-ə bölürük: (5 − 2/x)/(2 + 7/x) → 5/2 = 2,5.**
lim (x→0) sin 5x / x limitini tap. :: **5 · sin 5x/(5x) → 5 · 1 = 5.**
## mcq
lim (x→2) (x² + 1) neçəyə bərabərdir? | 4 | *5 | 3 | mövcud deyil || Yerinə yazma.
lim (x→1) (x² − 1)/(x − 1) neçəyə bərabərdir? | 0 | *2 | 1 | mövcud deyil || 0/0.
lim (x→∞) (2x² + 3)/(x² + 1) neçəyə bərabərdir? | 0 | *2 | 3 | ∞ || Sonsuzluqda.
a nöqtəsində limit nə vaxt mövcuddur? | f(a) mövcud olduqda | *sol və sağ limitlər bərabər olduqda | f(a) = 0 olduqda | funksiya yalnız çoxhədli olduqda || Birtərəfli.
## written
lim (x→9) (√x − 3)/(x − 9) limitini tap və hər addımı izah et. :: **Yerinə yazma 0/0 verir. Surəti və məxrəci √x + 3-ə vururuq: (x − 9)/[(x − 9)(√x + 3)] = 1/(√x + 3). İndi x = 9 yazırıq: 1/(3 + 3) = 1/6.**
f(x) = (x² − 4)/(x − 2) funksiyası x = 2 nöqtəsində kəsilməzdirmi? İzah et. :: **Xeyr. x → 2 olduqda limit mövcuddur və 4-ə bərabərdir, lakin f(2) təyin olunmayıb (sıfıra bölmə), buna görə lim f(x) = f(a) şərti ödənmir; qrafikdə (2; 4) nöqtəsində deşik var. f(2) = 4 kimi təyin etsək, funksiya kəsilməz olar.**
## assessment
0/0 şəkilli ifadə necə adlanır? | sıfır limit | *qeyri-müəyyənlik | asimptot | sabit || Terminlər.
lim (x→∞) 1/x neçəyə bərabərdir? | 1 | *0 | ∞ | −1 || Sonsuzluqda.
lim (x→0) sin x / x neçəyə bərabərdir? | 0 | *1 | ∞ | π || Görkəmli limit.
Sol limit 3, sağ limit 5-dirsə, limit… | 4-ə bərabərdir | *mövcud deyil | 8-ə bərabərdir | 3-ə bərabərdir || Birtərəfli.
y = (3x² + 1)/(x² − 5) funksiyasının üfüqi asimptotu… | y = 1 | *y = 3 | y = −5 | x = 3 || Asimptotlar.
Funksiya a nöqtəsində nə vaxt kəsilməzdir? | f(a) = 0 olduqda | *lim (x→a) f(x) = f(a) olduqda | f artan olduqda | f(a) təyin olunmadıqda || Kəsilməzlik.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr və analizin başlanğıcı dərsliyi, 11-ci sinif.
- OpenStax — Calculus Volume 1, Chapter 2: Limits (openstax.org).
- Khan Academy — Limits and continuity (khanacademy.org).
