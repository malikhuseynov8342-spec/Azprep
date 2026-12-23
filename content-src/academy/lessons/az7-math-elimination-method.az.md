@title Toplama üsulu
@level 7-ci sinif · Riyaziyyat · Xətti tənliklər sistemi
## intro
{ x + y = 5; x − y = 1 } sisteminə bax. İki tənliyi sadəcə **toplasaq**, y yox olur: 2x = 6, deməli x = 3, sonra y = 2. Bu fənd **toplama üsuludur** (dəyişənin yox edilməsi üsulu da adlanır). O, çox vaxt əvəzetmədən sürətlidir, xüsusən heç bir dəyişənin əmsalı 1 olmadıqda. Bu dərsdə onu necə və nə vaxt tətbiq etməyi öyrənəcəksən.
## objectives
- Toplama üsulunun ideyasını izah etmək.
- Əmsalları artıq əks olan sistemləri həll etmək.
- Əmsalları əks etmək üçün tənlikləri vurmaq.
- Əvəzetmə ilə toplama arasında seçim etmək.
- Həlli olmayan və sonsuz sayda həlli olan sistemləri tanımaq.
## explanation
**1. İdeya.** Hər iki tənlik doğrudursa, onların **cəmi** (və ya fərqi) də doğrudur. Tənlikləri elə toplayırıq ki, **bir dəyişən yox olsun**.

**2. Əks əmsallar.** { x + y = 5; x − y = 1 } sistemində y-in əmsalları 1 və −1-dir. Toplayırıq: 2x = 6 → x = 3; sonra 3 + y = 5 → y = 2. Cavab (3; 2).

**3. Bərabər əmsallar — çıxırıq.** { 3x + 2y = 12; x + 2y = 8 } sistemində birincidən ikincini çıxaq: 2x = 4 → x = 2; sonra 2 + 2y = 8 → y = 3.

**4. Əmsalları əks etmək.** Bir və ya hər iki tənliyi uyğun ədədlərə vur:
{ 2x + 3y = 13; 3x − y = 3 }. İkincini 3-ə vuraq: 9x − 3y = 9. Birinci ilə toplayaq: 11x = 22 → x = 2; sonra 3 · 2 − y = 3 → y = 3. Cavab (2; 3).
Bəzən hər iki tənliyi vurmaq lazımdır: { 3x + 2y = 7; 2x + 3y = 8 } → birinci × 2, ikinci × (−3) → 6x + 4y = 14 və −6x − 9y = −24 → −5y = −10 → y = 2, x = 1.

**5. Alqoritm.**
1. Yox ediləcək dəyişəni seç.
2. Tənlikləri elə vur ki, onun əmsalları əks ədədlər olsun.
3. Tənlikləri topla.
4. Bir dəyişənli tənliyi həll et.
5. İlkin tənlikdə yerinə yazaraq digər dəyişəni tap.
6. Yoxla.

**6. Xüsusi nəticələr.** 0 = 0 → sonsuz sayda həll; 0 = ədəd ≠ 0 → həll yoxdur.

**7. Hansı üsul?** Əvəzetmə — dəyişənin əmsalı ±1 olduqda və ya artıq ifadə olunduqda. Toplama — əmsallar əks, bərabər olduqda və ya onları belə etmək asan olduqda.
## concepts
- Tənlikləri topla → bir dəyişən yox olur.
- Əks əmsallar — toplayırıq.
- Bərabər əmsallar — çıxırıq.
- Əks əmsal almaq üçün vururuq.
- 0 = 0 və ya 0 = c — xüsusi hallar.
## terms
Toplama üsulu :: tənlikləri toplayaraq dəyişəni yox etməklə sistemin həlli.
Əks ədədlər :: cəmi 0 olan 3 və −3 kimi ədədlər.
Yox etmək :: dəyişəni tənlikdən çıxarmaq.
Vuruq :: tənliyin vurulduğu ədəd.
Eynigüclü sistem :: həlləri eyni olan sistem.
İlkin tənlik :: verilmiş sistemin tənliyi.
## definitions
Toplama üsulu :: iki xətti tənlik sisteminin həlli üsulu; tənliklər uyğun ədədlərə elə vurulur ki, bir dəyişənin əmsalları əks olsun, sonra hədbəhəd toplanır; dəyişən yox olur, alınan bir dəyişənli tənlik həll edilir, digər dəyişən isə ilkin tənlikdə yerinə yazmaqla tapılır.
## steps
1. Hər iki tənliyi ax + by = c şəklində bir-birinin altında yaz.
2. Hansı dəyişəni yox edəcəyini seç.
3. Əks əmsallar almaq üçün tənlik(lər)i vur.
4. Tənlikləri topla; qalan dəyişəni tap.
5. Yerinə yazaraq ikinci dəyişəni tap.
6. Hər iki tənlikdə yoxla; (x; y) yaz.
## examples
- { 2x + y = 7; 3x − y = 8 } → 5x = 15 → x = 3, y = 1.
- { x + 4y = 9; x + y = 3 } → çıxaq: 3y = 6 → y = 2, x = 1.
- { 5x − 2y = 1; 3x + 4y = 11 } → birinci × 2: 10x − 4y = 2; toplayaq: 13x = 13 → x = 1, y = 2.
- { 2x − 3y = 4; 4x − 6y = 8 } → ikinci − 2 × birinci: 0 = 0 — sonsuz sayda.
- { x + y = 2; x + y = 5 } → çıxaq: 0 = 3 — həll yoxdur.
## applications
Toplama üsulu fizika (qüvvələr, cərəyanlar), kimya (bərabərləşdirmə), iqtisadiyyat (qiymətlər) sistemləri üçün və minlərlə dəyişənli sistemləri həll edən kompüter alqoritmlərində (Qauss üsulu) işlənir.
## formulas
$$ (a₁x + b₁y) + (a₂x + b₂y) = c₁ + c₂ || tənliklərin toplanması
$$ b₁ = −b₂ → y yox olur || əks əmsallar
$$ k-ya vurma: kax + kby = kc || eynigüclü tənlik
## diagram
<figure><svg viewBox="0 0 540 300" role="img" aria-label="Koordinat müstəvisində iki düz xətt: göy x + y = 5 və yaşıl x − y = 1. Onlar qırmızı (3; 2) nöqtəsində kəsişir. Kart: tənlikləri topladıqda 2x = 6 alınır, deməli x = 3, sonra y = 2. Sistemin həlli kəsişmə nöqtəsidir." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="11"><text x="270" y="18" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Toplama üsulu: x + y = 5, x − y = 1</text><defs><clipPath id="cp"><rect x="90" y="40" width="220" height="220"/></clipPath><marker id="ax" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#e8e2d4"/></marker></defs><line x1="90" y1="40" x2="90" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="90" y1="260" x2="310" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="112" y1="40" x2="112" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="90" y1="238" x2="310" y2="238" stroke="#2c3642" stroke-width="1"/><line x1="134" y1="40" x2="134" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="90" y1="216" x2="310" y2="216" stroke="#2c3642" stroke-width="1"/><line x1="156" y1="40" x2="156" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="90" y1="194" x2="310" y2="194" stroke="#2c3642" stroke-width="1"/><line x1="178" y1="40" x2="178" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="90" y1="172" x2="310" y2="172" stroke="#2c3642" stroke-width="1"/><line x1="200" y1="40" x2="200" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="90" y1="150" x2="310" y2="150" stroke="#2c3642" stroke-width="1"/><line x1="222" y1="40" x2="222" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="90" y1="128" x2="310" y2="128" stroke="#2c3642" stroke-width="1"/><line x1="244" y1="40" x2="244" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="90" y1="106" x2="310" y2="106" stroke="#2c3642" stroke-width="1"/><line x1="266" y1="40" x2="266" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="90" y1="84" x2="310" y2="84" stroke="#2c3642" stroke-width="1"/><line x1="288" y1="40" x2="288" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="90" y1="62" x2="310" y2="62" stroke="#2c3642" stroke-width="1"/><line x1="310" y1="40" x2="310" y2="260" stroke="#2c3642" stroke-width="1"/><line x1="90" y1="40" x2="310" y2="40" stroke="#2c3642" stroke-width="1"/><line x1="86" y1="150" x2="318" y2="150" stroke="#e8e2d4" stroke-width="1.5" marker-end="url(#ax)"/><line x1="200" y1="266" x2="200" y2="34" stroke="#e8e2d4" stroke-width="1.5" marker-end="url(#ax)"/><text x="314" y="164" fill="#e8e2d4">x</text><text x="206" y="40" fill="#e8e2d4">y</text><text x="112" y="163" text-anchor="middle" fill="#a9a294" font-size="9">-4</text><text x="196" y="241" text-anchor="end" fill="#a9a294" font-size="9">-4</text><text x="156" y="163" text-anchor="middle" fill="#a9a294" font-size="9">-2</text><text x="196" y="197" text-anchor="end" fill="#a9a294" font-size="9">-2</text><text x="244" y="163" text-anchor="middle" fill="#a9a294" font-size="9">2</text><text x="196" y="109" text-anchor="end" fill="#a9a294" font-size="9">2</text><text x="288" y="163" text-anchor="middle" fill="#a9a294" font-size="9">4</text><text x="196" y="65" text-anchor="end" fill="#a9a294" font-size="9">4</text><text x="196" y="162" text-anchor="end" fill="#a9a294" font-size="9">0</text><line clip-path="url(#cp)" x1="68" y1="-92" x2="332" y2="172" stroke="#5dade2" stroke-width="2.4"/><circle cx="200" cy="40" r="4" fill="#5dade2"/><rect x="340" y="52" width="186" height="48" rx="8" fill="#1a2430" stroke="#5dade2"/><text x="433" y="72" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12.5">x + y = 5</text><text x="433" y="90" text-anchor="middle" fill="#a9a294" font-size="10">y = −x + 5</text><line clip-path="url(#cp)" x1="68" y1="304" x2="332" y2="40" stroke="#7bbf6a" stroke-width="2.4"/><circle cx="200" cy="172" r="4" fill="#7bbf6a"/><rect x="340" y="110" width="186" height="48" rx="8" fill="#1a2430" stroke="#7bbf6a"/><text x="433" y="130" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12.5">x − y = 1</text><text x="433" y="148" text-anchor="middle" fill="#a9a294" font-size="10">y = x − 1</text><circle cx="266" cy="106" r="4.5" fill="#ef3340" stroke="#111" stroke-width="1"/><rect x="340" y="168" width="186" height="48" rx="8" fill="#1a2430" stroke="#ef3340"/><text x="433" y="188" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12.5">toplayaq: 2x = 6</text><text x="433" y="206" text-anchor="middle" fill="#a9a294" font-size="10">x = 3, y = 2 → (3; 2)</text><text x="433" y="236" text-anchor="middle" fill="#c8b07e" font-size="10.5">y yox edildi</text><text x="433" y="254" text-anchor="middle" fill="#c8b07e" font-size="10.5">həll = kəsişmə nöqtəsi</text></svg><figcaption>Toplama üsulu: x + y = 5 və x − y = 1 topladıqda y yox olur; (3; 2) həlli iki düz xəttin kəsişmə nöqtəsidir.</figcaption></figure>
## mistakes
- Tənliyin yalnız sol tərəfini ədədə vurmaq.
- Əmsallar bərabər olduqda toplamaq (çıxmaq lazımdır).
- Mənfi ədədə vurarkən işarə səhvləri.
- İkinci dəyişəni tapmağı unutmaq.
- Oxşar hədləri bir-birinin altında yazmamaq.
## memorize
- Əks → topla.
- Bərabər → çıx.
- Bütün tənliyi vur.
- İkinci dəyişəni tap.
- Yoxla.
## connections
Dərs **Əvəzetmə üsulu** və **İkidəyişənli xətti tənliklər** mövzularından sonra gəlir. Növbəti mövzu: **Sistem qurmaqla məsələlər**.
## advanced
**Qauss üsulu.** Eyni ideya addım-addım tətbiq olunaraq üç və daha çox dəyişənli sistemləri həll edir; bir çox kompüter alqoritmi bunun üzərində qurulub.

**Determinant yoxlaması.** { a₁x + b₁y = c₁; a₂x + b₂y = c₂ } sisteminin a₁b₂ − a₂b₁ ≠ 0 olduqda yalnız bir həlli var.
## summary
Toplama üsulunda sistemin tənlikləri uyğun ədədlərə elə vurulur ki, bir dəyişənin əmsalları əks olsun, sonra tənliklər toplanır; həmin dəyişən yox olur və bir dəyişənli tənlik qalır. Əmsallar artıq bərabərdirsə, tənliklər çıxılır. Bir dəyişən tapıldıqdan sonra digəri ilkin tənlikdə yerinə yazmaqla tapılır və cüt yoxlanılır. 0 = 0 nəticəsi sonsuz sayda həll, 0 = c (c ≠ 0) isə həllin olmadığını göstərir. Heç bir dəyişənin əmsalı ±1 olmadıqda toplama, olduqda isə əvəzetmə əlverişlidir.
## revision
- İdeya.
- Toplama və çıxma.
- Tənliklərin vurulması.
- Alqoritm.
- Üsulun seçilməsi.
## practice
Həll et: { x + y = 9; x − y = 3 }. :: **(6; 3)**
Həll et: { 3x + 2y = 8; x + 2y = 4 }. :: **(2; 1)**
Həll et: { 2x + 5y = 1; 3x − 5y = 14 }. :: **(3; −1)**
{ x − y = 1; 2x − 2y = 5 } üçün nə alınır? :: **0 = 3 — həll yoxdur.**
## mcq
{ 4x + y = 9; 2x − y = 3 } sistemində … lazımdır. | çıxmaq | *toplamaq | 0-a vurmaq | bölmək || Əks əmsallar.
{ x + 3y = 7; −x + y = 1 } topladıqda … alınır. | 2x = 8 | *4y = 8 | 4y = 6 | 0 = 8 || Toplama.
{ 2x + y = 5; 3x − 2y = 4 } sistemində x-i yox etmək üçün … vurulur. | yalnız birinci 2-yə | *birinci 3-ə, ikinci −2-yə | hər ikisi 0-a | ikinci 2-yə || Vuruqlar.
Topladıqdan sonra 0 = 0 alınması… | həll olmadığını göstərir | *sonsuz sayda həll deməkdir | bir həll deməkdir | səhvdir || Xüsusi hal.
## written
Toplamanın nə vaxt əvəzetmədən əlverişli olduğunu izah et. :: **Heç bir dəyişənin əmsalı ±1 olmadıqda (ifadə etmək kəsrlər verərdi) və ya bir dəyişənin əmsalları artıq əks və ya bərabər olduqda toplama kəsrlərdən qaçmağa imkan verir və daha sürətlidir.**
{ 3x + 4y = 18; 5x − 2y = 4 } sistemini toplama ilə həll et və yoxla. :: **İkinci × 2: 10x − 4y = 8; toplayaq: 13x = 26 → x = 2; 6 + 4y = 18 → y = 3. Yoxlama: 6 + 12 = 18 ✓, 10 − 6 = 4 ✓. Cavab (2; 3).**
## assessment
{ 2x + y = 10; 2x − y = 2 } → x = … | 2 | *3 | 4 | 6 || 4x = 12.
{ x + 2y = 7; x − y = 1 } sistemində çıxma … verir. | 3x = 6 | *3y = 6 | y = 8 | 2x = 8 || Çıxma.
x − y = 2-ni 3-ə vursaq, … alınır. | 3x − y = 6 | *3x − 3y = 6 | 3x − 3y = 2 | x − 3y = 6 || Bütün tənlik.
{ x + y = 3; x + y = 4 } sisteminin… | bir həlli var | *həlli yoxdur | sonsuz sayda həlli var | iki həlli var || 0 = 1.
Toplama üsulu … əsasında durur. | Pifaqor teoreminin | *kompüterlərdə Qauss üsulunun | sahə düsturunun | faizlərin || Tətbiq.
{ x + y = 5; x − y = 1 } sisteminin həlli… | (2; 3) | *(3; 2) | (4; 1) | (5; 0) || Hesabla.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Riyaziyyat dərsliyi, 7-ci sinif.
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Riyaziyyat fənn kurikulumu, V–IX siniflər.
- Makarıçev Y. N. və b. — «Cəbr 7».
