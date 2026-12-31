@title Alqoritmlərin mürəkkəbliyi
@level 11-ci sinif · İnformatika · İnformatika və süni intellekt
## intro
Təsəvvür et ki, bir milyon şagirdin siyahısında bir adı tapmaq lazımdır. Adları bir-bir yoxlasan, bir milyon addım lazım ola bilər. Siyahı çeşidlənibsə və ikili axtarışdan istifadə edirsənsə, təxminən 20 addım kifayətdir. Hər iki proqram eyni cavabı verir, lakin biri əlli min dəfə sürətlidir. Verilənlər artdıqca — milyonlarla istifadəçi, milyardlarla veb-səhifə — alqoritmin seçimi kompüterin sürətindən daha vacib olur. **Alqoritmin mürəkkəbliyi** giriş verilənləri artdıqca alqoritmə lazım olan vaxtın və yaddaşın necə artdığını göstərir, **Böyük O işarəsi** isə proqramçıların onu təsvir etdiyi dildir. Bu dərsdə səmərəliliyi niyə ölçdüyümüzü, Böyük O-nun nə demək olduğunu, əsas mürəkkəblik siniflərini, kodu necə təhlil etməyi, axtarış və çeşidləmə alqoritmlərinin necə müqayisə edildiyini, yaddaş mürəkkəbliyinin və çətin həll olunan məsələlərin nə olduğunu öyrənəcəksən.
## objectives
- Alqoritmlərin səmərəliliyinin niyə əməliyyatları saymaqla ölçüldüyünü izah etmək.
- İş vaxtının artmasını təsvir etmək üçün Böyük O işarəsindən istifadə etmək.
- O(1)-dən O(n!)-ə qədər əsas mürəkkəblik siniflərini tanımaq.
- Dövrləri olan sadə kodun mürəkkəbliyini müəyyən etmək.
- Axtarış və çeşidləmə alqoritmlərini müqayisə etmək və yaddaş mürəkkəbliyini izah etmək.
## explanation
**1. Səmərəliliyi niyə ölçürük.** Eyni məsələ çox vaxt çox fərqli alqoritmlərlə həll edilə bilər. Onların sürətini saniyələrlə ölçmək etibarlı deyil, çünki bu, kompüterdən, proqramlaşdırma dilindən və işləyən digər proqramlardan asılıdır. Buna görə mütəxəssislər **elementar əməliyyatların** — müqayisələrin, mənimsətmələrin, hesab əməllərinin sayını **giriş ölçüsü n**-in funksiyası kimi sayırlar. Məsələn, n ədədlik siyahıda ən böyük ədədi tapmaq üçün təxminən n müqayisə lazımdır. Ən vacibi bu sayın böyük n-lərdə necə **artmasıdır**: 10 element üçün bir qədər yavaş olan alqoritm milyon element üçün minlərlə dəfə sürətli ola bilər. Alqoritmə nə qədər **yaddaş** lazım olduğu da ölçülür.

**2. Böyük O işarəsi.** **Böyük O** böyük n-lərdə alqoritmin iş vaxtının artım sürətinin **yuxarı sərhədini** təsvir edir. Yalnız **ən sürətli artan toplanan** saxlanılır və **sabit vuruqlar atılır**: alqoritm 3n² + 5n + 2 əməliyyat yerinə yetirirsə, onun mürəkkəbliyi **O(n²)**-dir, çünki böyük n-lərdə n² həlledici rol oynayır. *O(n)* vaxtın n-ə mütənasib artdığını bildirir: giriş iki dəfə artanda vaxt da iki dəfə artır. Adətən **ən pis hal** — alqoritmin ən uzun işlədiyi giriş təhlil edilir, çünki bu, zəmanət verir. Bəzən **ən yaxşı** və **orta hal** da nəzərdən keçirilir: xətti axtarış ən yaxşı halda elementi bir addımda, ən pis halda isə n addımda tapır.

**3. Əsas mürəkkəblik sinifləri.** **O(1)** — n-dən asılı olmayan **sabit** vaxt: massivin elementinə indeks üzrə müraciət. **O(log n)** — **loqarifmik**: hər addım məsələni iki dəfə kiçildir, **ikili axtarışda** olduğu kimi; milyon element üçün təxminən 20 addım. **O(n)** — **xətti**: hər elementə bir dəfə baxmaq, **xətti axtarışda** və ya siyahının cəmlənməsində olduğu kimi. **O(n log n)** — müqayisə ilə universal çeşidləmə üçün mümkün olan ən yaxşısı, **birləşdirmə ilə çeşidləmədə** olduğu kimi. **O(n²)** — **kvadratik**: hər cütün müqayisəsi, **qabarcıq çeşidləməsində** və ya iki iç-içə dövrdə olduğu kimi. **O(2ⁿ)** — **eksponensial**: bütün altçoxluqların yoxlanılması. **O(n!)** — **faktorial**: bütün sıraların yoxlanılması, kommivoyajor məsələsinin tam yoxlama ilə həllində olduğu kimi. Eksponensial və faktorial alqoritmlər n bir neçə onluq olduqda belə icra olunmaz hala gəlir.

**4. Kodun təhlili.** Bir neçə sadə qayda kodun mürəkkəbliyini tapmağa kömək edir. İçində sabit iş olan və n dəfə icra olunan **bir dövr** **O(n)**-dir. Hər biri n dəfə icra olunan **iki iç-içə dövr** **O(n²)**-dir; üç iç-içə dövr O(n³). Dəyişənin hər dəfə **iki dəfə azaldığı və ya artdığı** dövr — *while n > 1: n = n // 2* — **O(log n)**-dir. **Bir-birinin ardınca** gələn kod blokları toplanır və ən böyük toplanan qalır: O(n) + O(n²) = O(n²). Dövrün içində funksiya çağırışı mürəkkəblikləri vurur. Sadə **rekursiya** təhlükəli ola bilər: sadəlövh rekursiv Fibonaççi funksiyası hər ədəd üçün özünü iki dəfə çağırır və eksponensial mürəkkəbliyə malikdir, dövr və ya memoizasiya isə onu O(n)-də hesablayır.

**5. Axtarış və çeşidləmənin müqayisəsi.** **Xətti axtarış** istənilən siyahı ilə işləyir və O(n)-dir; **ikili axtarış** O(log n)-dir, lakin **çeşidlənmiş** siyahı tələb edir. Milyon element üçün bu, təxminən 20-yə qarşı 1 000 000-a qədər müqayisə deməkdir. Sadə çeşidləmə alqoritmləri — **qabarcıq**, **seçmə** və **daxiletmə** üsulları **O(n²)**-dir. **Birləşdirmə ilə çeşidləmə** siyahını yarıya bölür, yarıları rekursiv çeşidləyir və birləşdirir, həmişə **O(n log n)**-də. **Sürətli çeşidləmə** orta halda O(n log n), ən pis halda isə O(n²)-dir, baxmayaraq ki, praktikada çox sürətlidir. n = 1 000 000 olduqda n² 10¹² əməliyyat, n log n isə təxminən 2 × 10⁷ əməliyyatdır — saatlarla saniyənin bir hissəsi arasındakı fərq. Python-da daxili çeşidləmə O(n log n) alqoritmindən istifadə edir.

**6. Yaddaş mürəkkəbliyi və çətin məsələlər.** **Yaddaş mürəkkəbliyi** n artdıqca alqoritmin nə qədər əlavə yaddaşdan istifadə etdiyini göstərir. Birləşdirmə ilə çeşidləməyə O(n) əlavə yaddaş, qabarcıq üsuluna isə O(1) lazımdır. Çox vaxt **vaxt və yaddaş arasında kompromis** olur: Python lüğəti kimi **heş-cədvəl** əlavə yaddaşdan istifadə edir, lakin elementləri orta halda O(1)-də tapır, **memoizasiya** isə işi təkrarlamamaq üçün nəticələri saxlayır. Bəzi məsələlər üçün sürətli alqoritm məlum deyil: bir çox cədvəl tərtibi, marşrutlaşdırma və tapmaca məsələləri üçün məlum olan ən yaxşı üsullar eksponensialdır. Həlli tez **yoxlanılan** hər məsələnin eyni sürətlə **həll** edilə bilib-bilmədiyi — məşhur **P və NP** sualıdır, bir milyon dollar mükafatı olan Minilliyin problemlərindən biri.
## concepts
- Səmərəlilik elementar əməliyyatları giriş ölçüsü n-in funksiyası kimi saymaqla ölçülür.
- Böyük O: böyük n-lərdə artım sürəti; ən böyük toplananı saxla, sabitləri at.
- Siniflər: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ), O(n!).
- Kod: bir dövr — O(n); iç-içə dövrlər — O(n²); yarıya bölən dövr — O(log n).
- İkili axtarış O(log n) çeşidlənmə tələb edir; birləşdirmə ilə O(n log n); qabarcıq O(n²).
- Yaddaş mürəkkəbliyi, vaxt və yaddaş kompromisi, çətin məsələlər, P və NP.
## terms
Mürəkkəblik (complexity) :: alqoritmə lazım olan vaxtın və ya yaddaşın giriş ölçüsü ilə necə artdığının ölçüsü.
Böyük O işarəsi (Big O notation) :: böyük girişlərdə alqoritmin resurslarının artım sürətinin yuxarı sərhədini göstərən işarə.
Giriş ölçüsü (input size) :: alqoritmin emal etdiyi verilənlərin həcmi, adətən n ilə işarə olunur.
Ən pis hal (worst case) :: alqoritmin ən çox əməliyyat yerinə yetirdiyi giriş.
Loqarifmik vaxt (logarithmic time) :: hər addımın məsələni sabit dəfə kiçiltdiyi O(log n) mürəkkəbliyi.
Yaddaş mürəkkəbliyi (space complexity) :: giriş artdıqca alqoritmə nə qədər əlavə yaddaş lazım olduğunun ölçüsü.
## definitions
Vaxt mürəkkəbliyi :: alqoritmin yerinə yetirdiyi elementar əməliyyatların sayının giriş ölçüsü n-dən asılı olaraq necə artdığını göstərən, adətən ən sürətli artan toplananı saxlamaq və sabit vuruqları atmaqla Böyük O işarəsi ilə yazılan xarakteristika.
## steps
1. n-in nə olduğunu — giriş ölçüsünü müəyyən et.
2. Ən çox təkrarlanan elementar əməliyyatı tap.
3. İç-içə dövrlər daxil olmaqla dövrlərin neçə dəfə icra olunduğunu say.
4. Ardıcıl hissələrin dəyərini topla, iç-içə hissələr üçün vur.
5. Ən sürətli artan toplananı saxla və sabitləri at.
6. Nəticəni Böyük O ilə yaz və alternativlərlə müqayisə et.
## examples
- Massivdən *a[5]*-i götürmək — **O(1)**.
- 1 000 000 adlıq çeşidlənmiş siyahıda ikili axtarış — **O(log n)**, təxminən 20 addım.
- Siyahıda maksimumu tapmaq — **O(n)**.
- Siyahının birləşdirmə ilə çeşidlənməsi — **O(n log n)**.
- İki iç-içə dövrlə hər cüt şagirdin ad gününün üst-üstə düşməsini yoxlamaq — **O(n²)**.
## applications
Mürəkkəbliyi anlamaq proqramçılara böyük verilənlərlə sürətlə işləyən proqramlar yazmağa kömək edir: axtarış sistemləri, naviqasiya tətbiqləri, bank sistemləri və sosial şəbəkələr səmərəli alqoritmlərdən asılıdır. Proqramlaşdırma olimpiadalarında və müsahibələrdə mürəkkəbliyin təhlili əsas bacarıqdır — düzgün, lakin yavaş həll çox vaxt keçmir. Bu, həm də güclü şifrələməni sındırmaq kimi bəzi məsələlərin praktik olaraq niyə mümkün olmadığını izah edir və internetdə məlumatların təhlükəsizliyini təmin edir.
## formulas
$$ 3n² + 5n + 2 → O(n²) || ən böyük toplananı saxla, sabitləri at
$$ O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!) || artım sırası
$$ bir dövr = O(n); iç-içə dövrlər = O(n²); yarıya bölmə = O(log n) || kodun təhlili
$$ log₂ 1 000 000 ≈ 20 || ikili axtarışın addımları
$$ n = 10⁶: n² = 10¹², n log n ≈ 2 × 10⁷ || çeşidləmə alqoritmləri niyə vacibdir
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Böyük O: iş vaxtının artması; n artdıqca; sabitlər atılır. Sürətli: O(1) sabit; O(log n) ikili axtarış; O(n) xətti axtarış. Orta: O(n log n); birləşdirmə ilə çeşidləmə; orta halda sürətli çeşidləmə. Yavaş: O(n kvadrat); qabarcıq çeşidləməsi; iç-içə dövrlər. Çox yavaş: O(2 üstü n); O(n faktorial); tam yoxlama. Yaddaş: yaddaş mürəkkəbliyi; vaxt və yaddaş kompromisi; heş-cədvəllər." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Alqoritmlərin mürəkkəbliyi</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Böyük O</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">vaxtın artması</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">n artdıqca</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">sabitlər atılır</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Sürətli</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">O(1) sabit</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">O(log n) ikili</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">O(n) xətti</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Orta</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">O(n log n)</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">birləşdirmə ilə</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">sürətli (orta hal)</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Yavaş</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">O(n²)</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">qabarcıq üsulu</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">iç-içə dövrlər</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Çox yavaş</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">O(2ⁿ)</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">O(n!)</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">tam yoxlama</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Yaddaş</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">yaddaş mürəkkəbliyi</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">vaxt ↔ yaddaş</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">heş-cədvəllər</text></svg><figcaption>Böyük O işarəsi alqoritmin iş vaxtının və ya yaddaşının giriş verilənlərinin ölçüsü ilə necə artdığını təsvir edir; O(log n) və ya O(n log n) alqoritmləri yaxşı miqyaslanır, O(n²), O(2ⁿ) və O(n!) isə tez çox yavaş olur.</figcaption></figure>
## mistakes
- O(2n) və O(n)-in fərqli siniflər olduğunu düşünmək; sabitlər atılır, buna görə hər ikisi O(n)-dir.
- İkili axtarışı çeşidlənməmiş siyahıya tətbiq etmək; o, yalnız çeşidlənmiş verilənlərlə işləyir.
- Sürətli kompüterin alqoritm seçimini əhəmiyyətsiz etdiyini düşünmək; böyük n-lərdə artım sürəti həlledicidir.
- İki dövrün həmişə O(n²) verdiyini düşünmək; ardıcıl iki dövr O(n)-dir, yalnız iç-içə dövrlər O(n²) verir.
- Mürəkkəbliyi göstərərkən ən yaxşı və ən pis halı qarışdırmaq.
## memorize
- Böyük O = böyük n-lərdə artım sürəti.
- İkili axtarış O(log n); xətti O(n).
- Birləşdirmə ilə O(n log n); qabarcıq O(n²).
- İç-içə dövrlər vurulur; ardıcıl bloklar toplanır.
- Eksponensial O(2ⁿ) böyük n-lərdə praktik deyil.
## connections
Bu dərs **Axtarış və çeşidləmə alqoritmləri**, **Python: sətirlər və siyahılar**, **Python: lüğətlər və fayllar** və **Bul məntiqi** mövzularına əsaslanır.
## advanced
**Alqoritmlərdə loqarifmlər.** Loqarifm “1 alınana qədər n-i neçə dəfə yarıya bölmək olar?” sualına cavab verir — n = 1 024 üçün cavab 10-dur, çünki 2¹⁰ = 1 024. Buna görə ikili axtarış kimi məsələni yarıya bölən və ya balanslaşdırılmış ağaclar quran alqoritmlərdə loqarifmik vuruqlar olur. Böyük O-da loqarifmin əsası əhəmiyyətli deyil, çünki müxtəlif əsaslı loqarifmlər yalnız sabit vuruqla fərqlənir.

**Amortizasiya olunmuş mürəkkəblik.** Bəzi əməliyyatlar adətən sürətli, lakin bəzən yavaşdır. Python siyahısının sonuna element əlavə etmək orta halda O(1)-dir, baxmayaraq ki, bəzən siyahını daha böyük yaddaş blokuna köçürmək lazım gəlir və bu, O(n) vaxt aparır. Çoxlu əməliyyata bölündükdə bir əməliyyatın orta dəyəri sabit qalır — buna **amortizasiya olunmuş** mürəkkəblik deyilir.
## summary
Alqoritmin səmərəliliyi giriş ölçüsü n artdıqca elementar əməliyyatların sayının və ona lazım olan yaddaşın necə artması ilə ölçülür. Böyük O işarəsi bu artımı böyük n-lərdə təsvir edir, yalnız ən sürətli artan toplananı saxlayır və sabitləri atır və adətən ən pis hala aiddir. Sürətlidən yavaşa doğru əsas siniflər bunlardır: O(1), O(log n), O(n), O(n log n), O(n²), O(2ⁿ) və O(n!). Bir dövr O(n), iç-içə dövrlər O(n²), məsələni yarıya bölən dövr isə O(log n)-dir. Çeşidlənmiş verilənlər tələb edən ikili axtarış xətti axtarışın O(n)-inə qarşı O(log n)-dir, birləşdirmə ilə çeşidləmə isə qabarcıq üsulunun O(n²)-inə qarşı O(n log n)-dir. Yaddaş mürəkkəbliyi yaddaş istifadəsini ölçür, çox vaxt vaxt və yaddaş arasında kompromis olur, bəzi məsələlər üçün isə P və NP sualının göstərdiyi kimi sürətli alqoritm məlum deyil.
## revision
- Səmərəliliyi niyə ölçürük.
- Böyük O işarəsi.
- Əsas mürəkkəblik sinifləri.
- Kodun təhlili.
- Axtarış və çeşidləmənin müqayisəsi.
- Yaddaş mürəkkəbliyi və çətin məsələlər.
## practice
Böyük O-ya qədər sadələşdir: *4n³ + 10n² + 7* :: **O(n³)**
Hər biri n dəfə icra olunan iki iç-içə dövrün mürəkkəbliyi nədir? :: **O(n²)**
1 000 000 çeşidlənmiş element üçün ikili axtarışa təxminən neçə addım lazımdır? :: **Təxminən 20.**
Hansı çeşidləmə həmişə O(n log n)-də işləyir: qabarcıq, yoxsa birləşdirmə ilə? :: **Birləşdirmə ilə.**
## mcq
Massivin elementinə indeks üzrə müraciət… | O(n) | *O(1) | O(log n) | O(n²) || Sabit vaxt.
İkili axtarışın mürəkkəbliyi… | O(n) | *O(log n) | O(n²) | O(1) || Məsələni yarıya bölmək.
5n² + 3n + 100-ün mürəkkəbliyi… | O(5n²) | *O(n²) | O(n) | O(100) || Sabitləri at.
Qabarcıq çeşidləməsi ən pis halda… | O(n log n) | *O(n²) | O(n) | O(log n) || Sadə çeşidləmə.
## written
Kodun mürəkkəbliyini müəyyən et və izah et: *for i in range(n): for j in range(n): print(i, j)* :: **Xarici dövr n dəfə icra olunur və onun hər iterasiyası üçün daxili dövr də n dəfə icra olunur, buna görə print n × n = n² dəfə çağırılır. İçəridəki iş sabitdir, buna görə mürəkkəblik O(n²)-dir.**
İkili axtarışın böyük siyahılar üçün xətti axtarışdan niyə xeyli sürətli olduğunu və onun şərtini izah et. :: **Xətti axtarış elementləri bir-bir yoxlayır, buna görə ən pis halda ona n müqayisə lazımdır — O(n). İkili axtarış axtarılan qiyməti orta elementlə müqayisə edir və hər dəfə siyahının yarısını atır, buna görə ona yalnız təxminən log₂ n müqayisə lazımdır — O(log n); milyon element üçün bu, milyon əvəzinə təxminən 20-dir. Onun şərti siyahının çeşidlənmiş olmasıdır.**
## assessment
Mürəkkəbliyin təhlilində n adətən nə deməkdir? | proqramçıların sayı | *giriş ölçüsü | prosessorun sürəti | kod sətirlərinin sayı || Əsaslar.
Hansı sinif ən sürətli artır? | O(n²) | *O(2ⁿ) | O(n log n) | O(n) || Artım sırası.
n-in hər dəfə yarıya bölündüyü dövrün mürəkkəbliyi… | O(n) | *O(log n) | O(n²) | O(1) || Kodun təhlili.
Müqayisəyə əsaslanan ən yaxşı universal çeşidləmənin mürəkkəbliyi… | O(n²) | *O(n log n) | O(n) | O(log n) || Çeşidləmə.
Python lüğəti elementi orta halda … tapır. | O(n)-də | *O(1)-də | O(n²)-də | O(log n)-də || Heş-cədvəllər.
Yoxlanması asan olan məsələlərin həllinin də asan olub-olmadığını soruşan məşhur açıq sual hansıdır? | dayanma problemi | *P və NP | Fermanın böyük teoremi | dörd rəng problemi || Çətin məsələlər.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 11-ci sinif.
- Tomas Kormen və b. — “Alqoritmlər: qurulma və təhlil”, 4-cü nəşr (MIT Press, 2022).
- Khan Academy — asimptotik işarələr (khanacademy.org).
