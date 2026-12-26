@title Sonsuz azalan həndəsi silsilə
@level 9-cu sinif · Riyaziyyat · Ardıcıllıqlar
## intro
Divara qədər yolun yarısını get, sonra qalanın yarısını, sonra yenə yarısını… Bu nə vaxtsa bütün yola bərabər olacaqmı? Qədim yunan Zenon bunu paradoks hesab edirdi. Bu gün bilirik: 1/2 + 1/4 + 1/8 + … = 1 tam olaraq. **Sonsuz sayda** toplananın cəmi **sonlu ədəd** ola bilər — əgər toplananlar kifayət qədər sürətlə kiçilirsə. Bu dərsdə sonsuz həndəsi silsilənin nə vaxt cəmi olduğunu, onu bir qısa düsturla necə hesablamağı və 0,(3) kimi dövri kəsrləri adi kəsrlərə necə çevirməyi öyrənəcəksən.
## objectives
- Sonsuz azalan həndəsi silsilənin nə olduğunu izah etmək.
- Cəmi xüsusi cəmlərin limiti kimi başa düşmək.
- |q| < 1 olduqda S = b₁/(1 − q) düsturunu tətbiq etmək.
- Verilmiş cəmə görə b₁ və ya q-nu tapmaq.
- Dövri onluq kəsrləri adi kəsrlərə çevirmək.
## explanation
**1. Sonsuz azalan silsilə.** **|q| < 1** olan həndəsi silsilə **sonsuz azalan** adlanır: hər hədd modulca əvvəlkindən kiçikdir və həddlər 0-a istənilən qədər yaxınlaşır. Nümunələr: 8, 4, 2, 1, … (q = 1/2); 9, −3, 1, −1/3, … (q = −1/3).

**2. Xüsusi cəmlər.** Həddləri bir-bir topla: 1/2 + 1/4 + 1/8 + … üçün: S₁ = 0,5, S₂ = 0,75, S₃ = 0,875, S₄ = 0,9375… Bu **xüsusi cəmlər** artır, lakin heç vaxt 1-i keçmir, ona getdikcə daha çox yaxınlaşır. Onların yaxınlaşdığı ədəd **sonsuz silsilənin cəmi** adlanır.

**3. Düstur.** Sₙ = b₁(1 − qⁿ)/(1 − q) düsturundan: |q| < 1 olduqda n artdıqca qⁿ istənilən qədər kiçik olur (0,5¹⁰ ≈ 0,001), ona görə qⁿ yox olur və **S = b₁/(1 − q)**. 1/2 + 1/4 + … üçün: S = (1/2)/(1 − 1/2) = **1**. 1 + 1/2 + 1/4 + … üçün: S = 1/(1/2) = **2**.

**4. Mənfi vuruq.** Düstur −1 < q < 0 olduqda da işləyir: 1 − 1/2 + 1/4 − 1/8 + … = 1/(1 + 1/2) = **2/3**. Xüsusi cəmlər 2/3-dən yuxarı və aşağı tullanır, hər dəfə yaxınlaşır.

**5. Dövri kəsrlər.** 0,(3) = 0,333… = 0,3 + 0,03 + 0,003 + … — b₁ = 0,3 və q = 0,1 olan silsilə: S = 0,3/0,9 = **1/3**. Eynilə 0,(45) = 0,45 + 0,0045 + … = 0,45/0,99 = **5/11**, 0,(9) = 0,9/0,9 = **1** — bəli, 0,999… tam olaraq 1-ə bərabərdir. Deməli, hər dövri kəsr rasional ədəddir.

**6. Cəm olmadıqda.** **|q| ≥ 1** olarsa, həddlər 0-a yaxınlaşmır və sonsuz cəmin sonlu qiyməti olmur: 1 + 2 + 4 + … sonsuz artır; 1 − 1 + 1 − 1 + … 1 ilə 0 arasında tullanır. Bu halda b₁/(1 − q) düsturunu tətbiq etmək **olmaz** — o, absurd 1 + 2 + 4 + … = −1 nəticəsini verərdi.
## concepts
- Sonsuz azalan: |q| < 1.
- Cəm — xüsusi cəmlərin limiti.
- |q| < 1 olduqda qⁿ → 0.
- S = b₁/(1 − q).
- Dövri kəsrlər — sonsuz silsilələr.
- |q| ≥ 1: sonlu cəm yoxdur.
## terms
Sonsuz azalan həndəsi silsilə (infinitely decreasing progression) :: |q| < 1 olan həndəsi silsilə.
Xüsusi cəm (partial sum) :: ilk n həddin Sₙ cəmi.
Limit (limit) :: kəmiyyətin istənilən qədər yaxınlaşdığı ədəd.
Dövri onluq kəsr (repeating decimal) :: təkrarlanan rəqəmlər qrupu olan onluq kəsr, məsələn 0,(3).
Dövr (period) :: təkrarlanan rəqəmlər qrupu.
Dağılan cəm (divergent sum) :: sonlu qiyməti olmayan sonsuz cəm.
## definitions
Sonsuz azalan həndəsi silsilənin cəmi :: n sonsuz artdıqca Sₙ xüsusi cəmlərinin yaxınlaşdığı S ədədi; o, |q| < 1 olduqda mövcuddur və qⁿ 0-a yaxınlaşdığı üçün S = b₁/(1 − q)-yə bərabərdir; |q| ≥ 1 olduqda sonsuz cəmin sonlu qiyməti yoxdur.
## steps
1. b₁ və q-nu tap.
2. |q| < 1 olduğunu yoxla.
3. S = b₁/(1 − q) yaz.
4. Yerinə qoy və sadələşdir.
5. Kəsrlər üçün: b₁-i və q = 0,1, 0,01, … tap.
6. Kəsri ixtisar et.
## examples
- 6 + 3 + 1,5 + … = 6/(1 − 0,5) = 12.
- 9 − 3 + 1 − … = 9/(4/3) = 27/4.
- 0,(6) = 0,6/0,9 = 2/3.
- 0,(12) = 0,12/0,99 = 4/33.
- S = 10, q = 0,2 → b₁ = 8.
## applications
Sonsuz həndəsi silsilələr Zenon paradokslarında, tullanan topun ümumi yolunda, dövri kəsrlərdə, təkrarlanan endirimlərin və ya dərman dozalarının ümumi təsirində və Kox qar dənəciyi kimi fraktallarda rast gəlinir.
## formulas
$$ S = b₁ / (1 − q) ,  ∣q∣ < 1 || sonsuz silsilənin cəmi
$$ 0,(a) = a / 9 ;  0,(ab) = ab / 99 || dövri kəsrlər
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Şərt: q-nun modulu 1-dən kiçikdir; həddlər 0-a getdikcə yaxınlaşır. Xüsusi cəmlər: n artdıqca Sn bir limitə yaxınlaşır. Düstur: S bərabərdir b1 bölünsün 1 çıx q. Nümunə: 1 üstəgəl yarım üstəgəl dörddəbir və s. bərabərdir 2. Dövri kəsrlər: 0,333 və s. bərabərdir 3 onda bir bölünsün 1 çıx onda bir, bərabərdir üçdə bir. Cəm yoxdur: q-nun modulu 1-dən kiçik deyilsə, cəm sonsuz artır və ya müəyyən qiymət almır." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Sonsuz azalan həndəsi silsilə</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Şərt</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">∣q∣ < 1</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">həddlər → 0</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">modulca azalır</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Xüsusi cəmlər</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">S₁, S₂, S₃, …</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">limitə yaxınlaşır</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">qⁿ → 0</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Düstur</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">S = b₁ / (1 − q)</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Sₙ-dən</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">qⁿ → 0 olduqda</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Nümunə</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1 + 1/2 + 1/4 + …</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">b₁ = 1, q = 1/2</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">S = 2</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Kəsrlər</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">0,333…</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">0,3 / (1 − 0,1)</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">= 1/3</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Cəm yoxdur</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">∣q∣ ≥ 1</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">həddlər → 0 deyil</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">1 + 2 + 4 + … → ∞</text></svg><figcaption>|q| < 1 olarsa, həndəsi silsilənin həddləri 0-a doğru kiçilir və sonsuz cəmin sonlu S = b₁/(1 − q) qiyməti olur.</figcaption></figure>
## mistakes
- |q| ≥ 1 olduqda düsturu tətbiq etmək.
- S = b₁/(q − 1) yazmaq.
- Mənfi q-da işarəni unutmaq: 1 − q 1 + |q| olur.
- Bir rəqəmli dövr üçün q = 0,01 götürmək.
- 0,999…-un 1-dən kiçik olduğunu düşünmək.
## memorize
- |q| < 1 lazımdır.
- S = b₁/(1 − q).
- Cəm = xüsusi cəmlərin limiti.
- 0,(3) = 1/3.
- 0,(9) = 1.
## connections
Dərs **Həndəsi silsilə** və **İrrasional ədədlər** mövzularına əsaslanır və **Silsilələrin təkrarı** dərsində təkrarlanır.
## advanced
**Tullanan top.** Top 10 m hündürlükdən düşür və hər dəfə yarı hündürlüyə qalxır. Ümumi yol: 10 + 2(5 + 2,5 + …) = 10 + 2 · 10 = 30 m.

**Qarışıq kəsrlər.** 0,1(6) = 0,1 + 0,0(6) = 1/10 + 0,06/0,9 = 1/10 + 1/15 = 1/6.
## summary
|q| < 1 olan həndəsi silsilə sonsuz azalandır: onun həddləri sıfıra yaxınlaşır. Onun Sₙ xüsusi cəmləri müəyyən ədədə — sonsuz silsilənin cəminə — yaxınlaşır; bu cəm S = b₁/(1 − q)-dir, çünki Sₙ düsturunda qⁿ 0-a yaxınlaşır. Düstur |q| < 1 olduqca mənfi q üçün də işləyir. Dövri kəsrlər belə cəmlərdir: 0,(3) = 0,3/0,9 = 1/3 və 0,(9) = 1, ona görə hər dövri kəsr rasionaldır. |q| ≥ 1 olarsa, həddlər sıfıra yaxınlaşmır və sonsuz cəmin sonlu qiyməti olmur.
## revision
- Sonsuz azalan silsilə.
- Xüsusi cəmlər.
- Düstur.
- Mənfi vuruq.
- Dövri kəsrlər.
- Cəm olmadıqda.
## practice
4 + 2 + 1 + … cəmini tap. :: **4/(1 − 1/2) = 8.**
1 − 1/3 + 1/9 − … cəmini tap. :: **1/(1 + 1/3) = 3/4.**
0,(7)-ni adi kəsr kimi yaz. :: **0,7/0,9 = 7/9.**
S = 12, b₁ = 9. q-nu tap. :: **12 = 9/(1 − q) → 1 − q = 3/4 → q = 1/4.**
## mcq
2 + 1 + 1/2 + … cəmi … | 3 | *4 | ∞ | 2,5 || 2/(1/2).
Sonsuz cəm q … olduqda mövcuddur | 2 | *−0,5 | 1 | −1 || ∣q∣ < 1.
0,(5) … bərabərdir | 1/2-yə | *5/9-a | 5/10-a | 1/5-ə || 0,5/0,9.
0,999… … bərabərdir | 1-dən bir az kiçik ədədə | *tam olaraq 1-ə | 0,99-a | 9/10-a || 0,9/0,9.
## written
27, 9, 3, 1, … silsiləsinin cəmini və 6-cı xüsusi cəmi tap. :: **S = 27/(2/3) = 40,5; S₆ = 27(1 − 1/729)/(2/3) = 40,5 · 728/729 = 364/9 ≈ 40,4.**
0,(36)-nı adi kəsr kimi yaz. :: **0,36/0,99 = 36/99 = 4/11.**
## assessment
Sonsuz həndəsi silsilənin sonlu cəmi … olduqda var | q > 1 | *∣q∣ < 1 | q = 1 | q < −1 || Şərt.
Cəmin düsturu … | b₁/(q − 1) | *b₁/(1 − q) | b₁q/(1 − q) | b₁(1 − q) || Düstur.
Cəm … kimi təyin olunur | sonuncu hədd | *xüsusi cəmlərin limiti | b₁ · n | ən böyük hədd || Tərif.
0,(1) … bərabərdir | 1/10-a | *1/9-a | 1/11-ə | 1/100-ə || Dövri kəsr.
1 + 2 + 4 + 8 + … … | −1-ə bərabərdir | *sonlu cəmi yoxdur | 16-ya bərabərdir | 2-yə bərabərdir || ∣q∣ ≥ 1.
S = 6, q = 1/3; b₁ = … | 2 | *4 | 18 | 9 || 6 · 2/3.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr dərsliyi, 9-cu sinif.
- DİM — Riyaziyyat üzrə 9 illik buraxılış imtahanının proqramı (dim.gov.az).
- Khan Academy — Infinite geometric series (khanacademy.org).
