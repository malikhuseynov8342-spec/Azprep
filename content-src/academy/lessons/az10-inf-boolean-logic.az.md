@title Bul məntiqi
@level 10-cu sinif · İnformatika · Kompüter elmləri
## intro
Elə görünür ki, kompüter hər şeyi bacarır — video göstərir, üzləri tanıyır, mətnləri tərcümə edir, — lakin onun dərinliklərində cəmi iki qiymət var: **1** və **0**, **doğru** və **yalan**. Proqramın hər bir qərarı, *“Parol düzgündür?”* sualından *“Avtomobil indi əyləc etməlidirmi?”* sualına qədər, belə “hə və ya yox” cavablarının birləşməsinə gəlib çıxır. Bu əməliyyatların riyaziyyatını XIX əsrdə, kompüterlərdən çox-çox əvvəl ingilis riyaziyyatçısı **Corc Bul** yaratmışdır, buna görə də o, **Bul məntiqi** adlanır. Bu dərsdə məntiqi qiymətlər və ifadələr, əsas əməliyyatlar — **DEYİL**, **VƏ**, **VƏ YA** və **istisna edən VƏ YA**, doğruluq cədvəlləri, əməliyyatların ardıcıllığı və vacib qanunlar, məntiqi ventillərin kompüter sxemlərini necə yaratdığı və Bul məntiqinin proqramlaşdırmada və axtarışda necə istifadə olunduğu ilə tanış olacaqsan.
## objectives
- Məntiqi qiymətlərin və ifadələrin nə olduğunu izah etmək.
- DEYİL, VƏ, VƏ YA və XOR əməliyyatlarını tətbiq etmək və doğruluq cədvəlləri qurmaq.
- Əməliyyatların ardıcıllığını nəzərə alaraq məntiqi ifadələri hesablamaq.
- İfadələri sadələşdirmək və inkar etmək üçün de Morqan qanunlarından istifadə etmək.
- Məntiqi ventilləri və Bul məntiqinin proqramlaşdırmada tətbiqini təsvir etmək.
## explanation
**1. Məntiqi qiymətlər və ifadələr.** **Məntiqi (Bul) qiymət** yalnız **doğru** və ya **yalan** ola bilər; kompüterdə onlar **1** və **0** kimi yazılır. **Məntiqi ifadə** ya doğru, ya da yalan olan cümlədir: “Bakı Azərbaycanın paytaxtıdır” (doğru), “5 > 8” (yalan). “Qapını bağla!” kimi suallar və əmrlər ifadə deyil. 1854-cü ildə **Corc Bul** (1815–1864) belə ifadələrin cəbrini təsvir etmiş, 1937-ci ildə isə amerikalı mühəndis **Klod Şennon** onun elektrik açar sxemlərini təsvir edə bildiyini göstərmişdir — bütün rəqəmsal kompüterlər bu ideyaya əsaslanır. İfadələr çox vaxt hərflərlə işarə olunur: A, B, C.

**2. DEYİL, VƏ, VƏ YA.** **DEYİL** (inkar, inversiya, ¬A) qiyməti **əksinə dəyişir**: DEYİL 1 = 0, DEYİL 0 = 1. **VƏ** (konyunksiya, A ∧ B) **yalnız hər iki** operand doğru olduqda doğrudur: 1 VƏ 1 = 1, lakin 1 VƏ 0 = 0, 0 VƏ 1 = 0, 0 VƏ 0 = 0 — bu, sıfır və birlərin **vurulmasına** bənzəyir. **VƏ YA** (dizyunksiya, A ∨ B) **ən azı bir** operand doğru olduqda doğrudur: 0 VƏ YA 0 = 0, amma 0 VƏ YA 1 = 1, 1 VƏ YA 0 = 1 və 1 VƏ YA 1 = 1. Misal: “Hava günəşli olsa VƏ dərslərimi bitirsəm, parka gedəcəyəm” hər iki şərtin ödənilməsini tələb edir; “Mağaza nağd pul VƏ YA kart qəbul edir” istənilən biri ilə ödənilir.

**3. XOR və doğruluq cədvəlləri.** **XOR** (istisna edən VƏ YA, A ⊕ B) operandlar **fərqli** olduqda doğrudur: 1 XOR 0 = 1 və 0 XOR 1 = 1, lakin 1 XOR 1 = 0 və 0 XOR 0 = 0. **Doğruluq cədvəli** giriş qiymətlərinin **bütün kombinasiyaları** üçün ifadənin nəticəsini göstərir. **n** dəyişən olduqda cədvəldə **2ⁿ** sətir olur: 2 dəyişən 4 sətir, 3 dəyişən 8 sətir verir. Cədvəli qurmaq üçün bütün kombinasiyaları ikilik ardıcıllıqla (00, 01, 10, 11) yaz, hər aralıq nəticə üçün sütun əlavə et və sonda bütün ifadə üçün sütun yaz.

**4. Əməliyyatların ardıcıllığı və qanunlar.** Mötərizə olmadıqda əməliyyatlar **DEYİL → VƏ → VƏ YA** ardıcıllığı ilə yerinə yetirilir (hesabda vurmanın toplamadan əvvəl gəldiyi kimi); mötərizələr ardıcıllığı dəyişir. Misal: A = 1, B = 0, C = 1 olduqda “DEYİL A VƏ YA B VƏ C” = 0 VƏ YA (0 VƏ 1) = 0 VƏ YA 0 = **0**, “DEYİL (A VƏ YA B) VƏ C” isə = DEYİL 1 VƏ 1 = 0 VƏ 1 = **0**. Faydalı qanunlar: **ikiqat inkar** DEYİL (DEYİL A) = A; A VƏ 1 = A; A VƏ YA 0 = A; A VƏ DEYİL A = 0; A VƏ YA DEYİL A = 1. **De Morqan qanunları** mürəkkəb ifadələrin necə inkar edildiyini göstərir: **DEYİL (A VƏ B) = DEYİL A VƏ YA DEYİL B** və **DEYİL (A VƏ YA B) = DEYİL A VƏ DEYİL B**. “Mağazanın açıq olduğu və orada çörək olduğu doğru deyil” cümləsi “mağaza bağlıdır və ya orada çörək yoxdur” deməkdir.

**5. Məntiqi ventillər.** Prosessorda məntiqi əməliyyatları **məntiqi ventillər** — **tranzistorlardan** ibarət kiçik elektron sxemlər yerinə yetirir. **VƏ ventili** yalnız hər iki giriş 1 olduqda 1 verir; **VƏ YA ventili** — ən azı bir giriş 1 olduqda; **DEYİL ventili** (invertor) girişi əksinə dəyişir; **VƏ-DEYİL** (NAND) və **VƏ YA-DEYİL** (NOR) ardınca DEYİL gələn VƏ və VƏ YA-dır; **XOR ventili** girişlər fərqli olduqda 1 verir. Ventilləri birləşdirərək hesablayan sxemlər alınır: **yarımcəmləyici** iki biti toplayır, **cəm** üçün XOR, **köçürmə** üçün isə VƏ ventilindən istifadə edir (ikilik sistemdə 1 + 1 = 10). Müasir prosessorda belə ventillər yaradan **milyardlarla** tranzistor var; istənilən başqa ventili qurmaq üçün təkcə VƏ-DEYİL ventili kifayətdir.

**6. Proqramlaşdırmada və axtarışda Bul məntiqi.** Proqramlaşdırma dilləri şərtlərdə və dövrlərdə məntiqi ifadələrdən istifadə edir. Python-da operatorlar **and**, **or** və **not** adlanır: `if age >= 16 and hasTicket:` insanı yalnız hər iki şərt doğru olduqda buraxır; `if day == "Saturday" or day == "Sunday":` istirahət gününü yoxlayır; `while not found:` nə isə tapılana qədər təkrarlayır. `==`, `!=`, `<`, `>=` müqayisələri məntiqi qiymət verir. Python **qısaldılmış hesablamadan** istifadə edir: “A and B” ifadəsində A yalandırsa, B yoxlanılmır. Axtarış sistemləri və verilənlər bazaları da Bul məntiqindən istifadə edir: *cats AND dogs* axtarışı daraldır, *cats OR dogs* genişləndirir, *cats NOT lions* isə nəticələri istisna edir.
## concepts
- Məntiqi qiymətlər: doğru / yalan, 1 / 0; ifadə ya doğru, ya da yalandır.
- DEYİL inversiya edir; VƏ yalnız hər ikisi doğru olduqda doğrudur; VƏ YA ən azı biri doğru olduqda doğrudur.
- XOR girişlər fərqli olduqda doğrudur; doğruluq cədvəlində 2ⁿ sətir var.
- Ardıcıllıq: DEYİL, sonra VƏ, sonra VƏ YA; mötərizələr ardıcıllığı dəyişir.
- De Morqan: DEYİL (A VƏ B) = DEYİL A VƏ YA DEYİL B; DEYİL (A VƏ YA B) = DEYİL A VƏ DEYİL B.
- Məntiqi ventillər sxemlər yaradır; proqramlar şərtlərdə and, or, not işlədir.
## terms
Bul qiyməti (Boolean value) :: yalnız doğru (1) və ya yalan (0) ola bilən qiymət.
Məntiqi ifadə (logical statement) :: ya doğru, ya da yalan olan cümlə.
Konyunksiya (conjunction) :: yalnız hər iki operand doğru olduqda doğru olan VƏ əməliyyatı.
Dizyunksiya (disjunction) :: ən azı bir operand doğru olduqda doğru olan VƏ YA əməliyyatı.
Doğruluq cədvəli (truth table) :: girişlərin bütün kombinasiyaları üçün ifadənin nəticəsini göstərən cədvəl.
Məntiqi ventil (logic gate) :: məntiqi əməliyyatı yerinə yetirən elektron sxem.
## definitions
Bul məntiqi :: ya doğru, ya da yalan olan qiymətləri və onlar üzərində DEYİL, VƏ, VƏ YA və istisna edən VƏ YA kimi əməliyyatları öyrənən riyaziyyat və informatika bölməsi; o, rəqəmsal elektron sxemlərin və kompüter proqramlarındakı şərtlərin əsasını təşkil edir.
## steps
1. Dəyişənləri və onların qiymətlərini müəyyən et.
2. Əvvəlcə DEYİL əməliyyatlarını hesabla.
3. Sonra VƏ əməliyyatlarını hesabla.
4. Sonra VƏ YA əməliyyatlarını hesabla.
5. Mötərizələri nəzərə al — onlar birinci hesablanır.
6. Doğruluq cədvəli üçün bütün 2ⁿ kombinasiya üzrə təkrarla.
## examples
- DEYİL 0 = 1; 1 VƏ 0 = 0; 1 VƏ YA 0 = 1; 1 XOR 1 = 0.
- `5 > 3 and 2 > 4` → True and False → **False**.
- `not (x > 10)` ifadəsi `x <= 10` ilə eynidir.
- Yarımcəmləyici: 1 + 1 → cəm 0 (XOR), köçürmə 1 (VƏ).
- Axtarış: “Azerbaijan AND tourism NOT oil”.
## applications
Bul məntiqi prosessorların və yaddaşın layihələndirilməsində, hər bir proqramın şərtlərində, onlayn mağazaların və kitabxanaların axtarış filtrlərində, elektron cədvəl düsturlarında (VƏ/VƏ YA ilə ƏGƏR), verilənlər bazası sorğularında və hətta siqnalizasiya və svetofor kimi elektron qurğularda istifadə olunur.
## formulas
$$ A VƏ B = 1, yalnız A = 1 və B = 1 olduqda || konyunksiya
$$ A VƏ YA B = 0, yalnız A = 0 və B = 0 olduqda || dizyunksiya
$$ DEYİL (A VƏ B) = DEYİL A VƏ YA DEYİL B; DEYİL (A VƏ YA B) = DEYİL A VƏ DEYİL B || de Morqan qanunları
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Qiymətlər: doğru və ya yalan; 1 və ya 0; Corc Bul. DEYİL: inversiya; DEYİL 1 bərabərdir 0; DEYİL 0 bərabərdir 1. VƏ: yalnız hər ikisi 1 olduqda 1; vurma kimi; A and B. VƏ YA: ən azı biri 1 olduqda 1; yalnız hər ikisi 0 olduqda 0; A or B. Qaydalar: əvvəl DEYİL, sonra VƏ, sonra VƏ YA; de Morqan qanunları; doğruluq cədvəlində 2-nin n qüvvəti qədər sətir. Tətbiq: məntiqi ventillər; if şərtləri; axtarış sorğuları." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Bul məntiqi</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Qiymətlər</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">doğru / yalan</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1 / 0</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">Corc Bul</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">DEYİL (NOT)</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">inversiya</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">NOT 1 = 0</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">NOT 0 = 1</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">VƏ (AND)</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">yalnız hər ikisi 1</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">vurma kimi</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">A and B</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">VƏ YA (OR)</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">biri 1 olsa: 1</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">hər ikisi 0: 0</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">A or B</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Qaydalar</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">DEYİL → VƏ → VƏ YA</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">de Morqan</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">2ⁿ sətir</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Tətbiq</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">məntiqi ventillər</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">if şərtləri</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">axtarış sorğuları</text></svg><figcaption>Bul məntiqi iki qiymətlə — doğru və yalanla, həmçinin DEYİL, VƏ və VƏ YA əməliyyatları ilə işləyir; kompüter sxemləri və proqram şərtləri onlara əsaslanır.</figcaption></figure>
## mistakes
- VƏ YA-nın “onlardan yalnız biri” demək olduğunu düşünmək — bu, XOR-dur; VƏ YA hər ikisi doğru olduqda da doğrudur.
- DEYİL → VƏ → VƏ YA prioritetini nəzərə almadan soldan sağa hesablamaq.
- “A və B” ifadəsini “A deyil və B deyil” kimi inkar etmək — de Morqana görə bu, “A deyil və ya B deyil”-dir.
- 3 dəyişənli doğruluq cədvəlində 6 deyil, 8 sətir olduğunu unutmaq.
- Python-da `if x == 1 or 2:` yazmaq — `if x == 1 or x == 2:` olmalıdır.
## memorize
- DEYİL 1 = 0; DEYİL 0 = 1.
- VƏ: yalnız hər ikisi 1 olduqda 1.
- VƏ YA: yalnız hər ikisi 0 olduqda 0.
- Ardıcıllıq: DEYİL → VƏ → VƏ YA.
- Doğruluq cədvəlində 2ⁿ sətir.
## connections
Bu dərs **Say sistemləri: ikilik**, **Şərtlər: if / else**, **Dövrlər**, **Dəyişənlər və verilənlərin tipləri** və **Aparat və proqram təminatı** mövzularına əsaslanır.
## advanced
**İmtahanlarda məntiq.** Tapşırıqlarda tez-tez x-in hansı qiymətlərində “DEYİL (x > 3) VƏ (x < 7)” ifadəsinin doğru olduğu soruşulur; hər hissəni ayrıca həll et və nəticələri birləşdir.

**Məntiqdən hesaba.** Tam cəmləyici üç biti toplamaq üçün iki yarımcəmləyicini birləşdirir; tam cəmləyicilərin zənciri bütöv ikilik ədədləri toplayır — prosessorun hesab qurğusu belə işləyir.
## summary
Bul məntiqi cəmi iki qiymətlə — doğru və yalanla (1 və 0) işləyir və XIX əsrdə Corc Bul tərəfindən yaradılmışdır; 1937-ci ildə Klod Şennon onu elektrik sxemlərinə tətbiq etmişdir. DEYİL qiyməti əksinə dəyişir, VƏ yalnız hər iki operand doğru olduqda, VƏ YA ən azı biri doğru olduqda, XOR isə onlar fərqli olduqda doğrudur. Doğruluq cədvəli n dəyişənin bütün 2ⁿ kombinasiyası üçün nəticəni göstərir. Mötərizə olmadıqda ardıcıllıq belədir: DEYİL, sonra VƏ, sonra VƏ YA, de Morqan qanunları isə mürəkkəb ifadələrin necə inkar edildiyini göstərir. Tranzistorlardan qurulmuş məntiqi ventillər prosessorlarda bu əməliyyatları yerinə yetirir, onların birləşmələri, məsələn yarımcəmləyici, hesab əməliyyatları aparır. Proqramlaşdırmada and, or və not operatorları şərtlərdə və dövrlərdə istifadə olunur, axtarış sistemləri isə nəticələri süzmək üçün məntiqi operatorlardan istifadə edir.
## revision
- Məntiqi qiymətlər və ifadələr.
- DEYİL, VƏ, VƏ YA.
- XOR və doğruluq cədvəlləri.
- Əməliyyatların ardıcıllığı və qanunlar.
- Məntiqi ventillər.
- Proqramlaşdırmada və axtarışda Bul məntiqi.
## practice
Hesabla: DEYİL 1 VƏ YA 0 VƏ 1. :: **0** (DEYİL 1 = 0; 0 VƏ 1 = 0; 0 VƏ YA 0 = 0).
4 dəyişən üçün doğruluq cədvəlində neçə sətir var? :: **16 (2⁴).**
DEYİL (A VƏ YA B) ifadəsinə de Morqan qanununu tətbiq et. :: **DEYİL A VƏ DEYİL B.**
Python-da `True and not False` nə verir? :: **True.**
## mcq
1 VƏ 0 = … | 1 | *0 | 2 | 10 || VƏ.
0 VƏ YA 1 = … | 0 | *1 | 01 | 10 || VƏ YA.
Mötərizə olmadıqda hansı əməliyyat birinci yerinə yetirilir? | VƏ YA | *DEYİL | VƏ | XOR || Prioritet.
1 XOR 1 = … | 1 | *0 | 2 | 11 || XOR.
## written
A VƏ DEYİL B üçün doğruluq cədvəli qur. :: **A=0,B=0 → 0; A=0,B=1 → 0; A=1,B=0 → 1; A=1,B=1 → 0. İfadə yalnız A = 1 və B = 0 olduqda doğrudur.**
10-dan 20-yə qədər (daxil olmaqla) ədədlər üçün doğru olan Python şərtini yaz və izah et. :: **`if x >= 10 and x <= 20:` — hər iki müqayisə doğru olmalıdır, buna görə VƏ işlədilir (Python-da həmçinin `10 <= x <= 20`).**
## assessment
Məntiqi qiymət ola bilər… | istənilən ədəd | *doğru və ya yalan | söz | kəsr || Qiymətlər.
DEYİL (A VƏ B) bərabərdir… | DEYİL A VƏ DEYİL B | *DEYİL A VƏ YA DEYİL B | A VƏ YA B | A VƏ B || De Morqan.
3 dəyişən üçün doğruluq cədvəlində… | 3 sətir | *8 sətir | 6 sətir | 9 sətir || Doğruluq cədvəlləri.
Yarımcəmləyicidə köçürməni yaradır… | VƏ YA ventili | *VƏ ventili | DEYİL ventili | XOR ventili || Ventillər.
Bul cəbrinin banisi… | Alan Türinq | *Corc Bul | Klod Şennon | Çarlz Bebbic || Tarix.
Axtarış sistemində “cats NOT lions”… | şirlər haqqında nəticələr əlavə edir | *şirlər haqqında nəticələri istisna edir | yalnız şirləri tapır | heç nə tapmır || Axtarış.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 10-cu sinif.
- Khan Academy — Computer science: Boolean logic (khanacademy.org).
- Python Software Foundation — Python sənədləri: Boolean operations (docs.python.org).
