@title Klassik ehtimal
@level 9-cu sinif · Riyaziyyat · Statistika və ehtimal
## intro
Futbol matçından əvvəl hakim sikkə atır. Bu ədalətlidirmi? Zərdə altı düşməsi və ya sinif lotereyasında öz adını çəkmək şansı nə qədərdir? **Ehtimal** hadisənin nə qədər mümkün olduğunu 0-dan 1-ə qədər ədədlə ölçür. Onun ən qədim və sadə forması — **klassik ehtimal** XVII əsrdə Paskal və Ferma tərəfindən oyunçuların suallarını həll edərkən işlənib hazırlanıb. Bu gün ondan sığortada, tibbdə, hava proqnozlarında və oyunlarda istifadə olunur. Bu dərsdə əsas anlayışları, P = m/n düsturunu öyrənəcək və nəticələri diqqətlə saymağı bacaracaqsan.
## objectives
- Sınaq, nəticə və hadisə anlayışlarını izah etmək.
- Eyniimkanlı nəticələri tanımaq.
- P(A) = m/n-i hesablamaq.
- 0 ≤ P ≤ 1 və P(A deyil) = 1 − P(A) xassələrindən istifadə etmək.
- İkiaddımlı sınaqların nəticələrini cədvəldə sadalamaq.
## explanation
**1. Sınaq və nəticələr.** **Təsadüfi sınaq** nəticəsini dəqiq qabaqcadan söyləmək mümkün olmayan hərəkətdir: sikkə atmaq, zər atmaq, kart çəkmək. Hər mümkün nəticə **nəticədir**. Zərin **6** nəticəsi var: 1, 2, 3, 4, 5, 6. Klassik modeldə bütün nəticələr **eyniimkanlı** olmalıdır — ədalətli sikkə, düzgün zər, yaxşı qarışdırılmış kartlar.

**2. Hadisələr.** **Hadisə** nəticələr çoxluğudur. «Cüt ədəd» = {2, 4, 6}; «4-dən böyük ədəd» = {5, 6}. Hadisəyə daxil olan nəticələr ona **əlverişlidir**. Həmişə baş verən hadisə **yəqin** («≤ 6 ədəd»), heç vaxt baş verməyən **mümkün olmayan** («7») hadisədir.

**3. Düstur.** **P(A) = m/n**, burada n bütün eyniimkanlı nəticələrin, m isə A-ya əlverişli nəticələrin sayıdır. Zərdə cüt ədəd: m = 3, n = 6, **P = 1/2**. Torbada 5 qırmızı və 3 göy kürə var: P(qırmızı) = **5/8**.

**4. Xassələr.** 0 ≤ m ≤ n olduğundan **0 ≤ P(A) ≤ 1**: mümkün olmayan hadisə üçün P = 0, yəqin hadisə üçün P = 1. Ehtimallar adi kəsr, onluq kəsr və ya faizlə yazılır: 1/4 = 0,25 = 25 %.

**5. Əks hadisə.** **A deyil** hadisəsi məhz A baş vermədikdə baş verir. **P(A deyil) = 1 − P(A)**. P(altı düşməməsi) = 1 − 1/6 = **5/6**. Bu, çox vaxt birbaşa saymaqdan asandır: P(iki atışda heç olmasa bir gerb) = 1 − P(heç bir gerb) = 1 − 1/4 = 3/4.

**6. İkiaddımlı sınaqlar.** Bütün nəticələri sistemli sadala. **İki sikkə**: GG, GY, YG, YY — **4** nəticə (GY və YG müxtəlifdir!), ona görə P(iki gerb) = 1/4, P(düz bir gerb) = 2/4 = 1/2. **İki zər**: 6 × 6 cədvəl **36** nəticə verir; 7 cəmi 6 dəfə rast gəlinir, ona görə P(cəm = 7) = 6/36 = **1/6**.
## concepts
- Sınaq, nəticə, hadisə.
- Nəticələr eyniimkanlı olmalıdır.
- P(A) = m/n.
- 0 ≤ P(A) ≤ 1.
- P(A deyil) = 1 − P(A).
- İkiaddımlı sınaqlar üçün cədvəllər və siyahılar.
## terms
Təsadüfi sınaq (random experiment) :: nəticəsi qabaqcadan bilinməyən hərəkət.
Nəticə (outcome) :: sınağın bir mümkün nəticəsi.
Hadisə (event) :: nəticələr çoxluğu.
Əlverişli nəticə (favourable outcome) :: hadisəyə daxil olan nəticə.
Yəqin hadisə (certain event) :: ehtimalı 1 olan hadisə.
Mümkün olmayan hadisə (impossible event) :: ehtimalı 0 olan hadisə.
## definitions
Klassik ehtimal :: sınağın n eyniimkanlı nəticəsi varsa və onlardan m-i A hadisəsinə əlverişlidirsə, A-nın ehtimalı P(A) = m/n-dir; o, 0 (mümkün olmayan hadisə) ilə 1 (yəqin hadisə) arasındadır, əks hadisənin ehtimalı isə P(A deyil) = 1 − P(A)-dır.
## steps
1. Sınağı təsvir et.
2. Bütün n nəticəni sadala və ya say.
3. Onların eyniimkanlı olduğunu yoxla.
4. Əlverişli m nəticəni say.
5. P = m/n-i hesabla və ixtisar et.
6. Əks hadisə vasitəsilə daha asan olub-olmadığını düşün.
## examples
- Sikkə: P(gerb) = 1/2.
- Zər: P(ədəd < 3) = 2/6 = 1/3.
- 10 bilet, 2-si uduşlu: P(uduş) = 1/5.
- «RİYAZİYYAT» sözündən təsadüfi hərf: P(Y) = 3/10.
- İki zər: P(cüt eyni ədəd) = 6/36 = 1/6.
## applications
Ehtimal sığorta və bank işində, tibbi testlərdə, hava proqnozlarında, zavodlarda keyfiyyətə nəzarətdə, oyunlarda və idman analitikasında, genetikada və kompüter modelləşdirməsində istifadə olunur.
## formulas
$$ P(A) = m / n || klassik ehtimal
$$ P(A deyil) = 1 − P(A) ;  0 ≤ P(A) ≤ 1 || xassələr
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Sınaq və nəticələr: zərin 6 eyniimkanlı nəticəsi var. Hadisə: nəticələr çoxluğu, məsələn cüt ədəd. Düstur: A-nın ehtimalı əlverişli nəticələrin sayı m bölünsün bütün nəticələrin sayı n. Hədlər: ehtimal 0-dan — mümkün olmayan, 1-ə qədər — yəqin hadisə. Əks hadisə: A olmamasının ehtimalı 1 çıx A-nın ehtimalı. Nümunə: iki sikkə, 4 nəticə; iki gerbin ehtimalı dörddəbirdir." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Klassik ehtimal</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Sınaq</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">zər: 1, 2, …, 6</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">n = 6 nəticə</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">eyniimkanlı</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Hadisə</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">A = cüt ədəd</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">{2, 4, 6}</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">m = 3</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Düstur</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">P(A) = m / n</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">əlverişli / bütün</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">= 3/6 = 1/2</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Hədlər</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">0 ≤ P ≤ 1</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">0: mümkün olmayan</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">1: yəqin</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Əks hadisə</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">P(A deyil) = 1 − P(A)</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">6 düşməməsi</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">1 − 1/6 = 5/6</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">İki sikkə</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">GG, GY, YG, YY</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">P(GG) = 1/4</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">P(bir G) = 1/2</text></svg><figcaption>Klassik modeldə bütün nəticələr eyniimkanlıdır və P(A) = m/n — əlverişli nəticələrin sayının bütün nəticələrin sayına nisbəti.</figcaption></figure>
## mistakes
- GY və YG-ni bir nəticə kimi saymaq.
- Eyniimkanlı olmayan nəticələrdən istifadə etmək (iki zərin cəmlərini 11 bərabər nəticə kimi).
- 1-dən böyük ehtimal almaq.
- Kəsri ixtisar etməyi unutmaq.
- «Heç olmasa bir» ilə «düz bir»i qarışdırmaq.
## memorize
- P = əlverişli / bütün.
- Eyniimkanlı nəticələr.
- 0 ≤ P ≤ 1.
- P(A deyil) = 1 − P(A).
- İki zər: 36 nəticə.
## connections
Dərs **Orta qiymət, median, moda** mövzusuna əsaslanır və **Statistika və ehtimalın təkrarı** dərsində təkrarlanır.
## advanced
**Tezlik və ehtimal.** Sikkəni dəfələrlə atsaq, gerbin nisbi tezliyi 1/2-yə yaxınlaşır — böyük ədədlər qanunu.

**Həndəsi ehtimal.** Daxilində radiusu 1 olan dairə olan, tərəfi 2 olan kvadrata təsadüfi nöqtə atılır: P(dairəyə düşmə) = π/4.
## summary
Təsadüfi sınağın nəticələrini dəqiq qabaqcadan söyləmək olmur; hadisə nəticələr çoxluğudur. Bütün n nəticə eyniimkanlıdırsa və onlardan m-i A hadisəsinə əlverişlidirsə, klassik ehtimal P(A) = m/n-dir. O, mümkün olmayan hadisə üçün 0 ilə yəqin hadisə üçün 1 arasındadır. Əks hadisənin ehtimalı P(A deyil) = 1 − P(A)-dır və bu, çox vaxt saymağı asanlaşdırır. İkiaddımlı sınaqlarda bütün nəticələri sistemli sadala: iki sikkə 4, iki zər 36 nəticə verir.
## revision
- Sınaq və nəticələr.
- Hadisələr.
- Düstur.
- Xassələr.
- Əks hadisə.
- İkiaddımlı sınaqlar.
## practice
Zər atılır. P(3-ə bölünən ədəd)-i tap. :: **{3, 6} → 2/6 = 1/3.**
Qutuda 4 ağ, 6 qara və 10 qırmızı kürə var. P(qırmızı olmayan)-ı tap. :: **10/20 = 1/2.**
İki sikkə atılır. P(heç olmasa bir yazı)-nı tap. :: **1 − 1/4 = 3/4.**
İki zər atılır. P(cəm = 10)-u tap. :: **(4,6), (5,5), (6,4) → 3/36 = 1/12.**
## mcq
P(zərdə tək ədəd) = … | 1/6 | *1/2 | 1/3 | 2/3 || {1, 3, 5}.
Ehtimal … ola bilməz | 0 | *1,2 | 1 | 0,5 || Hədlər.
P(A) = 0,3 olarsa, P(A deyil) = … | 0,3 | *0,7 | 1,3 | 0 || Əks hadisə.
İki zərin neçə nəticəsi var? | 12 | *36 | 11 | 6 || 6 × 6.
## written
Kartlarda 1-dən 20-yə qədər ədədlər yazılıb. Bir kart çəkilir. Ədədin sadə olması ehtimalını tap. :: **2, 3, 5, 7, 11, 13, 17, 19 → 8/20 = 2/5.**
İki zər atılır. Cəmin 5-dən kiçik olması ehtimalını tap. :: **2, 3, 4 cəmləri: 1 + 2 + 3 = 6 nəticə → 6/36 = 1/6.**
## assessment
Klassik modeldə nəticələr … olmalıdır | müxtəlif | *eyniimkanlı | ən azı 10 | ədəd || Şərt.
Mümkün olmayan hadisənin ehtimalı … | 1 | *0 | 0,5 | −1 || Mümkün olmayan.
P(A) = m/n-də m … | bütün nəticələrdir | *əlverişli nəticələrdir | sınaqlardır | hadisələrdir || Düstur.
Üç sikkənin … nəticəsi var. | 6 | *8 | 3 | 9 || 2³.
P(yəqin hadisə) = … | 0 | *1 | 0,5 | 100 || Yəqin.
25 nəfərlik sinifdə 15 qız var. P(təsadüfi şagird oğlandır) = … | 3/5 | *2/5 | 1/25 | 10/15 || 10/25.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr dərsliyi, 9-cu sinif.
- DİM — Riyaziyyat üzrə 9 illik buraxılış imtahanının proqramı (dim.gov.az).
- Khan Academy — Basic probability (khanacademy.org).
