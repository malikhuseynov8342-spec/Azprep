@title Obyektyönümlü proqramlaşdırmanın əsasları
@level 11-ci sinif · İnformatika · İnformatika və süni intellekt
## intro
Təsəvvür et ki, məktəbi idarə etmək üçün proqram yazırsan. Orada yüzlərlə şagird var, hər birinin adı, sinfi və qiymətləri; fənləri olan müəllimlər; cədvəli olan siniflər. Bütün bunları ayrı siyahılarda və funksiyalarda saxlasan, proqram tez dolaşıq olur. **Obyektyönümlü proqramlaşdırma (OYP)** verilənləri və onlar üzərindəki hərəkətləri **obyektlərdə** birləşdirərək bu problemi həll edir — real dünyada şagirdin adının *olduğu* və ev tapşırığını *edə bildiyi* kimi. Müasir dillərin əksəriyyəti — Python, Java, C++, C#, JavaScript OYP-ni dəstəkləyir və oyunlar, bank sistemləri, mobil tətbiqlər kimi böyük proqramlar belə qurulur. Bu dərsdə obyektlərin nə olduğunu, siniflərin və obyektlərin necə yaradıldığını, atributların, metodların və *self*-in nə demək olduğunu və OYP-nin əsas ideyalarını: inkapsulyasiyanı, varisliyi, polimorfizmi və abstraksiyanı öyrənəcəksən.
## objectives
- Prosedur və obyektyönümlü proqramlaşdırma arasındakı fərqi izah etmək.
- Python-da sinif təyin etmək və ondan obyektlər yaratmaq.
- Atributlardan, metodlardan, konstruktordan və self-dən istifadə etmək.
- İnkapsulyasiyanı və varisliyi nümunələrlə izah etmək.
- Polimorfizmi və abstraksiyanı və OYP-nin üstünlüklərini izah etmək.
## explanation
**1. Prosedurlardan obyektlərə.** **Prosedur proqramlaşdırmasında** proqram ayrı verilənlərlə işləyən addımlar və funksiyalar ardıcıllığıdır. **Obyektyönümlü proqramlaşdırmada** proqram qarşılıqlı əlaqədə olan **obyektlər** toplusudur. Obyekt **verilənləri** — öz **atributlarını** (xassələrini), məsələn, şagirdin adını və sinfini, və **davranışı** — öz **metodlarını** (funksiyalarını), məsələn, *salamlaşmaq* və ya *qiymət əlavə etmək* birləşdirir. OYP real dünyanı təbii şəkildə modelləşdirir: maşının rəngi və sürəti var, o, sürətlənə və əyləc edə bilər. Python-da, əslində, hər şey obyektdir: sətrin `"baku".upper()` kimi metodları, siyahının isə `append()` metodu var. OYP böyük proqramları daha anlaşıqlı, təkrar istifadəyə və dəyişməyə daha rahat edir.

**2. Siniflər və obyektlər.** **Sinif** müəyyən tipli obyektlərin hansı atributlara və metodlara malik olacağını təsvir edən **çertyoj** və ya şablondur. **Obyekt** sinfin konkret **nüsxəsidir**. Bir sinifdən çoxlu obyekt yaratmaq olar, bir memarlıq layihəsi ilə çoxlu ev tikmək olduğu kimi. Python-da sinif `class` açar sözü ilə təyin edilir: `class Student:`, ardınca abzasla metodlar gəlir. Obyekt sinfi funksiya kimi çağırmaqla yaradılır: `s1 = Student("Aysel", 11)` və `s2 = Student("Murad", 10)`. Hər obyektin atributlarının öz qiymətləri var: `s1.name` “Aysel”, `s2.name` isə “Murad”-dır. Razılaşmaya görə sinif adları böyük hərflə başlayır.

**3. Atributlar, metodlar və self.** Xüsusi `__init__` metodu **konstruktordur**: obyekt yaradılanda avtomatik işləyir və onun ilkin atributlarını təyin edir: `def __init__(self, name, grade):`, sonra `self.name = name` və `self.grade = grade`. Hər metodun ilk parametri olan **self** **obyektin özünü** — metodun çağırıldığı konkret şagirdi bildirir. Metod sinfin daxilində təyin edilir: `def greet(self): return "Hi, I am " + self.name`. O, nöqtə ilə çağırılır: `s1.greet()` *“Hi, I am Aysel”* qaytarır; Python `s1`-i avtomatik olaraq self kimi ötürür. Atributları oxumaq və dəyişmək olar: `s1.grade = 12`.

**4. İnkapsulyasiya.** **İnkapsulyasiya** obyektin verilənlərinin və onlarla işləyən metodların birlikdə saxlanılması və daxili detalların xaricdən **gizlədilməsi** deməkdir. Proqramın digər hissələri verilənləri yalnız dəyişikliklərin düzgünlüyünü yoxlaya bilən obyekt metodları vasitəsilə dəyişməlidir. Məsələn, `BankAccount` sinfi balansı `self._balance` atributunda saxlayır və `deposit(amount)` və `withdraw(amount)` metodlarını təqdim edir; məbləğ balansdan çoxdursa, *withdraw* imtina edir. Python-da bir alt xətlə başlayan ad “daxilidir, xaricdən istifadə etmə” deməkdir, iki alt xətt isə ada müraciəti çətinləşdirir. İnkapsulyasiya verilənləri səhvlərdən qoruyur və proqramın qalan hissəsini pozmadan sinfin daxili quruluşunu dəyişməyə imkan verir.

**5. Varislik.** **Varislik** yeni sinfə (**törəmə** sinfə və ya altsinfə) mövcud sinfin (**valideyn** sinfin və ya supersinfin) atributlarını və metodlarını almağa və onların bir hissəsini əlavə etməyə və ya dəyişməyə imkan verir. O, **“...dır”** münasibətini ifadə edir: müəllim insandır. Python-da: `class Teacher(Person):`. Törəmə sinif valideynin konstruktorunu `super().__init__(name)` ilə çağıra və `self.subject` kimi öz atributunu əlavə edə bilər. Törəmə sinif valideyndəki ilə eyni adlı metod təyin edirsə, onu **yenidən təyin edir**. Varislik kodun təkrarlanmasının qarşısını alır: ümumi xüsusiyyətlər valideyn sinifdə bir dəfə yazılır və hər törəmə sinif onları alır.

**6. Polimorfizm və abstraksiya.** **Polimorfizm** (“çoxformalılıq”) müxtəlif siniflərin obyektlərinin **eyni metod çağırışına** öz qaydasında cavab verə bilməsi deməkdir. `Circle` və `Rectangle` siniflərinin hər ikisinin `area()` metodu varsa, proqram fiqurlar siyahısından keçərək hər biri üçün dəqiq tipini bilmədən `shape.area()` çağıra bilər; hər obyekt öz sahəsini hesablayır. **Abstraksiya** obyektin yalnız əsas xüsusiyyətlərini göstərmək və mürəkkəb detalları gizlətmək deməkdir: maşın sürmək üçün mühərrikin içəridən necə işlədiyini bilmədən sükandan və pedallardan istifadə edirsən. İnkapsulyasiya və varisliklə birlikdə bunlar çox vaxt **OYP-nin dörd sütunu** adlanır. Onlar kodu təkrar istifadə oluna bilən, test etmək və müşayiət etmək rahat olan və böyük layihələrdə komanda işi üçün uyğun edir.
## concepts
- OYP verilənləri (atributları) və davranışı (metodları) obyektlərdə birləşdirir.
- Sinif çertyojdur; obyekt sinfin nüsxəsidir.
- `__init__` konstruktordur; self cari obyektdir; metodlar nöqtə ilə çağırılır.
- İnkapsulyasiya: verilənləri gizlət, onları metodlarla dəyiş.
- Varislik: törəmə sinif valideyn sinfi təkrar istifadə edir və genişləndirir (“...dır”).
- Polimorfizm: eyni metod adı, fərqli davranış; abstraksiya: mürəkkəbliyi gizlətmək.
## terms
Obyekt (object) :: verilənləri (atributları) və davranışı (metodları) birləşdirən proqram vahidi.
Sinif (class) :: müəyyən tipli obyektlərin atributlarını və metodlarını təyin edən çertyoj.
Nüsxə (instance) :: sinifdən yaradılmış konkret obyekt.
Atribut (attribute) :: obyektə məxsus olan və onun verilənlərini saxlayan dəyişən.
Metod (method) :: sinfin daxilində təyin edilən və onun obyektlərinin davranışını təsvir edən funksiya.
Konstruktor (constructor) :: obyekt yaradılanda işləyən və onun ilkin vəziyyətini təyin edən xüsusi metod; Python-da bu, `__init__`-dir.
## definitions
Obyektyönümlü proqramlaşdırma :: proqramın obyektlərdən — verilənləri və onlarla işləyən metodları birləşdirən siniflərin nüsxələrindən qurulduğu və inkapsulyasiya, varislik, polimorfizm və abstraksiya prinsiplərinə əsaslanan proqramlaşdırma paradiqması.
## steps
1. Məsələdəki “əşyaları” (isimləri) tap — onlar siniflər olacaq.
2. Onların xassələrini sadala — onlar atributlar olacaq.
3. Onların hərəkətlərini sadala — onlar metodlar olacaq.
4. Atributları təyin edən konstruktoru olan sinif yaz.
5. Obyektlər yarat və onların metodlarını çağır.
6. “...dır” münasibətləri üçün varislikdən, ortaq metod adları üçün polimorfizmdən istifadə et.
## examples
- *brand*, *speed* atributları və *accelerate()*, *brake()* metodları olan `class Car:`.
- `c = Car("Toyota")` — obyektin (nüsxənin) yaradılması.
- `c.accelerate(20)` — metodun nöqtə ilə çağırılması.
- `class ElectricCar(Car):` — varislik; *battery* əlavə edir və *refuel()*-i yenidən təyin edir.
- `for s in shapes: print(s.area())` — müxtəlif fiqurlarla polimorfizm.
## applications
OYP ilə demək olar ki, bütün böyük proqram təminatı qurulur: video oyunlar (hər personaj, silah və səviyyə obyektdir), bank və məktəb idarəetmə sistemləri, qrafik interfeyslər (düymələr və pəncərələr obyektdir), mobil tətbiqlər və veb-freymvorklar. OYP-ni anlamaq universitetdə informatika kursları, böyük layihələri olan proqramlaşdırma olimpiadaları və proqram təminatının hazırlanması sahəsində iş üçün vacibdir.
## formulas
$$ sinif = çertyoj; obyekt = nüsxə || siniflər və obyektlər
$$ obyekt = atributlar (verilənlər) + metodlar (davranış) || obyektin tərkibi
$$ obj = ClassName(arguments) → konstruktor işləyir || obyektin yaradılması
$$ class Child(Parent) + super() → valideynin təkrar istifadəsi || varislik
$$ inkapsulyasiya + varislik + polimorfizm + abstraksiya || OYP-nin dörd sütunu
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Obyektlər: verilənlər üstəgəl davranış; atributlar; metodlar. Sinif: çertyoj; obyektlər nüsxələrdir; class Student. Konstruktor: init konstruktordur; self bu obyektdir; s.greet(). İnkapsulyasiya: verilənləri gizlət; metodlar vasitəsilə müraciət; alt xətt balance. Varislik: class Teacher(Person); kodun təkrar istifadəsi; super(). Polimorfizm: eyni metod adı; fərqli davranış; fiqurların area() metodu." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Obyektyönümlü proqramlaşdırma</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Obyektlər</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">verilənlər + davranış</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">atributlar</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">metodlar</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Sinif</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">çertyoj</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">obyektlər = nüsxələr</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">class Student</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Konstruktor</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">__init__</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">self = bu obyekt</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">s.greet()</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">İnkapsulyasiya</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">verilənləri gizlət</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">metodlarla müraciət</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">self._balance</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Varislik</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Teacher(Person)</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">kodun təkrar istifadəsi</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">super()</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Polimorfizm</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">eyni metod adı</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">fərqli davranış</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">fiqurların area()</text></svg><figcaption>Obyektyönümlü proqramlaşdırma proqramları siniflərdən yaradılan obyektlərdən qurur və dörd əsas ideyaya əsaslanır: inkapsulyasiya, varislik, polimorfizm və abstraksiya.</figcaption></figure>
## mistakes
- Metodun ilk parametri kimi `self`-i unutmaq → **`def greet(self):` yaz**.
- `__init__` daxilində `name = name` yazmaq → **qiymətin obyektdə saxlanması üçün `self.name = name` işlət.**
- Sinfi obyektlə qarışdırmaq → **sinif plandır, obyekt konkret nüsxədir.**
- “...dır” münasibəti olmayan yerdə varislikdən istifadə etmək → **maşın mühərrik deyil; maşının mühərriki var.**
- Obyektin daxili verilənlərini hər yerdən birbaşa dəyişmək → **verilənləri yoxlayan metodlardan istifadə et (inkapsulyasiya).**
## memorize
- Sinif = çertyoj; obyekt = nüsxə.
- Atributlar = verilənlər; metodlar = davranış.
- `__init__` konstruktordur; self = bu obyekt.
- Varislik: `class Child(Parent):`.
- Dörd sütun: inkapsulyasiya, varislik, polimorfizm, abstraksiya.
## connections
Bu dərs **Funksiyalar**, **Python: lüğətlər və fayllar**, **Python: sətirlər və siyahılar** və **Dəyişənlər və verilənlərin tipləri** mövzularına əsaslanır.
## advanced
**Kompozisiya və varislik.** “...dır” münasibətlərindən başqa, obyektlərin çox vaxt **“...ı var”** münasibətləri olur: maşının mühərriki *var*, məktəbin sinifləri *var*. Bu, **kompozisiya** ilə modelləşdirilir — bir obyekt digər obyektləri atribut kimi saxlayır: `self.engine = Engine()`. Bir çox proqramçı kompozisiyanı dərin varislik zəncirlərindən üstün tutur, çünki o, daha çevikdir və dəyişmək daha asandır.

**Xüsusi metodlar.** Python sinifləri daxili əməliyyatlarla işləmək üçün iki alt xətli xüsusi metodlar təyin edə bilər: `__str__` obyektin necə çap edildiyini təyin edir, `__len__` `len(obj)` çağırışını mümkün edir, `__add__` isə öz obyektlərin üçün `+`-un nə demək olduğunu təyin edir. Məsələn, `__add__` olan `Vector` sinfi `v1 + v2` yazmağa imkan verir. Buna **operatorların yüklənməsi** deyilir və bu, polimorfizmin daha bir formasıdır.
## summary
Obyektyönümlü proqramlaşdırma proqramı verilənləri — atributları və davranışı — metodları birləşdirən obyektlər ətrafında təşkil edir. Sinif çertyojdur, obyektlər isə ondan yaradılan nüsxələrdir; Python-da sinif class açar sözü ilə təyin edilir, obyektlər sinfi çağırmaqla yaradılır, `__init__` konstruktoru isə onların ilkin atributlarını təyin edir. self parametri obyektin özünü bildirir, metodlar isə nöqtə ilə çağırılır. İnkapsulyasiya verilənləri və metodları birlikdə saxlayır və daxili detalları gizlədir ki, verilənlər yalnız metodlarla dəyişdirilsin. Varislik törəmə sinfə “...dır” münasibətində valideyn sinfi təkrar istifadə etməyə və genişləndirməyə, polimorfizm müxtəlif obyektlərə eyni metod çağırışına öz qaydasında cavab verməyə imkan verir, abstraksiya isə mürəkkəbliyi gizlədir. Bu dörd sütun böyük proqramları təkrar istifadə oluna bilən və müşayiət etmək rahat olan edir.
## revision
- Prosedurlardan obyektlərə.
- Siniflər və obyektlər.
- Atributlar, metodlar və self.
- İnkapsulyasiya.
- Varislik.
- Polimorfizm və abstraksiya.
## practice
Sinif obyektdən nə ilə fərqlənir? :: **Sinif atributları və metodları təsvir edən çertyojdur; obyekt ondan yaradılmış konkret nüsxədir.**
Python-da hansı metod konstruktordur? :: **`__init__`**
“Ali and Nino” adlı *Book* sinfinin obyektini yarat. :: **`b = Book("Ali and Nino")`**
*Dog* sinfinin *Animal* sinfindən varis aldığını necə göstərmək olar? :: **`class Dog(Animal):`**
## mcq
Obyektləri təsvir edən çertyoj … adlanır. | metod | *sinif | atribut | modul || Siniflər.
Python-da self … bildirir. | sinfi | *cari obyekti | valideyn sinfi | modulu || Self.
Obyektin verilənlərini gizlətmək və onları yalnız metodlarla dəyişmək… | varislikdir | *inkapsulyasiyadır | polimorfizmdir | rekursiyadır || İnkapsulyasiya.
Dairə və kvadrat üçün `area()` çağırıb fərqli hesablamalar almaq… | inkapsulyasiyadır | *polimorfizmdir | varislikdir | iterasiyadır || Polimorfizm.
## written
Məktəb proqramı üçün *Student* sinfini təsvir et: üç atribut və iki metod adlandır və obyektin necə yaradıldığını izah et. :: **Məsələn, Student sinfinin name, grade və marks (siyahı) atributları və qiyməti siyahıya əlavə edən add mark(mark) və orta balı qaytaran average() metodları ola bilər. `__init__(self, name, grade)` konstruktoru adı və sinfi təyin edir və boş qiymətlər siyahısı yaradır. Obyekt sinfi çağırmaqla yaradılır: s = Student("Leyla", 11).**
Varisliyin kodun təkrarlanmasının qarşısını necə aldığını nümunə ilə izah et. :: **Proqramda Teacher və Pupil sinifləri varsa, hər ikisinə ad, doğum tarixi və yaşı göstərən metod lazımdır. Bunları iki dəfə yazmaq əvəzinə həmin atributlar və metodlarla Person valideyn sinfi yaradırıq və class Teacher(Person) və class Pupil(Person) yazırıq. Törəmə siniflər Person-dan hər şeyi avtomatik alır və yalnız öz xüsusiyyətlərini, məsələn, Teacher üçün subject və Pupil üçün grade əlavə edir.**
## assessment
Sinifdən yaradılmış konkret obyekt … adlanır. | atribut | *nüsxə | konstruktor | parametr || Obyektlər.
Obyektin verilənləri onun … saxlanılır. | metodlarında | *atributlarında | siniflərində | dövrlərində || Atributlar.
Hansı sətir *Car* sinfinin obyektini yaradır? | class Car: | *c = Car("BMW") | def Car(self): | import Car || Obyektlərin yaradılması.
`super().__init__(name)` törəmə sinifdə … üçün işlədilir. | valideyni silmək | *valideynin konstruktorunu çağırmaq | dövr yaratmaq | modul idxal etmək || Varislik.
Hansı münasibət varislik üçün uyğundur? | maşın və onun təkəri | *pişik və heyvan | məktəb və onun şagirdləri | kitab və onun səhifələri || Varislik.
Hansı OYP-nin dörd sütunundan biri DEYİL? | inkapsulyasiya | *kompilyasiya | polimorfizm | abstraksiya || Sütunlar.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 11-ci sinif.
- Python Software Foundation — Python dərsliyi: siniflər (docs.python.org).
- Allen B. Dauni — “Think Python”, 2-ci nəşr, siniflər və obyektlər haqqında fəsillər (greenteapress.com).
