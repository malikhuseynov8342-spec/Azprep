@title Fəzada vektorlar
@level 11-ci sinif · Riyaziyyat · Stereometriya: cisimlər
## intro
Dron 300 m şərqə, 400 m şimala uçur və 100 m qalxır. O, indi haradadır və başlanğıcdan nə qədər uzaqdır? Oyun hazırlayan proqramçı 3D personajı döndərməli və onu lazımi bucaq altında işıqlandırmalıdır; peyk naviqatoru sənin yerini peyklərə qədər məsafələrə görə hesablayır. Bütün bunlar **fəzada vektorlardan** — üç koordinatlı oxlardan istifadə edir. Vektorlar uzunluqlar, bucaqlar və perpendikulyarlıq haqqında həndəsi sualları ədədlərlə sadə hesablamalara çevirir. Bu dərsdə fəzada düzbucaqlı koordinat sistemini, vektorun koordinatlarını və uzunluğunu, vektorlar üzərində əməlləri, kollinearlığı, skalyar hasili və onun tətbiqlərini öyrənəcəksən.
## objectives
- Fəzada nöqtələrin koordinatlarını, məsafələri və parçaların ortalarını tapmaq.
- Vektorun koordinatlarını və uzunluğunu tapmaq.
- Vektorları toplamaq, ədədə vurmaq və kollinear vektorları tanımaq.
- Skalyar hasili və vektorlar arasındakı bucağı hesablamaq.
- Vektorları perpendikulyarlığa, işə və sfera tənliyinə tətbiq etmək.
## explanation
**1. Fəzada koordinatlar.** Ortaq O başlanğıcı olan üç qarşılıqlı perpendikulyar **Ox, Oy və Oz** oxu fəzada **düzbucaqlı koordinat sistemi** əmələ gətirir. Hər A nöqtəsinin üç koordinatı var: **A(x; y; z)**. A(x₁; y₁; z₁) və B(x₂; y₂; z₂) arasındakı **məsafə** **AB = √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²)**-dir — iki dəfə tətbiq olunmuş Pifaqor teoremi. AB-nin **ortası** ((x₁ + x₂)/2; (y₁ + y₂)/2; (z₁ + z₂)/2) koordinatlarına malikdir. Girişdəki dron (300; 400; 100) nöqtəsində, başlanğıcdan √(90 000 + 160 000 + 10 000) ≈ **510 m** məsafədədir.

**2. Vektorlar və onların koordinatları.** **Vektor** istiqamətlənmiş parçadır; onun uzunluğu və istiqaməti var. AB vektorunun koordinatları “**son çıx başlanğıc**”dır: **(x₂ − x₁; y₂ − y₁; z₂ − z₁)**. a(x; y; z) vektorunun **uzunluğu** **‖a‖ = √(x² + y² + z²)**-dir. Koordinatları bərabər olan iki vektor **bərabərdir**. **Vahid vektorlar** i(1; 0; 0), j(0; 1; 0), k(0; 0; 1) oxlar boyunca yönəlib və istənilən vektoru **a = x·i + y·j + z·k** şəklində yazmaq olar.

**3. Vektorlar üzərində əməllər.** Vektorlar koordinat-koordinat **toplanır**: (x₁; y₁; z₁) + (x₂; y₂; z₂) = (x₁ + x₂; y₁ + y₂; z₁ + z₂); həndəsi olaraq üçbucaq və ya paraleloqram qaydası ilə. k **ədədinə vurma** hər koordinatı k-ya vurur və vektoru k dəfə uzadır (k < 0 olduqda istiqaməti dəyişir). Biri digərinin misli olarsa, vektorlar **kollineardır** (paraleldir) — onların koordinatları **mütənasibdir**: (2; −4; 6) və (−1; 2; −3) kollineardır. Bir müstəviyə paralel üç vektora **komplanar** deyilir.

**4. Skalyar hasil.** a və b vektorlarının **skalyar hasili** **a·b = ‖a‖·‖b‖·cos φ** ədədidir, burada φ onlar arasındakı bucaqdır; koordinatlarla **a·b = x₁x₂ + y₁y₂ + z₁z₂**. Buradan **cos φ = a·b / (‖a‖·‖b‖)**. Ən mühümü: **a ⊥ b ⇔ a·b = 0**. Həmçinin a·a = ‖a‖². a·b-nin işarəsi bucağın növünü göstərir: müsbət — iti, sıfır — düz, mənfi — kor.

**5. Həll olunmuş nümunələr.** a(1; 2; 2) və b(2; −1; 2) üçün: a·b = 2 − 2 + 4 = **4**, ‖a‖ = ‖b‖ = 3, buna görə cos φ = 4/9 və **φ ≈ 63,6°**. c(1; 1; 0) və d(1; −1; 3) perpendikulyardırmı? c·d = 1 − 1 + 0 = 0 — **bəli**. Bir təpəsi koordinat başlanğıcında yerləşən tili 1 olan kubda diaqonal (1; 1; 1), til isə (1; 0; 0)-dır: cos φ = 1/√3, buna görə diaqonal ilə til arasındakı bucaq **≈ 54,7°**-dir.

**6. Tətbiqlər.** Fizikada sabit F qüvvəsinin s yerdəyişməsində gördüyü **iş** **A = F·s = ‖F‖·‖s‖·cos φ**-dir: hərəkətə perpendikulyar qüvvə iş görmür. Mərkəzi (a; b; c), radiusu R olan **sferanın** tənliyi məsafə düsturundan çıxan **(x − a)² + (y − b)² + (z − c)² = R²**-dir. Müstəvini ona perpendikulyar n(A; B; C) vektoru və Ax + By + Cz + D = 0 tənliyi ilə vermək olar. Fəzada vektorlar 3D qrafikanın, robototexnikanın, naviqasiyanın və mexanikanın dilidir.
## concepts
- A(x; y; z) nöqtəsi; məsafə √(Δx² + Δy² + Δz²); orta nöqtə.
- AB vektoru = son − başlanğıc; uzunluq √(x² + y² + z²).
- a = x·i + y·j + z·k.
- Koordinatlarla toplama; k·a; kollinear ⇔ mütənasib.
- Skalyar hasil: x₁x₂ + y₁y₂ + z₁z₂ = ‖a‖‖b‖cos φ.
- a ⊥ b ⇔ a·b = 0; sfera (x − a)² + (y − b)² + (z − c)² = R².
## terms
Düzbucaqlı koordinat sistemi (rectangular coordinate system) :: ortaq başlanğıclı üç qarşılıqlı perpendikulyar Ox, Oy, Oz oxu.
Vektor (vector) :: uzunluğu və istiqaməti ilə xarakterizə olunan istiqamətlənmiş parça.
Vektorun uzunluğu (length of a vector) :: ‖a‖ = √(x² + y² + z²) ədədi.
Kollinear vektorlar (collinear vectors) :: paralel düz xətlər üzərində yerləşən vektorlar; onların koordinatları mütənasibdir.
Skalyar hasil (dot product) :: a·b = ‖a‖‖b‖cos φ = x₁x₂ + y₁y₂ + z₁z₂ ədədi.
Vahid vektor (unit vector) :: i, j, k kimi uzunluğu 1 olan vektor.
## definitions
Fəzada vektorlar :: düzbucaqlı koordinat sistemində üç (x; y; z) koordinatı ilə verilən istiqamətlənmiş parçalar; onlar koordinat-koordinat toplanır və ədədlərə vurulur, uzunluqları √(x² + y² + z²)-dir, skalyar hasilləri x₁x₂ + y₁y₂ + z₁z₂ = ‖a‖‖b‖cos φ isə yalnız və yalnız vektorlar perpendikulyar olduqda sıfra bərabərdir.
## steps
1. Verilmiş nöqtələrin koordinatlarını yaz.
2. Vektorun koordinatlarını son çıx başlanğıc kimi tap.
3. Uzunluqları √(x² + y² + z²) düsturu ilə tap.
4. x₁x₂ + y₁y₂ + z₁z₂ skalyar hasilini hesabla.
5. cos φ = a·b / (‖a‖‖b‖)-ni və bucağı tap.
6. İzah et: sıfır hasil — perpendikulyar; mütənasib koordinatlar — paralel.
## examples
- (0; 0; 0)-dan (2; 3; 6)-ya qədər məsafə: **7**.
- A(1; 2; 3)-dən B(4; 6; 3)-ə vektor: **(3; 4; 0)**, uzunluq 5.
- (2; −4; 6) və (−1; 2; −3): **kollinear**.
- (1; 1; 0)·(1; −1; 3) = 0: **perpendikulyar**.
- Kubun diaqonalı ilə til arasındakı bucaq: **≈ 54,7°**.
## applications
Fəzada vektorlardan 3D qrafika və oyunlarda (vəziyyətlər, işıqlandırma, kamera istiqamətləri), robototexnika və dronlarda (hərəkətin planlaşdırılması), peyk naviqasiyasında (GPS), fizikada (qüvvələr, sürətlər, iş, sahələr), memarlıq və texnikada (konstruksiyaların hesablanması) və məlumatların çoxölçülü vektorlar olduğu maşın öyrənməsində istifadə olunur.
## formulas
$$ AB = √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²) || məsafə
$$ AB vektoru = (x₂ − x₁; y₂ − y₁; z₂ − z₁) || vektorun koordinatları
$$ ‖a‖ = √(x² + y² + z²) || uzunluq
$$ a·b = x₁x₂ + y₁y₂ + z₁z₂ = ‖a‖·‖b‖·cos φ || skalyar hasil
$$ (x − a)² + (y − b)² + (z − c)² = R² || sfera tənliyi
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Koordinatlar: x, y və z üç oxu; nöqtənin üç koordinatı var; məsafə düsturu. AB vektoru: son çıx başlanğıc; koordinatlar x2 çıx x1 və s.; uzunluq kvadratlar cəminin köküdür. Əməllər: koordinatları topla; ədədə vur; kollinear vektorlar mütənasibdir. Skalyar hasil: x1 x2 üstəgəl y1 y2 üstəgəl z1 z2; uzunluqların hasili vurulsun kosinus fi-yə bərabərdir; sıfır perpendikulyarlıq deməkdir. Nümunə: a bərabərdir 1, 2, 2 və b bərabərdir 2, mənfi 1, 2; skalyar hasil 4; kosinus fi 4 bölü 9. Tətbiqlər: iş F skalyar s-dir; sfera tənliyi; 3D qrafika və GPS." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Fəzada vektorlar</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Koordinatlar</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Ox, Oy, Oz oxları</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">A(x; y; z)</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">məsafə düsturu</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">AB vektoru</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">son − başlanğıc</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(x₂ − x₁; …)</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">‖a‖ = √(x² + y² + z²)</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Əməllər</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">koordinatları topla</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">k-ya vur</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">kollinear: mütənasib</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Skalyar hasil</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">x₁x₂ + y₁y₂ + z₁z₂</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">= ‖a‖‖b‖cos φ</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">0 ⇔ perpendikulyar</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Nümunə</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">a(1; 2; 2), b(2; −1; 2)</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">a·b = 4</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">cos φ = 4/9</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Tətbiqlər</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">iş A = F·s</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sfera tənliyi</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">3D qrafika, GPS</text></svg><figcaption>Fəzada vektorun üç koordinatı var; vektorlar koordinat-koordinat toplanır, skalyar hasil x₁x₂ + y₁y₂ + z₁z₂ isə uzunluqları, bucaqları və perpendikulyarlığı verir.</figcaption></figure>
## mistakes
- Vektorun koordinatları üçün “başlanğıc çıx son” hesablamaq.
- Məsafə düsturunda z koordinatını unutmaq.
- Skalyar hasilin vektor olduğunu düşünmək.
- Perpendikulyarlıq haqqında sıfır hasilə görə deyil, bərabər uzunluqlara görə nəticə çıxarmaq.
- Kollinearlığı nisbətləri müqayisə etmək əvəzinə toplama ilə yoxlamaq.
## memorize
- AB = son − başlanğıc.
- ‖a‖ = √(x² + y² + z²).
- a·b = x₁x₂ + y₁y₂ + z₁z₂.
- a ⊥ b ⇔ a·b = 0.
- Kollinear ⇔ koordinatlar mütənasib.
## connections
Bu dərs **Koordinat müstəvisi**, **Fəzada perpendikulyarlıq**, **Kosinuslar teoremi** və **Fəzada paralellik** mövzularına əsaslanır.
## advanced
**Vektor hasili.** Fəzada vektor hasili a × b də var — həm a-ya, həm də b-yə perpendikulyar, uzunluğu onlar üzərində qurulmuş paraleloqramın sahəsinə bərabər ‖a‖‖b‖sin φ olan vektor. Ondan müstəvilərin normallarını və fizikada qüvvə momentlərini tapmaq üçün istifadə olunur.

**Vektorun ayrılışı.** Fəzada istənilən vektor üç qeyri-komplanar vektor üzrə yeganə şəkildə ayrılır; buna görə fəzada vəziyyəti təsvir etmək üçün dəqiq üç ədəd lazımdır.
## summary
Fəzada düzbucaqlı koordinat sistemində hər nöqtənin üç (x; y; z) koordinatı var, nöqtələr arasındakı məsafə isə koordinat fərqlərinin kvadratları cəminin kvadrat köküdür. AB vektorunun koordinatları “son çıx başlanğıc”, uzunluğu √(x² + y² + z²)-dir; vektorlar koordinat-koordinat toplanır, ədədlərə vurulur və koordinatları mütənasib olduqda kollineardır. Skalyar hasil a·b = x₁x₂ + y₁y₂ + z₁z₂ = ‖a‖‖b‖cos φ vektorlar arasındakı bucağı verir və dəqiq perpendikulyar vektorlar üçün sıfra bərabərdir. Vektorlar A = F·s işini, (x − a)² + (y − b)² + (z − c)² = R² sferasını təsvir edir və 3D qrafikanın, naviqasiyanın və mexanikanın əsas dilidir.
## revision
- Fəzada koordinatlar.
- Vektorlar və onların koordinatları.
- Vektorlar üzərində əməllər.
- Skalyar hasil.
- Həll olunmuş nümunələr.
- Tətbiqlər.
## practice
A(1; −2; 3) və B(4; 2; 3) arasındakı məsafəni tap. :: **√(9 + 16 + 0) = 5.**
A(2; 4; −6), B(0; 8; 2) parçasının ortasını tap. :: **(1; 6; −2).**
a(1; 0; 3) və b(2; −1; 1) üçün a + 2b-ni tap. :: **(5; −2; 5).**
a(3; −1; 2) və b(1; 1; −1) perpendikulyardırmı? :: **a·b = 3 − 1 − 2 = 0: bəli.**
## mcq
a(2; 3; 6) vektorunun uzunluğu… | 11 | *7 | 49 | √11 || Uzunluq.
A(1; 1; 1)-dən B(3; 0; 5)-ə vektor… | (4; 1; 6) | *(2; −1; 4) | (−2; 1; −4) | (3; 0; 5) || Koordinatlar.
Skalyar hasilləri nə olduqda vektorlar perpendikulyardır? | 1 | *0 | mənfi | uzunluqlarına bərabər || Skalyar hasil.
(1; 2; 3) və (2; 4; 6)… | perpendikulyardır | *kollineardır | bərabərdir | vahid vektorlardır || Kollinearlıq.
## written
a(1; 0; 1) və b(0; 1; 1) arasındakı bucağı tap. :: **a·b = 0 + 0 + 1 = 1; ‖a‖ = ‖b‖ = √2; cos φ = 1/2, buna görə φ = 60°.**
Mərkəzi (1; −2; 3) olan və koordinat başlanğıcından keçən sferanın tənliyini yaz. :: **R² = 1 + 4 + 9 = 14, buna görə (x − 1)² + (y + 2)² + (z − 3)² = 14.**
## assessment
Fəzada nöqtənin… | iki koordinatı var | *üç koordinatı var | bir koordinatı var | dörd koordinatı var || Koordinatlar.
AB vektorunun koordinatları necə tapılır? | başlanğıc − son | *son − başlanğıc | başlanğıc + son | son · başlanğıc || Vektorlar.
(1; 2; 2) və (2; −1; 2)-nin skalyar hasili… | 9 | *4 | 0 | 5 || Skalyar hasil.
a·b < 0 olarsa, a ilə b arasındakı bucaq… | itidir | *kordur | düzdür | sıfırdır || Bucaq.
Yerdəyişməyə perpendikulyar qüvvənin işi… | maksimaldır | *sıfırdır | mənfidir | qüvvəyə bərabərdir || Tətbiqlər.
Koordinat başlanğıcından (1; 2; 2)-yə qədər məsafə… | 5 | *3 | 9 | √5 || Məsafə.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Həndəsə dərsliyi, 11-ci sinif.
- OpenStax — Calculus Volume 3, Sections 2.2–2.3: Vectors in three dimensions; the dot product (openstax.org).
- Khan Academy — Vectors and the dot product (khanacademy.org).
