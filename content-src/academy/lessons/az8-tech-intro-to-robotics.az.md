@title Robototexnikaya giriş
@level 8-ci sinif · Texnologiya · Mühəndisliyin əsasları
## intro
Robot-tozsoran otaqda gəzir, divara çatmamış dayanır, dönür və hərəkətini davam etdirir. Marsda Perseverance marsoxodu Yerdən milyonlarla kilometr uzaqda daşların üstündən keçir və nümunələr toplayır. Zavodlarda robot qolları avtomobil kuzovlarını istənilən insandan sürətli qaynaq edir. Bütün bu maşınların ideyası eynidir: onlar dünyanı **qavrayır**, nə edəcəklərinə **qərar verir** və **hərəkət edirlər**. *Robot* sözü ilk dəfə çex yazıçısı Karel Çapekin 1920-ci il pyesində meydana çıxıb. Bu dərsdə robotun nə olduğunu, onun əsas hissələrini — sensorları, kontrolleri, icra qurğularını, qidalanmanı və gövdəni, həmçinin sadə robotun necə proqramlaşdırıldığını öyrənəcəksən.
## objectives
- Robotu və «qavrama — qərar — hərəkət» dövrünü tərif etmək.
- Geniş yayılmış sensorları və onların nəyi ölçdüyünü adlandırmaq.
- Mikrokontrollerin rolunu izah etmək.
- Sabit cərəyan mühərriklərini, servomühərrikləri və addım mühərriklərini müqayisə etmək.
- Dövrlər və şərtlərlə sadə robot proqramını təsvir etmək.
## explanation
**1. Robot nədir?** **Robot** ətraf mühiti **qavraya**, məlumatı **emal edə** və müəyyən müstəqilliklə **hərəkət edə** — yerini dəyişə və ya nəyisə dəyişdirə bilən **proqramlaşdırıla bilən maşındır**. Yalnız düymə basılanda hərəkət edən oyuncaq tam robot deyil; maneələrə özü reaksiya verən maşın isə robotdur.

**2. Sensorlar — «hiss orqanları».** Sensorlar dünyanı ölçür və kontrollerə siqnal göndərir. **Ultrasəs məsafə sensoru** səs göndərir və əks-sədanı ölçür (yarasa kimi). **İşıq sensoru** parlaqlığı ölçür, qara xətt üzrə hərəkət üçün istifadə olunur. **Toxunma sensoru** basılmanı və ya toqquşmanı qeydə alır. **İnfraqırmızı sensor** əşyaları və ya istiliyi aşkar edir. **Giroskop və akselerometr** fırlanmanı və meyli (tarazlığı) ölçür.

**3. Kontroller — «beyin».** **Mikrokontroller** (məsələn, **Arduino** lövhəsindəki kimi bir çipdə yerləşən kiçik kompüter) sensorların verilənlərini oxuyur, proqramı icra edir və mühərriklərə əmrlər göndərir. Proqram kompüterdə — blok dilində və ya kodla (C++, Python) yazılır və kontrollerə yüklənir.

**4. İcra qurğuları — «əzələlər».** Onlar hərəkət yaradır. **Sabit cərəyan mühərriki** fasiləsiz fırlanır — təkərlər üçün istifadə olunur. **Servomühərrik** dəqiq bucağa (məsələn, 0–180°) dönür — robot qollarında, tutucularda və sükan idarəsində istifadə olunur. **Addım mühərriki** kiçik dəqiq addımlarla dönür — 3D printerlərdə istifadə olunur. Dişli çarxlar və təkərlər hərəkəti ötürür.

**5. Qidalanma və gövdə.** **Batareyalar** enerji verir; kontrollerə və mühərriklərə çox vaxt müxtəlif gərginlik lazımdır. **Şassi** (çərçivə) bütün hissələri saxlayır; təkərlər, tırtıllar və ya ayaqlar robotun hərəkətini təmin edir. Robot qollarının **oynaqları** var; müstəqil oynaqların sayı **sərbəstlik dərəcələrinin** sayıdır.

**6. Robotun proqramlaşdırılması.** Robot proqramı dövrü təkrarlayır: **sensorları oxu → qərar ver → hərəkət et**. Nümunə — **xətt üzrə hərəkət edən robot**: *həmişə:* işıq sensorunu oxu; **əgər** qara görürsə, sola dön; **əks halda** sağa dön. Maneələrdən yayınan robot: **əgər** məsafə < 20 sm-dirsə, dayan və dön; **əks halda** irəli get. Robotlar addım-addım sınaqdan keçirilir, sazlanır və təkmilləşdirilir.
## concepts
- Robot: proqramlaşdırıla bilən maşın; qavrama → qərar → hərəkət.
- Sensorlar: ultrasəs, işıq, toxunma, infraqırmızı, giroskop.
- Kontroller: mikrokontroller, Arduino.
- İcra qurğuları: sabit cərəyan, servo və addım mühərrikləri.
- Qidalanma, şassi, oynaqlar, sərbəstlik dərəcələri.
- Proqram: dövr + şərtlər; xətt üzrə robot.
## terms
Robot (robot) :: qavrayan, məlumatı emal edən və hərəkət edən proqramlaşdırıla bilən maşın.
Sensor (sensor) :: fiziki kəmiyyəti ölçən və siqnal göndərən qurğu.
Mikrokontroller (microcontroller) :: qurğunu idarə edən, bir çipdə yerləşən kiçik kompüter.
İcra qurğusu (actuator) :: mühərrik kimi hərəkət yaradan qurğu.
Servomühərrik (servo motor) :: dəqiq bucağa dönən mühərrik.
Sərbəstlik dərəcəsi (degree of freedom) :: robot hissəsinin hərəkət edə biləcəyi müstəqil istiqamət.
## definitions
Robot :: «qavrama — qərar — hərəkət» dövrü ilə işləyən proqramlaşdırıla bilən maşın: ultrasəs, işıq, toxunma və giroskop kimi sensorlar məlumat toplayır, mikrokontroller dövrlər və şərtlərlə proqramı icra edərək qərar verir, sabit cərəyan, servo və addım mühərrikləri kimi icra qurğuları isə hərəkət yaradır; enerjini batareyalar verir, bütün hissələri isə təkərli və ya oynaqlı şassi saxlayır.
## steps
1. Robotun tapşırığını müəyyənləşdir.
2. Lazımi sensorları seç.
3. Mühərrikləri seç və şassini yığ.
4. Sensorları və mühərrikləri kontrollerə qoş.
5. Proqramı yaz: oxu, qərar ver, hərəkət et.
6. Sına, sazla və təkmilləşdir.
## examples
- Robot-tozsoran: bamperdəki toxunma sensorları və məsafə sensorları mebellərdən yayınmağa kömək edir.
- Xətt üzrə robot: iki işıq sensoru onu qara xəttin üzərində saxlayır.
- Altı oynaqlı (altı sərbəstlik dərəcəli) sənaye robot qolu avtomobilləri qaynaq edir.
- Perseverance marsoxodu təhlükəsiz hərəkət üçün kameralardan və sensorlardan istifadə edir.
- İnfraqırmızı sensor insanı görəndə ağıllı qapı açılır.
## applications
Robotlar sənayedə, tibbdə (cərrahi robotlar), kənd təsərrüfatında, kosmosun öyrənilməsində, xilasetmə əməliyyatlarında, anbarlarda, evdə və təhsildə, o cümlədən məktəb robototexnika yarışlarında istifadə olunur.
## formulas
$$ qavrama → qərar → hərəkət → təkrar || robotun dövrü
$$ məsafə = səsin sürəti × vaxt ÷ 2 || ultrasəs sensoru
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Robot: qavrayan, düşünən və hərəkət edən proqramlaşdırıla bilən maşın. Sensorlar: ultrasəs məsafə sensoru, işıq və toxunma sensorları, giroskop. Kontroller: Arduino kimi mikrokontroller proqramı icra edir. İcra qurğuları: sabit cərəyan mühərrikləri, servomühərriklər, addım mühərrikləri. Qidalanma və gövdə: batareya, şassi, təkərlər və oynaqlar. Proqram: giriş, qərar, çıxış; dövrlər və şərtlər; nümunə — xətt üzrə hərəkət edən robot." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Robototexnikaya giriş</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Robot</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">proqramlaşdırılan maşın</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">qavrayır, düşünür</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">hərəkət edir</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Sensorlar</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ultrasəs məsafə</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">işıq, toxunma</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">giroskop</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Kontroller</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">mikrokontroller</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Arduino</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">proqramı icra edir</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">İcra qurğuları</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sabit cərəyan mühərriki</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">servomühərrik</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">addım mühərriki</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Qidalanma, gövdə</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">batareya</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">şassi</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">təkərlər, oynaqlar</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Proqram</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">giriş → qərar</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">→ çıxış</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">dövr, şərt</text></svg><figcaption>Robot ətraf mühiti sensorlarla qavrayır, verilənləri proqramı icra edən kontrollerlə emal edir və mühərriklər və digər icra qurğuları ilə hərəkət edir, enerjini batareyadan alır və şassi üzərində qurulur.</figcaption></figure>
## mistakes
- Pultla idarə olunan hər oyuncağın robot olduğunu düşünmək.
- Sensorları (giriş) icra qurğuları (çıxış) ilə qarışdırmaq.
- Dəqiq bucaq lazım olan yerdə servomühərrik əvəzinə sabit cərəyan mühərriki işlətmək.
- Dövrü unutmaq, bu zaman robot sensoru yalnız bir dəfə oxuyur.
- Mühərrikləri drayver olmadan birbaşa kontrollerin çıxışlarına qoşmaq.
## memorize
- Qavrama → qərar → hərəkət.
- Sensorlar — giriş; mühərriklər — çıxış.
- Mikrokontroller proqramı icra edir.
- Servo — dəqiq bucaq; sabit cərəyan mühərriki — fasiləsiz fırlanma.
- Proqram: həmişə + əgər/əks halda.
## connections
Dərs **Mexanizmlər və dişli çarxlar**, 7-ci sinfin **Məişətdə elektrik dövrələri** mövzularına və informatikadan **Funksiyalar** mövzusuna əsaslanır. Növbəti: **3D modelləşdirmə**.
## advanced
**Əks əlaqə.** Robotlar **əks əlaqədən** istifadə edir: ölçülən qiyməti hədəf qiymətlə müqayisə edir və termostat kimi hərəkətini düzəldir.

**Süni intellekt.** Müasir robotlar əşyaları, üzləri və nitqi tanımaq üçün süni intellektdən və kameralardan istifadə edir.
## summary
Robot ətraf mühiti qavrayan, məlumatı emal edən və hərəkət edən proqramlaşdırıla bilən maşındır. Ultrasəs, işıq, toxunma, infraqırmızı və giroskop kimi sensorlar giriş verilənlərini verir. Məsələn, Arduino lövhəsindəki mikrokontroller proqramı icra edir və qərar verir. İcra qurğuları hərəkət yaradır: sabit cərəyan mühərrikləri fasiləsiz fırlanır, servomühərriklər dəqiq bucağa dönür, addım mühərrikləri dəqiq addımlarla hərəkət edir. Batareyalar enerji verir, şassi, təkərlər və oynaqlar isə gövdəni təşkil edir; müstəqil oynaqların sayı sərbəstlik dərəcələridir. Robot proqramı dövrlər və şərtlərlə «oxu, qərar ver, hərəkət et» dövrünü təkrarlayır, məsələn, xətt üzrə hərəkət edən robotda.
## revision
- Robot nədir?
- Sensorlar.
- Kontroller.
- İcra qurğuları.
- Qidalanma və gövdə.
- Robotun proqramlaşdırılması.
## practice
Robot dövrünün üç mərhələsini adlandır. :: **Qavrama, qərar, hərəkət.**
Hansı sensor məsafəni əks-səda ilə ölçür? :: **Ultrasəs məsafə sensoru.**
Tutucunu dəqiq 90° döndərmək üçün hansı mühərrik ən yaxşıdır? :: **Servomühərrik.**
Maneələrdən yayınan robotun məntiqini yaz. :: **Həmişə: əgər məsafə < 20 sm-dirsə, dayan və dön; əks halda irəli get.**
## mcq
Robotun «beyni» … | mühərrikdir | *mikrokontrollerdir | batareyadır | şassidir || Kontroller.
İşıq sensoru … üçün istifadə olunur. | temperaturu ölçmək | *qara xətt üzrə hərəkət etmək | təkərləri fırlatmaq | enerji saxlamaq || Sensorlar.
Mühərriklər … nümunələridir. | sensorların | *icra qurğularının | proqramların | kontrollerlərin || İcra.
Addım mühərriki … üçün xarakterikdir. | ventilyatorlar | *3D printerlər | batareyalar | mikrofonlar || Addım.
## written
Sensorla icra qurğusu arasındakı fərqi nümunələrlə izah et. :: **Sensor nəyisə ölçən giriş qurğusudur, məsələn, ultrasəs məsafə sensoru; icra qurğusu hərəkət yaradan çıxış qurğusudur, məsələn, təkəri fırladan sabit cərəyan mühərriki.**
Xətt üzrə hərəkət edən robotun necə işlədiyini təsvir et. :: **İşıq sensorları yerə baxır; kontroller onları dövrdə daim oxuyur; sensor bir tərəfdə qara xətti görəndə proqram mühərrikləri döndərərək istiqaməti düzəldir və robot xəttin üzərində qalır.**
## assessment
«Robot» sözü ilk dəfə … pyesində meydana çıxıb. | İsaak Nyutonun | *Karel Çapekin | Leonardo da Vinçinin | Tomas Edisonun || Tarix.
Toxunma sensoru … qeydə alır. | məsafəni | *basılmanı və ya toqquşmanı | rəngi | səsin tezliyini || Toxunma.
Servomühərrik … dönür. | yalnız fasiləsiz | *dəqiq bucağa | düz xətt üzrə | təsadüfi || Servo.
Altı müstəqil oynaqlı robot qolunun … var. | bir sərbəstlik dərəcəsi | *altı sərbəstlik dərəcəsi | heç bir mühərriki | heç bir kontrolleri || Oynaqlar.
Arduino … | sensordur | *mikrokontroller lövhəsidir | mühərrikdir | batareyadır || Kontroller.
… unudulanda robot sensoru yalnız bir dəfə oxuyur. | Batareya | *Dövr | Təkərlər | Şassi || Proqram.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — Texnologiya dərsliyi, 8-ci sinif.
- Arduino — Getting Started guides.
- NASA — Mars 2020 Perseverance Rover.
