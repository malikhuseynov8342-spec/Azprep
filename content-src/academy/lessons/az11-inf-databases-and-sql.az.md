@title Verilənlər bazası və SQL
@level 11-ci sinif · İnformatika · İnformatika və süni intellekt
## intro
İnternet mağazaya daxil olanda, elektron gündəlikdə qiymətlərinə baxanda və ya bilet sifariş edəndə haradasa bir proqram **verilənlər bazasına** sorğu göndərir — və bu sorğu demək olar ki, həmişə **SQL** (Structured Query Language, strukturlaşdırılmış sorğu dili) ilə yazılır. SQL 1970-ci illərdə Edqar Koddun relyasiya modeli əsasında yaradılıb və beynəlxalq standarta çevrilib; bu gün ondan MySQL, PostgreSQL, SQLite, Oracle, Microsoft SQL Server və minlərlə tətbiq istifadə edir. 9-cu sinifdə cədvəllərin, yazıların və sorğuların nə olduğunu öyrənmisən. Bu dərsdə daha irəli gedəcəksən: relyasiya verilənlər bazalarının quruluşunu təkrarlayacaq, şərtlər və çeşidləmə ilə SELECT sorğuları yazacaq, aqreqat funksiyalardan və qruplaşdırmadan istifadə edəcək, bir neçə cədvəli birləşdirəcək, INSERT, UPDATE və DELETE ilə verilənləri dəyişəcək və verilənlər bazalarının verilənləri necə düzgün və təhlükəsiz saxladığını öyrənəcəksən.
## objectives
- Relyasiya verilənlər bazasının quruluşunu təsvir etmək: cədvəllər, yazılar, sahələr və açarlar.
- WHERE, ORDER BY və məntiqi operatorlarla SELECT sorğuları yazmaq.
- Aqreqat funksiyalardan GROUP BY və HAVING ilə istifadə etmək.
- Birinci və xarici açarlar üzrə JOIN ilə cədvəlləri birləşdirmək.
- Verilənləri əlavə etmək, dəyişmək və silmək, bütövlük məhdudiyyətlərini və SQL inyeksiyasını izah etmək.
## explanation
**1. Relyasiya verilənlər bazaları.** **Relyasiya verilənlər bazası** verilənləri **cədvəllərdə** (relyasiyalarda) saxlayır. Hər **sətir** bir obyekt — bir şagird, bir kitab haqqında **yazıdır**, hər **sütun** isə *ad* və ya *doğum ili* kimi bir növ verilənli **sahədir**. Hər cədvəlin **birinci açarı** var — qiyməti hər yazı üçün unikal olan sahə, məsələn, şagirdin nömrəsi. Cədvəllər **xarici açarlarla** əlaqələndirilir: bir cədvəlin digər cədvəlin birinci açarına istinad edən sahəsi. Məsələn, *students* cədvəlində *classes* cədvəlindəki *id*-yə istinad edən *classid* sahəsi var. **Verilənlər bazasını idarəetmə sistemi (VBİS)** verilənləri saxlayır, yoxlayır və sorğuları icra edir. Verilənlərin əlaqəli cədvəllərə bölünməsi eyni məlumatın təkrarlanmasının qarşısını alır və onun düzgünlüyünü qorumağı asanlaşdırır.

**2. SELECT sorğuları.** **SELECT** operatoru verilənləri çıxarır: `SELECT name, grade FROM students;` bütün şagirdlərin adlarını və siniflərini, `SELECT * FROM students;` isə bütün sahələri qaytarır. **WHERE** yazıları süzgəcdən keçirir: `SELECT name FROM students WHERE grade = 11;`. Şərtlərdə `=, <>, <, >, <=, >=` müqayisə operatorlarından və **AND**, **OR**, **NOT** məntiqi operatorlarından istifadə olunur: `WHERE grade = 11 AND mark >= 90`. **LIKE** nümunə üzrə axtarır: `WHERE name LIKE 'A%'` A ilə başlayan adları tapır; **BETWEEN** və **IN** intervalları və siyahıları yoxlayır. **ORDER BY** nəticəni çeşidləyir: `ORDER BY mark DESC` böyükdən kiçiyə, `ASC` kiçikdən böyüyə. **LIMIT** yalnız müəyyən sayda sətir qaytarır, məsələn, ən yaxşı üçlüyü.

**3. Aqreqat funksiyalar və qruplaşdırma.** **Aqreqat funksiyalar** çoxlu yazıdan bir qiymət hesablayır: **COUNT** yazıları sayır, **SUM** qiymətləri toplayır, **AVG** ortanı tapır, **MIN** və **MAX** ən kiçiyi və ən böyüyü tapır. `SELECT COUNT(*) FROM students WHERE grade = 11;` on birinci sinif şagirdlərinin sayını, `SELECT AVG(mark) FROM results;` isə orta balı verir. **GROUP BY** yazıları qruplara bölür və funksiyanı hər qrupa tətbiq edir: `SELECT grade, AVG(mark) FROM students GROUP BY grade;` hər sinif üçün orta balı verir. **HAVING** qruplaşdırmadan sonra qrupları, WHERE isə qruplaşdırmadan əvvəl yazıları süzgəcdən keçirir: `... GROUP BY grade HAVING AVG(mark) > 80;` yalnız orta balı yüksək olan sinifləri göstərir.

**4. Cədvəllərin birləşdirilməsi.** Verilənlər bir neçə cədvəldə saxlandığından sorğular çox vaxt onları **birləşdirməli** olur. **JOIN** əlaqəli sahələrin qiymətləri üst-üstə düşən iki cədvəlin sətirlərini birləşdirir: `SELECT students.name, classes.teacher FROM students JOIN classes ON students.classid = classes.id;` hər şagirdi sinif rəhbəri ilə göstərir. **INNER JOIN** də adlanan bu növ yalnız hər iki cədvəldə cütü olan sətirləri qaytarır. **LEFT JOIN** sağ cədvəldə uyğunluq olmasa belə sol cədvəlin bütün sətirlərini qaytarır, çatışmayan qiymətləri **NULL** ilə doldurur. Cədvəllərdə eyni adlı sahələr olduqda qarışıqlığın qarşısını almaq üçün sahə cədvəlin adı ilə yazılır: `students.name`. Birləşdirmələr eyni verilənləri iki dəfə saxlamadan mürəkkəb suallara cavab verməyə imkan verir.

**5. Verilənlərin dəyişdirilməsi.** SQL verilənlər bazasının məzmununu dəyişə də bilər. **INSERT** yeni yazı əlavə edir: `INSERT INTO students (name, grade) VALUES ('Aysel', 11);`. **UPDATE** mövcud yazıları dəyişir: `UPDATE students SET grade = 12 WHERE id = 5;`. **DELETE** yazıları silir: `DELETE FROM students WHERE id = 5;`. Çox diqqətli ol: **WHERE olmadan** UPDATE və ya DELETE cədvəlin **bütün** sətirlərini dəyişir və ya silir. Yeni cədvəllər **CREATE TABLE** ilə yaradılır, burada hər sahənin adı və **verilən tipi** — `INTEGER`, `TEXT`, `REAL`, `DATE` göstərilir, məsələn, `CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT NOT NULL, year INTEGER);`. Quruluşu təyin edən əmrlər bəzən DDL, verilənlərlə işləyən əmrlər isə DML adlanır.

**6. Bütövlük və təhlükəsizlik.** Verilənlər bazaları verilənlərin düzgünlüyünü **məhdudiyyətlərlə** qoruyur: **PRIMARY KEY** (unikal identifikator), **NOT NULL** (qiymət mütləqdir), **UNIQUE** (təkrar yoxdur) və **FOREIGN KEY** (istinad mövcud yazını göstərməlidir). **Tranzaksiyalar** bir neçə əməliyyatı elə birləşdirir ki, ya hamısı yerinə yetirilir, ya da heç biri — məsələn, pul bir hesabdan çıxılmalı və digərinə birlikdə əlavə edilməlidir. Saytlara ən geniş yayılmış hücumlardan biri **SQL inyeksiyasıdır**: təcavüzkar sorğunun mənasını dəyişmək üçün forma sahəsinə SQL kodu daxil edir. Müdafiə — sorğuları heç vaxt istifadəçi girişi ilə sətirləri birləşdirərək qurmamaq, **parametrli sorğulardan** istifadə etmək, girişi yoxlamaq, proqramlara yalnız lazımi hüquqları vermək və müntəzəm **ehtiyat nüsxələr** çıxarmaqdır.
## concepts
- Relyasiya verilənlər bazası: cədvəllər, yazılar (sətirlər), sahələr (sütunlar), birinci və xarici açarlar.
- SELECT … FROM … WHERE … ORDER BY …; AND, OR, NOT, LIKE, BETWEEN, IN operatorları.
- COUNT, SUM, AVG, MIN, MAX aqreqat funksiyaları; GROUP BY və HAVING.
- JOIN … ON cədvəlləri uyğun açarlar üzrə birləşdirir; INNER və LEFT JOIN.
- INSERT, UPDATE, DELETE; verilən tipləri ilə CREATE TABLE; WHERE-in olmamasının təhlükəsi.
- Məhdudiyyətlər, tranzaksiyalar, SQL inyeksiyası və parametrli sorğular.
## terms
SQL (SQL) :: strukturlaşdırılmış sorğu dili, relyasiya verilənlər bazaları ilə işləmək üçün standart dil.
Birinci açar (primary key) :: qiyməti cədvəldəki hər yazını birmənalı müəyyən edən sahə.
Xarici açar (foreign key) :: bir cədvəlin digər cədvəlin birinci açarına istinad edən sahəsi.
Sorğu (query) :: verilənləri almaq və ya dəyişmək üçün verilənlər bazasına müraciət.
Aqreqat funksiya (aggregate function) :: yazılar toplusundan bir qiymət hesablayan funksiya, məsələn, COUNT və ya AVG.
SQL inyeksiyası (SQL injection) :: zərərli SQL kodunun istifadəçi girişi vasitəsilə sorğuya daxil edildiyi hücum.
## definitions
Relyasiya verilənlər bazası :: verilənlərin bir-biri ilə birinci və xarici açarlarla əlaqələndirilmiş, sətir və sütunlardan ibarət cədvəllərdə təşkil olunduğu və SQL-də yazılmış sorğuları emal edən verilənlər bazasını idarəetmə sistemi tərəfindən idarə edilən verilənlər bazası.
## steps
1. Lazımi verilənlərin hansı cədvəllərdə olduğunu müəyyən et.
2. SELECT-dən sonra göstəriləcək sahələri seç.
3. Cədvəllə FROM, bir neçə cədvəl lazımdırsa, JOIN … ON yaz.
4. Yazıları süzgəcdən keçirmək üçün WHERE şərtləri əlavə et.
5. Cəmlər və ya ortalar lazımdırsa, GROUP BY və aqreqat funksiyalar əlavə et.
6. ORDER BY ilə çeşidlə, lazım olsa məhdudlaşdır və nəticəni yoxla.
## examples
- `SELECT name FROM students WHERE grade = 11 ORDER BY name;`
- `SELECT COUNT(*) FROM books WHERE year < 2000;`
- `SELECT grade, MAX(mark) FROM students GROUP BY grade;`
- `SELECT s.name, c.teacher FROM students s JOIN classes c ON s.classid = c.id;`
- `UPDATE students SET grade = 12 WHERE id = 7;`
## applications
SQL İT-də ən çox tələb olunan bacarıqlardan biridir: ondan proqramçılar, verilən analitikləri, alimlər və menecerlər istifadə edir. Elektron gündəliklər, onlayn bankçılıq, aviabilet sifarişi, tibbi qeydlər, sosial şəbəkələr və elektron hökumət portalları kimi dövlət xidmətləri verilənlər bazalarından asılıdır. SQL bilmək məktəb layihələri üçün verilənləri təhlil etməyə, universitet kurslarını keçməyə və proqram təminatının hazırlanması və ya verilənlər elmi sahəsində karyeraya başlamağa kömək edir.
## formulas
$$ SELECT sahələr FROM cədvəl WHERE şərt ORDER BY sahə || əsas sorğu
$$ SELECT sahə, AVG(x) FROM cədvəl GROUP BY sahə HAVING şərt || qruplaşdırma
$$ FROM A JOIN B ON A.key = B.key || cədvəllərin birləşdirilməsi
$$ INSERT INTO … VALUES …; UPDATE … SET … WHERE …; DELETE FROM … WHERE … || verilənlərin dəyişdirilməsi
$$ WHERE sətirləri, HAVING qrupları süzgəcdən keçirir || WHERE və HAVING
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Cədvəllər: sətirlər yazılardır; sütunlar sahələrdir; birinci açar. Seçmə: SELECT from; WHERE şərti; ORDER BY. Aqreqatlar: COUNT, SUM, AVG; MIN, MAX; GROUP BY. Birləşdirmə: xarici açar; JOIN on; cədvəllərin birləşdirilməsi. Verilənlərin dəyişdirilməsi: INSERT INTO; UPDATE set; DELETE FROM. Təhlükəsizlik: məhdudiyyətlər; tranzaksiyalar; parametrli sorğular." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Verilənlər bazası və SQL</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Cədvəllər</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sətirlər = yazılar</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sütunlar = sahələr</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">birinci açar</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">SELECT</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">SELECT … FROM</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">WHERE şərti</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">ORDER BY</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Aqreqatlar</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">COUNT, SUM, AVG</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">MIN, MAX</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">GROUP BY</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">JOIN</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">xarici açar</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">JOIN … ON</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">cədvəlləri birləşdir</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Dəyişdirmə</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">INSERT INTO</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">UPDATE … SET</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">DELETE FROM</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Təhlükəsizlik</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">məhdudiyyətlər</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">tranzaksiyalar</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">parametrli sorğular</text></svg><figcaption>Relyasiya verilənlər bazası verilənləri əlaqəli cədvəllərdə saxlayır, SQL isə verilənləri düzgün və təhlükəsiz saxlamaqla onları seçmək, qruplaşdırmaq, birləşdirmək, əlavə etmək, yeniləmək və silmək üçün istifadə olunan dildir.</figcaption></figure>
## mistakes
- Bir şagirdi silmək lazım olanda `DELETE FROM students;` yazmaq → **həmişə WHERE əlavə et, məsələn, `WHERE id = 5`.**
- Aqreqat funksiya ilə WHERE işlətmək → **HAVING işlət: `HAVING AVG(mark) > 80`.**
- Mətn qiymətlərinin ətrafında dırnaqları unutmaq → **`WHERE name = 'Aysel'` yaz.**
- Cədvəlləri ON olmadan birləşdirmək → **uyğun açarları göstər: `ON students.classid = classes.id`.**
- Sorğunu istifadəçi girişini sətrə əlavə etməklə qurmaq → **SQL inyeksiyasının qarşısını almaq üçün parametrli sorğulardan istifadə et.**
## memorize
- SELECT … FROM … WHERE … ORDER BY.
- GROUP BY ilə COUNT, SUM, AVG, MIN, MAX.
- JOIN … ON cədvəlləri açarlar üzrə birləşdirir.
- INSERT, UPDATE, DELETE — həmişə WHERE-i yoxla.
- Parametrli sorğular SQL inyeksiyasından qoruyur.
## connections
Bu dərs **Verilənlər bazası: cədvəllər və sorğular**, **Elektron cədvəllər: funksiyalar və diaqramlar**, **Python: lüğətlər və fayllar** və **Kibertəhlükəsizliyin əsasları** mövzularına əsaslanır.
## advanced
**Normallaşdırma.** Verilənlər bazası layihəçiləri verilənlərin təkrarlanmasının və səhvlərin qarşısını almaq üçün **normal formalar** adlanan qaydalara əməl edirlər. Məsələn, cədvəl müəllimin telefonunu hər şagirdlə birlikdə saxlayırsa, nömrənin dəyişməsi çoxlu sətrin yenilənməsini tələb edir, bir səhv isə verilənləri ziddiyyətli edir. Müəllimlərin ayrıca cədvələ köçürülməsi və açarla əlaqələndirilməsi bu problemi həll edir. Normallaşdırma verilənlər bazalarını daha etibarlı edir, baxmayaraq ki, bəzən böyük sistemlər sürət naminə təkrarların bir hissəsini şüurlu şəkildə saxlayır.

**İndekslər və NoSQL.** **İndeks** kitabın göstəricisinə bənzəyir: o, VBİS-ə bütün cədvəli oxumadan yazıları tez tapmağa imkan verir, O(n) axtarışını təxminən O(log n)-ə çevirir, lakin əlavə yaddaş tutur və əlavə etməni yavaşladır. Sosial şəbəkələrdəki paylaşımlar kimi çox böyük və ya çevik verilənlər üçün bəzi şirkətlər cədvəllər əvəzinə sənədləri və ya “açar — qiymət” cütlərini saxlayan və miqyaslanma naminə relyasiya bazalarının təminatlarının bir hissəsindən imtina edən **NoSQL** bazalarından istifadə edir.
## summary
Relyasiya verilənlər bazası verilənləri birinci və xarici açarlarla əlaqələndirilmiş və VBİS tərəfindən idarə olunan yazı və sahələrdən ibarət cədvəllərdə saxlayır. SQL onunla işləmək üçün standart dildir. SELECT verilənləri çıxarır, WHERE yazıları müqayisə və məntiqi operatorlarla süzgəcdən keçirir, ORDER BY isə nəticəni çeşidləyir. COUNT, SUM və AVG kimi aqreqat funksiyalar qiymətləri hesablayır, GROUP BY onları qruplara tətbiq edir, HAVING isə qrupları süzgəcdən keçirir. JOIN … ON əlaqəli cədvəlləri uyğun açarlar üzrə birləşdirir. INSERT, UPDATE və DELETE verilənləri dəyişir, WHERE olmadan UPDATE və ya DELETE isə bütün sətirlərə təsir edir. Məhdudiyyətlər və tranzaksiyalar verilənlərin düzgünlüyünü qoruyur, parametrli sorğular, girişin yoxlanması, məhdud hüquqlar və ehtiyat nüsxələr isə verilənlər bazalarını SQL inyeksiyası kimi hücumlardan müdafiə edir.
## revision
- Relyasiya verilənlər bazaları.
- SELECT sorğuları.
- Aqreqat funksiyalar və qruplaşdırma.
- Cədvəllərin birləşdirilməsi.
- Verilənlərin dəyişdirilməsi.
- Bütövlük və təhlükəsizlik.
## practice
10-cu sinifdəki bütün şagirdlərin adlarını göstərən sorğu yaz. :: **`SELECT name FROM students WHERE grade = 10;`**
*books* cədvəlindəki bütün kitabları sayan sorğu yaz. :: **`SELECT COUNT(*) FROM books;`**
WHERE HAVING-dən nə ilə fərqlənir? :: **WHERE qruplaşdırmadan əvvəl ayrı-ayrı yazıları, HAVING isə GROUP BY-dan sonra qrupları süzgəcdən keçirir.**
id-si 3 olan şagirdin qiymətini 95-ə dəyişən sorğu yaz. :: **`UPDATE students SET mark = 95 WHERE id = 3;`**
## mcq
Hansı operator cədvəldən verilənləri çıxarır? | INSERT | *SELECT | UPDATE | DELETE || Sorğular.
Hər yazını birmənalı müəyyən edən sahə… | xarici açardır | *birinci açardır | indeksdir | aqreqatdır || Açarlar.
Hansı funksiya orta qiyməti tapır? | SUM | *AVG | COUNT | MAX || Aqreqatlar.
WHERE olmadan `DELETE FROM students;`-dən sonra nə baş verir? | heç nə | *bütün yazılar silinir | yalnız birinci yazı silinir | cədvəl çeşidlənir || Verilənlərin dəyişdirilməsi.
## written
Verilənlərin niyə adətən bir böyük cədvəldə deyil, bir neçə əlaqəli cədvəldə saxlandığını izah et. :: **Bütün verilənlər bir cədvəldə saxlansaydı, eyni məlumat — məsələn, sinif rəhbərinin adı və telefonu hər şagirdlə təkrarlanardı. Bu, yer israf edir və səhvlərə səbəb olur: telefon dəyişərsə, çoxlu sətri yeniləmək lazım gəlir, birinin buraxılması isə verilənləri ziddiyyətli edir. Ayrı cədvəllərdə hər fakt bir dəfə saxlanılır, cədvəllər isə birinci və xarici açarlarla əlaqələndirilir, beləliklə, JOIN lazım olanda onları birləşdirə bilər.**
Yalnız orta balı 80-dən yüksək olan siniflər üçün hər sinfin orta balını böyükdən kiçiyə çeşidlənmiş şəkildə göstərən sorğu yaz və hər hissəni izah et. :: **`SELECT grade, AVG(mark) FROM students GROUP BY grade HAVING AVG(mark) > 80 ORDER BY AVG(mark) DESC;` SELECT sinfi və orta balı seçir, FROM cədvəli adlandırır, GROUP BY hər sinif üçün qrup yaradır, HAVING yalnız ortası 80-dən yüksək olan qrupları saxlayır, ORDER BY … DESC isə nəticəni ən böyük ortadan ən kiçiyə çeşidləyir.**
## assessment
Relyasiya verilənlər bazasında cədvəlin sətri … adlanır. | sahə | *yazı | açar | sorğu || Quruluş.
Hansı operator “M” ilə başlayan adları tapır? | IN | *LIKE | BETWEEN | HAVING || Şərtlər.
`ORDER BY mark DESC` … çeşidləyir. | kiçikdən böyüyə | *böyükdən kiçiyə | əlifba sırası ilə | təsadüfi || Çeşidləmə.
Hansı açar söz iki cədvəlin sətirlərini uyğun açarlar üzrə birləşdirir? | GROUP BY | *JOIN | UNION | LIMIT || Birləşdirmə.
Hansı məhdudiyyət sahənin həmişə qiyməti olmalı olduğunu bildirir? | UNIQUE | *NOT NULL | FOREIGN KEY | DEFAULT || Məhdudiyyətlər.
SQL inyeksiyasından ən yaxşı müdafiə… | daha uzun parollar | *parametrli sorğular | daha böyük cədvəllər | daha sürətli serverlər || Təhlükəsizlik.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 11-ci sinif.
- SQLite — SQL As Understood By SQLite (sqlite.org).
- OWASP Foundation — SQL Injection Prevention Cheat Sheet (owasp.org).
