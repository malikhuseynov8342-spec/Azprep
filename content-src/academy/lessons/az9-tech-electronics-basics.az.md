@title Elektronikanın əsasları
@level 9-cu sinif · Texnologiya · Layihələndirmə və istehsal
## intro
Otaq qaralanda özü yanan gecə lampası, hava isinəndə işə düşən ventilyator, divara çatmamış dayanan robot — bunların hamısı sadə **elektron sistemlərdir**. Onlar dünya haqqında məlumatı **sensorlar** vasitəsilə alır, emal edir və işıq diodları, zummerlər və mühərriklər kimi **çıxış qurğuları** vasitəsilə hərəkət edirlər. Bu dərsdə əsas elektron komponentləri öyrənəcək, Om qanunu ilə işıq diodu üçün rezistoru hesablamağı, elektrik sxemlərini oxumağı öyrənəcək və Arduino kimi mikrokontrollerlərin dövrələri necə proqramlaşdırılan etdiyini başa düşəcəksən.
## objectives
- Şərti işarələrlə sadə elektrik sxemləri çəkmək və oxumaq.
- Gərginlik, cərəyan şiddəti və müqaviməti hesablamaq üçün Om qanunundan istifadə etmək.
- Rezistorların, diodların, işıq diodlarının, açarların və sensorların rolunu izah etmək.
- Elektron sistemi giriş, emal və çıxış kimi təsvir etmək.
- Dövrələri maket lövhəsində təhlükəsiz yığmaq və mikrokontrollerin işini təsvir etmək.
## explanation
**1. Dövrələr və sxemlər.** Elektrik **dövrəsi** cərəyanın axdığı **qapalı konturdur**: **qida mənbəyi** (batareya və ya qida bloku), **naqillər** və açar kimi **komponentlər** və **yük** (lampa, işıq diodu, mühərrik). Kontur qırılarsa, cərəyan dayanır. Mühəndislər şərti işarələrlə **elektrik sxemləri** çəkirlər: element və ya batareya, rezistor (düzbucaqlı), işıq diodu (xəttli və oxlu üçbucaq), açar. **Maket lövhəsində** (breadboard) komponentlər lehimsiz birləşdirilir.

**2. Gərginlik, cərəyan, müqavimət.** **Gərginlik** (U, **voltla**) yükləri hərəkətə gətirən «təzyiqdir». **Cərəyan şiddəti** (I, **amperlə**, A; çox vaxt milliamperlə, mA) yük axınıdır. **Müqavimət** (R, **omla**, Om) cərəyana mane olur. **Om qanunu** onları əlaqələndirir: **U = I × R**, deməli, I = U / R və R = U / I. Nümunə: 450 Om-luq rezistora qoşulmuş 9 V batareya I = 9 / 450 = 0,02 A = 20 mA verir.

**3. Rezistorlar.** **Rezistor** cərəyanı məhdudlaşdırır və gərginliyi bölür. Onun nominalını **rəngli zolaqlar** (məsələn, qəhvəyi–qara–qırmızı = 1 kOm = 1000 Om) və ya yazı göstərir, onu **multimetrlə** ölçmək olar. **Dəyişən rezistor** (potensiometr) dəstəyi fırladanda müqavimətini dəyişir — səs və parlaqlıq tənzimləyicilərində işlədilir.

**4. Diodlar və işıq diodları.** **Diod** cərəyanı **yalnız bir istiqamətdə** buraxır. **İşıq diodu** (LED) cərəyan onun **anodundan** (+, uzun ayaq) **katoduna** (−, qısa ayaq, yastı kənar tərəfdə) axanda işıq verir. İşıq dioduna **ardıcıl rezistor** lazımdır, əks halda çox böyük cərəyan onu sıradan çıxarar. Hesablama: qida 5 V, diodun gərginliyi 2 V, lazımi cərəyan 20 mA → R = (5 − 2) / 0,02 = **150 Om**. İşıq diodları közərmə lampalarından xeyli az enerji sərf edir.

**5. Açarlar və sensorlar (girişlər).** **Açar** dövrəni açır və ya bağlayır; **düymə** yalnız basılı olanda işləyir. **Sensorlar** mühitdən asılı olaraq elektrik xassələrini dəyişir: **fotorezistorun** (LDR) parlaq işıqda müqaviməti az olur; **termistor** temperaturla müqavimətini dəyişir; digər sensorlar məsafəni, səsi və ya hərəkəti müəyyən edir. **Tranzistor** elektron açar kimi işləyir: sensor dövrəsindən gələn kiçik cərəyan mühərrik və ya zummer üçün daha böyük cərəyanı qoşa bilər.

**6. Sistemlər və mikrokontrollerlər.** İstənilən elektron sistemi **giriş → emal → çıxış** kimi təsvir etmək olar: *fotorezistor qaranlığı qeyd edir → dövrə səviyyəni müqayisə edir → işıq diodu yanır*. **Mikrokontroller** (məsələn, **Arduino** lövhəsi) kiçik kompüterdir: o, kontaktlarına gələn siqnalları oxuyur, sənin yazdığın **proqramı** icra edir və çıxışları idarə edir. Eyni lövhə yalnız kodu dəyişməklə müxtəlif tapşırıqları yerinə yetirə bilər. **Təhlükəsizlik:** yalnız **aşağı gərginliklə** (batareyalar, USB 5 V) işlə, heç vaxt 220 V şəbəkə ilə yox; batareyaları qısa qapama; qoşmazdan əvvəl qütbləri yoxla.
## concepts
- Dövrə = qapalı kontur: mənbə, naqillər, komponentlər, yük.
- U voltla, I amperlə, R omla.
- Om qanunu: U = I × R.
- Rezistorlar cərəyanı məhdudlaşdırır; rəng kodu; potensiometr.
- Diod və işıq diodu: bir istiqamət; işıq dioduna rezistor lazımdır.
- Giriş → emal → çıxış; sensorlar, tranzistor, mikrokontroller; yalnız aşağı gərginlik.
## terms
Dövrə (circuit) :: elektrik cərəyanının axdığı qapalı yol.
Rezistor (resistor) :: cərəyanı məhdudlaşdıran, omla ölçülən komponent.
İşıq diodu (LED) :: cərəyanı bir istiqamətdə keçirən, işıq saçan diod.
Sensor (sensor) :: işığa, istiliyə, səsə və ya hərəkətə reaksiya verən giriş komponenti.
Tranzistor (transistor) :: elektron açar və ya gücləndirici kimi işləyən komponent.
Mikrokontroller (microcontroller) :: dövrəni idarə edən kiçik proqramlaşdırılan kompüter.
## definitions
Elektronikanın əsasları :: elektron sistemlərin qurulmasının əsasları — şərti işarələrlə təsvir olunan qapalı dövrələr, Om qanunu U = I × R ilə əlaqəli gərginlik, cərəyan şiddəti və müqavimət kəmiyyətləri, rezistorlar, diodlar, işıq diodları, açarlar, sensorlar və tranzistorlar kimi komponentlər və sistemin giriş, emal və çıxış kimi təsviri; burada Arduino kimi proqramlaşdırılan mikrokontroller sensorları oxuyur və çıxışları idarə edir, iş isə təhlükəsiz aşağı gərginliklə aparılır.
## steps
1. Sistemin girişini, emalını və çıxışını müəyyən et.
2. Şərti işarələrlə sxemi çək.
3. Rezistorların nominallarını Om qanunu ilə hesabla.
4. Dövrəni aşağı gərginlikdə maket lövhəsində yığ.
5. İşıq diodlarının və batareyanın qütblərini yoxla; sonra qidanı qoş.
6. Multimetrlə yoxla və konstruksiyanı təkmilləşdir.
## examples
- Fənər: batareya + açar + işıq diodu + rezistor.
- Gecə lampası: fotorezistor → tranzistor → işıq diodu.
- Qızma siqnalizasiyası: termistor → mikrokontroller → zummer.
- 9 V və 20 mA-da qırmızı işıq diodu üçün R: (9 − 2) / 0,02 = 350 Om (390 Om götürülür).
- Arduino-da yanıb-sönmə: 13-cü kontakta qoşulmuş işıq diodu hər saniyə yanıb-sönür.
## applications
Elektronika telefonlarda, kompüterlərdə, avtomobillərdə, məişət texnikasında, tibbi cihazlarda, svetoforlarda, günəş elektrik stansiyalarında və robotlarda var; Azərbaycanda məktəb robototexnika dərnəkləri və yarışları ağıllı layihələr üçün mikrokontrollerlərdən, sensorlardan və mühərriklərdən istifadə edir.
## formulas
$$ U = I × R || Om qanunu
$$ R = (U qida − U diod) / I || işıq diodu üçün rezistor
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Dövrə: mənbə, naqillər, yük; qapalı kontur; şərti işarələr. Om qanunu: U bərabərdir I vurulsun R; volt, amper, om; R bərabərdir U bölünsün I. Rezistor: cərəyanı məhdudlaşdırır; rəngli zolaqlar; omla ölçülür. İşıq diodu və diod: cərəyan yalnız bir istiqamətdə; uzun ayaq müsbətdir; rezistor lazımdır. Açarlar və sensorlar: düymə; fotorezistor işığı hiss edir; termistor istiliyi hiss edir. Mikrokontroller: Arduino; giriş, emal, çıxış; proqramı sən yazırsan." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Elektronikanın əsasları</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Dövrə</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">mənbə, yük</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">qapalı kontur</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">işarələr</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Om qanunu</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">U = I × R</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">V, A, Om</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">R = U / I</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Rezistor</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">cərəyanı azaldır</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">rəngli zolaqlar</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">om</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">İşıq diodu</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">bir istiqamət</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">uzun ayaq +</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">rezistor lazım</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Sensorlar</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">düymə</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">fotorezistor</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">termistor</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Mikrokontroller</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Arduino</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">giriş → çıxış</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">proqram</text></svg><figcaption>Elektron dövrələr qida mənbəyini, komponentləri və yükü qapalı konturda birləşdirir; Om qanunu gərginliyi, cərəyanı və müqaviməti əlaqələndirir, mikrokontrollerlər isə proqramlaşdırılan idarəetmə əlavə edir.</figcaption></figure>
## mistakes
- İşıq diodunu rezistorsuz qoşmaq.
- İşıq diodunu tərsinə taxmaq (uzun ayaq + -ya getməlidir).
- Om qanununda mA-nı A-ya çevirməyi unutmaq (20 mA = 0,02 A).
- Dövrəni açıq qoyub heç nəyin işləmədiyinə təəccüblənmək.
- Şəbəkə gərginliyi ilə təcrübə aparmaq — həyat üçün təhlükəlidir.
## memorize
- U = I × R.
- Volt, amper, om.
- İşıq diodu: uzun ayaq +, həmişə rezistorla.
- Giriş → emal → çıxış.
- Yalnız aşağı gərginlik.
## connections
Dərs **Məişətdə elektrik dövrələri**, **Om qanunu**, **Ardıcıl və paralel birləşmə** və **Robototexnikaya giriş** mövzularına əsaslanır.
## advanced
**Rezistorların ardıcıl və paralel birləşməsi.** Ardıcıl birləşmədə müqavimətlər toplanır: R = R1 + R2. Paralel birləşmədə ümumi müqavimət kiçik olur: 1/R = 1/R1 + 1/R2. İki 100 Om-luq rezistor ardıcıl 200 Om, paralel 50 Om verir.

**Güc.** Elektrik gücü P = U × I (vatt). Rezistor ayırdığı gücə hesablanmalıdır, əks halda qızar.
## summary
Elektron sistemlər qida mənbəyini, naqilləri və komponentləri yüklə birləşdirən qapalı konturlardan — dövrələrdən qurulur və şərti işarəli sxemlərlə təsvir olunur. Voltla ölçülən gərginlik amperlə ölçülən cərəyanı omla ölçülən müqavimətdən keçirir, Om qanunu U = I × R isə onları əlaqələndirir. Rezistorlar cərəyanı məhdudlaşdırır, diodlar bir istiqamətdə keçirir, işıq diodları işıq verir, lakin həmişə R = (U qida − U diod) / I kimi hesablanan ardıcıl rezistor tələb edir. Açarlar və fotorezistor, termistor kimi sensorlar giriş siqnalları verir, tranzistorlar elektron açar kimi işləyir və istənilən sistemi giriş, emal və çıxış kimi təsvir etmək olar. Arduino kimi mikrokontrollerlər girişləri oxuyur və proqrama görə çıxışları idarə edir, bütün təcrübələr isə yalnız təhlükəsiz aşağı gərginliklə aparılmalıdır.
## revision
- Dövrələr və sxemlər.
- Gərginlik, cərəyan, müqavimət.
- Rezistorlar.
- Diodlar və işıq diodları.
- Açarlar və sensorlar.
- Sistemlər və mikrokontrollerlər.
## practice
6 V batareya 300 Om-luq rezistora qoşulub. Cərəyan şiddəti nə qədərdir? :: **I = 6 / 300 = 0,02 A = 20 mA.**
İşıq diodunun hansı ayağı müsbət qütbə qoşulur? :: **Uzun ayaq (anod).**
Avtomatik gecə lampasının girişini, emalını və çıxışını adlandır. :: **Giriş: fotorezistor qaranlığı qeyd edir; emal: tranzistor və ya mikrokontroller; çıxış: işıq diodu yanır.**
İşıq dioduna niyə rezistor lazımdır? :: **Cərəyanı məhdudlaşdırmaq üçün; çox böyük cərəyan onu sıradan çıxarar.**
## mcq
Müqavimət … ölçülür | voltla | *omla | amperlə | vattla || Vahidlər.
Om qanunu … | U = I + R | *U = I × R | U = I / R | U = R / I || Om qanunu.
Diod cərəyanı … buraxır | hər iki tərəfə | *yalnız bir istiqamətdə | yalnız gecə | yalnız paralel || Diod.
Fotorezistor … reaksiya verir | istiliyə | *işığa | səsə | təzyiqə || Sensorlar.
## written
5 V USB qidası ilə yaşıl işıq diodu (2 V, 15 mA) üçün rezistoru hesabla. Həllini göstər. :: **R = (5 − 2) / 0,015 = 200 Om.**
İstidə ventilyatoru qoşan sistemi giriş, emal və çıxış vasitəsilə təsvir et. :: **Giriş: termistor temperaturu ölçür; emal: mikrokontroller verilmiş qiymətlə müqayisə edir; çıxış: tranzistor ventilyatorun mühərrikini qoşur.**
## assessment
Cərəyan üçün tam yol … | açardır | *qapalı dövrədir | qısa ayaqdır | sensordur || Dövrələr.
20 mA … bərabərdir | 2 A-ya | *0,02 A-ya | 0,2 A-ya | 20 A-ya || Vahidlər.
Potensiometr … | sabit rezistordur | *dəyişən rezistordur | dioddur | batareyadır || Rezistorlar.
İşıq diodunun qısa ayağı … | anoddur | *katoddur | rezistordur | bazadır || İşıq diodu.
Tranzistor … kimi işləyə bilər | batareya | *elektron açar | işıq diodu | naqil || Tranzistor.
Arduino … | sensordur | *mikrokontroller lövhəsidir | batareyadır | rezistordur || Mikrokontroller.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Texnologiya dərsliyi, 9-cu sinif.
- Arduino — Getting Started guide (arduino.cc).
- Khan Academy — Circuits: Ohm’s law (khanacademy.org).
