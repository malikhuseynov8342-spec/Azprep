@title Kombinatorika: yerdəyişmələr
@level 9-cu sinif · Riyaziyyat · Statistika və ehtimal
## intro
5 dost fotoşəkil üçün neçə üsulla bir sırada dura bilər? Müxtəlif rəqəmlərdən neçə 4 rəqəmli PIN-kod düzəltmək olar? Belə variantları bir-bir saymaq uzun çəkir və səhv etmək asandır. **Kombinatorika** sadalamadan saymaq sənətidir. Onun əsas aləti **hasil qaydası**, ilk vacib düsturu isə **yerdəyişmələri** — obyektlər toplusunun müxtəlif sıralarını sayır. Bu ədədlər heyrətamiz sürətlə artır: 10 kitabı rəfdə 3 milyondan çox üsulla düzmək olar. Bu dərsdə hasil qaydasını, faktorialı və yerdəyişmələrin ehtimalda tətbiqini öyrənəcəksən.
## objectives
- Saymada hasil qaydasını tətbiq etmək.
- Yerdəyişməni təyin etmək və n!-i hesablamaq.
- Məsələlərdə Pₙ = n!-dən istifadə etmək.
- n-dən seçilmiş k obyektin nizamlanmalarını saymaq.
- Ehtimalları tapmaq üçün saymadan istifadə etmək.
## explanation
**1. Hasil qaydası.** Bir seçim **m** üsulla, ondan sonra digər seçim **n** üsulla edilə bilərsə, hər iki seçim birlikdə **m · n** üsulla edilə bilər. 3 köynək və 2 şalvar 3 · 2 = **6** dəst verir. Qayda bir neçə addıma da şamil olunur: {A, B}-dən 3 hərfli kodun 2 · 2 · 2 = 8 variantı var.

**2. Yerdəyişmələr.** n müxtəlif obyektin **yerdəyişməsi** onların hamısının istənilən **sırada düzülməsidir** (sıra vacibdir). A, B, C hərflərinin 6 yerdəyişməsi var: ABC, ACB, BAC, BCA, CAB, CBA.

**3. Yerdəyişmələrin sayılması.** 1-ci yer üçün n variant, 2-ci üçün n − 1 (bir obyekt artıq istifadə olunub), 3-cü üçün n − 2, …, sonuncu üçün 1. Hasil qaydasına görə: **Pₙ = n · (n − 1) · … · 2 · 1 = n!**

**4. Faktorial.** **n!** («en faktorial») = 1 · 2 · 3 · … · n. Qiymətlər: 1! = 1, 2! = 2, 3! = 6, 4! = 24, 5! = 120, 6! = 720, 10! = 3 628 800. Razılaşmaya görə **0! = 1**. Faydalı xassə: **n! = n · (n − 1)!**, ona görə 7!/5! = 7 · 6 = 42.

**5. Şərtli nümunələr.** 5 dost bir sırada: 5! = **120** üsul. Əli birinci durmalıdırsa: qalan 4 nəfər 4! = **24** üsulla düzülür. İki dost yanaşı durmalıdırsa, onları bir blok kimi götürürük: 4! · 2! = **48**. 1, 2, 3, 4 rəqəmlərindən təkrarsız 4! = 24 dördrəqəmli ədəd alınır; 4-lə bitənlər — 3! = 6.

**6. n-dən k-nın nizamlanması və ehtimal.** **n** obyektdən **k**-nı seçib nizamlamaq: n · (n − 1) · … · (n − k + 1) üsul (k vuruq). 10 qaçışçı arasında qızıl, gümüş və bürünc: 10 · 9 · 8 = **720**. Ehtimal: 3 kitab rəfə təsadüfi qoyulur; P(əlifba sırası ilə) = 1/3! = **1/6**.
## concepts
- Hasil qaydası: m · n.
- Yerdəyişmə: bütün n obyektin sırası.
- Pₙ = n!.
- n! = n · (n − 1)!, 0! = 1.
- Şərtlər: yerləri sabitlə və ya blokları birləşdir.
- Sıra ilə n-dən k: n(n − 1)…(n − k + 1).
## terms
Kombinatorika (combinatorics) :: düzülüşlərin və seçimlərin sayılması haqqında riyaziyyat bölməsi.
Hasil qaydası (product rule) :: m üsul, sonra n üsul m · n üsul verir.
Yerdəyişmə (permutation) :: verilmiş bütün obyektlərin bir sırada düzülməsi.
Faktorial (factorial) :: n! = 1 · 2 · … · n.
Yerləşdirmə (arrangement) :: n obyektdən k-nın nizamlı seçimi.
Sıra vacibdir (order matters) :: AB və BA müxtəlif sayılır.
## definitions
Yerdəyişmələr :: sıranın vacib olduğu, n müxtəlif obyektin bir sırada müxtəlif düzülüşləri; hasil qaydasına görə onların sayı Pₙ = n! = 1 · 2 · … · n-dir, çünki birinci yer n üsulla, ikinci n − 1 üsulla və s. doldurula bilər, razılaşmaya görə 0! = 1.
## steps
1. Sıranın vacib olub-olmadığını müəyyən et.
2. Doldurulmalı yerləri say.
3. Hər yer üçün variantları say.
4. Vur (hasil qaydası).
5. Əvvəlcə şərtləri nəzərə al (sabit yerlər, bloklar).
6. Ehtimal üçün ümumi saya böl.
## examples
- Növbədə 6 nəfər: 6! = 720.
- «ANANA» sözünün hərflərindən sözlər? Hərflər müxtəlif deyil — diqqət!
- 1, 2, 3, 4, 5-dən təkrarsız üçrəqəmli ədədlər: 5 · 4 · 3 = 60.
- 8!/6! = 56.
- 4 uşaq, 4 stul: 24 oturuş.
## applications
Yerdəyişmələr parol və kodların, cədvəllərin, oturma planlarının, idman reytinqlərinin, çatdırılma marşrutlarının, DNT ardıcıllıqlarının sayılmasında və qıfıl və şifrələrin etibarlılığının qiymətləndirilməsində istifadə olunur.
## formulas
$$ Pₙ = n! = 1 · 2 · … · n || yerdəyişmələr
$$ n(n − 1)…(n − k + 1) || n-dən k-nın nizamlı seçimi
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Hasil qaydası: birinci seçim m üsulla, növbəti n üsulla edilə bilərsə, birlikdə m vurulsun n. Yerdəyişmə: n müxtəlif obyektin hamısının nizamlanması. Faktorial: n faktorial 1 vurulsun 2 və s. n-ə qədər; 0 faktorial 1-dir. Düstur: n obyektin yerdəyişmələrinin sayı n faktorialdır. Nümunə: rəfdə 4 kitab: 24 üsul. Yerləşdirmələr: n-dən k-nı seçib nizamlamaq: n vurulsun n çıx 1 və s., k vuruq." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Kombinatorika: yerdəyişmələr</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Hasil qaydası</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">m üsul, sonra n</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">birlikdə m · n</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">3 köynək · 2 şalvar = 6</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Yerdəyişmə</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">n-in hamısının sırası</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">müxtəlif obyektlər</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">ABC, ACB, …</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Faktorial</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">n! = 1 · 2 · … · n</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">0! = 1</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">5! = 120</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Düstur</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Pₙ = n!</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">n variant, sonra n − 1</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">sonra n − 2 …</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Nümunə</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">4 kitab</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">4! = 24</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">rəfdə üsul</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">n-dən k</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">n(n − 1)…(n − k + 1)</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">k vuruq</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">10-dan 1-ci, 2-ci, 3-cü: 720</text></svg><figcaption>Yerdəyişmə n müxtəlif obyektin nizamlanmasıdır; hasil qaydasına görə onların sayı Pₙ = n! = 1 · 2 · … · n-dir.</figcaption></figure>
## mistakes
- Variantları vurmaq əvəzinə toplamaq.
- 0! = 1 olduğunu unutmaq.
- n!-i n · n kimi hesablamaq.
- «Yanaşı durmalıdırlar» kimi şərtləri nəzərə almamaq.
- Sıra vacib olmadıqda sıranı nəzərə almaq.
## memorize
- m üsul, sonra n → m · n.
- Pₙ = n!.
- 5! = 120, 6! = 720.
- n! = n · (n − 1)!.
- 0! = 1.
## connections
Dərs **Klassik ehtimal** və **Natural üstlü qüvvət** mövzularına əsaslanır və **Statistika və ehtimalın təkrarı** dərsində təkrarlanır.
## advanced
**Birləşmələr.** Sıra vacib deyilsə, k!-a böl: 10 nəfərdən 3-nü 720/3! = 120 üsulla seçmək olar.

**Təkrarlanan hərflər.** «ANANA» sözünün 5!/(3! · 2!) = 10 müxtəlif yerdəyişməsi var, çünki A və N təkrarlanır.
## summary
Hasil qaydası: m üsulla edilən seçimdən sonra n üsulla edilən seçim birlikdə m · n üsul verir. Yerdəyişmə bütün n müxtəlif obyektin bir sırada düzülməsidir, onların sayı Pₙ = n! = 1 · 2 · … · n-dir, çünki hər növbəti yer üçün variantlar bir azdır; 0! = 1 və n! = n · (n − 1)!. Şərtlər yerləri sabitləməklə və ya yanaşı olmalı obyektləri bir blok kimi götürməklə nəzərə alınır. n obyektdən k-nın nizamlı seçimi n(n − 1)…(n − k + 1) üsulla edilə bilər, əlverişli variantların bütün variantlara nisbəti isə ehtimalı verir.
## revision
- Hasil qaydası.
- Yerdəyişmələr.
- Yerdəyişmələrin sayılması.
- Faktorial.
- Şərtli nümunələr.
- n-dən k-nın nizamlanması və ehtimal.
## practice
6! və 8!/7!-i hesabla. :: **720 və 8.**
7 kitabı rəfdə neçə üsulla düzmək olar? :: **7! = 5040.**
1, 3, 5, 7-dən müxtəlif rəqəmli neçə üçrəqəmli ədəd düzəltmək olar? :: **4 · 3 · 2 = 24.**
5 nəfər bir sırada oturur; ikisi yanaşı oturmalıdır. Neçə üsul var? :: **4! · 2! = 48.**
## mcq
4! = … | 16 | *24 | 10 | 12 || 1 · 2 · 3 · 4.
A-dan B-yə 3, B-dən C-yə 4 yol: A → C marşrutları … | 7 | *12 | 34 | 1 || Hasil qaydası.
0! = … | 0 | *1 | təyin olunmayıb | −1 || Razılaşma.
K, L, M, N hərflərinin yerdəyişmələri: … | 16 | *24 | 4 | 12 || 4!.
## written
Sinif seçkilərində 12 şagirddən prezident, vitse-prezident və katib seçilir. Neçə nəticə mümkündür? :: **12 · 11 · 10 = 1320.**
A, B, C, D, E hərfləri təsadüfi düzülür. A-nın birinci olması ehtimalını tap. :: **4!/5! = 1/5.**
## assessment
Yerdəyişmə … | sırası nəzərə alınmayan seçimdir | *bütün obyektlərin sıra ilə düzülməsidir | obyektlərin cəmidir | kəsrdir || Tərif.
n obyektin yerdəyişmələrinin sayı … | n² | *n! | 2ⁿ | n || Düstur.
n! / (n − 1)! = … | 1 | *n | n − 1 | (n − 1)! || Xassə.
5 qaçışçı, qızıl və gümüşü vermə üsulları: … | 10 | *20 | 25 | 120 || 5 · 4.
P(3 kartın verilmiş sıra ilə düşməsi) = … | 1/3 | *1/6 | 1/9 | 1/2 || 1/3!.
4 köynək və 5 papaq … dəst verir. | 9 | *20 | 45 | 4 || 4 · 5.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Cəbr dərsliyi, 9-cu sinif.
- DİM — Riyaziyyat üzrə 9 illik buraxılış imtahanının proqramı (dim.gov.az).
- Khan Academy — Permutations (khanacademy.org).
