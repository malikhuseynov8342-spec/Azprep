@title Toplama və ikiqat bucaq düsturları
@level 10-cu sinif · Riyaziyyat · Triqonometriya
## intro
sin 30° və sin 45°-ni dəqiq bilirsən — bəs sin 75° və ya cos 15°? Kalkulyator onluq kəsr verir, lakin dəqiq qiymətləri qələm və kağızla tapmaq olar, çünki 75° = 45° + 30°. **Toplama düsturları** bucaqların cəminin və ya fərqinin sinusunu, kosinusunu və tangensini necə tapmağı göstərir, onlardan isə triqonometriyada, fizikada və analizdə ən çox istifadə olunan alətlərdən olan **ikiqat bucaq düsturları** alınır. Bu dərsdə bu düsturları öyrənəcək, onların haradan gəldiyini görəcək və tətbiq etməyi məşq edəcəksən.
## objectives
- Sinus, kosinus və tangens üçün toplama düsturlarını söyləmək.
- sin 75° və cos 15° kimi dəqiq qiymətləri tapmaq.
- İkiqat bucaq düsturlarını çıxarmaq və istifadə etmək.
- cos 2α-nın üç formasından və dərəcəni aşağı salma düsturlarından istifadə etmək.
- Bu düsturlarla ifadələri sadələşdirmək və eynilikləri isbat etmək.
## explanation
**1. Fərqin kosinusu.** Vahid çevrədə P(α) = (cos α; sin α) və P(β) = (cos β; sin β) nöqtələrini götürək. OP(α) və OP(β) vektorları arasındakı bucağın kosinusunu onların skalyar hasili ilə tapmaq olar: **cos(α − β) = cos α cos β + sin α sin β**. β-nı −β ilə əvəz etsək (cos cüt, sin təkdir), **cos(α + β) = cos α cos β − sin α sin β** alarıq. İşarənin dəyişməsinə diqqət et: **cəmin** kosinusunda **çıxma** işarəsi var.

**2. Cəmin və fərqin sinusu.** sin x = cos(π/2 − x) olduğundan: sin(α + β) = cos(π/2 − α − β) = cos((π/2 − α) − β), yuxarıdakı düstur isə **sin(α + β) = sin α cos β + cos α sin β** verir. β-nı −β ilə əvəz etsək: **sin(α − β) = sin α cos β − cos α sin β**. Sinusda işarə arqumentdəki kimi **eyni qalır**.

**3. Cəmin tangensi.** sin(α + β)-nı cos(α + β)-ya, sonra isə surəti və məxrəci cos α cos β-ya bölsək: **tg(α + β) = (tg α + tg β)/(1 − tg α tg β)** və **tg(α − β) = (tg α − tg β)/(1 + tg α tg β)** — bütün tangenslər təyin olunduqda və məxrəc sıfır olmadıqda.

**4. Dəqiq qiymətlər.** sin 75° = sin(45° + 30°) = (√2/2)(√3/2) + (√2/2)(½) = **(√6 + √2)/4**. cos 15° = cos(45° − 30°) = (√2/2)(√3/2) + (√2/2)(½) = **(√6 + √2)/4** — gözlənildiyi kimi eynidir, çünki cos 15° = sin 75°. tg 15° = tg(45° − 30°) = (1 − √3/3)/(1 + √3/3) = **2 − √3**.

**5. İkiqat bucaq düsturları.** Toplama düsturlarında β = α götürək: **sin 2α = 2 sin α cos α**, **cos 2α = cos²α − sin²α**, **tg 2α = 2 tg α/(1 − tg²α)**. sin²α + cos²α = 1 vasitəsilə cos 2α-nın daha iki forması var: **cos 2α = 2cos²α − 1 = 1 − 2sin²α**. Nümunə: sin α = 3/5 və cos α = 4/5 olarsa, sin 2α = 2 · 3/5 · 4/5 = **24/25**, cos 2α = 16/25 − 9/25 = **7/25**.

**6. Dərəcənin aşağı salınması və tətbiqlər.** cos 2α-nın formalarından kvadratları ifadə etsək, **dərəcəni aşağı salma düsturları** alınır: **sin²α = (1 − cos 2α)/2** və **cos²α = (1 + cos 2α)/2**. Onlar ifadənin «dərəcəsini aşağı salır»: cos²15° = (1 + cos 30°)/2 = (2 + √3)/4. Düsturlar əks istiqamətdə də işləyir: 2 sin 15° cos 15° = sin 30° = ½; cos²22,5° − sin²22,5° = cos 45° = √2/2.
## concepts
- cos(α ± β) = cos α cos β ∓ sin α sin β.
- sin(α ± β) = sin α cos β ± cos α sin β.
- tg(α ± β) = (tg α ± tg β)/(1 ∓ tg α tg β).
- sin 2α = 2 sin α cos α; tg 2α = 2 tg α/(1 − tg²α).
- cos 2α = cos²α − sin²α = 2cos²α − 1 = 1 − 2sin²α.
- sin²α = (1 − cos 2α)/2; cos²α = (1 + cos 2α)/2.
## terms
Toplama düsturu (addition formula) :: bucaqların cəminin və ya fərqinin triqonometrik funksiyası üçün düstur.
İkiqat bucaq düsturu (double-angle formula) :: 2α-nın funksiyasını α-nın funksiyaları ilə ifadə edən düstur.
Dərəcənin aşağı salınması (power reduction) :: sin²α və ya cos²α-nın cos 2α-lı ifadə ilə əvəz olunması.
Dəqiq qiymət (exact value) :: onluq kəsrlə deyil, radikal və kəsrlərlə yazılmış qiymət.
Arqument (argument) :: funksiyanın tətbiq olunduğu bucaq.
Skalyar hasil (scalar product) :: iki vektorun uzunluqları hasilinin onlar arasındakı bucağın kosinusuna hasili.
## definitions
Toplama və ikiqat bucaq düsturları :: iki bucağın cəminin və ya fərqinin sinusunu, kosinusunu və tangensini həmin bucaqların funksiyaları ilə ifadə edən eyniliklər — sin(α ± β) = sin α cos β ± cos α sin β, cos(α ± β) = cos α cos β ∓ sin α sin β, tg(α ± β) = (tg α ± tg β)/(1 ∓ tg α tg β) — və onlardan β = α olduqda alınan sin 2α = 2 sin α cos α, cos 2α = cos²α − sin²α = 2cos²α − 1 = 1 − 2sin²α, tg 2α = 2 tg α/(1 − tg²α) düsturları.
## steps
1. Bucağı məlum bucaqların cəmi və ya fərqi kimi yaz.
2. Düzgün düsturu seç və işarələri yoxla.
3. Məlum qiymətləri yerinə qoy.
4. Vur və radikalları sadələşdir.
5. 2α üçün cos 2α-nın hansı formasının əlverişli olduğuna qərar ver.
6. Nəticənin işarəsini bucağın rübünə görə yoxla.
## examples
- sin 15° = sin(45° − 30°) = (√6 − √2)/4.
- cos 75° = (√6 − √2)/4.
- cos 105° = cos(60° + 45°) = (√2 − √6)/4.
- tg α = 2: tg 2α = 4/(1 − 4) = −4/3.
- sin 2α = 2 sin α cos α → sin 60° = 2 sin 30° cos 30°.
## applications
Toplama düsturları dalğaların və rəqslərin toplanmasını, kompüter qrafikası və robototexnikada dönmələri, dəyişən cərəyanların toplanmasını təsvir edir; ikiqat bucaq düsturları bucaq altında atılmış cismin hərəkətində (uçuş məsafəsi = v² sin 2α/g) və analizdə rast gəlinir.
## formulas
$$ sin(α ± β) = sin α cos β ± cos α sin β || cəmin və ya fərqin sinusu
$$ cos(α ± β) = cos α cos β ∓ sin α sin β || cəmin və ya fərqin kosinusu
$$ sin 2α = 2 sin α cos α || ikiqat bucağın sinusu
$$ cos 2α = cos²α − sin²α = 2cos²α − 1 = 1 − 2sin²α || ikiqat bucağın kosinusu
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Cəmin sinusu: sin alfa üstəgəl beta; bərabərdir sin alfa cos beta üstəgəl cos alfa sin beta; fərq üçün çıx. Cəmin kosinusu: cos alfa üstəgəl beta; bərabərdir cos alfa cos beta çıx sin alfa sin beta; işarə dəyişir. Cəmin tangensi: tg alfa üstəgəl tg beta; bölü 1 çıx tg alfa tg beta; məxrəc sıfır deyil. İkiqat sinus: sin 2 alfa; bərabərdir 2 sin alfa cos alfa; beta alfaya bərabər olduqda. İkiqat kosinus: cos kvadrat çıx sin kvadrat; 2 cos kvadrat çıx 1; 1 çıx 2 sin kvadrat. Nümunə: sin 75 dərəcə; sin 45 üstəgəl 30; kök 6 üstəgəl kök 2 bölü 4." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Toplama və ikiqat bucaq düsturları</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">sin(α ± β)</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sin α cos β</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">± cos α sin β</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">eyni işarə</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">cos(α ± β)</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cos α cos β</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">∓ sin α sin β</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">işarə dəyişir</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">tg(α ± β)</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">(tg α ± tg β)</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">/ (1 ∓ tg α tg β)</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">təyin olunduqda</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">sin 2α</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">2 sin α cos α</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">β = α olduqda</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">ikiqat bucaq</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">cos 2α</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cos²α − sin²α</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">2cos²α − 1</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">1 − 2sin²α</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Nümunə</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sin 75°</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sin(45° + 30°)</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">(√6 + √2)/4</text></svg><figcaption>Toplama düsturları α ± β-nın funksiyalarını α və β-nın funksiyaları ilə ifadə edir; β = α götürdükdə ikiqat bucaq düsturları alınır.</figcaption></figure>
## mistakes
- sin(α + β) = sin α + sin β yazmaq — ümumi halda bu yanlışdır.
- cos(α + β) düsturunda üstəgəl işarəsi qoymaq.
- sin 2α = 2 sin α yazmaq.
- cos 2α-nın üç formasını qarışdırmaq.
- tg α tg β = 1 olduqda tg(α + β)-nın təyin olunmadığını unutmaq.
## memorize
- sin(α + β) = sin α cos β + cos α sin β.
- cos(α + β) = cos α cos β − sin α sin β.
- sin 2α = 2 sin α cos α.
- cos 2α = 2cos²α − 1 = 1 − 2sin²α.
- sin 75° = cos 15° = (√6 + √2)/4.
## connections
Dərs **Triqonometrik eyniliklər**, **Vahid çevrə və triqonometrik funksiyalar**, **Bucağın radian ölçüsü**, **Kosinuslar teoremi** və **Qısa vurma düsturları** mövzularına əsaslanır.
## advanced
**Uçuş məsafəsi.** Üfüqə α bucağı altında v sürəti ilə atılmış daş v² sin 2α/g məsafəsinə düşür; sin 2α ən böyük qiymətini 2α = 90° olduqda aldığından ən yaxşı bucaq 45°-dir.

**Üçqat bucaq.** Düsturları iki dəfə tətbiq etsək, sin 3α = 3 sin α − 4 sin³α və cos 3α = 4cos³α − 3 cos α alınır.
## summary
Toplama düsturları: cos(α ± β) = cos α cos β ∓ sin α sin β, sin(α ± β) = sin α cos β ± cos α sin β və tg(α ± β) = (tg α ± tg β)/(1 ∓ tg α tg β). Onlar sin 75° = cos 15° = (√6 + √2)/4 kimi dəqiq qiymətlər verir. β = α götürdükdə ikiqat bucaq düsturları alınır: sin 2α = 2 sin α cos α, cos 2α = cos²α − sin²α = 2cos²α − 1 = 1 − 2sin²α və tg 2α = 2 tg α/(1 − tg²α). Kvadratları ifadə etdikdə dərəcəni aşağı salma düsturları alınır: sin²α = (1 − cos 2α)/2 və cos²α = (1 + cos 2α)/2. Bu düsturlar hər iki istiqamətdə işləyir və qiymətləri tapmaq, ifadələri sadələşdirmək və eynilikləri isbat etmək üçün istifadə olunur.
## revision
- Fərqin kosinusu.
- Cəmin və fərqin sinusu.
- Cəmin tangensi.
- Dəqiq qiymətlər.
- İkiqat bucaq düsturları.
- Dərəcənin aşağı salınması və tətbiqlər.
## practice
cos 75°-ni tap. :: **cos(45° + 30°) = (√6 − √2)/4.**
sin α = 0,6, cos α = 0,8. sin 2α-nı tap. :: **2 · 0,6 · 0,8 = 0,96.**
2 sin 22,5° cos 22,5°-ni sadələşdir. :: **sin 45° = √2/2.**
cos α = ⅓. cos 2α-nı tap. :: **2 · 1/9 − 1 = −7/9.**
## mcq
cos(α + β) … bərabərdir | cos α cos β + sin α sin β | *cos α cos β − sin α sin β | sin α cos β + cos α sin β | cos α + cos β || Toplama.
sin 2α … bərabərdir | 2 sin α | *2 sin α cos α | sin²α − cos²α | 2 cos α || İkiqat bucaq.
1 − 2sin²α … bərabərdir | sin 2α | *cos 2α | cos²α | tg 2α || İkiqat kosinus.
sin 75° … bərabərdir | (√6 − √2)/4 | *(√6 + √2)/4 | √3/2 | (√3 + 1)/2 || Dəqiq qiymət.
## written
sin α = 3/5, cos β = 5/13 və α, β iti bucaqlardırsa, sin(α + β)-nı tap. :: **cos α = 4/5, sin β = 12/13; sin(α + β) = 3/5 · 5/13 + 4/5 · 12/13 = 15/65 + 48/65 = 63/65.**
(sin α + cos α)² = 1 + sin 2α olduğunu isbat et. :: **(sin α + cos α)² = sin²α + cos²α + 2 sin α cos α = 1 + sin 2α.**
## assessment
sin(α − β) … bərabərdir | sin α cos β + cos α sin β | *sin α cos β − cos α sin β | cos α cos β − sin α sin β | sin α − sin β || Fərq.
cos²α − sin²α … bərabərdir | 1 | *cos 2α | sin 2α | −1 || İkiqat kosinus.
tg(45° + 45°) … | 1-ə bərabərdir | *təyin olunmayıb | 0-a bərabərdir | 2-yə bərabərdir || Tangens.
cos²α cos 2α ilə … | (1 − cos 2α)/2 | *(1 + cos 2α)/2 | 2cos 2α | cos 2α − 1 || Dərəcənin aşağı salınması.
cos 15° … bərabərdir | (√6 − √2)/4 | *(√6 + √2)/4 | ½ | √2/2 || Dəqiq qiymət.
tg α = 1 olarsa, tg 2α … | 2-yə bərabərdir | *təyin olunmayıb | 0-a bərabərdir | 1-ə bərabərdir || İkiqat tangens.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr və analizin başlanğıcı dərsliyi, 10-cu sinif.
- OpenStax — Precalculus 2e, Sum and Difference Identities; Double-Angle Formulas (openstax.org).
- Khan Academy — Angle addition formulas (khanacademy.org).
