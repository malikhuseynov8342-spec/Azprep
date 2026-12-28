@title Verilənlər bazası: cədvəllər və sorğular
@level 9-cu sinif · İnformatika · Verilənlər və proqramlaşdırma
## intro
Elektron məktəb gündəliyinə daxil olanda, Bakıdan Gəncəyə qatar bileti alanda və ya Milli Kitabxananın kataloqunda kitab axtaranda ekranın arxasında **verilənlər bazası** işləyir. O, milyonlarla verilən vahidini nizamlı şəkildə saxlayır və lazım olanları saniyənin bir hissəsində tapır. Bu dərsdə verilənlər bazalarının cədvəllərdən, yazılardan və sahələrdən necə qurulduğunu, hər yazıya niyə açar lazım olduğunu, cədvəllərin necə əlaqələndirildiyini və SQL dilində **sorğularla** bazadan məlumatı necə soruşmağı öyrənəcəksən.
## objectives
- Verilənlər bazasının və verilənlər bazasını idarəetmə sisteminin (VBİS) nə olduğunu izah etmək.
- Cədvəlləri, yazıları, sahələri və verilənlərin tiplərini təsvir etmək.
- Birinci və xarici açarları və cədvəllərin əlaqəsini izah etmək.
- SELECT, FROM, WHERE və ORDER BY ilə sadə SQL sorğuları yazmaq.
- Verilənlər bazasını elektron cədvəllə müqayisə etmək və tətbiqlərini təsvir etmək.
## explanation
**1. Verilənlər bazası nədir?** **Verilənlər bazası** asan axtarılsın, yenilənsin və təhlil edilsin deyə saxlanılan əlaqəli verilənlərin nizamlı toplusudur. Onu **verilənlər bazasını idarəetmə sistemi (VBİS)** — MySQL, PostgreSQL, Microsoft Access, SQLite və ya Oracle kimi proqram idarə edir. VBİS verilənləri kimin görə və ya dəyişə biləcəyini müəyyən edir, onların uyğunluğunu qoruyur və çoxlu istifadəçinin eyni vaxtda işləməsinə imkan verir. Bazaların çoxu **relyasiyalıdır**: verilənlər **cədvəllərdə** saxlanılır.

**2. Cədvəllər, yazılar və sahələr.** **Cədvəl** bir növ obyekt haqqında verilənləri saxlayır — məsələn, *Students* (şagirdlər). Hər **sətir** **yazıdır** (bir şagird); hər **sütun** **sahədir** (*Name*, *Class* və ya *BirthDate* kimi bir xassə). Hər sahənin **verilən tipi** var: mətn, tam ədəd, kəsr ədəd, tarix, məntiqi (bəli/xeyr). Düzgün tip səhvlərin qarşısını alır — qiymət sahəsi «beş» sözünü qəbul etməməlidir.

**3. Birinci açar.** Hər cədvələ **birinci açar** lazımdır — qiyməti hər yazı üçün **unikal** olan və heç vaxt boş olmayan sahə, məsələn *StudentID*. Adlar yaxşı açar deyil, çünki iki şagirdin eyni adı ola bilər. Açar VBİS-ə yazını dərhal tapmağa imkan verir və **təkrar** yazıların qarşısını alır.

**4. Cədvəllər arasında əlaqələr.** Bir nəhəng cədvəl əvəzinə məlumatı təkrarlamamaq üçün verilənlər bir neçə cədvələ bölünür. *Marks* (qiymətlər) cədvəlinin *StudentID*, *Subject* və *Mark* sahələri ola bilər. Burada *StudentID* **xarici açardır** — o, *Students* cədvəlinin birinci açarına istinad edir. Bir şagirdin çoxlu qiyməti var — bu, **«birin çoxa»** əlaqəsidir. Belə bölgü yerə qənaət edir və səhvlərin qarşısını alır: şagirdin sinfi dəyişəndə o, yalnız bir yerdə yenilənir.

**5. SQL-də sorğular.** **Sorğu** verilənlər bazasına verilən sualdır. Relyasiyalı bazalar **SQL** (strukturlaşdırılmış sorğu dili) işlədir. Əsas forma: `SELECT sahələr FROM cədvəl WHERE şərt;`. Məsələn, `SELECT Name, Class FROM Students WHERE Class = '9A';` 9A sinfinin şagirdlərinin adlarını çıxarır. `SELECT *` bütün sahələri seçir. Şərtlərdə `=, <, >, <=, >=, <>`, həmçinin `AND` və `OR` işlənir. `LIKE 'A%'` A ilə başlayan qiymətləri tapır.

**6. Çeşidləmə, sayma və verilənlərin dəyişdirilməsi.** `ORDER BY Mark DESC` nəticəni böyükdən kiçiyə çeşidləyir (`ASC` — artan). `COUNT(*)`, `AVG(Mark)` və `MAX(Mark)` funksiyaları verilənləri ümumiləşdirir: `SELECT AVG(Mark) FROM Marks WHERE Subject = 'Maths';`. Digər əmrlər verilənləri dəyişir: `INSERT` yazı əlavə edir, `UPDATE` onları dəyişir, `DELETE` isə silir. VBİS nəticələri verilən daxil etmək üçün **formalar** və çap üçün **hesabatlar** şəklində də göstərə bilər.
## concepts
- Verilənlər bazası = nizamlı əlaqəli verilənlər; VBİS idarə edir.
- Cədvəl: yazı = sətir, sahə = sütun; verilənlərin tipləri.
- Birinci açar: unikal, boş olmayan.
- Xarici açar cədvəlləri bağlayır; «birin çoxa».
- SQL: SELECT … FROM … WHERE … ORDER BY.
- COUNT, AVG, MAX; INSERT, UPDATE, DELETE.
## terms
Verilənlər bazası (database) :: əlaqəli verilənlərin nizamlı toplusu.
VBİS (DBMS) :: verilənlər bazası yaradan və idarə edən proqram.
Yazı (record) :: bir obyekti təsvir edən cədvəlin bir sətri.
Sahə (field) :: bir xassəni təsvir edən cədvəlin bir sütunu.
Birinci açar (primary key) :: hər yazı üçün unikal qiyməti olan sahə.
Sorğu (query) :: bazada verilənləri tapmaq, çeşidləmək və ya dəyişmək üçün müraciət.
## definitions
Verilənlər bazası: cədvəllər və sorğular :: VBİS-in idarə etdiyi əlaqəli verilənlərin nizamlı topluları; onlarda verilənlər müəyyən tipli yazılardan (sətirlər) və sahələrdən (sütunlar) ibarət cədvəllərdə saxlanılır, hər yazı unikal birinci açarla müəyyən edilir, cədvəllər «birin çoxa» kimi əlaqələrdə xarici açarlarla bağlanır, məlumat isə SELECT, FROM, WHERE, ORDER BY, INSERT, UPDATE və DELETE əmrləri ilə SQL-də yazılmış sorğularla əldə edilir və dəyişdirilir.
## steps
1. Hansı obyektləri saxladığını müəyyən et (şagirdlər, kitablar, sifarişlər).
2. Hər obyekt üçün sahələri və verilən tipləri olan cədvəl yarat.
3. Hər cədvəl üçün birinci açar seç.
4. Cədvəlləri xarici açarlarla bağla.
5. Tipləri və təkrarları yoxlayaraq yazıları daxil et.
6. Verilənləri tapmaq, çeşidləmək və ümumiləşdirmək üçün sorğular yaz.
## examples
- `SELECT * FROM Books WHERE Author = 'Nizami';`
- `SELECT Name FROM Students ORDER BY Name ASC;`
- `SELECT COUNT(*) FROM Students WHERE Class = '9B';`
- `SELECT Name, Mark FROM Results WHERE Mark >= 90;`
- `UPDATE Students SET Class = '10A' WHERE StudentID = 17;`
## applications
Verilənlər bazaları məktəb gündəliklərində, bank hesablarında, onlayn mağazalarda, aviabilet və qatar biletlərinin sifarişində, xəstəxanaların pasiyent qeydlərində, sosial şəbəkələrdə və e-gov.az kimi dövlət elektron xidmətlərində işləyir; SQL bilən verilənlər bazası mütəxəssislərinə və analitiklərə tələbat böyükdür.
## formulas
$$ SELECT sahələr FROM cədvəl WHERE şərt ORDER BY sahə; || əsas sorğu
$$ bir şagird → çoxlu qiymət || «birin çoxa» əlaqəsi
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Verilənlər bazası: nizamlanmış verilənlər; VBİS idarə edir; məktəb, bank, mağaza. Cədvəl: yazı sətirdir; sahə sütundur; verilənlərin tipləri. Birinci açar: unikal identifikator; təkrarsız; StudentID. Əlaqələr: xarici açar; birin çoxa; cədvəlləri bağlayır. Sorğular: SELECT sahələr; FROM cədvəl; WHERE şərt. Çeşidləmə və nəticələr: ORDER BY; ASC və ya DESC; hesabatlar və formalar." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Verilənlər bazası: cədvəllər və sorğular</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Verilənlər bazası</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">nizamlı verilənlər</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">VBİS</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">məktəb, bank</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Cədvəl</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">yazı = sətir</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sahə = sütun</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">verilənlərin tipləri</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Birinci açar</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">unikal ID</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">təkrarsız</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">StudentID</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Əlaqələr</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">xarici açar</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">birin çoxa</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">cədvəlləri bağlayır</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Sorğular</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">SELECT sahələr</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">FROM cədvəl</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">WHERE şərt</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Nəticələr</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ORDER BY</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ASC / DESC</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">hesabat, forma</text></svg><figcaption>Verilənlər bazası verilənləri yazılardan və sahələrdən ibarət əlaqəli cədvəllərdə saxlayır, hər yazı birinci açarla müəyyən edilir, sorğular isə lazım olan verilənləri dəqiq tapır.</figcaption></figure>
## mistakes
- Adı birinci açar kimi işlətmək (adlar təkrarlanır).
- Yazını (sətir) sahə (sütun) ilə qarışdırmaq.
- SQL-də mətn qiymətlərinin ətrafında dırnaqları unutmaq.
- Eyni məlumatı çoxlu cədvəldə saxlamaq.
- DELETE-i WHERE olmadan icra etmək — bütün yazılar silinir.
## memorize
- Sətir = yazı, sütun = sahə.
- Birinci açar — unikal.
- Xarici açar — əlaqə.
- SELECT, FROM, WHERE, ORDER BY.
- DESC = böyükdən kiçiyə.
## connections
Dərs **Elektron cədvəllər: funksiyalar və diaqramlar**, **Dəyişənlər və verilənlərin tipləri**, **Siyahılar və dövrlər** və **Kompüter şəbəkələrinin əsasları** mövzularına əsaslanır.
## advanced
**JOIN.** İki cədvəlin verilənlərini birləşdirmək olar: `SELECT Students.Name, Marks.Mark FROM Students JOIN Marks ON Students.StudentID = Marks.StudentID;`

**Verilənlərin qorunması.** Şəxsi verilənləri olan bazalar parollar, giriş hüquqları, şifrələmə və ehtiyat nüsxələrlə qorunmalıdır; şəxsi verilənlər haqqında qanunlar təşkilatların insanlar haqqında məlumatı necə saxlaya və istifadə edə biləcəyini tənzimləyir.
## summary
Verilənlər bazası girişi idarə edən, verilənlərin uyğunluğunu qoruyan və çoxlu istifadəçinin eyni vaxtda işləməsinə imkan verən VBİS-in idarə etdiyi əlaqəli verilənlərin nizamlı toplusudur. Relyasiyalı bazada verilənlər cədvəllərdə saxlanılır: hər sətir yazı, hər sütun isə müəyyən tipli sahədir. Birinci açar hər yazıya unikal və boş olmayan identifikator verir, xarici açarlar isə cədvəlləri «birin çoxa» kimi əlaqələrlə bağlayır və bu, məlumatın təkrarlanmasının qarşısını alır. SQL-də yazılan sorğular verilənləri SELECT, FROM və WHERE ilə əldə edir, ORDER BY ilə çeşidləyir və COUNT və AVG kimi funksiyalarla ümumiləşdirir, INSERT, UPDATE və DELETE isə verilənləri dəyişir. Verilənlər bazaları məktəb gündəliklərində, banklarda, onlayn mağazalarda və sifariş sistemlərində işləyir.
## revision
- Verilənlər bazası nədir?
- Cədvəllər, yazılar və sahələr.
- Birinci açar.
- Cədvəllər arasında əlaqələr.
- SQL-də sorğular.
- Çeşidləmə, sayma və dəyişdirmə.
## practice
Kitablar cədvəlində bir sətir necə adlanır? :: **Yazı.**
Birinci açar kimi StudentID niyə Name-dən yaxşıdır? :: **O, unikaldır; adlar təkrarlana bilər.**
9A sinfinin şagirdlərinin bütün sahələrini göstərən sorğu yaz. :: **`SELECT * FROM Students WHERE Class = '9A';`**
ORDER BY Mark DESC nə edir? :: **Nəticələri ən yüksək qiymətdən ən aşağıya doğru çeşidləyir.**
## mcq
Verilənlər bazası cədvəlinin sütunu … | yazıdır | *sahədir | açardır | sorğudur || Sahələr.
Hər yazı üçün unikal qiyməti olan sahə … | xarici açardır | *birinci açardır | sorğudur | hesabatdır || Açarlar.
Hansı SQL sözü şərti təyin edir? | SELECT | *WHERE | FROM | ORDER || WHERE.
Verilənlər bazasını idarə edən proqram … | brauzerdir | *VBİS-dir | kompilyatordur | elektron cədvəldir || VBİS.
## written
Məktəb kitabxanası üçün iki cədvəl layihələndir: sahələri, hər birinin birinci açarını göstər və əlaqəni izah et. :: **Books(BookID — birinci açar, Title, Author, Year); Loans(LoanID — birinci açar, BookID — xarici açar, StudentID, Date). Bir kitabın çoxlu verilişi ola bilər — «birin çoxa».**
Qiyməti 80-dən yuxarı olan şagirdlərin adlarını və qiymətlərini ən yüksəkdən başlayaraq göstərən sorğu yaz. :: **`SELECT Name, Mark FROM Results WHERE Mark > 80 ORDER BY Mark DESC;`**
## assessment
Relyasiyalı bazalara sorğu dili … | HTML | *SQL | Python | CSS || SQL.
«Bir alıcı — çoxlu sifariş» … əlaqəsidir | birin birə | *birin çoxa | çoxun heç nəyə | heç bir || Əlaqələr.
Xarici açar … | həmişə addır | *başqa cədvəlin birinci açarına istinad edir | verilənləri çeşidləyir | yazıları silir || Açarlar.
`SELECT COUNT(*) FROM Students;` … qaytarır | bütün adları | *şagirdlərin sayını | birinci şagirdi | səhvi || COUNT.
Hansı əmr yeni yazı əlavə edir? | SELECT | *INSERT | DELETE | ORDER BY || Əmrlər.
Məntiqi sahə … saxlayır | uzun mətnləri | *bəli və ya xeyr qiymətlərini | şəkilləri | yalnız tarixləri || Verilən tipləri.
## sources
- W3Schools — SQL Tutorial (w3schools.com).
- Khan Academy — Intro to SQL: querying and managing data (khanacademy.org).
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 9-cu sinif.
