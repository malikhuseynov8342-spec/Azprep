@title Kibertəhlükəsizliyin əsasları
@level 10-cu sinif · İnformatika · Kompüter elmləri
## intro
Bir səhər mesaj gəlir: *“Hesabınız 24 saat ərzində bloklanacaq! Parolunuzu təsdiqləmək üçün bura klikləyin.”* Loqo əsl kimi görünür, ton təlaşlıdır — və bir ehtiyatsız klik yad birinə e-poçtuna, sosial şəbəkələrinə, hətta ailənin bank kartına giriş imkanı verə bilər. Belə hücumlar hər gün milyonlarla dəfə baş verir. **Kibertəhlükəsizlik** kompüterlərin, şəbəkələrin, proqramların və verilənlərin belə hücumlardan qorunmasıdır. Təhlükəsiz qalmaq üçün haker olmaq lazım deyil: hücumların çoxu sadə insan səhvləri ucbatından uğurlu olur və onların çoxunu sadə vərdişlərlə dayandırmaq mümkündür. Bu dərsdə kibertəhlükəsizliyin məqsədlərini, zərərli proqramların və hücumların əsas növlərini, fişinqin və sosial mühəndisliyin necə işlədiyini, güclü parolların necə yaradıldığını və ikifaktorlu autentifikasiyadan necə istifadə olunduğunu, şifrələmənin nə etdiyini və səni və verilənlərini hansı gündəlik qaydaların qoruduğunu öyrənəcəksən.
## objectives
- İnformasiya təhlükəsizliyinin üç məqsədini izah etmək: məxfilik, bütövlük və əlçatanlıq.
- Zərərli proqramların və kiberhücumların əsas növlərini təsvir etmək.
- Fişinqi və digər sosial mühəndislik fəndlərini tanımaq.
- Güclü parollar yaratmaq və ikifaktorlu autentifikasiyanı izah etmək.
- Əsas müdafiə tədbirlərini tətbiq etmək: yeniləmələr, ehtiyat nüsxələri, şifrələmə və onlayn təhlükəsiz davranış.
## explanation
**1. Kibertəhlükəsizlik nəyi qoruyur.** İnformasiya təhlükəsizliyi çox vaxt **CIA üçlüyü** ilə təsvir olunur. **Məxfilik** (confidentiality) informasiyanı yalnız icazəsi olanların oxuya bilməsi deməkdir (məsələn, mesajlarını yalnız sən görürsən). **Bütövlük** (integrity) informasiyanın düzgün olması və icazəsiz dəyişdirilməməsi deməkdir (heç kəs elektron jurnaldakı qiymətlərini gizlicə dəyişə bilməz). **Əlçatanlıq** (availability) informasiyanın və xidmətlərin lazım olduqda işləməsi deməkdir (bankın saytı hücum nəticəsində sıradan çıxmır). Hücum bu məqsədlərdən ən azı birini təhdid edir. **Zəiflik** proqramda, qurğuda və ya insan davranışında hücumçunun **istifadə edə** biləcəyi zəif yerdir; **təhdid** isə ondan istifadə edərək ziyan vura biləcək hər şeydir.

**2. Zərərli proqramlar.** **Zərərli proqram** (malware) kompüterə və ya istifadəçiyə ziyan vurmaq üçün yaradılmış istənilən proqramdır. **Virus** fayla və ya proqrama qoşulur və həmin fayl açıldıqda yayılır. **Qurd** (worm) istifadəçinin heç bir hərəkəti olmadan şəbəkələrdə özü yayılır. **Troyan** özünü faydalı proqram — pulsuz oyun, “krek” kimi göstərir, lakin gizlicə ziyan vurur, məsələn hücumçu üçün gizli giriş açır. **Fidyə proqramı** (ransomware) qurbanın fayllarını şifrələyir və açar üçün ödəniş tələb edir; 2017-ci ildə **WannaCry** hücumu bir neçə gün ərzində təxminən 150 ölkədə yüz minlərlə kompüteri yoluxdurmuşdur. **Casus proqramlar** və **klaviatura casusları** (keylogger) parollar kimi verilənləri gizlicə toplayır, **reklam proqramları** isə arzuolunmaz reklam göstərir. Zərərli proqramlar adətən yoluxmuş qoşmalar, saxta yükləmələr, piratçılıq proqramları, zərərli saytlar və USB-daşıyıcılar vasitəsilə gəlir.

**3. Fişinq və sosial mühəndislik.** **Sosial mühəndislik** texnikanı sındırmaq deyil, **insanları** aldatmaqdır. Onun ən geniş yayılmış forması **fişinqdir**: guya bankdan, çatdırılma xidmətindən, məktəbdən və ya dostdan gələn və keçidə klikləməyi, faylı açmağı və ya parolu daxil etməyi xahiş edən saxta e-məktublar, SMS-lər (*smişinq*) və ya sosial şəbəkə mesajları. Təhlükə əlamətləri: **tələsdirmə və ya qorxu** (*“indi hərəkət edin, yoxsa hesabınızı itirəcəksiniz”*), həddindən artıq yaxşı təkliflər (*“siz telefon qazandınız”*), orfoqrafik səhvlər, təşkilata uyğun gəlməyən göndərən ünvanı və real ünvanı mətndən fərqli olan keçidlər — keçidin həqiqətən hara apardığını görmək üçün kursoru onun üzərinə gətir. Əsl təşkilatlar mesajla **heç vaxt parol və ya kart PIN-kodu istəmir**. Şübhə edirsənsə, klikləmə: rəsmi saytı və ya tətbiqi özün aç, yaxud təşkilata rəsmi nömrə ilə zəng et.

**4. Parollar və ikifaktorlu autentifikasiya.** Hücumçular parolları tez-tez işlənən sözləri və milyonlarla kombinasiyanı yoxlamaqla (**tam seçmə**, brute force) tapır və ya başqa saytlardan oğurlanmış parollardan istifadə edir. Güclü parol **uzun** — ən azı 12 simvol olur və onu təxmin etmək çətindir; *“river-lamp-orange-cloud”* kimi bir neçə təsadüfi sözdən ibarət **parol ifadəsi** həm güclüdür, həm də asan yadda qalır. Heç vaxt şəxsi məlumatlardan (ad, doğum günü) və *123456* və ya *qwerty* kimi sadə şablonlardan istifadə etmə. Bir sızma digərlərini açmasın deyə **hər vacib hesab üçün ayrı parol** işlət; onları təhlükəsiz saxlamağa **parol meneceri** kömək edir. **İkifaktorlu autentifikasiya (2FA)** ikinci addım əlavə edir: **bildiyin şeydən** (paroldan) başqa **sahib olduğun şey** (tətbiqdən və ya SMS-dən kod, təhlükəsizlik açarı) və ya **sən olduğun şey** (barmaq izi, üz) tələb olunur. Parol oğurlansa belə, hücumçu ikinci amil olmadan daxil ola bilməz. 2FA kodlarını heç vaxt heç kimə vermə.

**5. Şifrələmə və qorunan bağlantılar.** **Şifrələmə** riyazi alqoritm və **açar** vasitəsilə oxunan verilənləri (**açıq mətni**) oxunmaz formaya (**şifrəli mətnə**) çevirir; onu yalnız lazımi açarı olan şəxs deşifrə edə bilər. **Simmetrik** şifrələmədə eyni açar həm şifrələyir, həm də deşifrə edir; **asimmetrik** (açıq açarlı) şifrələmədə **açıq açar** şifrələyir, ayrıca **gizli açar** isə deşifrə edir. Qıfılla işarələnən **HTTPS** saytları brauzerlə server arasındakı verilənləri şifrələyir, buna görə onları yolda oxumaq olmur — bu, parol və kart məlumatları daxil edərkən vacibdir. **Uçdan-uca şifrələməsi** olan mesajlaşma tətbiqləri mesajları yalnız göndərənin və alanın oxumasına imkan verir. Kafe və hava limanlarındakı ictimai **Wi-Fi** şəbəkələri təhlükəli ola bilər; onlar vasitəsilə vacib hesablara daxil olma və ya etibarlı **VPN** işlət.

**6. Gündəlik müdafiə.** Əməliyyat sisteminin, brauzerin və tətbiqlərin **yeniləmələrini** tez quraşdır — onlar hücumçuların istifadə etdiyi zəiflikləri bağlayır. **Antivirus** işlət və **təhlükəsizlik divarını** (firewall) söndürmə; o, şəbəkə trafikini süzür və icazəsiz bağlantıları bloklayır. Proqramları yalnız **rəsmi mənbələrdən** yüklə. Müntəzəm **ehtiyat nüsxələri** çıxar: **3-2-1 qaydası** vacib verilənlərin 2 müxtəlif növ daşıyıcıda 3 nüsxəsini saxlamağı, 1 nüsxəni isə başqa yerdə (məsələn, buludda) saxlamağı tövsiyə edir — bu, fidyə proqramlarından və qurğuların sıradan çıxmasından qoruyur. Telefonunu və kompüterini PIN-kod və ya parolla kilidlə, **məxfilik parametrlərini** yoxla və şəxsi məlumatlarını, fotolarını və ya yerini onlayn paylaşmazdan əvvəl düşün, çünki internet nadir hallarda unudur. Nəsə səhv getsə — hesab sındırılsa və ya şübhəli keçidə kliklədinsə — dərhal **parollarını dəyiş**, böyüklərə və ya İT administratoruna xəbər ver və insident barədə məlumat ver; Azərbaycanda kiberinsidentlər barədə kompüter insidentlərinə reaksiya üzrə milli qrupa (CERT) müraciət etmək olar.
## concepts
- CIA üçlüyü: məxfilik, bütövlük, əlçatanlıq.
- Zərərli proqramlar: virus, qurd, troyan, fidyə proqramı, casus proqram, reklam proqramı.
- Fişinq insanları saxta mesajlar, tələsdirmə və saxta keçidlərlə aldadır.
- Güclü parollar uzun və unikaldır; 2FA ikinci amil əlavə edir.
- Açarlarla şifrələmə verilənləri qoruyur; HTTPS və uçdan-uca şifrələmə bağlantıları qoruyur.
- Yeniləmələr, antivirus, təhlükəsizlik divarı və 3-2-1 nüsxələri əsas müdafiədir.
## terms
Zərərli proqram (malware) :: kompüterə ziyan vurmaq, verilənləri oğurlamaq və ya istifadəçiyə zərər yetirmək üçün yaradılmış proqram.
Fişinq (phishing) :: saxta mesajların insanları verilənlərini açıqlamağa və ya zərərli keçidə klikləməyə məcbur etdiyi fırıldaqçılıq.
Fidyə proqramı (ransomware) :: faylları şifrələyən və onların açılması üçün ödəniş tələb edən zərərli proqram.
İkifaktorlu autentifikasiya (two-factor authentication) :: şəxsiyyətin iki müxtəlif növ təsdiqini tələb edən giriş üsulu.
Şifrələmə (encryption) :: verilənlərin yalnız açarla oxuna bilən oxunmaz formaya çevrilməsi.
Təhlükəsizlik divarı (firewall) :: şəbəkə trafikini süzən və icazəsiz bağlantıları bloklayan sistem.
## definitions
Kibertəhlükəsizlik :: informasiyanın məxfiliyini, bütövlüyünü və əlçatanlığını qorumaq məqsədilə kompüterlərin, şəbəkələrin, proqramların və verilənlərin rəqəmsal hücumlardan, zədələnmədən və icazəsiz girişdən qorunması; bu, şifrələmə, yeniləmələr, təhlükəsizlik divarları və ehtiyat nüsxələri kimi texniki tədbirlər və istifadəçilərin təhlükəsiz davranışı vasitəsilə həyata keçirilir.
## steps
1. Hər vacib hesab üçün uzun, unikal parol və ya parol ifadəsi işlət.
2. İkifaktorlu autentifikasiyanı aktivləşdir.
3. Yeniləmələri quraşdır, antivirusu və təhlükəsizlik divarını söndürmə.
4. Hər gözlənilməz mesajı yoxla: göndərən, keçid, tələsdirmə.
5. 3-2-1 qaydası ilə müntəzəm ehtiyat nüsxələri çıxar.
6. Hücum olarsa, parolları dəyiş, böyüklərə xəbər ver və insident barədə məlumat ver.
## examples
- *“support@bank-secure-login.com”* ünvanından PIN-kodunu istəyən məktub → **fişinq**.
- Fayllar birdən adını dəyişib və ödəniş tələb edən qeyd peyda olub → **fidyə proqramı**.
- Parollarını gizlicə göndərən pulsuz “sındırılmış” oyun → **casus proqramlı troyan**.
- Parol + autentifikator tətbiqindən kod → **ikifaktorlu autentifikasiya**.
- Ünvan sətrində qıfıl və https:// → **şifrələnmiş bağlantı**.
## applications
Kibertəhlükəsizlik onlayn bankçılığı, elektron dövlət xidmətlərini, xəstəxanaları, enerji şəbəkələrini, məktəbləri və şəxsi hesabları qoruyur; bu, dünyada ən sürətlə inkişaf edən peşələrdən biridir — təhlükəsizlik analitiki, penetrasiya testçisi, insidentlərə reaksiya mütəxəssisi, — əsas qaydalara əməl edən hər bir istifadəçi isə bütün şəbəkəni daha təhlükəsiz edir.
## formulas
$$ təhlükəsizlik = məxfilik + bütövlük + əlçatanlıq || CIA üçlüyü
$$ açıq mətn + açar → şifrəli mətn; şifrəli mətn + açar → açıq mətn || şifrələmə
$$ 3 nüsxə, 2 növ daşıyıcı, 1 başqa yerdə || 3-2-1 ehtiyat nüsxəsi qaydası
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. CIA üçlüyü: məxfilik; bütövlük; əlçatanlıq. Zərərli proqramlar: virus və qurd; troyan; fidyə proqramı və casus proqram. Fişinq: saxta mesajlar; tələsdirmə və qorxu; keçidi və göndərəni yoxla. Parollar: uzun parol ifadəsi; hər sayt üçün unikal; parol meneceri. İkifaktorlu autentifikasiya: bildiyin şey; sahib olduğun şey; kod və ya tətbiq. Müdafiə: yeniləmələr; 3-2-1 ehtiyat nüsxələri; firewall və antivirus." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Kibertəhlükəsizliyin əsasları</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">CIA üçlüyü</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">məxfilik</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">bütövlük</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">əlçatanlıq</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Zərərli proqram</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">virus, qurd</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">troyan</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">fidyə, casus</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Fişinq</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">saxta mesajlar</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">tələsdirmə, qorxu</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">keçidi yoxla</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Parollar</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">uzun ifadə</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">hər sayta ayrı</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">parol meneceri</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">2FA</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">bildiyin şey</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">sahib olduğun şey</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">kod və ya tətbiq</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Müdafiə</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">yeniləmələr</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">3-2-1 nüsxələr</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">firewall, antivirus</text></svg><figcaption>Kibertəhlükəsizlik düzgün vərdişlər və texniki vasitələrlə informasiyanın məxfiliyini, bütövlüyünü və əlçatanlığını zərərli proqramlardan, fişinqdən və digər hücumlardan qoruyur.</figcaption></figure>
## mistakes
- Bütün hesablar üçün eyni paroldan istifadə etmək.
- Göndərəni və real ünvanı yoxlamadan təcili mesajlardakı keçidlərə klikləmək.
- Yeniləmələrə məhəl qoymamaq və ya onları təxirə salmaq.
- 2FA kodunu və ya parolu özünü “dəstək xidməti” adlandıran şəxsə vermək.
- Vacib faylları ehtiyat nüsxəsi olmadan yalnız bir yerdə saxlamaq.
## memorize
- Məxfilik, bütövlük, əlçatanlıq.
- Virusa fayl lazımdır; qurd özü yayılır; troyan özünü başqa cür göstərir.
- Tələsdirmə + keçid + verilən tələbi = fişinq.
- Uzun, unikal parollar və 2FA.
- Yenilə, nüsxə çıxar (3-2-1), klikləməzdən əvvəl düşün.
## connections
Bu dərs **İnternetdə təhlükəsizlik**, **Kompüter şəbəkələrinin əsasları**, **Vebin əsasları: HTML və CSS**, **Aparat və proqram təminatı** və **Bul məntiqi** mövzularına əsaslanır.
## advanced
**Heşləmə.** Saytlar parolun özünü deyil, onun **heşini** — birtərəfli funksiya ilə alınan sabit uzunluqlu “barmaq izini” saxlamalıdır; daxil olduqda yazdığın parolun heşi saxlanılan heşlə müqayisə edilir.

**Sıfırıncı gün zəifliyi.** Proqram istehsalçısına məlum olmayan və buna görə hələ yeniləmə ilə aradan qaldırılmamış zəiflik sıfırıncı gün (zero-day) zəifliyi adlanır; belə qüsurlar xüsusilə təhlükəlidir, buna görə müdafiə çoxqatlı olmalıdır.
## summary
Kibertəhlükəsizlik kompüterləri, şəbəkələri və verilənləri qoruyur və CIA üçlüyü — məxfilik, bütövlük və əlçatanlıq üzərində qurulur. Zərərli proqramlara fayllar vasitəsilə yayılan viruslar, özü yayılan qurdlar, faydalı proqram kimi görünən troyanlar, pul üçün faylları şifrələyən fidyə proqramları və verilənləri oğurlayan casus proqramlar aiddir. Sosial mühəndislik və fişinq insanları tələsdirmə yaradan və saxta saytlara aparan saxta mesajlarla aldadır, buna görə hər gözlənilməz tələb yoxlanılmalıdır. Uzun, unikal parollar və ya parol ifadələri, parol menecerləri və ikifaktorlu autentifikasiya parol sızsa belə hesabları qoruyur. Açarlarla şifrələmə, HTTPS və uçdan-uca şifrələmə verilənləri kənar şəxslər üçün oxunmaz edir. Müntəzəm yeniləmələr, antivirus, təhlükəsizlik divarı, 3-2-1 qaydası ilə ehtiyat nüsxələri və onlayn ehtiyatlı davranış əsas müdafiəni təşkil edir, insidentlər barədə isə tez məlumat verilməlidir.
## revision
- Kibertəhlükəsizlik nəyi qoruyur.
- Zərərli proqramlar.
- Fişinq və sosial mühəndislik.
- Parollar və ikifaktorlu autentifikasiya.
- Şifrələmə və qorunan bağlantılar.
- Gündəlik müdafiə.
## practice
CIA üçlüyündə “I” nə deməkdir? :: **Integrity — bütövlük: verilənlər düzgündür və icazəsiz dəyişdirilməyib.**
Hansı zərərli proqram istifadəçinin hərəkəti olmadan şəbəkələrdə yayılır? :: **Qurd.**
“Aysel2008” güclü paroldurmu? Niyə? :: **Xeyr — o qısadır və asan təxmin edilən ad və doğum ilindən ibarətdir.**
3-2-1 ehtiyat nüsxəsi qaydası nə deməkdir? :: **3 nüsxə, 2 növ daşıyıcıda, 1-i başqa yerdə saxlanılır.**
## mcq
Hansı zərərli proqram faylları şifrələyir və ödəniş tələb edir? | qurd | *fidyə proqramı | reklam proqramı | klaviatura casusu || Zərərli proqramlar.
“Hesabınız bloklanacaq — indi daxil olun” mesajı çox güman ki… | yeniləmədir | *fişinqdir | təhlükəsizlik divarının siqnalıdır | şifrələmədir || Fişinq.
İkifaktorlu autentifikasiya parolu nə ilə birləşdirir? | ikinci parolla | *sahib olduğun və ya sən olduğun şeylə | daha uzun istifadəçi adı ilə | ehtiyat nüsxəsi ilə || 2FA.
HTTPS o deməkdir ki… | sayt pulsuzdur | *bağlantı şifrələnib | saytda reklam yoxdur | sayt dövlətindir || Şifrələmə.
## written
Fişinq mesajının dörd əlamətini sadala və belə mesaj alsan, nə etməli olduğunu izah et. :: **Əlamətlər: tələsdirmə və ya hədələr, parol və ya PIN-kod tələbi, qəribə göndərən ünvanı, real ünvanı fərqli olan keçid, orfoqrafik səhvlər, həddindən artıq yaxşı mükafatlar. Klikləmə və cavab vermə; rəsmi saytı və ya tətbiqi özün aç, yaxud təşkilata zəng et; mesaj barədə məlumat ver və onu sil.**
Bütün hesablar üçün bir paroldan istifadə etməyin nə üçün təhlükəli olduğunu və bundan necə qaçmağı izah et. :: **Bir sayt sındırılıb parol sızarsa, hücumçular onu bütün digər hesablarda yoxlayacaq və hamısını aça biləcəklər. Hər hesab üçün ayrı uzun parol və ya parol ifadəsi işlət, onları parol menecerində saxla və 2FA-nı aktivləşdir.**
## assessment
Əlçatanlıq o deməkdir ki… | verilənlər gizlidir | *informasiya və xidmətlər lazım olduqda işləyir | verilənlər şifrələnib | verilənlər düzgündür || CIA üçlüyü.
Troyan… | özü yayılır | *özünü faydalı proqram kimi göstərir | yalnız reklam göstərir | təhlükəsizlik divarının növüdür || Zərərli proqramlar.
Bunlardan ən yaxşı parol… | 123456 | *təsadüfi sözlərdən ibarət uzun ifadə | sənin adın | qwerty || Parollar.
Təhlükəsizlik divarı… | faylları bərpa edir | *şəbəkə trafikini süzür və icazəsiz bağlantıları bloklayır | ehtiyat nüsxələri yaradır | kompüteri sürətləndirir || Müdafiə.
Asimmetrik şifrələmədə açıq açarla şifrələnmiş verilənlər nə ilə deşifrə olunur? | həmin açıq açarla | *gizli açarla | parolla | heşlə || Şifrələmə.
Şübhəli keçidə kliklədikdən sonra ilk növbədə… | heç nə etməmək | *parolları dəyişmək və böyüklərə və ya administratora xəbər vermək | keçidi dostlarla paylaşmaq | yeniləmələri söndürmək || Reaksiya.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 10-cu sinif.
- CISA (ABŞ Kibertəhlükəsizlik və İnfrastruktur Təhlükəsizliyi Agentliyi) — Secure Our World: əsas kibergigiyena (cisa.gov).
- Böyük Britaniyanın Milli Kibertəhlükəsizlik Mərkəzi — Cyber Aware tövsiyələri (ncsc.gov.uk).
