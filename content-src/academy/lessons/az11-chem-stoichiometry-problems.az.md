@title Reaksiya tənliyi üzrə məsələlər
@level 11-ci sinif · Kimya · Hesablamalar
## intro
Zavod bir qatar əhəngdaşından nə qədər əhəng ala bilər? Yanacaq elementli avtobusa gündəlik marşrut üçün nə qədər hidrogen lazımdır? Qazandakı ərpi həll etmək üçün nə qədər turşu lazımdır? Belə suallara **stexiometriya** — kimyəvi reaksiyalarda maddələrin miqdarlarının hesablanması cavab verir. Onlar həm də DİM imtahanı da daxil olmaqla kimya üzrə məktəb və qəbul imtahanlarının böyük hissəsini təşkil edir. Bütün belə məsələlər bir ideyaya əsaslanır: maddələr bərabərləşdirilmiş tənliyin əmsalları ilə verilən **sabit mol nisbətlərində** reaksiyaya girir. Bu dərsdə hesablama məsələlərinin həlli üçün etibarlı alqoritmi mənimsəyəcək və onların əsas növlərini — kütlə — kütlə, kütlə — həcm, həcm — həcm, qarışıqlı və məhlullu məsələləri və kimyəvi formulların tapılmasını məşq edəcəksən.
## objectives
- Kimyəvi tənliklər üzrə hesablamaların ümumi alqoritmini tətbiq etmək.
- “Kütlə — kütlə” və “kütlə — həcm” tipli məsələləri həll etmək.
- Qazların həcmləri ilə bağlı məsələlərdə Avoqadro qanunundan istifadə etmək.
- Qarışıqlı və məhlullu məsələləri həll etmək.
- Maddənin formulunu kütlə paylarına və yanma məlumatlarına görə müəyyən etmək.
## explanation
**1. Alqoritm.** Hər hesablama məsələsi eyni addımlarla həll olunur. (1) **Bərabərləşdirilmiş tənlik** yazılır. (2) Verilənlər **maddə miqdarlarına** (mollara) çevrilir: kütlələr üçün **n = m/M**, qazlar üçün **n = V/Vₘ** (normal şəraitdə, 0 °C və 1 atm-də Vₘ = 22,4 l/mol), məhlullar üçün n = c·V. (3) Əmsallardan alınan **mol nisbətinə** görə axtarılan maddənin miqdarı tapılır. (4) O, tələb olunan kəmiyyətə çevrilir: m = n·M və ya V = n·Vₘ. Mollarla işləmək səhvlərdən qoruyur, çünki tənlik qramların deyil, molların nisbətini göstərir.

**2. Kütlə — kütlə.** Nümunə: 10 q CaCO₃ xlorid turşusu ilə reaksiyaya girdikdə hansı kütlədə CO₂ əmələ gəlir? **CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂**. n(CaCO₃) = 10/100 = 0,1 mol; tənliyə görə n(CO₂) = n(CaCO₃) = 0,1 mol; m(CO₂) = 0,1·44 = **4,4 q**. Diqqət et: kütlələr bərabər deyil (10 q və 4,4 q) — 1 : 1 nisbətində yalnız mollar olur. Nisbət 1 : 1 deyilsə, müvafiq olaraq vur və ya böl: 2H₂ + O₂ → 2H₂O-da 0,5 mol O₂ 1 mol su verir.

**3. Kütlə və həcm.** Qazlar üçün çox vaxt həcmi tapmaq daha əlverişlidir. Nümunə: 13 q sink xlorid turşusu ilə reaksiyaya girdikdə hansı həcmdə hidrogen (n. ş.) ayrılır? **Zn + 2HCl → ZnCl₂ + H₂**. n(Zn) = 13/65 = 0,2 mol; n(H₂) = 0,2 mol; V(H₂) = 0,2·22,4 = **4,48 l**. Əksi də mümkündür: qazın həcmini bilərək bərk maddənin kütləsini tapmaq. Şərait normaldan fərqlidirsə, ideal qazın hal tənliyi pV = nRT-dən istifadə olunur.

**4. Həcm — həcm.** **Avoqadro qanununa** görə eyni şəraitdə qazların bərabər həcmlərində eyni sayda molekul olur. Buna görə **reaksiyaya girən qazların həcmləri onların əmsalları kimi nisbətdədir** və molyar kütlələr lazım deyil. Nümunə: 2H₂ + O₂ → 2H₂O-da 10 l hidrogeni yandırmaq üçün **5 l** oksigen lazımdır; CH₄ + 2O₂ → CO₂ + 2H₂O-da 3 l metanı yandırmaq üçün 6 l oksigen lazımdır və 3 l CO₂ əmələ gəlir. Hava həcmcə təxminən 21 % oksigen saxladığından havanın həcmi təxminən 6/0,21 ≈ **28,6 l**-dir.

**5. Qarışıqlar və məhlullar.** Real xammal **qarışıqlar** saxlayır. Əvvəlcə təmiz maddənin kütləsi tapılır: **m(təmiz) = m(nümunə)·(1 − w(qarışıqlar))**. Nümunə: 10 % qarışığı olan 200 q əhəngdaşında 180 q CaCO₃ (1,8 mol) var, o, parçalandıqda 1,8 mol və ya **40,32 l** CO₂ verir. Reagent məhlul şəklində verilibsə, əvvəlcə həll olan maddənin kütləsi tapılır: **m(maddə) = w·m(məhlul)**. Nümunə: 73 q 10 %-li xlorid turşusunda 7,3 q (0,2 mol) HCl var; sinklə n(H₂) = 0,2/2 = 0,1 mol, V = **2,24 l**.

**6. Kimyəvi formulların tapılması.** Elementlərin **kütlə payları** məlumdursa, atomların nisbətini tapmaq üçün hər biri atom kütləsinə bölünür. Nümunə: karbohidrogen 85,7 % C və 14,3 % H saxlayır; C : H = 85,7/12 : 14,3/1 = 7,14 : 14,3 = 1 : 2, buna görə ən sadə formul CH₂-dir. Onun hidrogenə görə sıxlığı D(H₂) = 14 M = 2·14 = 28 q/mol verir, buna görə həqiqi formul **C₂H₄**-dür (etilen). **Yanma məhsullarına** görə: birləşmənin karbonu CO₂-yə, hidrogeni isə H₂O-ya keçir, buna görə n(C) = n(CO₂) və n(H) = 2·n(H₂O); C və H-ın kütlələri cəmi nümunənin kütləsinə bərabər deyilsə, qalanı oksigendir.
## concepts
- Bərabərləşdirilmiş tənlik → mollar → mol nisbəti → cavab.
- n = m/M, n = V/22,4, n = c·V.
- Kütlələr əmsallar kimi nisbətdə deyil; mollar isə nisbətdədir.
- Qazların həcmləri əmsallar kimi nisbətdədir (Avoqadro).
- m(təmiz) = m·(1 − w(qarışıqlar)); m(maddə) = w·m(məhlul).
- Kütlə paylarına, molyar kütləyə və yanma məhsullarına görə formul.
## terms
Stexiometriya (stoichiometry) :: kimyəvi reaksiyalarda maddələrin miqdarlarının hesablanması.
Maddə miqdarı (amount of substance) :: mollarla ölçülən n kəmiyyəti.
Molyar həcm (molar volume) :: 1 mol qazın həcmi, normal şəraitdə 22,4 l.
Mol nisbəti (mole ratio) :: tənliyin əmsalları ilə verilən maddə miqdarlarının nisbəti.
Qarışıq (impurity) :: nümunədəki yad maddə.
Nisbi sıxlıq (relative density) :: qazın molyar kütləsinin hidrogen və ya hava kimi başqa qazın molyar kütləsinə nisbəti.
## definitions
Reaksiya tənliyi üzrə hesablama :: verilmiş maddə kəmiyyətlərinin mollara çevrildiyi, bərabərləşdirilmiş tənliyin mol nisbətinə görə axtarılan maddənin miqdarının tapıldığı və onun kütləyə (m = n·M) və ya həcmə (normal şəraitdə V = n·22,4 l) çevrildiyi hesablama.
## steps
1. Kimyəvi tənliyi yaz və bərabərləşdir.
2. Qarışıqlar və ya məhlullar verilibsə, təmiz və ya həll olan maddənin kütləsini tap.
3. Verilmiş kəmiyyəti mollara çevir.
4. Əmsallara görə axtarılan maddənin mollarını tap.
5. Molları kütləyə və ya həcmə çevir.
6. Vahidləri və cavabın ağlabatanlığını yoxla.
## examples
- 10 q CaCO₃ + HCl: **4,4 q CO₂**.
- 13 q Zn + HCl: **4,48 l H₂**.
- 10 l H₂ üçün **5 l O₂** lazımdır.
- 200 q əhəngdaşı (10 % qarışıq): **40,32 l CO₂**.
- C 85,7 %, H 14,3 %, D(H₂) = 14: **C₂H₄**.
## applications
Reaksiya tənlikləri üzrə hesablamalardan kimya sənayesində xammal və məhsulun planlaşdırılmasında, metallurgiyada, əczaçılıqda və qida istehsalında, ekoloji nəzarətdə (CO₂ və SO₂ tullantıları), yanacaq və mühərriklərin layihələndirilməsində, laboratoriya analizində və DİM qəbul imtahanı kimi kimya imtahanlarında istifadə olunur.
## formulas
$$ n = m/M || kütləyə görə maddə miqdarı
$$ n = V/Vₘ, Vₘ = 22,4 l/mol || n. ş.-də qazın miqdarı
$$ V₁ : V₂ = n₁ : n₂ || qazların həcmləri (Avoqadro)
$$ m(təmiz) = m(nümunə)·(1 − w(qarışıqlar)) || qarışıqlar
$$ M = 2·D(H₂), M = 29·D(hava) || nisbi sıxlığa görə molyar kütlə
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Alqoritm: tənliyi yazmaq və bərabərləşdirmək; verilənləri mollara çevirmək; mol nisbətindən istifadə etmək. Kütlə — kütlə: 10 qram C a C O 3 0,1 moldur; 0,1 mol C O 2 verir; bu, 4,4 qramdır. Qazların həcmi: n bərabərdir V bölü 22,4; 13 qram sink 4,48 litr hidrogen verir; normal şəraitdə. Həcm — həcm: qazların həcmləri əmsallar kimi nisbətdədir; 2 H 2 üstəgəl O 2; 10 litr H 2-yə 5 litr O 2 lazımdır. Qarışıqlar və məhlullar: təmiz maddənin kütləsi kütlə vurulsun təmiz maddənin payı; maddənin kütləsi w vurulsun məhlulun kütləsi; 10 faiz qarışığı olan 200 qram əhəngdaşı. Formulların tapılması: kütlə paylarına görə; yanma məhsullarına görə; C 85,7 faiz və hidrogenə görə sıxlıq 14 C 2 H 4 verir." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Reaksiya tənliyi üzrə məsələlər</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Alqoritm</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">tənliyi bərabərləşdir</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">verilənlər → mol</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">mol nisbəti</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Kütlə → kütlə</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">10 q CaCO₃ = 0,1 mol</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">→ 0,1 mol CO₂</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">= 4,4 q</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Qazların həcmi</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">n = V/22,4</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">13 q Zn → 4,48 l H₂</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">normal şərait</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Həcm → həcm</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">nisbət = əmsallar</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">2H₂ + O₂</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">10 l H₂ : 5 l O₂</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Qarışıqlar, məhlullar</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">m(təmiz) = m·(1 − w)</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">m(maddə) = w·m</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">əhəngdaşı 10 %</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Formulların tapılması</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">kütlə paylarına görə</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">yanmaya görə</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">C 85,7 %, D = 14: C₂H₄</text></svg><figcaption>Reaksiya tənliyi üzrə məsələlər mollar vasitəsilə həll olunur: verilənlər maddə miqdarlarına çevrilir, bərabərləşdirilmiş tənlikdən mol nisbəti axtarılan maddənin miqdarını verir, sonra o, kütləyə və ya həcmə çevrilir.</figcaption></figure>
## mistakes
- Bərabərləşdirilməmiş tənlikdən istifadə etmək.
- Əmsallar nisbətinə mollar əvəzinə kütlələr yazmaq.
- Əvvəlcə qarışıqları çıxmağı və ya həll olan maddənin kütləsini tapmağı unutmaq.
- 22,4 l/mol-u mayelərə və ya bərk maddələrə tətbiq etmək.
- Formulları tapanda n(H) = 2·n(H₂O) olduğunu unutmaq.
## memorize
- Həmişə mollarla işlə.
- n = m/M; n = V/22,4.
- Qazların həcmləri ∝ əmsallar.
- Təmiz = nümunə − qarışıqlar.
- M = 2·D(H₂).
## connections
Bu dərs **Mol və molyar kütlə**, **Reaksiya tənliklərinin bərabərləşdirilməsi**, **Kütlənin saxlanması qanunu** və **Məhlullar və qatılıq** mövzularına əsaslanır.
## advanced
**Artıq miqdar və çıxım.** İki reagentin miqdarı verildikdə məhsul birinci qurtaran reagentə görə hesablanır, real reaksiyalar isə nadir hallarda nəzəri miqdarın 100 %-ni verir. Bu ideyalar növbəti dərsdə inkişaf etdirilir.

**Normaldan fərqli şərait.** Başqa temperatur və təzyiqlərdə qazlar üçün R = 8,31 C/(mol·K), p paskallarla və V kubmetrlə olmaqla pV = nRT-dən istifadə olunur; 25 °C və 1 atm-də molyar həcm təxminən 24,5 l/mol-dur.
## summary
Reaksiya tənliyi üzrə məsələlər vahid alqoritmlə həll olunur: tənliyi yazmaq və bərabərləşdirmək, verilənləri mollara çevirmək (n = m/M, n = V/22,4 və ya n = c·V), əmsallardan alınan mol nisbətindən istifadə etmək və nəticəni kütləyə və ya həcmə çevirmək. Maddələrin kütlələri əmsallar kimi nisbətdə deyil, onların mollarla miqdarları isə nisbətdədir. Avoqadro qanununa görə reaksiyaya girən qazların həcmləri əmsalları kimi nisbətdədir, buna görə həcmlərə aid məsələləri molyar kütlələrsiz həll etmək olar. Xammal qarışıqlar saxladıqda və ya reagentlər məhlul şəklində verildikdə əvvəlcə təmiz və ya həll olan maddənin kütləsi tapılır. Maddənin formulunu elementlərin kütlə paylarına, molyar kütləsini nisbi sıxlığa, həmçinin yanma məhsullarına görə tapmaq olar.
## revision
- Alqoritm.
- Kütlə — kütlə.
- Kütlə və həcm.
- Həcm — həcm.
- Qarışıqlar və məhlullar.
- Kimyəvi formulların tapılması.
## practice
4 q hidrogen yandıqda hansı kütlədə su əmələ gəlir? :: **2H₂ + O₂ → 2H₂O; n(H₂) = 2 mol, n(H₂O) = 2 mol, m = 36 q.**
6 q karbon yandıqda hansı həcmdə CO₂ (n. ş.) əmələ gəlir? :: **n(C) = 0,5 mol = n(CO₂); V = 0,5·22,4 = 11,2 l.**
20 l metanı yandırmaq üçün hansı həcmdə oksigen lazımdır? :: **CH₄ + 2O₂ → CO₂ + 2H₂O, buna görə 40 l.**
200 q 20 %-li məhlulda neçə qram NaOH var? :: **m = 0,2·200 = 40 q.**
## mcq
Hesablama məsələsinin həllində birinci addım… | molyar kütləni tapmaq | *bərabərləşdirilmiş tənliyi yazmaq | litrə çevirmək | cavabı tapmaq || Alqoritm.
Normal şəraitdə 1 mol qaz hansı həcmi tutur? | 1 l | *22,4 l | 24,5 l | 2,24 l || Molyar həcm.
2H₂ + O₂ → 2H₂O-da 10 l H₂ nə ilə reaksiyaya girir? | 10 l O₂ | *5 l O₂ | 20 l O₂ | 2 l O₂ || Həcmlər.
M = 2·D(H₂) və D(H₂) = 22 olarsa, M bərabərdir… | 22 | *44 | 11 | 88 || Formullar.
## written
320 q Fe₂O₃-ü dəm qazı ilə reduksiya etməklə (Fe₂O₃ + 3CO → 2Fe + 3CO₂) hansı kütlədə dəmir almaq olar? :: **n(Fe₂O₃) = 320/160 = 2 mol; n(Fe) = 2·2 = 4 mol; m(Fe) = 4·56 = 224 q.**
2,3 q üzvi maddə yandıqda 4,4 q CO₂ və 2,7 q H₂O əmələ gəldi. Onun havaya görə sıxlığı 1,59-dur. Formulunu tap. :: **n(C) = 4,4/44 = 0,1 mol (1,2 q); n(H) = 2·2,7/18 = 0,3 mol (0,3 q); m(O) = 2,3 − 1,5 = 0,8 q, n(O) = 0,05 mol; C : H : O = 0,1 : 0,3 : 0,05 = 2 : 6 : 1, C₂H₆O; M = 29·1,59 ≈ 46 q/mol, buna görə formul C₂H₆O-dur (etanol).**
## assessment
Reaksiyada maddələrin miqdarları nə kimi nisbətdədir? | kütlələri kimi | *əmsalları kimi | sıxlıqları kimi | bütün hallarda həcmləri kimi || Nisbət.
6,5 q sink üçün n(Zn) bərabərdir… | 1 mol | *0,1 mol | 0,65 mol | 10 mol || Mollar.
20 % qarışığı olan 200 q nümunədə təmiz maddə… | 40 q | *160 q | 180 q | 200 q || Qarışıqlar.
Normal şəraitdə 0,5 mol O₂-nin V-si… | 22,4 l | *11,2 l | 5,6 l | 44,8 l || Həcm.
Yanma məhsullarına görə analizdə n(H) bərabərdir… | n(H₂O) | *2·n(H₂O) | n(CO₂) | n(O₂) || Formullar.
1 mol CH₄-ü yandırmaq üçün O₂ lazımdır… | 1 mol | *2 mol | 3 mol | 0,5 mol || Nisbət.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Kimya dərsliyi, 11-ci sinif.
- OpenStax — Chemistry 2e, Chapter 4: Stoichiometry of chemical reactions (openstax.org).
- Khan Academy — Stoichiometry (khanacademy.org).
