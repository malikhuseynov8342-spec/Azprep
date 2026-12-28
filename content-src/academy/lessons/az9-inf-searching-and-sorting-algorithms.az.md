@title Axtarış və çeşidləmə alqoritmləri
@level 9-cu sinif · İnformatika · Verilənlər və proqramlaşdırma
## intro
Təsəvvür et ki, lüğətdə sözü hər səhifəni əvvəldən oxuyaraq axtarırsan. Bu, saatlar çəkərdi. Bunun əvəzinə kitabı ortadan açır, lazımi sözün əvvəldə, yoxsa sonda olduğuna baxır və axtarış sahəsini yarıya bölməyə davam edirsən — və onu saniyələr ərzində tapırsan. İki **alqoritm** arasındakı fərq budur. Kompüterlər hər saniyə nəhəng həcmdə verilənləri axtarır və çeşidləyir — telefondakı kontaktları, onlayn mağazadakı məhsulları, axtarış sisteminin nəticələrini. Bu dərsdə əsas axtarış və çeşidləmə alqoritmlərini öyrənəcək, onları addım-addım izləyəcək və sürətlərini müqayisə edəcəksən.
## objectives
- Xətti və ikili axtarışı təsvir etmək və izləmək.
- İkili axtarışa niyə çeşidlənmiş siyahı lazım olduğunu izah etmək.
- Qabarcıq və seçmə çeşidləmələrini təsvir etmək və izləmək.
- Birləşmə çeşidləməsinin ideyasını izah etmək.
- Alqoritmləri addımların sayına (səmərəliliyə) görə müqayisə etmək.
## explanation
**1. Xətti axtarış.** **Xətti (ardıcıl) axtarış** elementləri əvvəldən **bir-bir** yoxlayır, ta ki hədəfi tapana və ya sona çatana qədər. O, çeşidlənmiş olub-olmamasından asılı olmayaraq **istənilən** siyahıda işləyir. Ən pis halda o, bütün **n** elementi yoxlayır. Python-da: `def linear(lst, x):` → `for i in range(len(lst)):` → `if lst[i] == x: return i` → dövrdən sonra `return -1` (tapılmadı).

**2. İkili axtarış.** **İkili (binar) axtarış** yalnız **çeşidlənmiş** siyahıda işləyir. **Orta** elementə bax: hədəfdirsə — dayan; hədəf kiçikdirsə — **sol yarıda**, böyükdürsə — **sağ yarıda** davam et. Hər addım axtarış sahəsini **yarıya** endirir. 1000 element üçün ən çoxu təqribən **10** müqayisə lazımdır (2-nin 10-cu dərəcəsi = 1024), bir milyon üçün — təqribən **20**. Kodda iki göstərici işlənir: `low, high = 0, len(lst) - 1`, `mid = (low + high) // 2`, nə qədər ki `low <= high`.

**3. Qabarcıq çeşidləməsi.** **Qabarcıq çeşidləməsi** siyahını gəzir, **qonşu** cütləri müqayisə edir və sıra səhvdirsə onların **yerini dəyişir**. Birinci keçiddən sonra **ən böyük** element sona «üzüb çıxır»; keçidlər yerdəyişmələr dayanana qədər təkrarlanır. Nümunə: [5, 2, 4, 1] → 1-ci keçiddən sonra: [2, 4, 1, 5] → 2-ci keçiddən sonra: [2, 1, 4, 5] → 3-cü keçiddən sonra: [1, 2, 4, 5]. O, sadədir, lakin yavaşdır: təqribən n² / 2 müqayisə.

**4. Seçmə çeşidləməsi.** **Seçmə çeşidləməsi** çeşidlənməmiş hissədə **ən kiçik** elementi tapır və onu birinci yerdəki ilə **yerini dəyişir**, sonra qalanlar arasında ən kiçiyi tapıb ikinci yerə qoyur və s. Nümunə: [5, 2, 4, 1] → 1 ilə 5-in yerdəyişməsindən sonra [1, 2, 4, 5]; sonra 2, 4, 5 artıq yerindədir. Ona da təqribən n² / 2 müqayisə lazımdır, lakin qabarcıqdan az yerdəyişmə tələb edir. **Daxiletmə çeşidləməsi** — əldəki oyun kartlarını düzmək kimi — hər yeni elementi çeşidlənmişlər arasında öz yerinə yerləşdirir.

**5. Birləşmə çeşidləməsi.** **Birləşmə çeşidləməsi** **«böl və hökm sür»** ideyasından istifadə edir: siyahını iki yarıya böl, hər yarını çeşidlə (tək elementlər qalana qədər yenidən bölərək) və sonra hər dəfə ön elementlərdən kiçiyini götürməklə çeşidlənmiş yarıları **birləşdir**. Ona təqribən **n · log₂ n** addım lazımdır — böyük siyahılarda n²-dən xeyli az. Python-un daxili `sorted()` və `list.sort()` funksiyaları birləşmə və daxiletmə çeşidləmələrinə əsaslanan Timsort adlı səmərəli alqoritmdən istifadə edir.

**6. Səmərəlilik.** Alqoritmlər addımların sayının verilənlərin ölçüsü **n** ilə necə artmasına görə müqayisə edilir — bu, **Böyük O yazılışı** ilə yazılır. Xətti axtarış — **O(n)**, ikili axtarış — **O(log n)**, qabarcıq və seçmə — **O(n²)**, birləşmə — **O(n log n)**. n = 1000 üçün: xətti axtarış — 1000-ə qədər yoxlama, ikili — təqribən 10; qabarcıq — təqribən yarım milyon müqayisə, birləşmə — təqribən 10 000. Kiçik siyahılarda fərq cüzidir; milyonlarla yazı üçün isə proqramın bir saniyə, yoxsa bir gün çəkəcəyini həll edir.
## concepts
- Xətti axtarış: istənilən siyahı, n-ə qədər yoxlama.
- İkili axtarış: çeşidlənmiş siyahı, yarıya bölmə, təqribən log₂ n.
- Qabarcıq: qonşuların yerdəyişməsi; ən böyüyü sona.
- Seçmə: minimumu seç, yerinə qoy.
- Birləşmə: böl, çeşidlə, birləşdir; n log n.
- Böyük O: O(n), O(log n), O(n²), O(n log n).
## terms
Alqoritm (algorithm) :: məsələni həll edən sonlu addımlar ardıcıllığı.
Xətti axtarış (linear search) :: hədəf tapılana qədər elementlərin bir-bir yoxlanması.
İkili axtarış (binary search) :: çeşidlənmiş siyahıda dəfələrlə yarıya bölməklə axtarış.
Yerdəyişmə (swap) :: iki elementin yerlərinin dəyişdirilməsi.
Səmərəlilik (efficiency) :: alqoritmə nə qədər addım və ya yaddaş lazım olduğu.
Böyük O yazılışı (Big O notation) :: addımların sayının verilənlərin ölçüsü ilə artımını təsvir üsulu.
## definitions
Axtarış və çeşidləmə alqoritmləri :: verilənlər toplusunda elementi tapmaq və elementləri sıraya düzmək üçün addım-addım üsullar; xətti axtarış hər elementi yoxlayır və istənilən siyahıda işləyir, ikili axtarış çeşidlənmiş siyahını dəfələrlə yarıya bölür, qabarcıq çeşidləməsi qonşu elementlərin yerini dəyişir, seçmə çeşidləməsi hər dəfə qalanların ən kiçiyini yerinə qoyur, birləşmə çeşidləməsi isə siyahını bölüb çeşidlənmiş yarıları birləşdirir; onların səmərəliliyi addımların sayının verilənlərin ölçüsü ilə artımına görə müqayisə olunur.
## steps
1. Verilənlərin çeşidlənib-çeşidlənmədiyini müəyyən et.
2. Axtarış üçün: çeşidlənibsə ikili, əks halda xətti.
3. Kiçik siyahıları çeşidləmək üçün: qabarcıq, seçmə və ya daxiletmə.
4. Böyük siyahılar üçün: birləşmə və ya daxili çeşidləmə.
5. Alqoritmi kiçik nümunədə əllə izlə.
6. Səmərəliliyi qiymətləndirmək üçün müqayisələri say.
## examples
- [3, 9, 7, 1]-də 7-nin xətti axtarışı: 3, 9, 7 yoxlanılır → 2 indeksində tapıldı.
- [2, 5, 8, 12, 16, 23, 38]-də 23-ün ikili axtarışı: orta 12 → sağ yarı → orta 23 → tapıldı.
- [4, 3, 1] üzrə qabarcıq keçidi: [3, 4, 1] → [3, 1, 4].
- [3, 1, 2]-də seçmə: 1 və 3-ün yerdəyişməsi → [1, 3, 2] → 2 və 3-ün yerdəyişməsi → [1, 2, 3].
- `sorted([5, 2, 9])` [2, 5, 9] qaytarır.
## applications
Axtarış və çeşidləmə telefon kontaktlarında, axtarış sistemlərində, onlayn mağazalarda (qiymətə görə çeşidləmə), elektron cədvəllərdə, verilənlər bazalarında, GPS naviqasiyasında və oyunlarda istifadə olunur; səmərəli alqoritmlər böyük verilənlərlə işləyəndə vaxta, enerjiyə və pula qənaət edir.
## formulas
$$ ikili axtarışın addımları ≈ log₂ n || 1000 element → təqribən 10 addım
$$ qabarcığın müqayisələri ≈ n² / 2 || 1000 element → təqribən 500 000
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Xətti axtarış: bir-bir yoxla; istənilən siyahı; n addıma qədər. İkili axtarış: yalnız çeşidlənmiş siyahı; hər addımda yarıya böl; təqribən log2 n addım. Qabarcıq çeşidləməsi: qonşuları müqayisə et; səhvdirsə yerini dəyiş; ən böyüyü sona çıxır. Seçmə çeşidləməsi: minimumu tap; birinci yerə qoy; qalanı üçün təkrarla. Birləşmə çeşidləməsi: yarılara böl; hər birini çeşidlə; birləşdir, n log n. Səmərəlilik: addımları say; 1000 element, 1000 və ya 10 addım; Böyük O." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Axtarış və çeşidləmə alqoritmləri</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Xətti axtarış</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">bir-bir</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">istənilən siyahı</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">n addıma qədər</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">İkili axtarış</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">çeşidlənmiş</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">yarıya böl</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">~log₂ n addım</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Qabarcıq</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">qonşuları müqayisə</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">yerdəyişmə</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">max sona</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Seçmə</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">minimumu tap</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">birinci qoy</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">təkrarla</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Birləşmə</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">yarılara böl</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">çeşidlə</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">birləşdir: n log n</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Səmərəlilik</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">addımları say</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">1000: 1000 və 10</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">Böyük O</text></svg><figcaption>Xətti axtarış hər elementi yoxlayır, ikili axtarış çeşidlənmiş siyahını yarıya bölür; qabarcıq və seçmə çeşidləmələri sadə, lakin yavaşdır, birləşmə çeşidləməsi isə böyük siyahılarda xeyli sürətlidir.</figcaption></figure>
## mistakes
- Çeşidlənməmiş siyahıda ikili axtarışdan istifadə etmək.
- İzləyərkən indekslərin 0-dan başladığını unutmaq.
- Qabarcıq çeşidləməsini bir keçiddən sonra dayandırmaq.
- Sürətli kompüterdə alqoritm seçiminin vacib olmadığını düşünmək.
- Seçməni (minimumu tap) qabarcıqla (qonşuları dəyiş) qarışdırmaq.
## memorize
- Xətti — istənilən siyahı, n addım.
- İkili — çeşidlənmiş, log n addım.
- Qabarcıq — qonşuları dəyiş.
- Seçmə — minimumu götür.
- Birləşmə — böl və hökm sür.
## connections
Dərs **Python: sətirlər və siyahılar**, **Alqoritmlər və blok-sxemlər**, **Dövrlər** və **Funksiyalar** mövzularına əsaslanır.
## advanced
**Python-da ikili axtarış.** `def binary(lst, x):` → `low, high = 0, len(lst) - 1` → `while low <= high:` → `mid = (low + high) // 2` → `if lst[mid] == x: return mid` → `elif lst[mid] < x: low = mid + 1` → `else: high = mid - 1` → dövrdən sonra `return -1`.

**Dayanıqlı çeşidləmə.** Bərabər elementlər ilkin sırasını saxlayırsa, çeşidləmə **dayanıqlıdır** — bu, məsələn, şagirdləri adlarına görə çeşidlədikdən sonra sinfə görə çeşidləyəndə vacibdir.
## summary
Axtarış və çeşidləmə alqoritmləri informatikanın əsas alətləridir. Xətti axtarış elementləri bir-bir yoxlayır, istənilən siyahıda işləyir və n addım tələb edə bilər, ikili axtarış isə yalnız çeşidlənmiş siyahılarda işləyir və hər dəfə axtarış sahəsini yarıya bölür, buna görə ona cəmi təqribən log₂ n addım lazımdır — 1000 element üçün təqribən 10. Qabarcıq çeşidləməsi qonşu elementlərin yerini dəfələrlə dəyişir ki, ən böyüyü sona keçsin, seçmə çeşidləməsi isə hər dəfə qalanların ən kiçiyini götürüb yerinə qoyur; hər ikisinə təqribən n² / 2 müqayisə lazımdır. Birləşmə çeşidləməsi siyahını bölür, yarıları çeşidləyir və birləşdirir, təqribən n log n addım tələb edir. Böyük O yazılışı addımların sayının artımını müqayisə edir və böyük həcmli verilənlər üçün düzgün seçim çox vacibdir.
## revision
- Xətti axtarış.
- İkili axtarış.
- Qabarcıq çeşidləməsi.
- Seçmə çeşidləməsi.
- Birləşmə çeşidləməsi.
- Səmərəlilik.
## practice
İkili axtarışı niyə [7, 2, 9, 4]-ə tətbiq etmək olmaz? :: **Siyahı çeşidlənməyib.**
Xətti axtarış [3, 5, 9, 1]-də 9-u tapmaq üçün neçə yoxlama edir? :: **Üç (3, 5, 9).**
Qabarcığın bir keçidindən sonra [3, 1, 2]-ni göstər. :: **[1, 2, 3] (3↔1, sonra 3↔2).**
1 000 000 element üçün ikili axtarışa təqribən neçə addım lazımdır? :: **Təqribən 20.**
## mcq
İkili axtarış üçün siyahı … olmalıdır | qısa | *çeşidlənmiş | yalnız rəqəmli | tərsinə || İkili axtarış.
Qabarcıq çeşidləməsi … müqayisə edir | birinci və sonuncunu | *qonşu elementləri | təsadüfi cütləri | yalnız minimumu || Qabarcıq.
Seçmə çeşidləməsi hər dəfə … tapır | ortanı | *qalanların ən kiçiyini | ən böyük cütü | sonuncu elementi || Seçmə.
Böyük siyahı üçün hansı ən sürətlidir? | qabarcıq | *birləşmə | seçmə | əllə || Səmərəlilik.
## written
[2, 5, 8, 12, 16, 23, 38, 56]-də 16-nın ikili axtarışını izlə. :: **low=0, high=7, mid=3 → 12 < 16 → low=4; mid=5 → 23 > 16 → high=4; mid=4 → 16 4 indeksində tapıldı.**
10 000 element üçün birləşmənin qabarcıqdan niyə sürətli olduğunu izah et. :: **Qabarcığa təqribən n² / 2 = 50 milyon müqayisə lazımdır; birləşməyə — təqribən n log₂ n ≈ 10 000 × 14 ≈ 140 000, çünki o, məsələni bölür və çeşidlənmiş yarıları birləşdirir.**
## assessment
50 elementdə xətti axtarışa ən çoxu … lazımdır | 6 yoxlama | *50 yoxlama | 25 yoxlama | 2500 yoxlama || Xətti axtarış.
İkili axtarışın hər addımı … | element əlavə edir | *axtarış sahəsini yarıya bölür | siyahını çeşidləyir | siyahını ikiqat artırır || İkili axtarış.
Qabarcığın birinci keçidindən sonra sonda … element durur | ən kiçik | *ən böyük | orta | birinci || Qabarcıq.
«Böl və hökm sür» … təsvir edir | xətti axtarışı | *birləşmə çeşidləməsini | qabarcığı | seçməni || Birləşmə.
O(n²) … üçün tipikdir | ikili axtarış | *qabarcıq çeşidləməsi | birləşmə | heç nə || Böyük O.
Çeşidlənmiş siyahı qaytaran daxili Python funksiyası … | order() | *sorted() | arrange() | sortlist() || Python.
## sources
- Khan Academy — Algorithms: binary search, selection sort, merge sort (khanacademy.org).
- Python Software Foundation — Sorting HOW TO (docs.python.org).
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 9-cu sinif.
