@title Elektron cədvəllər: xanalar və düsturlar
@level 6-cı sinif · İnformatika · İnformasiya ilə iş
## intro
Təsəvvür et ki, sinif səfərini planlaşdırırsan: nə qədər yemək almaq lazım olduğunu, hər məhsulun qiymətini və ümumi məbləği hesablamalısan. Kalkulyatorla hər hansı ədəd dəyişəndə hər şeyi yenidən hesablamalı olardın. **Elektron cədvəl** — məsələn, Microsoft Excel, Google Sheets və ya LibreOffice Calc bunu sənin əvəzinə edir: ədədləri və **düsturları** bir dəfə daxil edirsən, nəticələr isə avtomatik yenilənir. Bu dərsdə elektron cədvəlin necə qurulduğunu və sadə düsturları necə yazmağı öyrənəcəksən.
## objectives
- Elektron cədvəlin quruluşunu təsvir etmək: sütunlar, sətirlər, xanalar.
- Xana ünvanlarından və diapazonlardan istifadə etmək.
- Mətn, ədəd və düstur daxil etmək.
- Hesab əməllərindən və SUM, AVERAGE, MIN, MAX funksiyalarından istifadə etmək.
- Düsturları köçürmək və avtomatik yenidən hesablamanı başa düşmək.
## explanation
**1. Quruluş.** Elektron cədvəl faylı (kitab) **vərəqlərdən** ibarətdir. Hər vərəq **sütunlardan** (A, B, C… hərfləri ilə işarələnir) və **sətirlərdən** (1, 2, 3… nömrələnir) ibarət şəbəkədir. Sütunla sətrin kəsişdiyi yer **xanadır**.

**2. Xananın ünvanı.** Hər xananın ünvanı var: sütun hərfi + sətir nömrəsi — **B3** B sütununda, 3-cü sətirdədir. Seçilmiş xana **aktiv xanadır**; onun ünvanı ad sahəsində görünür. **Diapazon** xanalar qrupudur: **A1:A5** (A1-dən A5-ə qədər), **B2:D4** (düzbucaqlı).

**3. Məlumat növləri.** Xanada **mətn** (*Çörək*), **ədəd** (*2.5*) və ya **düstur** ola bilər. Susmaya görə ədədlər sağa, mətn sola düzlənir. Azərbaycan dilli parametrlərdə kəsr hissə çox vaxt vergüllə ayrılır (2,5).

**4. Düsturlar.** Düstur həmişə **=** işarəsi ilə başlayır. Onda ədədlərdən, xana ünvanlarından və əməllərdən istifadə etmək olar: plyus + (toplama), minus − (çıxma), ulduz * (vurma), çəp xətt / (bölmə) və ^ işarəsi (qüvvət). Nümunə: **=B2*C2** B2 və C2-dəki qiymətləri vurur. Mötərizələr riyaziyyatdakı kimi işləyir: **=(A1+A2)/2**. Xanada **nəticə**, düsturun özü isə **düstur sətrində** görünür.

**5. Funksiyalar.** Hazır düsturlar: **=SUM(D2:D4)** diapazonu toplayır, **=AVERAGE(B2:B10)** orta qiyməti tapır, **=MIN(…)** və **=MAX(…)** ən kiçik və ən böyük qiymətləri tapır, **=COUNT(…)** ədədlərin sayını hesablayır.

**6. Köçürmə və yenidən hesablama.** Düsturu aşağı köçürəndə ünvanlar avtomatik dəyişir (=B2*C2 =B3*C3 olur) — bunlar **nisbi istinadlardır**. Hər hansı ilkin ədədi dəyişsən, ondan asılı bütün düsturlar dərhal **yenidən hesablanır**.
## concepts
- Sütun (hərf) + sətir (nömrə) = xana ünvanı.
- Diapazon: A1:A5.
- Düsturlar = ilə başlayır.
- Əməllər + − * / ^ və SUM, AVERAGE, MIN, MAX funksiyaları.
- Düsturların köçürülməsi və avtomatik yenidən hesablama.
## terms
Elektron cədvəl :: məlumatları şəbəkədə yerləşdirən və düsturlarla hesablayan proqram və ya fayl.
Xana :: sütunla sətrin kəsişdiyi yer.
Xananın ünvanı :: sütun hərfi və sətir nömrəsindən ibarət ad, məsələn C4.
Diapazon :: xanalar qrupu, məsələn A1:A10.
Düstur :: = ilə başlayan, qiyməti hesablayan göstəriş.
Funksiya :: SUM və ya AVERAGE kimi hazır düstur.
## definitions
Elektron cədvəl :: məlumatları sütunlar (hərflər) və sətirlərdən (nömrələr) ibarət şəbəkədə yerləşdirən proqram; onların kəsişməsində B3 kimi ünvanları olan xanalar yerləşir; xanalarda mətn, ədəd və ya = ilə başlayan, əməllərdən, xana istinadlarından və SUM, AVERAGE kimi funksiyalardan istifadə edən düsturlar olur və ilkin məlumatlar dəyişəndə avtomatik yenidən hesablanır.
## steps
1. Birinci sətrə başlıqları yaz.
2. Aşağıdakı sətirlərə məlumatları daxil et.
3. Nəticə üçün xananı seç və = yaz.
4. Ünvanlarla düsturu yaz (məsələn, =B2*C2) və Enter düyməsini bas.
5. Düsturu digər sətirlərə aşağı köçür.
6. Cəmlər və orta qiymətlər üçün SUM və ya AVERAGE işlət.
## examples
- =A1+A2 — iki xananı toplayır.
- =B2*C2 — miqdar × qiymət.
- =SUM(D2:D20) — sütunun cəmi.
- =AVERAGE(B2:B6) — beş qiymətin ortası.
- =MAX(C2:C30) — ay ərzində ən yüksək temperatur.
## applications
Elektron cədvəllərdən məktəb qiymətləri və dərs cədvəlləri, ailə büdcəsi, alış-veriş siyahıları, idman nəticələri, elmi təcrübələr (ölçmələrin qeydi və diaqramların qurulması) üçün, demək olar ki, hər ofisdə isə uçot, satış və planlaşdırma üçün istifadə olunur.
## formulas
$$ =B2*C2 || iki xananı vurmaq
$$ =SUM(A1:A10) || diapazonu toplamaq
$$ =AVERAGE(B2:B6) || orta qiymət
## diagram
<figure><svg viewBox="0 0 540 300" role="img" aria-label="Elektron cədvəl. Düstur sətrində D2 xanası və =B2*C2 düsturu. 1-ci sətir — başlıqlar: Məhsul, Miqdar, Qiymət manatla, Cəm. 2-ci sətir: çörək, 2, 1.5, 3. 3-cü sətir: süd, 4, 0.8, 3.2. 4-cü sətir: pendir, 1, 2.4, 2.4. 5-ci sətir: Yekun, D5 8.6-ya bərabərdir. D2 seçilib: =B2*C2 miqdarı qiymətə vurur. D5 seçilib: =SUM(D2:D4) cəmləri toplayır." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Elektron cədvəl: xanalar və düsturlar</text><rect x="16" y="34" width="508" height="26" rx="4" fill="#1a2430" stroke="#3a4552"/><text x="26" y="51" fill="#a9a294" font-size="11" font-weight="bold">D2</text><text x="60" y="51" fill="#a9a294" font-size="11">fx</text><text x="84" y="51" fill="#f4a81d" font-size="12" font-family="monospace">=B2*C2</text><rect x="16" y="68" width="34" height="30" fill="#24303d" stroke="#3a4552"/><rect x="50" y="68" width="170" height="30" fill="#24303d" stroke="#3a4552"/><text x="135" y="87" text-anchor="middle" fill="#a9a294" font-size="11">A</text><rect x="220" y="68" width="96" height="30" fill="#24303d" stroke="#3a4552"/><text x="268" y="87" text-anchor="middle" fill="#a9a294" font-size="11">B</text><rect x="316" y="68" width="96" height="30" fill="#24303d" stroke="#3a4552"/><text x="364" y="87" text-anchor="middle" fill="#a9a294" font-size="11">C</text><rect x="412" y="68" width="112" height="30" fill="#24303d" stroke="#3a4552"/><text x="468" y="87" text-anchor="middle" fill="#a9a294" font-size="11">D</text><rect x="16" y="98" width="34" height="30" fill="#24303d" stroke="#3a4552"/><text x="33" y="117" text-anchor="middle" fill="#a9a294" font-size="11" font-weight="bold">1</text><rect x="50" y="98" width="170" height="30" fill="#1a2430" stroke="#3a4552"/><text x="58" y="117" text-anchor="start" fill="#c8b07e" font-size="11" font-weight="bold">Məhsul</text><rect x="220" y="98" width="96" height="30" fill="#1a2430" stroke="#3a4552"/><text x="308" y="117" text-anchor="end" fill="#c8b07e" font-size="11" font-weight="bold">Miqdar</text><rect x="316" y="98" width="96" height="30" fill="#1a2430" stroke="#3a4552"/><text x="404" y="117" text-anchor="end" fill="#c8b07e" font-size="11" font-weight="bold">Qiymət, ₼</text><rect x="412" y="98" width="112" height="30" fill="#1a2430" stroke="#3a4552"/><text x="516" y="117" text-anchor="end" fill="#c8b07e" font-size="11" font-weight="bold">Cəm, ₼</text><rect x="16" y="128" width="34" height="30" fill="#24303d" stroke="#3a4552"/><text x="33" y="147" text-anchor="middle" fill="#a9a294" font-size="11">2</text><rect x="50" y="128" width="170" height="30" fill="#1a2430" stroke="#3a4552"/><text x="58" y="147" text-anchor="start" fill="#f4efe4" font-size="11">Çörək</text><rect x="220" y="128" width="96" height="30" fill="#1a2430" stroke="#3a4552"/><text x="308" y="147" text-anchor="end" fill="#f4efe4" font-size="11">2</text><rect x="316" y="128" width="96" height="30" fill="#1a2430" stroke="#3a4552"/><text x="404" y="147" text-anchor="end" fill="#f4efe4" font-size="11">1.5</text><rect x="412" y="128" width="112" height="30" fill="#1a2430" stroke="#3a4552"/><text x="516" y="147" text-anchor="end" fill="#f4efe4" font-size="11">3</text><rect x="16" y="158" width="34" height="30" fill="#24303d" stroke="#3a4552"/><text x="33" y="177" text-anchor="middle" fill="#a9a294" font-size="11">3</text><rect x="50" y="158" width="170" height="30" fill="#1a2430" stroke="#3a4552"/><text x="58" y="177" text-anchor="start" fill="#f4efe4" font-size="11">Süd</text><rect x="220" y="158" width="96" height="30" fill="#1a2430" stroke="#3a4552"/><text x="308" y="177" text-anchor="end" fill="#f4efe4" font-size="11">4</text><rect x="316" y="158" width="96" height="30" fill="#1a2430" stroke="#3a4552"/><text x="404" y="177" text-anchor="end" fill="#f4efe4" font-size="11">0.8</text><rect x="412" y="158" width="112" height="30" fill="#1a2430" stroke="#3a4552"/><text x="516" y="177" text-anchor="end" fill="#f4efe4" font-size="11">3.2</text><rect x="16" y="188" width="34" height="30" fill="#24303d" stroke="#3a4552"/><text x="33" y="207" text-anchor="middle" fill="#a9a294" font-size="11">4</text><rect x="50" y="188" width="170" height="30" fill="#1a2430" stroke="#3a4552"/><text x="58" y="207" text-anchor="start" fill="#f4efe4" font-size="11">Pendir</text><rect x="220" y="188" width="96" height="30" fill="#1a2430" stroke="#3a4552"/><text x="308" y="207" text-anchor="end" fill="#f4efe4" font-size="11">1</text><rect x="316" y="188" width="96" height="30" fill="#1a2430" stroke="#3a4552"/><text x="404" y="207" text-anchor="end" fill="#f4efe4" font-size="11">2.4</text><rect x="412" y="188" width="112" height="30" fill="#1a2430" stroke="#3a4552"/><text x="516" y="207" text-anchor="end" fill="#f4efe4" font-size="11">2.4</text><rect x="16" y="218" width="34" height="30" fill="#24303d" stroke="#3a4552"/><text x="33" y="237" text-anchor="middle" fill="#a9a294" font-size="11" font-weight="bold">5</text><rect x="50" y="218" width="170" height="30" fill="#1a2430" stroke="#3a4552"/><text x="58" y="237" text-anchor="start" fill="#f4efe4" font-size="11" font-weight="bold">Yekun</text><rect x="220" y="218" width="96" height="30" fill="#1a2430" stroke="#3a4552"/><rect x="316" y="218" width="96" height="30" fill="#1a2430" stroke="#3a4552"/><rect x="412" y="218" width="112" height="30" fill="#1a2430" stroke="#3a4552"/><text x="516" y="237" text-anchor="end" fill="#f4efe4" font-size="11" font-weight="bold">8.6</text><rect x="412" y="128" width="112" height="30" fill="none" stroke="#f4a81d" stroke-width="2.5"/><rect x="412" y="218" width="112" height="30" fill="none" stroke="#7bbf6a" stroke-width="2.5"/><text x="270" y="270" text-anchor="middle" fill="#f4a81d" font-size="10.5">D2: =B2*C2 — miqdar × qiymət</text><text x="270" y="288" text-anchor="middle" fill="#7bbf6a" font-size="10.5">D5: =SUM(D2:D4) — D2, D3 və D4-ü toplayır</text></svg><figcaption>Hər xananın ünvanı var (sütun hərfi + sətir nömrəsi); düsturlar = işarəsi ilə başlayır və avtomatik yenilənir.</figcaption></figure>
## mistakes
- Əvvəldə = yazmağı unutmaq — düstur mətn kimi görünür.
- Ünvanlar əvəzinə ədədlər yazmaq (=2*1.5) — məlumat dəyişəndə nəticə yenilənməyəcək.
- Vurma üçün x işlətmək — * işarəsi lazımdır.
- Diapazonu defislə yazmaq (A1-A5) — iki nöqtə lazımdır (A1:A5).
- Ünvanı sətirlə başlamaq (2B) — əvvəl sütun gəlir (B2).
## memorize
- Ünvan: hərf + ədəd (B3).
- Diapazon: A1:A5.
- Düstur = ilə başlayır.
- * vurma, / bölmə.
- SUM, AVERAGE, MIN, MAX.
## connections
Dərs 5-ci sinfin **Mətn redaktorunun əsasları** mövzusunu davam etdirir. Növbəti mövzular: cədvəl və diaqramları göstərə biləcəyin **Təqdimatlar** və **Scratch-da dəyişənlər və şərtlər**. Riyaziyyatda **Koordinat müstəvisi** mövzusuna bax.
## advanced
**Mütləq istinadlar.** Dollar işarəsi köçürmə zamanı ünvanı sabitləyir: =B2*$E$1 həmişə E1-dən istifadə edir (məsələn, sabit vergi dərəcəsi).

**Şərtlər.** =IF(B2>=5,"keçdi","keçmədi") şərtdən asılı olaraq müxtəlif nəticə göstərir — proqramlaşdırmadakı «əgər…onda» ilə eyni ideya.
## summary
Elektron cədvəl məlumatları hərflərlə işarələnmiş sütunlardan və nömrələnmiş sətirlərdən ibarət şəbəkədə yerləşdirir; hər xananın B3 kimi ünvanı var, xanalar qrupu isə A1:A5 kimi diapazondur. Xanalarda mətn, ədəd və ya düstur olur. Hər düstur = ilə başlayır və ədədlərdən, xana ünvanlarından, + − * / ^ əməllərindən və SUM, AVERAGE, MIN, MAX kimi funksiyalardan istifadə edə bilər. Düsturu köçürəndə istinadlar avtomatik dəyişir, ilkin məlumatları dəyişəndə isə bütün nəticələr dərhal yenidən hesablanır — elektron cədvəllərin gücü bundadır.
## revision
- Sütunlar, sətirlər, xanalar.
- Ünvanlar və diapazonlar.
- Məlumat növləri.
- Düsturlar və əməllər.
- Funksiyalar və yenidən hesablama.
## practice
C sütunu, 7-ci sətirdəki xananın ünvanı nədir? :: **C7**
A1, A2 və A3-ü toplayan düstur yaz. :: **=A1+A2+A3** (və ya =SUM(A1:A3))
Vurma üçün hansı işarə işlənir? :: **Ulduz (*).**
=AVERAGE(B1:B4) nəyi hesablayır? :: **B1, B2, B3 və B4-dəki ədədlərin orta qiymətini.**
## mcq
Düstur həmişə … işarəsi ilə başlayır. | + | *= | # | @ || Bərabərlik.
Sütunlar … ilə işarələnir. | ədədlər | *hərflər | rənglər | simvollar || Hərflər.
A1-dən A10-a qədər diapazon … yazılır. | A1-A10 | *A1:A10 | A1/A10 | yalnız A1;A10 || İki nöqtə.
Hansı funksiya ən böyük qiyməti tapır? | MIN | *MAX | SUM | COUNT || MAX.
## written
Düsturlarda ədədlər əvəzinə xana ünvanlarından istifadə etməyin niyə daha yaxşı olduğunu izah et. :: **Ünvanlardan istifadə etsən, həmin xanalardakı məlumat dəyişəndə düstur avtomatik yenidən hesablanır; düstura yazılmış ədədlər isə dəyişməz qalacaq və səhv nəticə verəcək.**
Sinfin qiymətləri B2:B25-dədir. Cəm, orta və ən yüksək qiymət üçün düsturlar yaz. :: **=SUM(B2:B25), =AVERAGE(B2:B25), =MAX(B2:B25).**
## assessment
Sətirlə sütunun kəsişdiyi yer… | vərəq | *xana | diapazon | diaqram || Xana.
D4 … sütununda və … sətrindədir. | 4, D | *D, 4 | D, D | 4, 4 || Ünvan.
=10/2 … verir. | 20 | *5 | 12 | 8 || Bölmə.
Bir sətir aşağı köçürüləndə =B2*C2 … olur. | =B2*C2 | *=B3*C3 | =C2*D2 | =B1*C1 || Nisbi.
Düstur sətri … göstərir. | yalnız nəticəni | *aktiv xananın düsturunu | faylın adını | diaqramı || Sətir.
Hansı düstur düzgün yazılıb? | SUM(A1:A3) | *=SUM(A1:A3) | =SUM A1-A3 | =A1 x A2 || Düzgün.
## sources
- Microsoft Support — «Overview of formulas in Excel».
- Google Docs Editors Help — «Google Sheets function list».
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 6-cı sinif.
