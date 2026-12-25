@title Kompüter şəbəkələrinin əsasları
@level 8-ci sinif · İnformatika · Alqoritmlər və proqramlaşdırma
## intro
Bakıdan Gəncədəki dostuna mesaj göndərəndə o, bir saniyədən az müddətdə kabellər, marşrutlaşdırıcılar, bəzən isə radiodalğalar vasitəsilə gedir. Məktəbdəki istənilən kompüterdən sənəd çap etmək, video izləmək, onlayn oyunlar oynamaq — bütün bunlar kompüterlərin **şəbəkələrə** birləşdirilməsi sayəsində mümkündür. Bu dərsdə kompüter şəbəkəsinin nə olduğunu, şəbəkələrin əsas növlərini və topologiyalarını, onların işini təmin edən qurğuları, IP ünvanlarının və DNS-in nə olduğunu, həmçinin kompüterlərin bir-birini başa düşməsinə imkan verən əsas qaydaları — protokolları öyrənəcəksən.
## objectives
- Kompüter şəbəkəsini tərif etmək və üstünlüklərini adlandırmaq.
- LAN, WAN və İnterneti fərqləndirmək.
- Ulduz, şin, halqa və hüceyrəvi topologiyaları təsvir etmək.
- Şəbəkə qurğularını adlandırmaq və rolunu izah etmək.
- IP ünvanlarını, DNS-i və əsas protokolları izah etmək.
## explanation
**1. Şəbəkə nədir?** **Kompüter şəbəkəsi** **verilənləri və resursları paylaşmaq** üçün birləşdirilmiş iki və ya daha çox qurğudur: fayllar, printerlər, İnternetə çıxış. Üstünlükləri: sürətli əlaqə, ümumi resurslar, mərkəzləşdirilmiş saxlama və ehtiyat nüsxə. Çatışmazlıqları: viruslar daha sürətlə yayılır, əsas qurğunun sıradan çıxması şəbəkəni dayandıra bilər.

**2. Ölçüyə görə növlər.** **LAN** (lokal şəbəkə) evi, sinfi və ya binanı əhatə edir. **WAN** (qlobal şəbəkə) müxtəlif şəhər və ölkələrdəki kompüterləri birləşdirir. **İnternet** ən böyük WAN-dır — milyardlarla qurğunu birləşdirən «şəbəkələr şəbəkəsi».

**3. Topologiyalar.** **Topologiya** qurğuların birləşdirilmə üsuludur. **Ulduz**: bütün qurğular mərkəzi kommutatora qoşulur — bir kabel qırılsa, yalnız bir qurğu zərər çəkir; bu gün ən geniş yayılmış sxemdir. **Şin**: bütün qurğular bir ümumi kabeldə — ucuzdur, lakin qırılma hər şeyi dayandırır. **Halqa**: hər qurğu dairə üzrə iki qonşu ilə birləşir. **Hüceyrəvi**: qurğular arasında çoxlu əlaqə — çox etibarlıdır, İnternetin magistrallarında istifadə olunur.

**4. Şəbəkə qurğuları.** **Kommutator** LAN daxilində qurğuları birləşdirir və verilənləri lazımi qurğuya göndərir. **Marşrutlaşdırıcı** müxtəlif şəbəkələri (məsələn, ev LAN-ını İnternetlə) birləşdirir və verilənlər üçün yol seçir. **Modem** siqnalları telefon və ya kabel xətti üçün çevirir. **Wi-Fi giriş nöqtəsi** simsiz qurğuları qoşur. Hər qurğunun unikal **MAC ünvanı** olan **şəbəkə kartı** var.

**5. Ünvanlar və DNS.** Şəbəkədəki hər qurğunun **IP ünvanı** var. IPv4 ünvanı 0-dan 255-ə qədər dörd ədəddən ibarətdir, məsələn, `192.168.1.5`; yeni **IPv6** versiyasında ünvanlar xeyli uzundur. İnsanlar `azprep.app` kimi adları yadda saxlayır, ona görə **DNS** (domen adları sistemi) adları IP ünvanlarına çevirir — telefon kitabçası kimi.

**6. Əlaqələr və protokollar.** **Simli** əlaqələr: Ethernet kabelləri, **optik lifli** kabellər (işıq, çox sürətli). **Simsiz**: Wi-Fi, Bluetooth, mobil şəbəkələr. Sürət (ötürmə qabiliyyəti) **Mbit/s** (saniyədə meqabit) ilə ölçülür. **Protokollar** verilən mübadiləsi qaydalarıdır: **TCP/IP** verilənləri paketlərə bölür və çatdırır; **HTTP** və təhlükəsiz **HTTPS** veb-səhifələr üçün istifadə olunur. **Təhlükəsizlik divarı** və güclü parollar şəbəkəni qoruyur.
## concepts
- Şəbəkə: verilən və resurs paylaşan birləşdirilmiş qurğular.
- LAN, WAN, İnternet.
- Topologiyalar: ulduz, şin, halqa, hüceyrəvi.
- Qurğular: kommutator, marşrutlaşdırıcı, modem, giriş nöqtəsi.
- IP ünvanı, MAC ünvanı, DNS.
- Protokollar: TCP/IP, HTTP, HTTPS; təhlükəsizlik divarı.
## terms
Kompüter şəbəkəsi (computer network) :: verilənləri və resursları paylaşmaq üçün birləşdirilmiş qurğular.
LAN (LAN) :: ev və ya məktəb kimi kiçik ərazidə şəbəkə.
Marşrutlaşdırıcı (router) :: şəbəkələri birləşdirən və verilənləri onlar arasında yönləndirən qurğu.
IP ünvanı (IP address) :: şəbəkədə qurğunu müəyyən edən rəqəmli ünvan.
DNS (DNS) :: domen adlarını IP ünvanlarına çevirən sistem.
Protokol (protocol) :: verilən mübadiləsi qaydaları toplusu.
## definitions
Kompüter şəbəkəsi :: verilənləri və resursları paylaşmaq üçün kabellərlə və ya simsiz əlaqə ilə birləşdirilmiş iki və ya daha çox qurğudan ibarət sistem; şəbəkələr ölçüyə (LAN, WAN, İnternet) və topologiyaya (ulduz, şin, halqa, hüceyrəvi) görə bölünür, kommutator, marşrutlaşdırıcı, modem və giriş nöqtəsi kimi qurğulardan istifadə edir, qurğuları IP və MAC ünvanlarına görə tanıyır, adları çevirmək üçün DNS-dən istifadə edir və TCP/IP, HTTP və HTTPS kimi protokollara əməl edir.
## steps
1. Birləşdiriləcək qurğuları müəyyənləşdir.
2. Əraziyə görə şəbəkə növünü seç.
3. Topologiya seç.
4. Simli və ya simsiz əlaqə seç.
5. Qurğuları kommutator və marşrutlaşdırıcı ilə birləşdir.
6. Ünvanları, parolları və təhlükəsizlik divarını qur.
## examples
- Kommutatoru və ümumi printeri olan məktəb kompüter sinfi ulduz topologiyalı LAN-dır.
- Brauzerdə `azprep.app` yazmaq: DNS IP ünvanını tapır, sonra HTTPS səhifəni yükləyir.
- Ev Wi-Fi-ı: marşrutlaşdırıcı telefonları və noutbukları İnternetə qoşur.
- Dəniz dibindəki optik lifli kabellər qitələri birləşdirir.
- 100 Mbit/s sürət saniyədə təxminən 12,5 meqabayt deməkdir.
## applications
Şəbəkələr İnternet, onlayn dərslər, bank əməliyyatları, elektron dövlət xidmətləri, bulud saxlama, video zənglər, ağıllı evlər və onlayn oyunlar üçün istifadə olunur.
## formulas
$$ 1 bayt = 8 bit → 100 Mbit/s ≈ 12,5 MB/s || sürət
$$ ad → DNS → IP ünvanı → əlaqə || saytın tapılması
## diagram
<figure><svg viewBox="0 0 540 210" role="img" aria-label="Altı kart. Növlər: LAN — evdə və ya məktəbdə lokal şəbəkə; WAN — qlobal şəbəkə; İnternet ən böyük WAN-dır. Topologiyalar: ulduz, şin, halqa, hüceyrəvi. Qurğular: marşrutlaşdırıcı, kommutator, modem, Wi-Fi giriş nöqtəsi. Ünvanlar: 192.168.1.5 kimi IP ünvanı; şəbəkə kartının MAC ünvanı; DNS adları IP ünvanlarına çevirir. Əlaqələr: kabel, Ethernet və optik lif; simsiz — Wi-Fi və Bluetooth; sürət saniyədə meqabitlə. Protokollar və təhlükəsizlik: TCP/IP, HTTP və HTTPS; təhlükəsizlik divarı və güclü parollar." xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="12"><text x="270" y="22" text-anchor="middle" fill="#f4efe4" font-weight="bold" font-size="13">Kompüter şəbəkələrinin əsasları</text><rect x="16" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#5dade2"/><text x="98" y="53" text-anchor="middle" fill="#5dade2" font-weight="bold" font-size="12">Növlər</text><text x="98" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">LAN: ev, məktəb</text><text x="98" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">WAN: ölkə, dünya</text><text x="98" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">İnternet</text><rect x="188" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#c8b07e"/><text x="270" y="53" text-anchor="middle" fill="#c8b07e" font-weight="bold" font-size="12">Topologiyalar</text><text x="270" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">ulduz</text><text x="270" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">şin, halqa</text><text x="270" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">hüceyrəvi</text><rect x="360" y="34" width="164" height="78" rx="9" fill="#1a2430" stroke="#7bbf6a"/><text x="442" y="53" text-anchor="middle" fill="#7bbf6a" font-weight="bold" font-size="12">Qurğular</text><text x="442" y="71" text-anchor="middle" fill="#e8e2d4" font-size="10.5">marşrutlaşdırıcı</text><text x="442" y="87" text-anchor="middle" fill="#e8e2d4" font-size="10.5">kommutator</text><text x="442" y="103" text-anchor="middle" fill="#a9a294" font-size="10.5">modem, Wi-Fi</text><rect x="16" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#ef3340"/><text x="98" y="139" text-anchor="middle" fill="#ef3340" font-weight="bold" font-size="12">Ünvanlar</text><text x="98" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">IP: 192.168.1.5</text><text x="98" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">MAC ünvanı</text><text x="98" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">DNS: ad → IP</text><rect x="188" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#c97fb0"/><text x="270" y="139" text-anchor="middle" fill="#c97fb0" font-weight="bold" font-size="12">Əlaqələr</text><text x="270" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">Ethernet kabeli</text><text x="270" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">optik lif</text><text x="270" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">Wi-Fi, Bluetooth</text><rect x="360" y="120" width="164" height="78" rx="9" fill="#1a2430" stroke="#e8e2d4"/><text x="442" y="139" text-anchor="middle" fill="#e8e2d4" font-weight="bold" font-size="12">Protokollar</text><text x="442" y="157" text-anchor="middle" fill="#e8e2d4" font-size="10.5">TCP/IP</text><text x="442" y="173" text-anchor="middle" fill="#e8e2d4" font-size="10.5">HTTP, HTTPS</text><text x="442" y="189" text-anchor="middle" fill="#a9a294" font-size="10.5">təhlükəsizlik divarı</text></svg><figcaption>Kompüter şəbəkəsi verilən və resursları paylaşmaq üçün qurğuları birləşdirir; şəbəkələr ölçü və topologiyaya görə fərqlənir, marşrutlaşdırıcı və kommutatorlardan istifadə edir, qurğuları IP ünvanlarına görə tanıyır və TCP/IP və HTTPS kimi protokollara əməl edir.</figcaption></figure>
## mistakes
- İnterneti Ümumdünya hörümçək toru ilə qarışdırmaq; veb İnternetdə işləyən xidmətdir.
- Marşrutlaşdırıcını kommutatorla qarışdırmaq.
- Mbit/s ilə MB/s-in eyni olduğunu düşünmək.
- Ulduz şəbəkəsinin bir kompüter sıradan çıxanda dayandığını düşünmək.
- Parolları HTTPS əvəzinə HTTP səhifələrində daxil etmək.
## memorize
- LAN — lokal; WAN — qlobal; İnternet — ən böyük WAN.
- Ulduz — mərkəzi kommutator.
- Marşrutlaşdırıcı şəbəkələri birləşdirir.
- IP — qurğunun ünvanı; DNS — adları IP-yə çevirir.
- HTTPS — təhlükəsiz veb.
## connections
Dərs **Funksiyalar** mövzusunu davam etdirir və 7-ci sinfin **Say sistemləri: ikilik** (bitlər və baytlar) mövzusuna əsaslanır.
## advanced
**Paketlər.** Verilənlər kiçik paketlərə bölünür; hər biri öz yolu ilə gedə bilər və təyinat yerində yenidən birləşdirilir.

**Müştəri — server.** «Müştəri — server» şəbəkəsində güclü server bir çox müştəriyə xidmət (veb, poçt) göstərir; bərabərhüquqlu şəbəkədə isə bütün kompüterlər bərabərdir.
## summary
Kompüter şəbəkəsi verilənləri və resursları paylaşmaq üçün qurğuları birləşdirir. Ölçüyə görə şəbəkələr LAN (ev, məktəb), WAN (şəhərlər və ölkələr) və ən böyük WAN olan İnternetdir. Topologiya əlaqələri təsvir edir: ulduz (mərkəzi kommutator, ən geniş yayılmış), şin, halqa və hüceyrəvi. Kommutator LAN-da qurğuları birləşdirir, marşrutlaşdırıcı şəbəkələri birləşdirir, modem siqnalları çevirir, giriş nöqtəsi isə simsiz qurğuları qoşur. Hər qurğunun IP ünvanı var, DNS isə adları IP ünvanlarına çevirir. Əlaqələr simli (Ethernet, optik lif) və ya simsiz (Wi-Fi, Bluetooth) ola bilər, sürət Mbit/s ilə ölçülür. TCP/IP, HTTP və HTTPS kimi protokollar verilən mübadiləsini idarə edir, təhlükəsizlik divarları və parollar isə şəbəkələri qoruyur.
## revision
- Şəbəkə nədir?
- Ölçüyə görə növlər.
- Topologiyalar.
- Şəbəkə qurğuları.
- Ünvanlar və DNS.
- Əlaqələr və protokollar.
## practice
Məktəbin kompüter sinfində hansı şəbəkə var? :: **LAN (lokal şəbəkə).**
DNS nə edir? :: **Domen adlarını IP ünvanlarına çevirir.**
Hansı qurğu ev şəbəkəsini İnternetə qoşur? :: **Marşrutlaşdırıcı.**
HTTPS niyə HTTP-dən yaxşıdır? :: **O, verilənləri şifrələyir, ona görə parollar və şəxsi məlumatlar qorunur.**
## mcq
Ən böyük WAN … | LAN-dır | *İnternetdir | marşrutlaşdırıcıdır | Bluetooth-dur || Növlər.
Ulduz topologiyasında qurğular … qoşulur. | bir uzun kabelə | *mərkəzi kommutatora | iki qonşuya | heç nəyə || Topologiya.
IPv4 ünvanı … ibarətdir. | iki sözdən | *0-dan 255-ə qədər dörd ədəddən | on hərfdən | bir baytdan || Ünvan.
İnternetdə verilənlər … ötürülür. | hərflərlə | *paketlərlə | qovluqlarla | yalnız şəkillərlə || Paketlər.
## written
Ulduz və şin topologiyalarını müqayisə et. :: **Ulduzda hər qurğu mərkəzi kommutatora qoşulur, ona görə bir kabelin qırılması yalnız bir qurğuya təsir edir; şində bütün qurğular bir kabeldən istifadə edir — bu, ucuzdur, lakin qırılma bütün şəbəkəni dayandırır.**
Brauzerdə saytın adını yazanda nə baş verdiyini təsvir et. :: **Brauzer DNS-dən həmin adın IP ünvanını soruşur, sonra marşrutlaşdırıcılar vasitəsilə TCP/IP protokolu ilə serverə qoşulur və səhifə HTTP və ya HTTPS ilə yüklənir.**
## assessment
Bir binadakı şəbəkə … | WAN-dır | *LAN-dır | ölkələr şəbəkəsidir | İnternetdir || Ölçü.
Kommutator … üçün istifadə olunur. | telefon xətti üçün siqnalları çevirmək | *LAN daxilində qurğuları birləşdirmək | adları çevirmək | saytları saxlamaq || Qurğular.
Şəbəkə kartının unikal ünvanı … | IP ünvanıdır | *MAC ünvanıdır | DNS adıdır | URL-dir || MAC.
Çoxlu əlaqəsi olan ən etibarlı topologiya … | şin | *hüceyrəvi | halqa | bir kabelli ulduz || Hüceyrəvi.
Optik lifli kabellər verilənləri … vasitəsilə ötürür. | səs | *işıq | su | maqnit || Optik lif.
Verilən mübadiləsi qaydaları … adlanır. | topologiyalar | *protokollar | marşrutlaşdırıcılar | paketlər || Protokol.
## sources
- Azərbaycan Respublikası Elm və Təhsil Nazirliyi — İnformatika dərsliyi, 8-ci sinif.
- Cisco Networking Academy — Networking Basics.
- BBC Bitesize — Computer networks.
