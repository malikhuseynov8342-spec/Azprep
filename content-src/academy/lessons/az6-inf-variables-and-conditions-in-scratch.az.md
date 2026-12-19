@title Scratch-da dəyişənlər və şərtlər
@level 6-cı sinif · İnformatika · İnformasiya ilə iş
## intro
Hər kompüter oyunu nəyisə izləyir: xalını, canlarını, qalan vaxtı. Oyunlar həm də daim qərar verir: *əgər* düşmənə toxunsan, can itirirsən; *əgər* xalın 100-ə çatsa, növbəti səviyyəyə keçirsən. Proqramlaşdırmada yadda saxlanılan şeylər **dəyişənlərdə** saxlanılır, qərarlar isə **şərtlərlə** verilir. Bu dərsdə hər ikisindən **Scratch**-da — proqramları rəngli bloklardan qurduğun pulsuz vizual proqramlaşdırma dilində istifadə etməyi öyrənəcəksən.
## objectives
- Dəyişənin nə olduğunu izah etmək və Scratch-da onu yaratmaq.
- «təyin et», «dəyiş» və «dəyişəni göstər» bloklarından istifadə etmək.
- Müqayisə və məntiq əməlləri ilə şərtlər qurmaq.
- «əgər–onda» və «əgər–onda–əks halda» bloklarından istifadə etmək.
- Sadə oyunda dəyişənləri, şərtləri və dövrləri birləşdirmək.
## explanation
**1. Scratch haqqında xatırlatma.** Scratch layihəsi **səhnədən** və **spraytlardan** ibarətdir. Skriptlər müxtəlif rəngli bloklardan qurulur: **Hadisələr** (sarı, məsələn *yaşıl bayraq basılanda*), **Hərəkət** (mavi), **Görünüş** (bənövşəyi), **İdarəetmə** (qızılı: dövrlər və şərtlər), **Operatorlar** (yaşıl) və **Dəyişənlər** (tünd narıncı).

**2. Dəyişənlər.** **Dəyişən** kompüterin yaddaşında proqram işləyərkən **dəyişə bilən** qiyməti saxlayan, adı olan xanadır. «Dəyişənlər» kateqoriyasında **Dəyişən yarat** düyməsini bas, ona mənalı ad ver (*xal, can, vaxt*) və *Bütün spraytlar üçün* və ya *Yalnız bu sprayt üçün* seç. Səhnədə cari qiyməti göstərən pəncərə yaranacaq.

**3. Dəyişənlərlə iş.**
- **xal dəyişənini 0 et** — başlanğıc qiymət verir (adətən əvvəldə, yaşıl bayraqdan sonra).
- **xalı 1 dəyiş** — ədəd əlavə edir (çıxmaq üçün −1).
- Dairəvi qiymət bloku **xal** başqa bloklara qoyula bilər, məsələn *de (xal)*.
- **dəyişəni göstər/gizlət** — səhnədəki pəncərəni göstərir və ya gizlədir.

**4. Şərtlər.** **Şərt** cavabı **doğru** və ya **yalan** olan sualdır. Scratch-da şərtlər altıbucaqlı bloklardır: «Operatorlar»dan müqayisələr (**>, <, =**), «Sensorlar» blokları (*siçan göstəricisinə toxunur?*, *boşluq düyməsi basılıb?*) və **və, və ya, deyil** məntiq əməlləri: *xal > 10 və can > 0*.

**5. «əgər–onda» və «əgər–onda–əks halda».** **əgər ⟨şərt⟩ onda** idarəetmə bloku içindəki blokları yalnız şərt doğru olanda icra edir. **əgər ⟨şərt⟩ onda … əks halda …** blokunun iki budağı var: doğru və yalan üçün. Şərti daim yoxlamaq üçün «əgər» blokunu **həmişə təkrarla** dövrünün içinə qoy.

**6. Oyun nümunəsi.** *Bayraq basılanda → xalı 0 et → həmişə təkrarla: əgər Almaya toxunursa, onda xalı 1 dəyiş və almanı başqa yerə apar; əgər xal = 10, onda «Qalib gəldin!» de və hamısını dayandır.*
## concepts
- Dəyişən = adı və dəyişən qiyməti olan xana.
- təyin et (başlanğıc qiymət), dəyiş (əlavə et).
- Şərt = doğru və ya yalan.
- Müqayisələr > < = və məntiq və, və ya, deyil.
- əgər–onda, əgər–onda–əks halda, çox vaxt «həmişə təkrarla» içində.
## terms
Dəyişən :: proqram işləyərkən qiyməti dəyişə bilən, adı olan yaddaş xanası.
Qiymət :: dəyişəndə saxlanılan məlumat, məsələn ədəd və ya mətn.
Şərt :: ya doğru, ya da yalan olan ifadə.
Budaqlanma :: şərtdən asılı olaraq proqramın hansı hissəsinin icra olunacağının seçilməsi.
Müqayisə əməli :: qiymətləri müqayisə edən işarə: >, <, =.
Məntiq əməli :: və, və ya, deyil — şərtləri birləşdirir və ya tərsinə çevirir.
## definitions
Scratch-da dəyişənlər və şərtlər :: dəyişən Scratch proqramı işləyərkən qiyməti təyin edilə və dəyişdirilə bilən, adı olan yaddaş xanasıdır («təyin et», «dəyiş», «göstər» blokları); şərt isə müqayisə, sensor və məntiq əməllərindən qurulan, doğru və ya yalan qiymətli ifadədir və proqramın hansı blokları icra edəcəyini seçməsi üçün «əgər–onda» və «əgər–onda–əks halda» bloklarında işlənir.
## steps
1. Aydın adla dəyişən yarat.
2. Yaşıl bayraqdan sonra «təyin et» bloku ilə ona başlanğıc qiymət ver.
3. Nəsə baş verəndə onu dəyiş («… 1 dəyiş»).
4. «Operatorlar» və ya «Sensorlar» bloklarından şərt qur.
5. Şərti «əgər–onda» və ya «əgər–onda–əks halda»ya qoy.
6. Şərti daim yoxlamaq üçün «həmişə təkrarla»dan istifadə et, sonra proqramı sına.
## examples
- *canı 3 et*; düşmənə toxunanda *canı −1 dəyiş*.
- *əgər can = 0, onda «Oyun bitdi» de*.
- *əgər boşluq düyməsi basılıbsa, onda y-i 10 dəyiş*.
- *əgər cavab = 12, onda «Düzdür!» de, əks halda «Yenidən cəhd et» de* (viktorina).
- *taymeri 30 et; 30 dəfə təkrarla: 1 saniyə gözlə, taymeri −1 dəyiş*.
## applications
Dəyişənlər və şərtlər bütün proqramların əsasıdır: oyunlar (xal, səviyyələr), viktorinalar (cavabların yoxlanması), kalkulyatorlar, «ağıllı ev» cihazları (*əgər temperatur < 18, onda qızdırıcını yandır*), svetoforlar və istifadəçinin hərəkətlərinə cavab verən tətbiqlər. Onları Scratch-da öyrənmək Python kimi dillərə hazırlayır.
## formulas
$$ xalı 0 et → xalı 1 dəyiş || dəyişənin yenilənməsi
$$ əgər şərt onda A əks halda B || budaqlanma
$$ şərt: doğru / yalan || məntiq
## diagram
<figure><svg viewBox="0 0 540 300" role="img" aria-label="Scratch skripti. Yaşıl bayraq basılanda; xal dəyişənini 0 et; xalı 1 dəyiş; əgər xal > 10 onda Qalib gəldin! de, əks halda Davam et! de. İzahlar: təyin et — dəyişənin başlanğıc qiyməti; dəyiş — qiymətə əlavə et; yaşıl blok doğru və ya yalan olan şərtdir; əgər–əks halda iki budaqdan birini seçir. Çərçivədə: dəyişən — qiyməti dəyişə bilən, adı olan yaddaş xanasıdır." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Scratch-da dəyişənlər və şərtlər</text><path d="M20 54 q0 -16 40 -16 h60 q20 0 24 16 h100 v26 h-224 z" fill="#ffbf00"/><text x="30" y="70" fill="#ffffff" font-size="11" font-weight="bold">⚑ basılanda</text><rect x="20" y="82" width="200" height="26" rx="5" fill="#ff8c1a"/><text x="30" y="99" fill="#ffffff" font-size="11" font-weight="bold">xal dəyişənini 0 et</text><rect x="20" y="110" width="200" height="26" rx="5" fill="#ff8c1a"/><text x="30" y="127" fill="#ffffff" font-size="11" font-weight="bold">xalı 1 dəyiş</text><path d="M20 138 h240 v26 h-216 v28 h216 v22 h-216 v28 h216 v18 h-240 z" fill="#ffab19"/><text x="30" y="155" fill="#ffffff" font-size="11" font-weight="bold">əgər</text><rect x="76" y="142" width="110" height="18" rx="9" fill="#59c059"/><text x="131" y="155" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="bold">xal > 10</text><text x="194" y="155" fill="#ffffff" font-size="11" font-weight="bold">onda</text><rect x="44" y="164" width="180" height="26" rx="5" fill="#9966ff"/><text x="54" y="181" fill="#ffffff" font-size="11" font-weight="bold">de Qalib gəldin!</text><text x="30" y="207" fill="#ffffff" font-size="11" font-weight="bold">əks halda</text><rect x="44" y="214" width="180" height="26" rx="5" fill="#9966ff"/><text x="54" y="231" fill="#ffffff" font-size="11" font-weight="bold">de Davam et!</text><line x1="268" y1="96" x2="286" y2="96" stroke="#ff8c1a" stroke-width="2"/><text x="292" y="100" fill="#e8e2d4" font-size="10.5">təyin et — başlanğıc qiymət</text><line x1="268" y1="124" x2="286" y2="124" stroke="#ff8c1a" stroke-width="2"/><text x="292" y="128" fill="#e8e2d4" font-size="10.5">dəyiş — qiymətə əlavə et</text><line x1="268" y1="152" x2="286" y2="152" stroke="#59c059" stroke-width="2"/><text x="292" y="156" fill="#e8e2d4" font-size="10.5">şərt — doğru və ya yalan</text><line x1="268" y1="204" x2="286" y2="204" stroke="#ffab19" stroke-width="2"/><text x="292" y="208" fill="#e8e2d4" font-size="10.5">əgər–əks halda — budaq seçimi</text><rect x="290" y="236" width="230" height="40" rx="8" fill="#1a2430" stroke="#ff8c1a"/><text x="405" y="254" text-anchor="middle" fill="#ff8c1a" font-size="11" font-weight="bold">dəyişən = adı olan yaddaş xanası</text><text x="405" y="269" text-anchor="middle" fill="#e8e2d4" font-size="10">xal: 0 → 1 → 2 → …</text></svg><figcaption>Dəyişən dəyişə bilən qiyməti saxlayır; şərt hansı blokların icra olunacağını həll edir.</figcaption></figure>
## mistakes
- Başlanğıc qiymət təyin etməmək — xal əvvəlki işə salınmadan qalan qiyməti saxlayır.
- Şərti daim yoxlamaq lazım olanda «əgər»i dövrdən kənarda işlətmək.
- «təyin et» (qiyməti əvəz etmək) ilə «dəyiş» (qiymətə əlavə etmək) bloklarını qarışdırmaq.
- Dəyişənlərə a və ya x1 kimi anlaşılmaz adlar vermək.
- > və ya < əvəzinə = işlətmək (xal 2-2 artırsa, xal = 10 şərti 11-i buraxa bilər).
## memorize
- Dəyişən — adı və qiyməti olan xana.
- təyin et = başlanğıc, dəyiş = əlavə et.
- Şərt — doğru və ya yalan.
- əgər–onda, əgər–onda–əks halda.
- «həmişə təkrarla» ilə daim yoxla.
## connections
Dərs 5-ci sinfin **Alqoritmlər və blok-sxemlər** mövzusuna əsaslanır — blok-sxemdə şərt romb kimi təsvir olunur. O, IF funksiyasının oxşar işlədiyi **Elektron cədvəllər: xanalar və düsturlar** mövzusundan sonra gəlir.
## advanced
**Siyahılar.** Scratch-da siyahılar da var — çoxlu qiyməti, məsələn viktorinanın bütün cavablarını saxlayan dəyişənlər.

**İç-içə şərtlər.** «əgər» bloku başqa «əgər» blokunun içində ola bilər: *əgər can > 0, onda (əgər xal > 50, onda …)*. Çox vaxt şərtləri «və/və ya» ilə birləşdirmək daha sadədir.
## summary
Scratch-da dəyişən proqram işləyərkən qiyməti dəyişə bilən, adı olan yaddaş xanasıdır. O, «Dəyişən yarat» düyməsi ilə yaradılır, «təyin et» bloku ilə başlanğıc qiymət alır və «dəyiş» bloku ilə yenilənir. Şərt müqayisə əməllərindən (>, <, =), sensorlardan və məntiq əməllərindən (və, və ya, deyil) qurulan, cavabı doğru və ya yalan olan sualdır. «Əgər–onda» bloku blokları yalnız şərt doğru olanda icra edir, «əgər–onda–əks halda» isə iki budaqdan birini seçir. «Həmişə təkrarla» dövrünün içindəki şərtlər proqramın daim reaksiya verməsinə imkan yaradır — oyunların, viktorinaların və real proqramların əsası budur.
## revision
- Scratch blokları.
- Dəyişənlər.
- «təyin et» və «dəyiş».
- Şərtlər və əməllər.
- «əgər–onda», «əgər–onda–əks halda».
## practice
Hansı blok dəyişənə başlanğıc qiymət verir? :: **… dəyişənini … et (təyin et)**
xal 5-dir. «xalı 3 dəyiş»dən sonra xal neçədir? :: **8**
7 > 10 şərti doğrudur, yoxsa yalan? :: **Yalan.**
Hansı blok iki hərəkətdən birini seçir? :: **əgər … onda … əks halda**
## mcq
Dəyişən… | spraytdır | *qiyməti olan adlı xanadır | fondur | səsdir || Dəyişən.
«xalı −1 dəyiş»… | xalı −1 edir | *xaldan 1 çıxır | xalı ikiqat artırır | xalı silir || Dəyiş.
Scratch-da şərtlər … formasındadır. | dairə | *altıbucaqlı | kvadrat | ulduz || Altıbucaqlı.
Şərti daim yoxlamaq üçün «əgər» … içinə qoyulur. | yalnız «bayraq basılanda» | *«həmişə təkrarla» | «de» | «gözlə» || Həmişə.
## written
«Təyin et» və «dəyiş» arasındakı fərqi izah et. :: **«təyin et» qiyməti yenisi ilə əvəz edir (xalı 0 et onu 0 edir); «dəyiş» cari qiymətə ədəd əlavə edir (xalı 1 dəyiş 5-i 6 edir).**
«6 × 7 neçədir?» viktorina sualı üçün şərtli skripti təsvir et. :: **«6 × 7 neçədir?» soruş və gözlə; əgər cavab = 42, onda «Düzdür!» de və xalı 1 dəyiş, əks halda «Yenidən cəhd et» de.**
## assessment
Dəyişənlər … rəngli kateqoriyadadır. | mavi | *tünd narıncı | yaşıl | bənövşəyi || Kateqoriya.
Şərtin nəticəsi… | ədəddir | *doğru və ya yalandır | spraytdır | rəngdir || Məntiq.
«xal > 10 və can > 0» … doğrudur. | bir hissə doğru olanda | *hər iki hissə doğru olanda | hər ikisi yalan olanda | heç vaxt || Və.
Hansı əməl şərti tərsinə çevirir? | və | *deyil | və ya | = || Deyil.
xal = 10 olanda «xalı 0 et» icra olunsa, xal … olur. | 10 | *0 | 1 | −10 || Təyin et.
Blok-sxemdə şərt … kimi təsvir olunur. | düzbucaqlı | *romb | oval | ox || Romb.
## sources
- Scratch (MIT Media Lab) — «Scratch Wiki: Variables» və «If () Then».
- Code.org — «Conditionals» dərsləri.
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 6-cı sinif.
